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

export interface CollectBonusInput {
  path: string;
  character: string;
  bonus: BonusTagMeta;
  prompt: string;
  seed: number | null;
  floor: number | null;
  chatId: string | null;
  unlockedAt: number;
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

export function loadPrefsFromST(): void {
  const ctx = getSTContext();
  const raw = ctx?.extensionSettings?.[PREFS_SETTINGS_KEY] as Partial<AlbumPrefs> | undefined;
  const base = defaultPrefs();
  if (raw && typeof raw === 'object') {
    if (isValidTheme(raw.theme)) base.theme = raw.theme;
    if (isValidLayoutMode(raw.layoutMode)) base.layoutMode = raw.layoutMode;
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
    ...(typeof r.manualNsfw === 'boolean' ? { manualNsfw: r.manualNsfw } : {}),
  };
}

export function sanitizeAlbumData(raw: unknown): StampAlbumData {
  if (!raw || typeof raw !== 'object') return emptyAlbumData();
  const obj = raw as Partial<StampAlbumData>;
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
            ? s.firstUnlockedAt
            : images[0].unlockedAt,
        lastUnlockedAt:
          typeof s.lastUnlockedAt === 'number' && s.lastUnlockedAt > 0
            ? s.lastUnlockedAt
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
  };
}

/** 合并两份索引（用于服务端文件与 localStorage 镜像无损合并） */
export function mergeAlbumData(primary: StampAlbumData, secondary: StampAlbumData): StampAlbumData {
  const out = sanitizeAlbumData(primary);
  const sec = sanitizeAlbumData(secondary);
  for (const [key, secSlot] of Object.entries(sec.slots)) {
    const existing = out.slots[key];
    if (!existing) {
      out.slots[key] = secSlot;
      continue;
    }
    const existingPaths = new Set(existing.images.map(i => i.path));
    for (const img of secSlot.images) {
      if (!existingPaths.has(img.path)) {
        existing.images.push(img);
        existingPaths.add(img.path);
      }
    }
    existing.images.sort((a, b) => a.unlockedAt - b.unlockedAt);
    existing.firstUnlockedAt = Math.min(existing.firstUnlockedAt || Infinity, secSlot.firstUnlockedAt || Infinity);
    if (!Number.isFinite(existing.firstUnlockedAt)) existing.firstUnlockedAt = 0;
    existing.lastUnlockedAt = Math.max(existing.lastUnlockedAt, secSlot.lastUnlockedAt);
    for (const [ch, p] of Object.entries(secSlot.characterCovers)) {
      if (!existing.characterCovers[ch] && existingPaths.has(p)) {
        existing.characterCovers[ch] = p;
      }
    }
  }
  out.updatedAt = Math.max(out.updatedAt, sec.updatedAt);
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

  if (remote && local) {
    // 谁更新时间更晚谁做主（保留最新封面选择），再把另一侧独有的图片补并进来
    albumState.data = remote.updatedAt >= local.updatedAt ? mergeAlbumData(remote, local) : mergeAlbumData(local, remote);
  } else if (remote) {
    albumState.data = remote;
  } else if (local) {
    albumState.data = local;
  } else {
    albumState.data = emptyAlbumData();
  }
  writeLocalCache(albumState.data);
  albumState.hydrated = true;
  onDataMutatedHook?.();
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

export async function flushPersistAlbumData(): Promise<boolean> {
  albumState.saving = true;
  try {
    writeLocalCache(albumState.data);
    return await uploadUserFileJson(ALBUM_DATA_FILENAME, albumState.data);
  } finally {
    albumState.saving = false;
  }
}

export function collectBonusEntry(
  input: CollectBonusInput,
  options: { persist?: boolean; notifyToast?: boolean } = {},
): CollectBonusResult {
  const path = normalizeImagePath(input.path);
  const slotKey = resolveSlotKey(input.bonus);
  const character = input.character.trim() || '未命名角色';
  const title = (input.bonus.title || '').trim() || slotKey;

  if (!path) {
    return { added: false, isNewSlot: false, slotKey, title, character, path: '' };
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

  if (slot.images.some(img => img.path === path)) {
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
    unlockedAt: input.unlockedAt || Date.now(),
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

/** 删除单张已失效或不需要的图片链路（若全删空则撤销该槽位解锁态） */
export function removeStampImage(presetId: string, imagePath: string): boolean {
  const slot = albumState.data.slots[presetId];
  const norm = normalizeImagePath(imagePath);
  if (!slot) return false;
  const idx = slot.images.findIndex(i => i.path === norm);
  if (idx < 0) return false;
  const removed = slot.images[idx];
  slot.images.splice(idx, 1);

  if (slot.images.length === 0) {
    delete albumState.data.slots[presetId];
    schedulePersistAlbumData();
    return true;
  }

  if (slot.globalCoverPath === norm) {
    slot.globalCoverPath = slot.images[slot.images.length - 1].path;
  }
  if (slot.characterCovers[removed.character] === norm) {
    const nextForChar = [...slot.images].reverse().find(i => i.character === removed.character);
    if (nextForChar) slot.characterCovers[removed.character] = nextForChar.path;
    else delete slot.characterCovers[removed.character];
  }
  slot.firstUnlockedAt = slot.images[0].unlockedAt;
  slot.lastUnlockedAt = slot.images[slot.images.length - 1].unlockedAt;
  schedulePersistAlbumData();
  return true;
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
