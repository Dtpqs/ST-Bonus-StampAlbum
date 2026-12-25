import { reactive } from 'vue';

import { isImageRecordNsfw, isPresetNsfw, isSlotCoverNsfw, textLooksNsfw } from '@/core/nsfw';
import {
  fetchUserFileJson,
  getSTContext,
  normalizeImagePath,
  resolveLiveChatCharacter,
  uploadUserFileJson,
} from '@/st/stApi';
import type {
  AlbumLayoutMode,
  AlbumPrefs,
  AlbumSortMode,
  AlbumThemeId,
  BonusTagMeta,
  DisplayStampItem,
  PublicBonusCategory,
  PublicBonusLibrarySnapshot,
  PublicBonusPreset,
  StampAlbumBadgeSummary,
  StampAlbumData,
  StampImageRecord,
  StampSlotRecord,
} from '@/types/bridge';

export const ALBUM_DATA_FILENAME = 'bonus_stamp_album_v1.json';
const PREFS_SETTINGS_KEY = 'bonus_stamp_album';
const LOCAL_CACHE_KEY = 'bsa_stamp_album_cache_v1';
const MAX_TOMBSTONES = 5000;

export interface CollectBonusInput {
  path: string;
  character: string;
  bonus: BonusTagMeta;
  prompt: string;
  seed: number | null;
  floor: number | null;
  chatId: string | null;
  unlockedAt: number;
  artistName?: string;
  categoryIsNsfw?: boolean;
}

export interface CollectBonusResult {
  added: boolean;
  isNewSlot: boolean;
  slotKey: string;
  title: string;
  character: string;
  path: string;
}

export interface UnlockToastNotice {
  id: number;
  presetId: string;
  title: string;
  character: string;
  path: string;
  isNewSlot: boolean;
  isNsfw: boolean;
}

export interface CategoryStat {
  id: string;
  name: string;
  unlocked: number;
  total: number;
  percent: number;
  isNsfw: boolean;
  archived?: boolean;
}

export interface CharacterStat {
  name: string;
  unlockedSlots: number;
  totalImages: number;
  lastUnlockedAt: number;
  coverPath: string | null;
  coverIsNsfw: boolean;
}

export interface AlbumStatsSummary {
  totalPresets: number;
  unlockedPresets: number;
  archivedUnlocked: number;
  totalUnlockedAll: number;
  totalImages: number;
  percent: number;
  characterCount: number;
  categories: CategoryStat[];
  characters: CharacterStat[];
  recentUnlocks: Array<{
    presetId: string;
    title: string;
    character: string;
    path: string;
    unlockedAt: number;
    isNsfw: boolean;
  }>;
}

function defaultPrefs(): AlbumPrefs {
  return {
    theme: 'royal-post',
    layoutMode: 'grid9',
    sortMode: 'asc',
    privacyMask: true,
    showUnlockToast: true,
    showLockedInCharacterView: false,
    characterThemes: {},
  };
}

function emptyAlbumData(): StampAlbumData {
  return {
    v: 1,
    updatedAt: 0,
    slots: {},
    removedPaths: {},
  };
}

export const albumState = reactive<{
  hydrated: boolean;
  saving: boolean;
  bridgeConnected: boolean;
  bridgeVersion: string;
  /** 实时响应的当前聊天角色名（主页/系统态为空串，绝不显示 SillyTavern System） */
  currentChatCharacter: string;
  modalOpen: boolean;
  activeTab: 'album' | 'stats';
  /** null = 全局盲盒总图鉴视角；非空字符串 = 指定角色专属册视角 */
  activeCharacter: string | null;
  /** 可选直接高亮打开某枚邮票详情 */
  focusPresetId: string | null;
  library: PublicBonusLibrarySnapshot | null;
  data: StampAlbumData;
  prefs: AlbumPrefs;
  toast: UnlockToastNotice | null;
}>({
  hydrated: false,
  saving: false,
  bridgeConnected: false,
  bridgeVersion: '',
  currentChatCharacter: '',
  modalOpen: false,
  activeTab: 'album',
  activeCharacter: null,
  focusPresetId: null,
  library: null,
  data: emptyAlbumData(),
  prefs: defaultPrefs(),
  toast: null,
});

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let persistPromise: Promise<boolean> | null = null;
let persistDirty = false;
let toastTimer: ReturnType<typeof setTimeout> | null = null;
let toastSeq = 0;
let onDataMutatedHook: (() => void) | null = null;
let onBeforeOpenHook: (() => void) | null = null;

export function setOnDataMutatedHook(fn: (() => void) | null): void {
  onDataMutatedHook = fn;
}

export function setOnBeforeOpenHook(fn: (() => void) | null): void {
  onBeforeOpenHook = fn;
}

export function refreshCurrentChatCharacter(): string {
  const live = resolveLiveChatCharacter();
  albumState.currentChatCharacter = live;
  return live;
}

/** 稳定哈希用于生成图片 ID 或兜底 presetId */
export function stableHash(text: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
}

export function resolveSlotKey(bonus: BonusTagMeta): string {
  const pid = typeof bonus.presetId === 'string' ? bonus.presetId.trim() : '';
  if (pid) return pid;
  const title = (bonus.title || '').trim() || 'untitled';
  return `legacy_${stableHash(title.toLowerCase())}`;
}

function isValidTheme(v: unknown): v is AlbumThemeId {
  return v === 'royal-post' || v === 'star-journal' || v === 'obsidian-gold';
}

function isValidLayoutMode(v: unknown): v is AlbumLayoutMode {
  return v === 'grid9' || v === 'grid24';
}

function isValidSortMode(v: unknown): v is AlbumSortMode {
  return v === 'asc' || v === 'desc' || v === 'newest' || v === 'oldest';
}

