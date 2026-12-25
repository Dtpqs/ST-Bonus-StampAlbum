export type AlbumThemeId = 'royal-post' | 'star-journal' | 'obsidian-gold';

export interface BonusTagMeta {
  presetId: string;
  title: string;
  category: string;
  categoryLabel?: string;
  note?: string;
  cast?: string[];
}

export interface PublicBonusCategory {
  id: string;
  name: string;
  builtin: boolean;
  baseCategory: string;
  isNsfw: boolean;
  enabled: boolean;
}

export interface PublicBonusPreset {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  isNsfw: boolean;
  enabled: boolean;
  builtin: boolean;
  prompt: string;
  orientation: 'portrait' | 'landscape' | 'auto';
  restyleOutfit: boolean;
}

export interface PublicBonusLibrarySnapshot {
  bridgeVersion: number;
  edition: string;
  pluginVersion: string;
  revision: number;
  autoCollect: boolean;
  allowNsfwInRandom: boolean;
  categories: PublicBonusCategory[];
  presets: PublicBonusPreset[];
}

export interface PublicBonusChatContext {
  chatId: string | null;
  character: string;
  latestAiFloor: number | null;
}

export interface PublicBonusGeneratedEvent {
  path: string;
  rawPath: string;
  character: string;
  chatId: string | null;
  floor: number;
  swipeId: number;
  bonus: BonusTagMeta;
  prompt: string;
  seed: number | null;
  createdAt: number;
  meta?: Record<string, unknown>;
  autoCollect: boolean;
}

export interface PublicBonusChatEntry {
  path: string;
  rawPath: string;
  character: string;
  chatId: string | null;
  floor: number;
  swipeId: number;
  bonus: BonusTagMeta;
  prompt: string;
  seed: number | null;
  createdAt: number;
  meta?: Record<string, unknown>;
}

export interface PublicBonusImagesDeletedEvent {
  paths: string[];
  deletedAt: number;
}

export interface PublicBonusStudioOpenOptions {
  path: string;
  character?: string;
  prompt?: string;
  seed?: number | null;
}

export interface PublicBonusDeleteFileResult {
  deletedFile: boolean;
  normalizedPath: string;
}

export interface BonusGenerationArtistLike {
  id?: string;
  name?: string;
  prompt?: string;
}

export interface BonusGenerationVibeLike {
  name?: string;
  group?: string;
  strength?: number;
  effectiveStrength?: number;
}

export interface BonusGenerationMetaLike {
  backend?: string;
  model?: string;
  width?: number;
  height?: number;
  positive?: string;
  negative?: string;
  artist?: BonusGenerationArtistLike | null;
  vibes?: BonusGenerationVibeLike[];
  params?: {
    sampler?: string;
    scheduler?: string;
    steps?: number;
    cfg?: number;
    cfgRescale?: number;
    noiseSchedule?: string;
    quality?: string;
    baseModel?: string;
    loras?: string;
  };
}

export interface StampAlbumOpenOptions {
  character?: string;
  presetId?: string;
  tab?: 'album' | 'stats';
}

export interface StampAlbumBadgeSummary {
  unlockedCount: number;
  totalCount: number;
  totalImages?: number;
}

export interface StampAlbumAdapter {
  id: string;
  name: string;
  version?: string;
  open: (options?: StampAlbumOpenOptions) => void;
  onBonusGenerated?: (event: PublicBonusGeneratedEvent) => void;
  onImagesDeleted?: (event: PublicBonusImagesDeletedEvent) => void;
  getBadgeSummary?: () => StampAlbumBadgeSummary | null;
}

export interface STBaiBaiWinterSnowBonusBridge {
  readonly bridgeVersion: number;
  readonly edition: string;
  readonly pluginVersion: string;
  getBonusLibrary(): PublicBonusLibrarySnapshot;
  getCurrentContext(): PublicBonusChatContext;
  getCurrentChatBonusEntries(): PublicBonusChatEntry[];
  registerAlbum(adapter: StampAlbumAdapter): () => void;
  notifyAlbumUpdated(): void;
  subscribeLibraryChange(listener: (snapshot: PublicBonusLibrarySnapshot) => void): () => void;
  subscribeBonusGenerated(listener: (event: PublicBonusGeneratedEvent) => void): () => void;
  subscribeImagesDeleted?: (listener: (event: PublicBonusImagesDeletedEvent) => void) => () => void;
  openBonusDraw(options?: { presetId?: string; floor?: number }): boolean;
  openInStudio?: (options: PublicBonusStudioOpenOptions) => boolean;
  deleteImageFile?: (rawPath: string) => Promise<PublicBonusDeleteFileResult>;
}

