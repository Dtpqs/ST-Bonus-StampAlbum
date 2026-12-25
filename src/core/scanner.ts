import { getActiveBridge } from '@/core/bridgeClient';
import {
  listUserImageFolders,
  listUserImages,
  normalizeImagePath,
  probeImageExists,
  sidecarPathForImage,
} from '@/st/stApi';
import {
  albumState,
  collectBonusEntry,
  flushPersistAlbumData,
  isImagePathRemoved,
  recordRemovedPaths,
  removeStampImagesByPaths,
} from '@/store/albumStore';
import type { BonusGenerationMetaLike, BonusTagMeta } from '@/types/bridge';

const FOLDER_PREFIX = '柏宝绘_';
const ARTIST_PREVIEW_FOLDER = '柏宝绘_画师串';
const SCAN_CONCURRENCY = 6;
const SIDECAR_TIMEOUT_MS = 3500;
const RECONCILE_MIN_INTERVAL_MS = 15_000;
const MASS_LOSS_GUARD_MIN_TOTAL = 5;
const MASS_LOSS_GUARD_RATIO = 0.8;

let lastReconcileAt = 0;
let activeReconcilePromise: Promise<ReconcileDeletedResult> | null = null;
let massLossProtectionActive = false;
const probingPaths = new Set<string>();
const sidecarMetaCache = new Map<string, BonusGenerationMetaLike | null>();
const sidecarMetaPending = new Map<string, Promise<BonusGenerationMetaLike | null>>();

export interface ReconcileDeletedResult {
  removedCount: number;
  skippedMassLoss: boolean;
}

export interface ScanProgress {
  phase: 'chat' | 'folders' | 'sidecars' | 'done' | 'cancelled';
  scannedFolders: number;
  totalFolders: number;
  scannedFiles: number;
  totalFiles: number;
  discoveredCount: number;
  newlyAddedCount: number;
}

interface RawSidecar {
  character?: string;
  prompt?: string;
  seed?: number | null;
  createdAt?: number;
  meta?: BonusGenerationMetaLike;
}

/** 从柏宝绘出图 meta 快照中提取画师串显示名（纯函数，兼容老图无 meta） */
export function extractArtistNameFromMeta(meta: unknown): string {
  if (!meta || typeof meta !== 'object') return '';
  const artist = (meta as BonusGenerationMetaLike).artist;
  if (!artist || typeof artist !== 'object') return '';
  return typeof artist.name === 'string' ? artist.name.trim() : '';
}

/**
 * 组装画师串的「整串内容」（正面画师串 + 质量词 + 负面提示词）：
 * - 仅在图片确实使用了画师串（存在 artist.name 或 artist.prompt）时生成；
 * - 兼容所有已生成的历史图侧写 JSON（柏宝绘一直同步落盘 artist.prompt、params.quality 与 negative）。
 */
export function formatArtistBundleFromMeta(meta: BonusGenerationMetaLike | null | undefined): string {
  if (!meta || typeof meta !== 'object') return '';
  const artist = meta.artist;
  if (!artist || typeof artist !== 'object') return '';
  const name = typeof artist.name === 'string' ? artist.name.trim() : '';
  const positive = typeof artist.prompt === 'string' ? artist.prompt.trim() : '';
  if (!name && !positive) return '';

  const quality = typeof meta.params?.quality === 'string' ? meta.params.quality.trim() : '';
  const negative = typeof meta.negative === 'string' ? meta.negative.trim() : '';

  const sections: string[] = [];
  if (positive) sections.push(`【正面】\n${positive}`);
  if (quality) sections.push(`【质量词】\n${quality}`);
  if (negative) sections.push(`【负面】\n${negative}`);
  return sections.join('\n\n');
}