export function loadPrefsFromST(): void {
  const ctx = getSTContext();
  const raw = ctx?.extensionSettings?.[PREFS_SETTINGS_KEY] as Partial<AlbumPrefs> | undefined;
  const base = defaultPrefs();
  if (raw && typeof raw === 'object') {
    if (isValidTheme(raw.theme)) base.theme = raw.theme;
    if (isValidLayoutMode(raw.layoutMode)) base.layoutMode = raw.layoutMode;
    if (isValidSortMode(raw.sortMode)) base.sortMode = raw.sortMode;
    if (typeof raw.privacyMask === 'boolean') base.privacyMask = raw.privacyMask;
    if (typeof raw.showUnlockToast === 'boolean') base.showUnlockToast = raw.showUnlockToast;
    if (typeof raw.showLockedInCharacterView === 'boolean') {
      base.showLockedInCharacterView = raw.showLockedInCharacterView;
    }
    if (raw.characterThemes && typeof raw.characterThemes === 'object') {
      for (const [k, val] of Object.entries(raw.characterThemes)) {
        if (k.trim() && isValidTheme(val)) base.characterThemes[k.trim()] = val;
      }
    }
  }
  albumState.prefs = base;
}

export function savePrefsToST(): void {
  const ctx = getSTContext();
  if (!ctx?.extensionSettings) return;
  ctx.extensionSettings[PREFS_SETTINGS_KEY] = {
    theme: albumState.prefs.theme,
    layoutMode: albumState.prefs.layoutMode,
    sortMode: albumState.prefs.sortMode,
    privacyMask: albumState.prefs.privacyMask,
    showUnlockToast: albumState.prefs.showUnlockToast,
    showLockedInCharacterView: albumState.prefs.showLockedInCharacterView,
    characterThemes: { ...albumState.prefs.characterThemes },
  };
  ctx.saveSettingsDebounced?.();
}

export function toggleLayoutMode(): AlbumLayoutMode {
  albumState.prefs.layoutMode = albumState.prefs.layoutMode === 'grid24' ? 'grid9' : 'grid24';
  savePrefsToST();
  return albumState.prefs.layoutMode;
}

export function setSortMode(mode: AlbumSortMode): AlbumSortMode {
  albumState.prefs.sortMode = isValidSortMode(mode) ? mode : 'asc';
  savePrefsToST();
  return albumState.prefs.sortMode;
}

export function effectiveThemeFor(character: string | null): AlbumThemeId {
  if (character && albumState.prefs.characterThemes[character]) {
    return albumState.prefs.characterThemes[character];
  }
  return albumState.prefs.theme;
}

export function setTheme(theme: AlbumThemeId, bindToCharacter?: string | null): void {
  if (bindToCharacter) {
    albumState.prefs.characterThemes[bindToCharacter] = theme;
  } else {
    albumState.prefs.theme = theme;
  }
  savePrefsToST();
}

export function clearCharacterThemeBinding(character: string): void {
  delete albumState.prefs.characterThemes[character];
  savePrefsToST();
}

function sanitizeImageRecord(raw: unknown): StampImageRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<StampImageRecord>;
  const path = normalizeImagePath(typeof r.path === 'string' ? r.path : '');
  if (!path) return null;
  const artistName = typeof r.artistName === 'string' && r.artistName.trim() ? r.artistName.trim() : '';
  return {
    id: typeof r.id === 'string' && r.id ? r.id : `img_${stableHash(path)}`,
    path,
    character: typeof r.character === 'string' && r.character.trim() ? r.character.trim() : '未命名角色',
    cast: Array.isArray(r.cast) ? r.cast.filter((x): x is string => typeof x === 'string' && !!x.trim()) : [],
    note: typeof r.note === 'string' ? r.note : '',
    prompt: typeof r.prompt === 'string' ? r.prompt : '',
    seed: typeof r.seed === 'number' && Number.isFinite(r.seed) ? r.seed : null,
    floor: typeof r.floor === 'number' && Number.isInteger(r.floor) ? r.floor : null,
    chatId: typeof r.chatId === 'string' ? r.chatId : null,
    unlockedAt: typeof r.unlockedAt === 'number' && Number.isFinite(r.unlockedAt) ? r.unlockedAt : 0,
    ...(artistName ? { artistName } : {}),
    ...(typeof r.manualNsfw === 'boolean' ? { manualNsfw: r.manualNsfw } : {}),
  };
}

function sanitizeRemovedPaths(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object') return {};
  const entries: Array<[string, number]> = [];
  const map = new Map<string, number>();
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const norm = normalizeImagePath(k);
    const ts = typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0;
    if (!norm || !ts) continue;
    const prev = map.get(norm) ?? 0;
    if (ts > prev) map.set(norm, ts);
  }
  for (const pair of map.entries()) entries.push(pair);
  if (entries.length > MAX_TOMBSTONES) {
    entries.sort((a, b) => b[1] - a[1]);
    entries.length = MAX_TOMBSTONES;
  }
  const out: Record<string, number> = {};
  for (const [p, ts] of entries) out[p] = ts;
  return out;
}

function isTombstoned(removedPaths: Record<string, number> | undefined, normPath: string, unlockedAt = 0): boolean {
  if (!removedPaths || !normPath) return false;
  const deletedAt = removedPaths[normPath];
  return typeof deletedAt === 'number' && deletedAt > 0 && deletedAt >= unlockedAt;
}

export function isImagePathRemoved(rawPath: string, unlockedAt = 0): boolean {
  const norm = normalizeImagePath(rawPath);
  return isTombstoned(albumState.data.removedPaths, norm, unlockedAt);
}

function ensureRemovedPathsMap(): Record<string, number> {
  if (!albumState.data.removedPaths || typeof albumState.data.removedPaths !== 'object') {
    albumState.data.removedPaths = {};
  }
  return albumState.data.removedPaths;
}