export const WINTER_SNOW_BONUS_READY_EVENT = 'st-baibai-winter-snow-bonus:ready';
export const WINTER_SNOW_BONUS_LIBRARY_CHANGED_EVENT = 'st-baibai-winter-snow-bonus:library-changed';
export const WINTER_SNOW_BONUS_GENERATED_EVENT = 'st-baibai-winter-snow-bonus:generated';
export const WINTER_SNOW_BONUS_IMAGES_DELETED_EVENT = 'st-baibai-winter-snow-bonus:images-deleted';

/* —— 集邮册持久化数据结构（独立存 /user/files/bonus_stamp_album_v1.json，零膨胀 settings.json） —— */

export interface StampImageRecord {
  id: string;
  /** 归一化后的静态相对路径（不含前导斜杠，如 user/images/柏宝绘_角色/bbi_xxx.png），绝不存 base64 */
  path: string;
  character: string;
  cast: string[];
  note: string;
  prompt: string;
  seed: number | null;
  floor: number | null;
  chatId: string | null;
  unlockedAt: number;
  /** 生成时使用的画师串名称快照（轻量字段，绝不膨胀索引；正文可按需从侧写读取） */
  artistName?: string;
  /** 单张手动私密覆写：true=强制遮罩，false=强制不遮罩，undefined=按自动规则判定 */
  manualNsfw?: boolean;
}

export interface StampSlotRecord {
  presetId: string;
  /** 初次解锁时的原名称快照——词库改名后正面铭牌依然保留此原名称 */
  originalTitle: string;
  originalCategory: string;
  originalCategoryLabel: string;
  firstUnlockedAt: number;
  lastUnlockedAt: number;
  /** 全局总图鉴视图下的封面图路径 */
  globalCoverPath: string;
  /** 按角色查看时的独立封面映射：{ [characterName]: imagePath } */
  characterCovers: Record<string, string>;
  /** 解锁时分类/词条是否被识别为 NSFW */
  isNsfwSnapshot: boolean;
  /** 该款盲盒下收集到的全部图片（跨角色，按时间正序） */
  images: StampImageRecord[];
}

export interface StampAlbumData {
  v: 1;
  updatedAt: number;
  slots: Record<string, StampSlotRecord>;
  /** 已删除或手动移出的图片路径墓碑（normalizedPath -> deletedAtMs），防止旧缓存/聊天破指针/扫描反复复活 */
  removedPaths?: Record<string, number>;
}

export type AlbumLayoutMode = 'grid9' | 'grid24';
export type AlbumSortMode = 'asc' | 'desc' | 'newest' | 'oldest';

/** 极小偏好配置（存酒馆 extension_settings，仅几百字节） */
export interface AlbumPrefs {
  theme: AlbumThemeId;
  /** 书页布局模式：grid9 = 手机9宫格(桌面12格)；grid24 = 图库紧凑模式(一页24张) */
  layoutMode: AlbumLayoutMode;
  /** 首页排序方式：asc=词库正序，desc=词库倒序，newest=最新入册优先，oldest=最早入册优先 */
  sortMode: AlbumSortMode;
  /** 私密遮罩总开关（默认开启，自动按 NSFW 分类 + 词条关键词打码） */
  privacyMask: boolean;
  /** 解锁新邮票时弹出角落轻通知 */
  showUnlockToast: boolean;
  /** 角色专属册视角是否默认也显示未解锁空槽（默认 false，避免 1000+ 词条压迫） */
  showLockedInCharacterView: boolean;
  /** 角色专属主题覆盖（可选给不同角色绑定不同册子风格） */
  characterThemes: Record<string, AlbumThemeId>;
}

/** 渲染视图中的一枚邮票（将本机词库词条与已解锁记录对齐后的派生展示对象） */
export interface DisplayStampItem {
  presetId: string;
  /** 正面铭牌展示名：已解锁优先保留 originalTitle；未解锁显示本机词库名 */
  displayTitle: string;
  /** 若本机词库中该词条改了名，记录当前词库名用于背面详情对照 */
  currentLibraryTitle: string | null;
  categoryId: string;
  categoryLabel: string;
  unlocked: boolean;
  /** 已解锁但本机词库中已移除（绝版典藏） */
  archived: boolean;
  /** 在当前视角（总图鉴 或 指定角色）下实际显示的封面路径 */
  coverPath: string | null;
  /** 当前视角下可见的图片列表 */
  visibleImages: StampImageRecord[];
  /** 全局全部图片列表（总图鉴视角 == visibleImages） */
  allImages: StampImageRecord[];
  /** 该盲盒下触发过的角色及各自张数 */
  triggeredCharacters: Array<{ name: string; count: number }>;
  /** 当前封面或词条是否命中私密遮罩 */
  isNsfw: boolean;
  /** 词库原生提示词（未解锁也可参考/识别 NSFW） */
  libraryPrompt: string;
  firstUnlockedAt: number | null;
  lastUnlockedAt: number | null;
}
