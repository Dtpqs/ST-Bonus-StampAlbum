import { extractArtistNameFromMeta, reconcileDeletedImagesSilently } from '@/core/scanner';
import {
  deleteServerSidecarForImage,
  deleteServerUserImage,
  getSTContext,
  normalizeImagePath,
  probeImageExists,
} from '@/st/stApi';
import {
  albumState,
  buildAlbumBadgeSummary,
  collectBonusEntry,
  isImagePathRemoved,
  openStampAlbum,
  recordRemovedPaths,
  refreshCurrentChatCharacter,
  removeStampImagesByPaths,
  schedulePersistAlbumData,
  setOnBeforeOpenHook,
  setOnDataMutatedHook,
} from '@/store/albumStore';
import {
  WINTER_SNOW_BONUS_GENERATED_EVENT,
  WINTER_SNOW_BONUS_IMAGES_DELETED_EVENT,
  WINTER_SNOW_BONUS_READY_EVENT,
  type PublicBonusGeneratedEvent,
  type PublicBonusImagesDeletedEvent,
  type PublicBonusLibrarySnapshot,
  type STBaiBaiWinterSnowBonusBridge,
} from '@/types/bridge';

let activeBridge: STBaiBaiWinterSnowBonusBridge | null = null;
let unregisterAlbum: (() => void) | null = null;
let unsubLibrary: (() => void) | null = null;
let initialized = false;
let stEventsBound = false;
let syncingChatPromise: Promise<number> | null = null;

function readGlobalBridge(): STBaiBaiWinterSnowBonusBridge | null {
  const candidate = (
    globalThis as typeof globalThis & { STBaiBaiWinterSnowBonus?: STBaiBaiWinterSnowBonusBridge }
  ).STBaiBaiWinterSnowBonus;
  if (!candidate || typeof candidate !== 'object') return null;
  // 严格门禁：仅识别冬雪版 v0.0.9+ 暴露的专属联动桥，原版柏宝绘与 0.0.8.2 及以下绝不触发
  if (candidate.edition !== 'winter-snow' || typeof candidate.bridgeVersion !== 'number' || candidate.bridgeVersion < 1) {
    return null;
  }
  if (typeof candidate.registerAlbum !== 'function' || typeof candidate.getBonusLibrary !== 'function') {
    return null;
  }
  return candidate;
}

export function getActiveBridge(): STBaiBaiWinterSnowBonusBridge | null {
  return activeBridge;
}

function handleBonusGenerated(event: PublicBonusGeneratedEvent): void {
  if (!event || typeof event !== 'object') return;
  refreshCurrentChatCharacter();
  // 方案 A：仅当冬雪版开关「特典图片生成后自动加入集邮册」开启时自动收录
  if (event.autoCollect === false) return;
  const res = collectBonusEntry(
    {
      path: event.path || event.rawPath,
      character: event.character,
      bonus: event.bonus,
      prompt: event.prompt,
      seed: event.seed,
      floor: event.floor,
      chatId: event.chatId,
      unlockedAt: event.createdAt || Date.now(),
      artistName: extractArtistNameFromMeta(event.meta),
    },
    { persist: true, notifyToast: true },
  );
  if (res.added) {
    activeBridge?.notifyAlbumUpdated();
  }
}

function handleImagesDeleted(event: PublicBonusImagesDeletedEvent): void {
  if (!event || !Array.isArray(event.paths) || !event.paths.length) return;
  const removed = removeStampImagesByPaths(event.paths, {
    immediate: true,
    recordUnknownTombstones: false,
  });
  if (removed > 0) {
    activeBridge?.notifyAlbumUpdated();
  }
}

/**
 * 将当前聊天内存中尚未收录的盲盒静默补录进集邮册（用于切聊天与打开集邮册兜底）：
 * - 已收录与已移出墓碑路径 0 网络开销瞬间跳过；
 * - 漏网的 user/images 路径在补录前补一次 HEAD 探测，若已 404 则直接落墓碑绝不复活！
 */