function pruneTombstonesIfNeeded(map: Record<string, number>): void {
  const keys = Object.keys(map);
  if (keys.length <= MAX_TOMBSTONES) return;
  const sorted = keys.map(k => [k, map[k]] as const).sort((a, b) => b[1] - a[1]);
  for (let i = MAX_TOMBSTONES; i < sorted.length; i++) {
    delete map[sorted[i][0]];
  }
}

function recomputeSlotAfterImagesChange(slot: StampSlotRecord): void {
  slot.images.sort((a, b) => a.unlockedAt - b.unlockedAt);
  const validPaths = new Set(slot.images.map(i => i.path));
  if (!validPaths.has(slot.globalCoverPath)) {
    slot.globalCoverPath = slot.images[slot.images.length - 1].path;
  }
  for (const [ch, p] of Object.entries(slot.characterCovers)) {
    if (!validPaths.has(p)) {
      const nextForChar = [...slot.images].reverse().find(i => i.character === ch);
      if (nextForChar) slot.characterCovers[ch] = nextForChar.path;
      else delete slot.characterCovers[ch];
    }
  }
  slot.firstUnlockedAt = slot.images[0].unlockedAt;
  slot.lastUnlockedAt = slot.images[slot.images.length - 1].unlockedAt;
}

export function sanitizeAlbumData(raw: unknown): StampAlbumData {
  if (!raw || typeof raw !== 'object') return emptyAlbumData();
  const obj = raw as Partial<StampAlbumData>;
  const removedPaths = sanitizeRemovedPaths(obj.removedPaths);
  const slots: Record<string, StampSlotRecord> = {};
  if (obj.slots && typeof obj.slots === 'object') {
    for (const [key, val] of Object.entries(obj.slots)) {
      if (!key || !val || typeof val !== 'object') continue;
      const s = val as Partial<StampSlotRecord>;
      const seenPath = new Set<string>();
      const images: StampImageRecord[] = [];
      if (Array.isArray(s.images)) {
        for (const item of s.images) {
          const clean = sanitizeImageRecord(item);
          if (!clean || seenPath.has(clean.path)) continue;
          if (isTombstoned(removedPaths, clean.path, clean.unlockedAt)) continue;
          seenPath.add(clean.path);
          images.push(clean);
        }
      }
      if (!images.length) continue;
      images.sort((a, b) => a.unlockedAt - b.unlockedAt);
      const charCovers: Record<string, string> = {};
      if (s.characterCovers && typeof s.characterCovers === 'object') {
        for (const [ch, p] of Object.entries(s.characterCovers)) {
          const np = normalizeImagePath(typeof p === 'string' ? p : '');
          if (ch && np && seenPath.has(np)) charCovers[ch] = np;
        }
      }
      const rawGlobalCover = normalizeImagePath(typeof s.globalCoverPath === 'string' ? s.globalCoverPath : '');
      const globalCoverPath = rawGlobalCover && seenPath.has(rawGlobalCover) ? rawGlobalCover : images[images.length - 1].path;

      slots[key] = {
        presetId: typeof s.presetId === 'string' && s.presetId ? s.presetId : key,
        originalTitle: typeof s.originalTitle === 'string' && s.originalTitle.trim() ? s.originalTitle.trim() : key,
        originalCategory: typeof s.originalCategory === 'string' && s.originalCategory ? s.originalCategory : 'editorial',
        originalCategoryLabel:
          typeof s.originalCategoryLabel === 'string' && s.originalCategoryLabel.trim()
            ? s.originalCategoryLabel.trim()
            : '画报媒介',
        firstUnlockedAt:
          typeof s.firstUnlockedAt === 'number' && s.firstUnlockedAt > 0
            ? Math.min(s.firstUnlockedAt, images[0].unlockedAt || s.firstUnlockedAt)
            : images[0].unlockedAt,
        lastUnlockedAt:
          typeof s.lastUnlockedAt === 'number' && s.lastUnlockedAt > 0
            ? Math.max(s.lastUnlockedAt, images[images.length - 1].unlockedAt)
            : images[images.length - 1].unlockedAt,
        globalCoverPath,
        characterCovers: charCovers,
        isNsfwSnapshot: !!s.isNsfwSnapshot,
        images,
      };
    }
  }
  return {
    v: 1,
    updatedAt: typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt) ? obj.updatedAt : 0,
    slots,
    removedPaths,
  };
}

/**
 * 带删除墓碑的 LWW 合并（用于服务端文件与 localStorage 镜像合并）：
 * 任一侧记录了更新的删除墓碑时，另一侧旧缓存里的失效图绝不会被重新并回。
 */
