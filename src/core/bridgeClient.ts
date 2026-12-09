import { getSTContext } from '@/st/stApi';
import {
  albumState,
  buildAlbumBadgeSummary,
  collectBonusEntry,
  openStampAlbum,
  refreshCurrentChatCharacter,
  schedulePersistAlbumData,
  setOnBeforeOpenHook,
  setOnDataMutatedHook,
} from '@/store/albumStore';
import {
  WINTER_SNOW_BONUS_GENERATED_EVENT,
  WINTER_SNOW_BONUS_READY_EVENT,
  type PublicBonusGeneratedEvent,
  type PublicBonusLibrarySnapshot,
  type STBaiBaiWinterSnowBonusBridge,
} from '@/types/bridge';

let activeBridge: STBaiBaiWinterSnowBonusBridge | null = null;
let unregisterAlbum: (() => void) | null = null;
let unsubLibrary: (() => void) | null = null;
let initialized = false;
let stEventsBound = false;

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
    },
    { persist: true, notifyToast: true },
  );
  if (res.added) {
    activeBridge?.notifyAlbumUpdated();
  }
}

/** 零网络将当前聊天内存中已生成的盲盒快速同步进集邮册（用于切聊天与打开集邮册兜底） */
export function syncCurrentChatBonusesSilently(): number {
  const bridge = activeBridge ?? readGlobalBridge();
  if (!bridge) return 0;
  try {
    // 严格尊重冬雪版「特典图片生成后自动加入集邮册」开关；关闭时仅靠用户手动扫描补录
    const lib = bridge.getBonusLibrary();
    if (lib && lib.autoCollect === false) return 0;
    const currentEntries = bridge.getCurrentChatBonusEntries();
    let addedCount = 0;
    for (const item of currentEntries) {
      const res = collectBonusEntry(
        {
          path: item.path || item.rawPath,
          character: item.character,
          bonus: item.bonus,
          prompt: item.prompt,
          seed: item.seed,
          floor: item.floor,
          chatId: item.chatId,
          unlockedAt: item.createdAt || Date.now(),
        },
        { persist: false, notifyToast: false },
      );
      if (res.added) addedCount += 1;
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
      syncCurrentChatBonusesSilently();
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
    version: typeof __BSA_VERSION__ === 'string' ? __BSA_VERSION__ : '0.0.1',
    open: options => openStampAlbum(options),
    onBonusGenerated: handleBonusGenerated,
    getBadgeSummary: () => buildAlbumBadgeSummary(albumState.library, albumState.data),
  });

  setOnDataMutatedHook(() => {
    activeBridge?.notifyAlbumUpdated();
  });

  setOnBeforeOpenHook(() => {
    // 每次打开集邮册时刷新当前词库快照、当前真实角色，并极速兜底同步当前聊天的新盲盒
    const b = activeBridge ?? readGlobalBridge();
    if (b) {
      albumState.library = b.getBonusLibrary();
      syncCurrentChatBonusesSilently();
    }
  });

  bindSTChatEvents();
  syncCurrentChatBonusesSilently();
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
  }

  if (typeof window !== 'undefined') {
    window.addEventListener(WINTER_SNOW_BONUS_READY_EVENT, () => {
      const found = readGlobalBridge();
      if (found) attachBridge(found);
    });
    // 第二道兜底：直接监听 window 派发的盲盒出图事件（collectBonusEntry 内部按 path 天然去重）
    window.addEventListener(WINTER_SNOW_BONUS_GENERATED_EVENT, ev => {
      const detail = (ev as CustomEvent<PublicBonusGeneratedEvent>).detail;
      if (detail) handleBonusGenerated(detail);
    });
  }
}

export function triggerBonusDrawForPreset(presetId: string): boolean {
  if (!activeBridge?.openBonusDraw) return false;
  return activeBridge.openBonusDraw({ presetId });
}
