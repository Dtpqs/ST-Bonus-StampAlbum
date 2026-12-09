import { getActiveBridge } from '@/core/bridgeClient';
import { listUserImageFolders, listUserImages, normalizeImagePath, sidecarPathForImage } from '@/st/stApi';
import { albumState, collectBonusEntry, flushPersistAlbumData } from '@/store/albumStore';
import type { BonusTagMeta } from '@/types/bridge';

const FOLDER_PREFIX = '柏宝绘_';
const ARTIST_PREVIEW_FOLDER = '柏宝绘_画师串';
const SCAN_CONCURRENCY = 6;
const SIDECAR_TIMEOUT_MS = 3500;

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

  // 阶段 1：当前聊天内存零网络快扫
  const bridge = getActiveBridge();
  if (bridge) {
    try {
      const chatEntries = bridge.getCurrentChatBonusEntries();
      for (const entry of chatEntries) {
        progress.discoveredCount += 1;
        const norm = normalizeImagePath(entry.path || entry.rawPath);
        if (existingPaths.has(norm)) continue;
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
          },
          { persist: false, notifyToast: false },
        );
        if (res.added) {
          existingPaths.add(norm);
          progress.newlyAddedCount += 1;
        }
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
          if (existingPaths.has(normPath)) continue;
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