export function mergeAlbumData(primary: StampAlbumData, secondary: StampAlbumData): StampAlbumData {
  const pri = sanitizeAlbumData(primary);
  const sec = sanitizeAlbumData(secondary);

  const mergedRemoved: Record<string, number> = { ...(pri.removedPaths ?? {}) };
  for (const [p, ts] of Object.entries(sec.removedPaths ?? {})) {
    if (!mergedRemoved[p] || ts > mergedRemoved[p]) {
      mergedRemoved[p] = ts;
    }
  }
  pruneTombstonesIfNeeded(mergedRemoved);

  const out: StampAlbumData = {
    v: 1,
    updatedAt: Math.max(pri.updatedAt, sec.updatedAt),
    slots: {},
    removedPaths: mergedRemoved,
  };

  // 先过一遍 primary 的 slots，剔除已被 secondary 墓碑删除的图片
  for (const [key, slot] of Object.entries(pri.slots)) {
    const kept = slot.images.filter(img => !isTombstoned(mergedRemoved, img.path, img.unlockedAt));
    if (!kept.length) continue;
    const cloned: StampSlotRecord = {
      ...slot,
      characterCovers: { ...slot.characterCovers },
      images: kept,
    };
    recomputeSlotAfterImagesChange(cloned);
    out.slots[key] = cloned;
  }

  // 再合并 secondary 的 slots，同样严格尊重 mergedRemoved 墓碑
  for (const [key, secSlot] of Object.entries(sec.slots)) {
    const validSecImages = secSlot.images.filter(img => !isTombstoned(mergedRemoved, img.path, img.unlockedAt));
    if (!validSecImages.length) continue;
    const existing = out.slots[key];
    if (!existing) {
      const cloned: StampSlotRecord = {
        ...secSlot,
        characterCovers: { ...secSlot.characterCovers },
        images: validSecImages,
      };
      recomputeSlotAfterImagesChange(cloned);
      out.slots[key] = cloned;
      continue;
    }
    const existingByPath = new Map(existing.images.map(i => [i.path, i]));
    for (const img of validSecImages) {
      const hit = existingByPath.get(img.path);
      if (!hit) {
        existing.images.push(img);
        existingByPath.set(img.path, img);
      } else if (!hit.artistName && img.artistName) {
        hit.artistName = img.artistName;
      }
    }
    for (const [ch, p] of Object.entries(secSlot.characterCovers)) {
      if (!existing.characterCovers[ch] && existingByPath.has(p)) {
        existing.characterCovers[ch] = p;
      }
    }
    recomputeSlotAfterImagesChange(existing);
  }

  return out;
}

function readLocalCache(): StampAlbumData | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return null;
    return sanitizeAlbumData(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeLocalCache(data: StampAlbumData): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(data));
  } catch {
    /* 空间满或隐私模式静默忽略 */
  }
}

export async function hydrateAlbumStore(): Promise<void> {
  loadPrefsFromST();
  const local = readLocalCache();
  const remoteRaw = await fetchUserFileJson<StampAlbumData>(ALBUM_DATA_FILENAME);
  const remote = remoteRaw ? sanitizeAlbumData(remoteRaw) : null;

  let shouldSyncBackToRemote = false;
  if (remote && local) {
    // 谁更新时间更晚谁做主（保留最新封面选择），再把另一侧独有的未删图片补并进来
    const merged =
      remote.updatedAt >= local.updatedAt ? mergeAlbumData(remote, local) : mergeAlbumData(local, remote);
    albumState.data = merged;
    if (local.updatedAt > remote.updatedAt) {
      shouldSyncBackToRemote = true;
    } else {
      const remoteTombCount = Object.keys(remote.removedPaths ?? {}).length;
      const mergedTombCount = Object.keys(merged.removedPaths ?? {}).length;
      if (mergedTombCount > remoteTombCount) shouldSyncBackToRemote = true;
    }
  } else if (remote) {
    albumState.data = remote;
  } else if (local) {
    albumState.data = local;
    shouldSyncBackToRemote = Object.keys(local.slots).length > 0 || Object.keys(local.removedPaths ?? {}).length > 0;
  } else {
    albumState.data = emptyAlbumData();
  }
  writeLocalCache(albumState.data);
  albumState.hydrated = true;
  onDataMutatedHook?.();
  if (shouldSyncBackToRemote) {
    void flushPersistAlbumData();
  }
}

export function schedulePersistAlbumData(): void {
  albumState.data.updatedAt = Date.now();
  writeLocalCache(albumState.data);
  onDataMutatedHook?.();
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void flushPersistAlbumData();
  }, 500);
}

/**
 * 串行持久化到服务端独立 JSON，带脏标记合并：
 * 连续快速删除/修改时保证最后一次最新快照必然落盘，绝不发生旧请求覆盖新删除。
 */
export async function flushPersistAlbumData(): Promise<boolean> {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  writeLocalCache(albumState.data);
  if (persistPromise) {
    persistDirty = true;
    return await persistPromise;
  }
  const run = async (): Promise<boolean> => {
    albumState.saving = true;
    let lastOk = true;
    try {
      do {
        persistDirty = false;
        writeLocalCache(albumState.data);
        lastOk = await uploadUserFileJson(ALBUM_DATA_FILENAME, albumState.data);
      } while (persistDirty);
      return lastOk;
    } finally {
      albumState.saving = false;
      persistPromise = null;
    }
  };
  persistPromise = run();
  return await persistPromise;
}