/** 按需读取单张图片的侧写出图元信息（画师串名称+正文、模型、尺寸、Vibe、采样），带会话内缓存 */
export async function fetchImageSidecarMeta(imagePath: string): Promise<BonusGenerationMetaLike | null> {
  const norm = normalizeImagePath(imagePath);
  if (!norm) return null;
  if (sidecarMetaCache.has(norm)) return sidecarMetaCache.get(norm) ?? null;
  const inflight = sidecarMetaPending.get(norm);
  if (inflight) return await inflight;

  const task = (async (): Promise<BonusGenerationMetaLike | null> => {
    const raw = await fetchSidecar(norm);
    const meta = raw?.meta && typeof raw.meta === 'object' ? raw.meta : null;
    sidecarMetaCache.set(norm, meta);
    return meta;
  })().finally(() => {
    sidecarMetaPending.delete(norm);
  });

  sidecarMetaPending.set(norm, task);
  return await task;
}

/** 从 <bbi_image> 原文里解析 <bonus>{...}</bonus> 元数据（与冬雪版口径严格一致） */
export function parseBonusMetaFromTag(rawTag: string): BonusTagMeta | null {
  if (!rawTag || typeof rawTag !== 'string') return null;
  const m = rawTag.match(/<bonus>([\s\S]*?)<\/bonus>/i);
  if (!m) return null;
  try {
    const parsed = JSON.parse(m[1].trim()) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;
    const title = typeof parsed.title === 'string' ? parsed.title.replace(/\s+/g, ' ').trim() : '';
    if (!title) return null;
    const presetId = typeof parsed.presetId === 'string' ? parsed.presetId.trim() : '';
    const category = typeof parsed.category === 'string' && parsed.category.trim() ? parsed.category.trim() : 'editorial';
    const categoryLabel = typeof parsed.categoryLabel === 'string' ? parsed.categoryLabel.replace(/\s+/g, ' ').trim() : '';
    const note = typeof parsed.note === 'string' ? parsed.note.replace(/\s+/g, ' ').trim() : '';
    const cast = Array.isArray(parsed.cast)
      ? parsed.cast
          .filter((x): x is string => typeof x === 'string')
          .map(x => x.replace(/\s+/g, ' ').trim())
          .filter(Boolean)
      : [];
    return {
      presetId,
      title,
      category,
      ...(categoryLabel ? { categoryLabel } : {}),
      ...(note ? { note } : {}),
      ...(cast.length ? { cast } : {}),
    };
  } catch {
    return null;
  }
}

async function fetchSidecar(imagePath: string, signal?: AbortSignal): Promise<RawSidecar | null> {
  const sidecarUrl = sidecarPathForImage(imagePath);
  if (!sidecarUrl) return null;
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(() => controller.abort(), SIDECAR_TIMEOUT_MS);
  try {
    const res = await fetch(sidecarUrl, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as RawSidecar;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

async function runPool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>, signal?: AbortSignal): Promise<void> {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      if (signal?.aborted) return;
      const idx = cursor++;
      await worker(items[idx]);
    }
  });
  await Promise.all(workers);
}

/**
 * 一键扫描本机历史旧盲盒（0.0.7 ~ 0.0.8.2 及以后产生的所有存量盲盒图）：
 * 1. 先零网络扫当前聊天内存；
 * 2. 再仅列举 `柏宝绘_*` 目录下的已落盘文件名，跳过已收录路径，并发限流读取几百字节的侧写 JSON；
 * 全程零图片二进制下载、绝不扫描 chats JSONL。
 */