export async function syncCurrentChatBonusesSilently(): Promise<number> {
  if (syncingChatPromise) return await syncingChatPromise;
  const bridge = activeBridge ?? readGlobalBridge();
  if (!bridge) return 0;

  const run = async (): Promise<number> => {
    try {
      // 严格尊重冬雪版「特典图片生成后自动加入集邮册」开关；关闭时仅靠用户手动扫描补录
      const lib = bridge.getBonusLibrary();
      if (lib && lib.autoCollect === false) return 0;

      const existingPaths = new Set<string>();
      for (const slot of Object.values(albumState.data.slots)) {
        for (const img of slot.images) existingPaths.add(img.path);
      }

      const currentEntries = bridge.getCurrentChatBonusEntries();
      const pending = [];
      for (const item of currentEntries) {
        const norm = normalizeImagePath(item.path || item.rawPath);
        if (!norm || existingPaths.has(norm)) continue;
        if (isImagePathRemoved(norm, item.createdAt || 0)) continue;
        pending.push({ norm, item });
      }
      if (!pending.length) {
        bridge.notifyAlbumUpdated();
        return 0;
      }

      let addedCount = 0;
      const missingPaths: string[] = [];
      for (const { norm, item } of pending) {
        if (/^user\/images\//i.test(norm)) {
          const status = await probeImageExists(norm, 3500);
          if (status === 'missing') {
            missingPaths.push(norm);
            continue;
          }
        }
        const res = collectBonusEntry(
          {
            path: norm,
            character: item.character,
            bonus: item.bonus,
            prompt: item.prompt,
            seed: item.seed,
            floor: item.floor,
            chatId: item.chatId,
            unlockedAt: item.createdAt || Date.now(),
            artistName: extractArtistNameFromMeta(item.meta),
          },
          { persist: false, notifyToast: false },
        );
        if (res.added) addedCount += 1;
      }
      if (missingPaths.length > 0) {
        recordRemovedPaths(missingPaths, { immediate: true });
      }
      if (addedCount > 0) {
        schedulePersistAlbumData();
      }
      bridge.notifyAlbumUpdated();
      return addedCount;
    } catch (err) {
      console.warn('[特典集邮册] 读取当前聊天存量盲盒失败', err);
      return 0;
    }
  };

  syncingChatPromise = run().finally(() => {
    syncingChatPromise = null;
  });
  return await syncingChatPromise;
}

function bindSTChatEvents(): void {
  if (stEventsBound) return;
  const ctx = getSTContext();
  const es = ctx?.eventSource;
  const types = ctx?.event_types;
  if (!es?.on || !types) return;
  stEventsBound = true;

  const onChatChanged = () => {
    refreshCurrentChatCharacter();
    // 稍微延后一个 tick 等聊天记录切换稳定后同步存量盲盒
    setTimeout(() => {
      refreshCurrentChatCharacter();
      void syncCurrentChatBonusesSilently();
    }, 180);
  };

  if (types.CHAT_CHANGED) es.on(types.CHAT_CHANGED, onChatChanged);
  if (types.CHARACTER_MESSAGE_RENDERED) es.on(types.CHARACTER_MESSAGE_RENDERED, () => refreshCurrentChatCharacter());
}

function attachBridge(bridge: STBaiBaiWinterSnowBonusBridge): void {
  if (activeBridge === bridge) return;
  detachBridge();
  activeBridge = bridge;
  albumState.bridgeConnected = true;
  albumState.bridgeVersion = bridge.pluginVersion || '';
  albumState.library = bridge.getBonusLibrary();
  refreshCurrentChatCharacter();

  unsubLibrary = bridge.subscribeLibraryChange((snapshot: PublicBonusLibrarySnapshot) => {
    albumState.library = snapshot;
    bridge.notifyAlbumUpdated();
  });

  unregisterAlbum = bridge.registerAlbum({
    id: 'st-bonus-stamp-album',
    name: '特典集邮册',
    version: typeof __BSA_VERSION__ === 'string' ? __BSA_VERSION__ : '0.0.3',
    open: options => openStampAlbum(options),
    onBonusGenerated: handleBonusGenerated,
    onImagesDeleted: handleImagesDeleted,
    getBadgeSummary: () => buildAlbumBadgeSummary(albumState.library, albumState.data),
  });

  setOnDataMutatedHook(() => {
    activeBridge?.notifyAlbumUpdated();
  });

  setOnBeforeOpenHook(() => {
    // 每次打开集邮册时刷新当前词库快照、当前真实角色，兜底同步当前聊天的新盲盒，并静默清理已物理删除的失效图
    const b = activeBridge ?? readGlobalBridge();
    if (b) {
      albumState.library = b.getBonusLibrary();
      void syncCurrentChatBonusesSilently();
    }
    void reconcileDeletedImagesSilently();
  });

  bindSTChatEvents();
  void syncCurrentChatBonusesSilently();
}