export function collectBonusEntry(
  input: CollectBonusInput,
  options: { persist?: boolean; notifyToast?: boolean; respectTombstone?: boolean } = {},
): CollectBonusResult {
  const path = normalizeImagePath(input.path);
  const slotKey = resolveSlotKey(input.bonus);
  const character = input.character.trim() || '未命名角色';
  const title = (input.bonus.title || '').trim() || slotKey;

  if (!path) {
    return { added: false, isNewSlot: false, slotKey, title, character, path: '' };
  }

  const unlockedAt = input.unlockedAt || Date.now();
  const removedMap = albumState.data.removedPaths;
  if (options.respectTombstone !== false && isTombstoned(removedMap, path, unlockedAt)) {
    return { added: false, isNewSlot: false, slotKey, title, character, path };
  }
  if (removedMap && path in removedMap && (options.respectTombstone === false || unlockedAt > removedMap[path])) {
    delete removedMap[path];
  }

  let slot = albumState.data.slots[slotKey];
  const isNewSlot = !slot;

  const matchedPreset = albumState.library?.presets.find(p => p.id === slotKey);
  const detectedNsfw = !!(
    input.categoryIsNsfw ||
    input.bonus.category === 'nsfw' ||
    (matchedPreset && isPresetNsfw(matchedPreset)) ||
    textLooksNsfw(title) ||
    textLooksNsfw(input.prompt)
  );

  if (!slot) {
    const categoryLabel =
      (input.bonus.categoryLabel || '').trim() ||
      matchedPreset?.categoryLabel ||
      categoryFallbackLabel(input.bonus.category);
    slot = {
      presetId: slotKey,
      originalTitle: title,
      originalCategory: input.bonus.category || 'editorial',
      originalCategoryLabel: categoryLabel,
      firstUnlockedAt: input.unlockedAt || Date.now(),
      lastUnlockedAt: input.unlockedAt || Date.now(),
      globalCoverPath: path,
      characterCovers: { [character]: path },
      isNsfwSnapshot: detectedNsfw,
      images: [],
    };
    albumState.data.slots[slotKey] = slot;
  }

  const existingImg = slot.images.find(img => img.path === path);
  const cleanArtistName = typeof input.artistName === 'string' ? input.artistName.trim() : '';
  if (existingImg) {
    if (!existingImg.artistName && cleanArtistName) {
      existingImg.artistName = cleanArtistName;
      if (options.persist !== false) schedulePersistAlbumData();
    }
    return { added: false, isNewSlot: false, slotKey, title: slot.originalTitle, character, path };
  }

  const record: StampImageRecord = {
    id: `img_${stableHash(path)}`,
    path,
    character,
    cast: Array.isArray(input.bonus.cast) ? [...input.bonus.cast] : [],
    note: input.bonus.note || '',
    prompt: input.prompt || '',
    seed: input.seed ?? null,
    floor: input.floor ?? null,
    chatId: input.chatId ?? null,
    unlockedAt,
    ...(cleanArtistName ? { artistName: cleanArtistName } : {}),
  };

  slot.images.push(record);
  slot.images.sort((a, b) => a.unlockedAt - b.unlockedAt);
  if (record.unlockedAt > 0) {
    slot.firstUnlockedAt = slot.firstUnlockedAt ? Math.min(slot.firstUnlockedAt, record.unlockedAt) : record.unlockedAt;
    slot.lastUnlockedAt = Math.max(slot.lastUnlockedAt, record.unlockedAt);
  }
  if (!slot.globalCoverPath) slot.globalCoverPath = path;
  if (!slot.characterCovers[character]) slot.characterCovers[character] = path;
  if (detectedNsfw) slot.isNsfwSnapshot = true;

  if (options.persist !== false) {
    schedulePersistAlbumData();
  }

  if (options.notifyToast && albumState.prefs.showUnlockToast) {
    showUnlockToast({
      presetId: slotKey,
      title: slot.originalTitle,
      character,
      path,
      isNewSlot,
      isNsfw: isImageRecordNsfw(record, slot, matchedPreset ?? null),
    });
  }

  return { added: true, isNewSlot, slotKey, title: slot.originalTitle, character, path };
}

export function showUnlockToast(info: Omit<UnlockToastNotice, 'id'>): void {
  if (toastTimer) clearTimeout(toastTimer);
  albumState.toast = { ...info, id: ++toastSeq };
  toastTimer = setTimeout(() => {
    albumState.toast = null;
    toastTimer = null;
  }, 5200);
}

export function dismissUnlockToast(): void {
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = null;
  albumState.toast = null;
}

/** 更换总图鉴封面（不影响各角色专属册封面） */
export function setGlobalCover(presetId: string, imagePath: string): boolean {
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  if (!slot || !slot.images.some(i => i.path === norm)) return false;
  slot.globalCoverPath = norm;
  schedulePersistAlbumData();
  return true;
}

/** 更换角色专属册封面（不影响总图鉴封面和其他角色封面） */
export function setCharacterCover(presetId: string, character: string, imagePath: string): boolean {
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  if (!slot || !character.trim()) return false;
  if (!slot.images.some(i => i.path === norm && i.character === character)) return false;
  slot.characterCovers[character] = norm;
  schedulePersistAlbumData();
  return true;
}

/** 单张图片手动覆写私密遮罩状态 */
export function setImageManualNsfw(presetId: string, imagePath: string, value: boolean | undefined): boolean {
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  const img = slot?.images.find(i => i.path === norm);
  if (!img) return false;
  if (value === undefined) delete img.manualNsfw;
  else img.manualNsfw = value;
  schedulePersistAlbumData();
  return true;
}

/** 回填单张历史已入册图片的画师串名称缓存（懒读侧写后静默补全，下次免请求） */
export function patchImageArtistName(presetId: string, imagePath: string, artistName: string): boolean {
  const clean = artistName.trim();
  if (!clean) return false;
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  const img = slot?.images.find(i => i.path === norm);
  if (!img || img.artistName === clean) return false;
  img.artistName = clean;
  schedulePersistAlbumData();
  return true;
}

/** 导出当前集邮册完整索引 JSON（含所有封面选择、私密标记、原名快照与墓碑） */
export function exportAlbumBackupJson(): string {
  const clean = sanitizeAlbumData(albumState.data);
  return JSON.stringify(clean, null, 2);
}

/** 导入集邮册索引 JSON 备份：以备份中的封面/标记/原名/墓碑为优先，无损并入本机新增图片并立即落盘 */
export function importAlbumBackupJson(rawText: string): {
  ok: boolean;
  slotsCount: number;
  imagesCount: number;
  error?: string;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, slotsCount: 0, imagesCount: 0, error: '备份文件不是有效的 JSON 格式' };
  }
  if (!parsed || typeof parsed !== 'object' || typeof (parsed as { slots?: unknown }).slots !== 'object') {
    return { ok: false, slotsCount: 0, imagesCount: 0, error: '备份文件缺少集邮册索引数据结构（slots）' };
  }
  const imported = sanitizeAlbumData(parsed);
  const merged = mergeAlbumData(imported, albumState.data);
  merged.updatedAt = Date.now();
  albumState.data = merged;
  writeLocalCache(albumState.data);
  onDataMutatedHook?.();
  void flushPersistAlbumData();

  const slotsCount = Object.keys(merged.slots).length;
  const imagesCount = Object.values(merged.slots).reduce((sum, s) => sum + s.images.length, 0);
  return { ok: true, slotsCount, imagesCount };
}