export async function scanHistoricalBonuses(
  onProgress?: (progress: ScanProgress) => void,
  signal?: AbortSignal,
): Promise<ScanProgress> {
  const progress: ScanProgress = {
    phase: 'chat',
    scannedFolders: 0,
    totalFolders: 0,
    scannedFiles: 0,
    totalFiles: 0,
    discoveredCount: 0,
    newlyAddedCount: 0,
  };
  const emit = () => onProgress?.({ ...progress });
  emit();

  // 已收录路径集合，扫描时直接跳过免发无效请求
  const existingPaths = new Set<string>();
  for (const slot of Object.values(albumState.data.slots)) {
    for (const img of slot.images) existingPaths.add(img.path);
  }

  // 阶段 1：当前聊天内存快扫（严格跳过已移出墓碑，并剔除已 404 的历史破指针）
  const bridge = getActiveBridge();
  if (bridge) {
    try {
      const chatEntries = bridge.getCurrentChatBonusEntries();
      const chatCandidates: Array<{
        norm: string;
        entry: ReturnType<typeof bridge.getCurrentChatBonusEntries>[number];
      }> = [];
      for (const entry of chatEntries) {
        const norm = normalizeImagePath(entry.path || entry.rawPath);
        if (!norm || existingPaths.has(norm)) continue;
        if (isImagePathRemoved(norm, entry.createdAt || 0)) continue;
        chatCandidates.push({ norm, entry });
      }
      const missingChatPaths: string[] = [];
      await runPool(
        chatCandidates,
        SCAN_CONCURRENCY,
        async ({ norm, entry }) => {
          if (/^user\/images\//i.test(norm)) {
            const status = await probeImageExists(norm, SIDECAR_TIMEOUT_MS, signal);
            if (status === 'missing') {
              missingChatPaths.push(norm);
              return;
            }
          }
          progress.discoveredCount += 1;
          const res = collectBonusEntry(
            {
              path: norm,
              character: entry.character,
              bonus: entry.bonus,
              prompt: entry.prompt,
              seed: entry.seed,
              floor: entry.floor,
              chatId: entry.chatId,
              unlockedAt: entry.createdAt || Date.now(),
              artistName: extractArtistNameFromMeta(entry.meta),
            },
            { persist: false, notifyToast: false },
          );
          if (res.added) {
            existingPaths.add(norm);
            progress.newlyAddedCount += 1;
          }
        },
        signal,
      );
      if (missingChatPaths.length > 0) {
        recordRemovedPaths(missingChatPaths, { persist: false });
      }
    } catch (err) {
      console.warn('[特典集邮册] 扫描当前聊天失败', err);
    }
  }

  if (signal?.aborted) {
    progress.phase = 'cancelled';
    emit();
    return progress;
  }

  // 阶段 2：列举 ST user/images/柏宝绘_* 目录并限流读取侧写 JSON
  progress.phase = 'folders';
  emit();
  let folders: string[] = [];
  try {
    folders = (await listUserImageFolders()).filter(
      f => f.startsWith(FOLDER_PREFIX) && f !== ARTIST_PREVIEW_FOLDER,
    );
  } catch (err) {
    console.warn('[特典集邮册] 读取图片目录列表失败', err);
    progress.phase = 'done';
    if (progress.newlyAddedCount > 0) await flushPersistAlbumData();
    emit();
    return progress;
  }

  progress.totalFolders = folders.length;
  emit();

  const candidates: Array<{ folder: string; character: string; file: string; normPath: string }> = [];
  await runPool(
    folders,
    SCAN_CONCURRENCY,
    async folder => {
      try {
        const files = await listUserImages(folder);
        const character = folder.slice(FOLDER_PREFIX.length) || '未命名角色';
        for (const file of files) {
          if (!/^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(file)) continue;
          const normPath = normalizeImagePath(`user/images/${folder}/${file}`);
          if (existingPaths.has(normPath) || isImagePathRemoved(normPath)) continue;
          candidates.push({ folder, character, file, normPath });
        }
      } catch {
        /* 单目录失败不中断全局扫描 */
      } finally {
        progress.scannedFolders += 1;
        emit();
      }
    },
    signal,
  );

  if (signal?.aborted) {
    progress.phase = 'cancelled';
    if (progress.newlyAddedCount > 0) await flushPersistAlbumData();
    emit();
    return progress;
  }

  progress.phase = 'sidecars';
  progress.totalFiles = candidates.length;
  emit();

  await runPool(
    candidates,
    SCAN_CONCURRENCY,
    async item => {
      try {
        const sidecar = await fetchSidecar(item.normPath, signal);
        if (sidecar?.prompt) {
          const bonus = parseBonusMetaFromTag(sidecar.prompt);
          if (bonus) {
            progress.discoveredCount += 1;
            const res = collectBonusEntry(
              {
                path: item.normPath,
                character: sidecar.character?.trim() || item.character,
                bonus,
                prompt: sidecar.prompt,
                seed: typeof sidecar.seed === 'number' ? sidecar.seed : null,
                floor: null,
                chatId: null,
                unlockedAt: typeof sidecar.createdAt === 'number' ? sidecar.createdAt : Date.now(),
                artistName: extractArtistNameFromMeta(sidecar.meta),
              },
              { persist: false, notifyToast: false },
            );
            if (res.added) {
              existingPaths.add(item.normPath);
              progress.newlyAddedCount += 1;
            }
          }
        }
      } finally {
        progress.scannedFiles += 1;
        emit();
      }
    },
    signal,
  );

  progress.phase = signal?.aborted ? 'cancelled' : 'done';
  if (progress.newlyAddedCount > 0) {
    albumState.data.updatedAt = Date.now();
    await flushPersistAlbumData();
    getActiveBridge()?.notifyAlbumUpdated();
  }
  emit();
  return progress;
}