export function detachBridge(): void {
  unregisterAlbum?.();
  unregisterAlbum = null;
  unsubLibrary?.();
  unsubLibrary = null;
  activeBridge = null;
  albumState.bridgeConnected = false;
  albumState.bridgeVersion = '';
  setOnDataMutatedHook(null);
  setOnBeforeOpenHook(null);
}

export function initBridgeClient(): void {
  if (initialized) return;
  initialized = true;

  refreshCurrentChatCharacter();
  bindSTChatEvents();

  const existing = readGlobalBridge();
  if (existing) {
    attachBridge(existing);
  } else {
    setOnBeforeOpenHook(() => {
      void reconcileDeletedImagesSilently();
    });
  }

  if (typeof window !== 'undefined') {
    window.addEventListener(WINTER_SNOW_BONUS_READY_EVENT, () => {
      const found = readGlobalBridge();
      if (found) attachBridge(found);
    });
    // 第二道兜底：直接监听 window 派发的盲盒出图与删图事件（内部天然按 path 去重幂等）
    window.addEventListener(WINTER_SNOW_BONUS_GENERATED_EVENT, ev => {
      const detail = (ev as CustomEvent<PublicBonusGeneratedEvent>).detail;
      if (detail) handleBonusGenerated(detail);
    });
    window.addEventListener(WINTER_SNOW_BONUS_IMAGES_DELETED_EVENT, ev => {
      const detail = (ev as CustomEvent<PublicBonusImagesDeletedEvent>).detail;
      if (detail) handleImagesDeleted(detail);
    });
  }
}

export function triggerBonusDrawForPreset(presetId: string): boolean {
  if (!activeBridge?.openBonusDraw) return false;
  return activeBridge.openBonusDraw({ presetId });
}

/** 是否支持从集邮册一键跳往柏宝绘绘台（冬雪版具备 openInStudio 桥接接口） */
export function canOpenInStudio(): boolean {
  const b = activeBridge ?? readGlobalBridge();
  return typeof b?.openInStudio === 'function';
}

/** 一键将集邮册中的图片送入柏宝绘绘台（支持图生图 / 局部重绘 / 修图 / 精准参考） */
export function openImageInStudio(input: {
  path: string;
  character?: string;
  prompt?: string;
  seed?: number | null;
}): boolean {
  const b = activeBridge ?? readGlobalBridge();
  if (typeof b?.openInStudio !== 'function') return false;
  return b.openInStudio(input);
}

/**
 * 在集邮册内直接删除原始图片文件与侧写（图片管理级删除）：
 * - 优先通过柏宝绘冬雪版联动桥删图（同步清原图 + 侧写 + 图库收藏 + 标记楼层缺失隐藏破图）；
 * - 若未连接新版冬雪版，则兜底直调 ST /api/images/delete 与 /api/files/delete；
 * - 早期 user/files/ 历史图不删磁盘文件，返回 deletedFile: false（仅移除集邮册记录）。
 */
export async function deleteBonusImageFile(rawPath: string): Promise<{ deletedFile: boolean }> {
  const norm = normalizeImagePath(rawPath);
  if (!norm || !/^user\/images\//i.test(norm)) {
    return { deletedFile: false };
  }
  const b = activeBridge ?? readGlobalBridge();
  if (typeof b?.deleteImageFile === 'function') {
    const res = await b.deleteImageFile(norm);
    return { deletedFile: !!res?.deletedFile };
  }
  await deleteServerUserImage(norm);
  await deleteServerSidecarForImage(norm);
  return { deletedFile: true };
}