/** 记录路径删除墓碑（哪怕当前不在 slots 中，也阻止旧聊天破指针反复扫回；已存在墓碑时不重复刷时间戳） */
export function recordRemovedPaths(
  rawPaths: Iterable<string>,
  options: { persist?: boolean; immediate?: boolean } = {},
): number {
  const map = ensureRemovedPathsMap();
  const now = Date.now();
  let added = 0;
  for (const raw of rawPaths) {
    const norm = normalizeImagePath(raw);
    if (!norm) continue;
    if (!map[norm]) {
      map[norm] = now;
      added += 1;
    }
  }
  if (added > 0) {
    pruneTombstonesIfNeeded(map);
    albumState.data.updatedAt = Date.now();
    writeLocalCache(albumState.data);
    onDataMutatedHook?.();
    if (options.persist !== false) {
      if (options.immediate !== false) void flushPersistAlbumData();
      else schedulePersistAlbumData();
    }
  }
  return added;
}

/** 删除单张已失效或不需要的图片链路（同步写删除墓碑并立即落盘，防止反复复活） */
export function removeStampImage(
  presetId: string,
  imagePath: string,
  options: { persist?: boolean; immediate?: boolean } = {},
): boolean {
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  if (!slot || !norm) return false;
  const idx = slot.images.findIndex(i => i.path === norm);
  if (idx < 0) return false;
  const removed = slot.images[idx];
  slot.images.splice(idx, 1);

  const removedMap = ensureRemovedPathsMap();
  removedMap[norm] = Math.max(Date.now(), (removed.unlockedAt || 0) + 1);
  pruneTombstonesIfNeeded(removedMap);

  if (slot.images.length === 0) {
    delete albumState.data.slots[presetId];
  } else {
    recomputeSlotAfterImagesChange(slot);
  }

  albumState.data.updatedAt = Date.now();
  writeLocalCache(albumState.data);
  onDataMutatedHook?.();
  if (options.persist !== false) {
    if (options.immediate !== false) void flushPersistAlbumData();
    else schedulePersistAlbumData();
  }
  return true;
}

/**
 * 按图片路径批量同步清理（供柏宝绘删图广播、打开时目录 404 对账、看图 404 自愈共用）。
 * - 默认仅对实际存在于集邮册 slots 中的特典图片写墓碑并落盘，避免柏宝绘删除普通正文/绘台图时误写无关墓碑或触发多余上传；
 * - 显式传入 recordUnknownTombstones: true 时，未入册目标也会记入墓碑。
 */
export function removeStampImagesByPaths(
  rawPaths: Iterable<string>,
  options: { persist?: boolean; immediate?: boolean; recordUnknownTombstones?: boolean } = {},
): number {
  const targetSet = new Set<string>();
  for (const raw of rawPaths) {
    const norm = normalizeImagePath(raw);
    if (norm) targetSet.add(norm);
  }
  if (!targetSet.size) return 0;

  const removedMap = ensureRemovedPathsMap();
  const now = Date.now();
  let removedImages = 0;
  let tombChanged = false;

  for (const [presetId, slot] of Object.entries(albumState.data.slots)) {
    let slotChanged = false;
    const kept: StampImageRecord[] = [];
    for (const img of slot.images) {
      if (targetSet.has(img.path)) {
        removedImages += 1;
        slotChanged = true;
        const ts = Math.max(now, (img.unlockedAt || 0) + 1);
        if (!removedMap[img.path] || ts > removedMap[img.path]) {
          removedMap[img.path] = ts;
          tombChanged = true;
        }
      } else {
        kept.push(img);
      }
    }
    if (!slotChanged) continue;
    if (kept.length === 0) {
      delete albumState.data.slots[presetId];
    } else {
      slot.images = kept;
      recomputeSlotAfterImagesChange(slot);
    }
  }

  if (options.recordUnknownTombstones) {
    for (const norm of targetSet) {
      if (!removedMap[norm]) {
        removedMap[norm] = now;
        tombChanged = true;
      }
    }
  }

  if (removedImages > 0 || tombChanged) {
    pruneTombstonesIfNeeded(removedMap);
    albumState.data.updatedAt = Date.now();
    writeLocalCache(albumState.data);
    onDataMutatedHook?.();
    if (options.persist !== false) {
      if (options.immediate !== false) void flushPersistAlbumData();
      else schedulePersistAlbumData();
    }
  }
  return removedImages;
}

function categoryFallbackLabel(catId: string): string {
  switch (catId) {
    case 'editorial':
      return '画报媒介';
    case 'playful':
      return '趣味日常';
    case 'au':
      return 'AU 变身';
    case 'nsfw':
      return '私密限定';
    default:
      return catId || '典藏旧印';
  }
}

export function resolveCoverForView(slot: StampSlotRecord, character: string | null): StampImageRecord | null {
  if (!slot.images.length) return null;
  if (character) {
    const charImages = slot.images.filter(i => i.character === character);
    if (!charImages.length) return null;
    const preferred = slot.characterCovers[character];
    if (preferred) {
      const hit = charImages.find(i => i.path === preferred);
      if (hit) return hit;
    }
    return charImages[charImages.length - 1];
  }
  const hit = slot.images.find(i => i.path === slot.globalCoverPath);
  return hit ?? slot.images[slot.images.length - 1];
}