/**
 * 静默对账并清理已被物理删除的图片记录（兼容未升级冬雪版、图库删图与磁盘直接删图）：
 * 1. 只拉取集邮册涉及的角色目录文件名列表（不下载图片）；
 * 2. 缺失项必须通过 HEAD 实锤返回 404/410 才移出（网络抖动/5xx/超时一律不动）；
 * 3. 设双层「换机未迁图保护闸」：图库全空或整库一次性失联 ≥80% 时绝不静默删空。
 */
export async function reconcileDeletedImagesSilently(
  options: { force?: boolean } = {},
): Promise<ReconcileDeletedResult> {
  if (activeReconcilePromise) return await activeReconcilePromise;
  const now = Date.now();
  if (!options.force && lastReconcileAt > 0 && now - lastReconcileAt < RECONCILE_MIN_INTERVAL_MS) {
    return { removedCount: 0, skippedMassLoss: massLossProtectionActive };
  }

  const run = async (): Promise<ReconcileDeletedResult> => {
    const byFolder = new Map<string, Array<{ path: string; file: string }>>();
    let totalTracked = 0;

    for (const slot of Object.values(albumState.data.slots)) {
      for (const img of slot.images) {
        const m = img.path.match(/^user\/images\/([^/]+)\/(.+)$/i);
        if (!m) continue;
        totalTracked += 1;
        const folder = m[1];
        const file = m[2];
        const list = byFolder.get(folder) ?? [];
        list.push({ path: img.path, file });
        byFolder.set(folder, list);
      }
    }

    if (totalTracked === 0) {
      lastReconcileAt = Date.now();
      massLossProtectionActive = false;
      return { removedCount: 0, skippedMassLoss: false };
    }

    let serverFolders: string[];
    try {
      serverFolders = await listUserImageFolders();
    } catch {
      return { removedCount: 0, skippedMassLoss: massLossProtectionActive };
    }

    const folderSet = new Set(serverFolders);
    const hasAnyBbiFolder = serverFolders.some(
      f => f.startsWith(FOLDER_PREFIX) && f !== ARTIST_PREVIEW_FOLDER,
    );
    const existingTrackedFolders = [...byFolder.keys()].filter(f => folderSet.has(f));

    // 保护闸 1：服务端图库完全没有柏宝绘目录（或涉及目录全部不存在且记录>=3），疑似换设备未迁图库，绝不静默删空
    if (!hasAnyBbiFolder || (existingTrackedFolders.length === 0 && totalTracked >= 3)) {
      lastReconcileAt = Date.now();
      massLossProtectionActive = true;
      return { removedCount: 0, skippedMassLoss: true };
    }

    const suspectedMissing: string[] = [];

    // 整个目录消失的（但服务端仍有其他柏宝绘目录）先列入疑似，后续经比例闸 + HEAD 404 核验
    for (const [folder, items] of byFolder.entries()) {
      if (!folderSet.has(folder)) {
        for (const item of items) suspectedMissing.push(item.path);
      }
    }

    await runPool(existingTrackedFolders, SCAN_CONCURRENCY, async folder => {
      try {
        const files = await listUserImages(folder);
        const present = new Set<string>();
        for (const f of files) {
          present.add(f);
          try {
            present.add(decodeURIComponent(f));
          } catch {
            /* 保留原文 */
          }
        }
        for (const item of byFolder.get(folder) ?? []) {
          if (!present.has(item.file)) {
            suspectedMissing.push(item.path);
          }
        }
      } catch {
        /* 单目录失败时跳过，绝不误判 */
      }
    });

    if (suspectedMissing.length === 0) {
      lastReconcileAt = Date.now();
      massLossProtectionActive = false;
      return { removedCount: 0, skippedMassLoss: false };
    }

    // 保护闸 2：整库一次性失联 >= 80%（且总图数 >= 5），判定为环境/图库迁徙，绝不静默清空
    if (
      totalTracked >= MASS_LOSS_GUARD_MIN_TOTAL &&
      suspectedMissing.length / totalTracked >= MASS_LOSS_GUARD_RATIO
    ) {
      lastReconcileAt = Date.now();
      massLossProtectionActive = true;
      return { removedCount: 0, skippedMassLoss: true };
    }

    // 最终实锤：仅移除 HEAD 明确返回 404/410 的文件
    const confirmedDeleted: string[] = [];
    await runPool(suspectedMissing, SCAN_CONCURRENCY, async path => {
      const status = await probeImageExists(path);
      if (status === 'missing') confirmedDeleted.push(path);
    });

    lastReconcileAt = Date.now();
    if (
      totalTracked >= MASS_LOSS_GUARD_MIN_TOTAL &&
      confirmedDeleted.length / totalTracked >= MASS_LOSS_GUARD_RATIO
    ) {
      massLossProtectionActive = true;
      return { removedCount: 0, skippedMassLoss: true };
    }

    massLossProtectionActive = false;
    if (!confirmedDeleted.length) {
      return { removedCount: 0, skippedMassLoss: false };
    }

    const removedCount = removeStampImagesByPaths(confirmedDeleted, { immediate: true });
    return { removedCount, skippedMassLoss: false };
  };

  activeReconcilePromise = run().finally(() => {
    activeReconcilePromise = null;
  });
  return await activeReconcilePromise;
}

/**
 * 卡片/详情页 <img> 报错时的单图自愈核验：
 * 仅在未触发“搬家空盘保护”且 HEAD 明确返回 404/410 时同步移出记录，网络波动一律不动。
 */
export async function verifyAndPruneMissingImage(
  rawPath: string,
): Promise<'pruned' | 'exists' | 'unknown' | 'protected'> {
  const norm = normalizeImagePath(rawPath);
  if (!norm || !/^user\/(images|files)\//i.test(norm)) return 'unknown';
  if (activeReconcilePromise) {
    await activeReconcilePromise;
  }
  if (massLossProtectionActive) return 'protected';
  if (probingPaths.has(norm)) return 'unknown';

  probingPaths.add(norm);
  try {
    const status = await probeImageExists(norm);
    if (status === 'missing') {
      if (massLossProtectionActive) return 'protected';
      removeStampImagesByPaths([norm], { immediate: true });
      return 'pruned';
    }
    return status;
  } finally {
    probingPaths.delete(norm);
  }
}

export function resetScannerStateForTest(): void {
  lastReconcileAt = 0;
  activeReconcilePromise = null;
  massLossProtectionActive = false;
  probingPaths.clear();
  sidecarMetaCache.clear();
  sidecarMetaPending.clear();
}