function summarizeCharactersForSlot(slot: StampSlotRecord | null): Array<{ name: string; count: number }> {
  if (!slot) return [];
  const counts = new Map<string, number>();
  for (const img of slot.images) {
    counts.set(img.character, (counts.get(img.character) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-Hans-CN'));
}

/**
 * 构建当前视图的完整邮票列表（纯函数口径，兼容 1000+ 词条）。
 * - 已解锁条目始终按 originalTitle 保留原名（词库改名不覆盖正面铭牌）；
 * - 词库里已删除但曾解锁过的条目保留为 archived 典藏旧印；
 * - 角色视角默认只展示该角色已解锁的盲盒，避免 1000 个空框压迫。
 */
export function buildDisplayItems(
  library: PublicBonusLibrarySnapshot | null,
  data: StampAlbumData,
  activeCharacter: string | null,
  showLockedInCharacterView = false,
): DisplayStampItem[] {
  const presets = library?.presets ?? [];
  const presetMap = new Map<string, PublicBonusPreset>();
  for (const p of presets) presetMap.set(p.id, p);

  const items: DisplayStampItem[] = [];
  const handledIds = new Set<string>();

  for (const preset of presets) {
    handledIds.add(preset.id);
    const slot = data.slots[preset.id] ?? null;
    const visibleImages = slot
      ? activeCharacter
        ? slot.images.filter(i => i.character === activeCharacter)
        : slot.images
      : [];
    const unlocked = visibleImages.length > 0;
    if (activeCharacter && !unlocked && !showLockedInCharacterView) continue;

    const coverImg = slot ? resolveCoverForView(slot, activeCharacter) : null;
    // 改名保留原名：已解锁优先展示 originalTitle
    const displayTitle = slot ? slot.originalTitle : preset.name;
    const currentLibraryTitle = slot && slot.originalTitle !== preset.name ? preset.name : null;

    items.push({
      presetId: preset.id,
      displayTitle,
      currentLibraryTitle,
      categoryId: preset.category,
      categoryLabel: preset.categoryLabel,
      unlocked,
      archived: false,
      coverPath: coverImg?.path ?? null,
      visibleImages,
      allImages: slot?.images ?? [],
      triggeredCharacters: summarizeCharactersForSlot(slot),
      isNsfw: isSlotCoverNsfw(coverImg, slot, preset),
      libraryPrompt: preset.prompt,
      firstUnlockedAt: unlocked ? (activeCharacter ? visibleImages[0].unlockedAt : slot!.firstUnlockedAt) : null,
      lastUnlockedAt: unlocked
        ? activeCharacter
          ? visibleImages[visibleImages.length - 1].unlockedAt
          : slot!.lastUnlockedAt
        : null,
    });
  }

  // 绝版/已删词条：只要已解锁就绝不丢失
  for (const slot of Object.values(data.slots)) {
    if (handledIds.has(slot.presetId)) continue;
    const visibleImages = activeCharacter
      ? slot.images.filter(i => i.character === activeCharacter)
      : slot.images;
    if (!visibleImages.length) continue;
    const coverImg = resolveCoverForView(slot, activeCharacter);

    items.push({
      presetId: slot.presetId,
      displayTitle: slot.originalTitle,
      currentLibraryTitle: null,
      categoryId: '__archived__',
      categoryLabel: slot.originalCategoryLabel || '典藏旧印',
      unlocked: true,
      archived: true,
      coverPath: coverImg?.path ?? null,
      visibleImages,
      allImages: slot.images,
      triggeredCharacters: summarizeCharactersForSlot(slot),
      isNsfw: isSlotCoverNsfw(coverImg, slot, null),
      libraryPrompt: '',
      firstUnlockedAt: activeCharacter ? visibleImages[0].unlockedAt : slot.firstUnlockedAt,
      lastUnlockedAt: activeCharacter ? visibleImages[visibleImages.length - 1].unlockedAt : slot.lastUnlockedAt,
    });
  }

  return items;
}

/**
 * 首页排序（与「全部 / 已解锁 / 未解锁」筛选解耦）：
 * - asc：词库正序；
 * - desc：词库倒序；
 * - newest：已解锁按最近入册时间倒序在前，未解锁保持词库正序排在后面；
 * - oldest：已解锁按最早解锁时间正序在前，未解锁保持词库正序排在后面。
 */
export function sortDisplayItems(items: readonly DisplayStampItem[], sortMode: AlbumSortMode): DisplayStampItem[] {
  if (sortMode === 'asc') return [...items];
  if (sortMode === 'desc') return [...items].reverse();

  const indexed = items.map((item, idx) => ({ item, idx }));
  indexed.sort((a, b) => {
    if (a.item.unlocked !== b.item.unlocked) {
      return a.item.unlocked ? -1 : 1;
    }
    if (!a.item.unlocked && !b.item.unlocked) {
      return a.idx - b.idx;
    }
    if (sortMode === 'newest') {
      const ta = a.item.lastUnlockedAt ?? a.item.firstUnlockedAt ?? 0;
      const tb = b.item.lastUnlockedAt ?? b.item.firstUnlockedAt ?? 0;
      return tb - ta || a.idx - b.idx;
    }
    const ta = a.item.firstUnlockedAt ?? a.item.lastUnlockedAt ?? 0;
    const tb = b.item.firstUnlockedAt ?? b.item.lastUnlockedAt ?? 0;
    return ta - tb || a.idx - b.idx;
  });
  return indexed.map(x => x.item);
}

export function buildAlbumBadgeSummary(
  library: PublicBonusLibrarySnapshot | null,
  data: StampAlbumData,
): StampAlbumBadgeSummary {
  const presets = library?.presets ?? [];
  const presetIds = new Set(presets.map(p => p.id));
  let unlockedInLib = 0;
  let totalImages = 0;
  for (const slot of Object.values(data.slots)) {
    totalImages += slot.images.length;
    if (presetIds.has(slot.presetId)) unlockedInLib += 1;
  }
  const totalCount = presets.length || Object.keys(data.slots).length;
  const unlockedCount = presets.length ? unlockedInLib : Object.keys(data.slots).length;
  return { unlockedCount, totalCount, totalImages };
}

export function buildAlbumStats(
  library: PublicBonusLibrarySnapshot | null,
  data: StampAlbumData,
): AlbumStatsSummary {
  const presets = library?.presets ?? [];
  const categories: PublicBonusCategory[] = library?.categories ?? [];
  const presetMap = new Map(presets.map(p => [p.id, p]));

  const catTotals = new Map<string, { name: string; total: number; unlocked: number; isNsfw: boolean }>();
  for (const c of categories) {
    catTotals.set(c.id, { name: c.name, total: 0, unlocked: 0, isNsfw: !!c.isNsfw });
  }

  let unlockedPresets = 0;
  for (const p of presets) {
    const bucket = catTotals.get(p.category) ?? {
      name: p.categoryLabel,
      total: 0,
      unlocked: 0,
      isNsfw: isPresetNsfw(p),
    };
    bucket.total += 1;
    if (data.slots[p.id]?.images.length) {
      bucket.unlocked += 1;
      unlockedPresets += 1;
    }
    catTotals.set(p.category, bucket);
  }

  let archivedUnlocked = 0;
  let totalImages = 0;
  const charMap = new Map<
    string,
    { slots: Set<string>; totalImages: number; lastUnlockedAt: number; coverPath: string | null; coverIsNsfw: boolean }
  >();
  const recentUnlocks: AlbumStatsSummary['recentUnlocks'] = [];

  for (const slot of Object.values(data.slots)) {
    const preset = presetMap.get(slot.presetId) ?? null;
    if (!preset) archivedUnlocked += 1;
    totalImages += slot.images.length;

    for (const img of slot.images) {
      const imgNsfw = isImageRecordNsfw(img, slot, preset);
      recentUnlocks.push({
        presetId: slot.presetId,
        title: slot.originalTitle,
        character: img.character,
        path: img.path,
        unlockedAt: img.unlockedAt,
        isNsfw: imgNsfw,
      });

      let cm = charMap.get(img.character);
      if (!cm) {
        cm = { slots: new Set(), totalImages: 0, lastUnlockedAt: 0, coverPath: null, coverIsNsfw: false };
        charMap.set(img.character, cm);
      }
      cm.slots.add(slot.presetId);
      cm.totalImages += 1;
      if (img.unlockedAt >= cm.lastUnlockedAt) {
        cm.lastUnlockedAt = img.unlockedAt;
        // 优先挑非 NSFW 图做角色统计代表图，全都是 NSFW 才回退
        if (!imgNsfw || !cm.coverPath) {
          cm.coverPath = img.path;
          cm.coverIsNsfw = imgNsfw;
        }
      }
    }
  }

  recentUnlocks.sort((a, b) => b.unlockedAt - a.unlockedAt);

  const categoryStats: CategoryStat[] = [...catTotals.entries()]
    .filter(([, v]) => v.total > 0)
    .map(([id, v]) => ({
      id,
      name: v.name,
      unlocked: v.unlocked,
      total: v.total,
      percent: v.total > 0 ? Math.round((v.unlocked / v.total) * 1000) / 10 : 0,
      isNsfw: v.isNsfw,
    }));

  if (archivedUnlocked > 0) {
    categoryStats.push({
      id: '__archived__',
      name: '典藏旧印（词库外）',
      unlocked: archivedUnlocked,
      total: archivedUnlocked,
      percent: 100,
      isNsfw: false,
      archived: true,
    });
  }

  const characterStats: CharacterStat[] = [...charMap.entries()]
    .map(([name, info]) => ({
      name,
      unlockedSlots: info.slots.size,
      totalImages: info.totalImages,
      lastUnlockedAt: info.lastUnlockedAt,
      coverPath: info.coverPath,
      coverIsNsfw: info.coverIsNsfw,
    }))
    .sort((a, b) => b.unlockedSlots - a.unlockedSlots || b.totalImages - a.totalImages || a.name.localeCompare(b.name, 'zh-Hans-CN'));

  const totalPresets = presets.length;
  const percent = totalPresets > 0 ? Math.round((unlockedPresets / totalPresets) * 1000) / 10 : 0;

  return {
    totalPresets,
    unlockedPresets,
    archivedUnlocked,
    totalUnlockedAll: unlockedPresets + archivedUnlocked,
    totalImages,
    percent,
    characterCount: characterStats.length,
    categories: categoryStats,
    characters: characterStats,
    recentUnlocks: recentUnlocks.slice(0, 6),
  };
}

export function openStampAlbum(options?: { character?: string; presetId?: string; tab?: 'album' | 'stats' }): void {
  refreshCurrentChatCharacter();
  onBeforeOpenHook?.();
  albumState.activeTab = options?.tab ?? 'album';
  albumState.activeCharacter = options?.character?.trim() ? options.character.trim() : null;
  albumState.focusPresetId = options?.presetId?.trim() ? options.presetId.trim() : null;
  albumState.modalOpen = true;
}

export function closeStampAlbum(): void {
  albumState.modalOpen = false;
  albumState.focusPresetId = null;
}

export function resetAlbumStoreForTest(): void {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  persistPromise = null;
  persistDirty = false;
  albumState.hydrated = false;
  albumState.saving = false;
  albumState.bridgeConnected = false;
  albumState.bridgeVersion = '';
  albumState.currentChatCharacter = '';
  albumState.modalOpen = false;
  albumState.activeTab = 'album';
  albumState.activeCharacter = null;
  albumState.focusPresetId = null;
  albumState.library = null;
  albumState.data = emptyAlbumData();
  albumState.prefs = defaultPrefs();
  albumState.toast = null;
}
