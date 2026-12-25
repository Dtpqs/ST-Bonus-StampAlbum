<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import BsaIcon from '@/components/BsaIcon.vue';
import {
  exportCharacterArtbookHtml,
  type ArtbookEntryInput,
  type ArtbookStyleId,
} from '@/core/artbookExport';
import { isImageRecordNsfw } from '@/core/nsfw';
import {
  exportStampProgressPoster,
  getPosterPalette,
  resolvePosterHeadings,
  type PosterPickItem,
  type PosterSlotCount,
} from '@/core/posterExport';
import { detectCharacterEarliestDateInfo, toImageSrc } from '@/st/stApi';
import {
  albumState,
  exportAlbumBackupJson,
  importAlbumBackupJson,
  type AlbumStatsSummary,
} from '@/store/albumStore';
import type { AlbumThemeId, DisplayStampItem } from '@/types/bridge';

const props = defineProps<{
  stats: AlbumStatsSummary;
  allGlobalItems: DisplayStampItem[];
  currentViewItems: DisplayStampItem[];
  theme: AlbumThemeId;
  activeCharacter: string | null;
  privacyMask: boolean;
}>();

const emit = defineEmits<{
  (e: 'select-character', character: string): void;
  (e: 'open-preset', presetId: string): void;
  (e: 'back-to-album'): void;
}>();

/* ==================== 统计指标（隐藏为 0 的绝版提示） ==================== */
const normalCategories = computed(() => props.stats.categories.filter(c => !c.archived));
const unlockedCategoryCount = computed(() => normalCategories.value.filter(c => c.unlocked > 0).length);

const ringDashOffset = computed(() => {
  const c = 2 * Math.PI * 54;
  return c - (c * Math.min(100, props.stats.percent)) / 100;
});

/* ==================== 纪念海报工坊（可在线实时预览 + 拣选展示图 + 6/9/12 版式） ==================== */
const posterScope = ref<string>(props.activeCharacter || '__global__');
const posterTheme = ref<AlbumThemeId>(props.theme);
const posterSlotCount = ref<PosterSlotCount>(9);
const posterTitle = ref('');
const posterSubtitle = ref('');
const posterPickerOpen = ref(false);
const posterPickerChar = ref<string>('all');
const posterPickerCat = ref<string>('all');
const posterPickerQuery = ref('');
const posterPickedPaths = ref<string[]>([]);
const posterExporting = ref(false);

watch(
  () => props.theme,
  t => {
    posterTheme.value = t;
  },
);

watch(
  () => props.activeCharacter,
  ch => {
    if (ch) posterScope.value = ch;
  },
);

/** 供海报拣选的候选图片池（展开到每张已收录画片，方便在同款多图里也能挑最美的一张） */
const posterCandidates = computed<PosterPickItem[]>(() => {
  const scopeChar = posterScope.value === '__global__' ? null : posterScope.value;
  const libMap = new Map((albumState.library?.presets ?? []).map(p => [p.id, p]));
  const list: PosterPickItem[] = [];
  for (const slot of Object.values(albumState.data.slots)) {
    const preset = libMap.get(slot.presetId) ?? null;
    const catLabel = preset?.categoryLabel || slot.originalCategoryLabel || '特典';
    for (const img of slot.images) {
      if (scopeChar && img.character !== scopeChar) continue;
      const nsfw = isImageRecordNsfw(img, slot, preset);
      if (props.privacyMask && nsfw) continue;
      list.push({
        path: img.path,
        title: slot.originalTitle,
        character: img.character,
        categoryLabel: catLabel,
        isNsfw: nsfw,
      });
    }
  }
  return list.reverse();
});

const posterPickerCharacters = computed(() => {
  const set = new Set<string>();
  for (const item of posterCandidates.value) set.add(item.character);
  return [...set].sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'));
});

const posterPickerCategories = computed(() => {
  const set = new Set<string>();
  for (const item of posterCandidates.value) {
    if (item.categoryLabel) set.add(item.categoryLabel);
  }
  return [...set];
});

const filteredPosterCandidates = computed(() => {
  const q = posterPickerQuery.value.trim().toLowerCase();
  const ch = posterPickerChar.value;
  const cat = posterPickerCat.value;
  return posterCandidates.value.filter(item => {
    if (ch !== 'all' && item.character !== ch) return false;
    if (cat !== 'all' && item.categoryLabel !== cat) return false;
    if (q && !`${item.title} ${item.character} ${item.categoryLabel ?? ''}`.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
});

const selectedPosterItems = computed<PosterPickItem[]>(() => {
  const map = new Map(posterCandidates.value.map(i => [i.path, i]));
  const picked = posterPickedPaths.value.map(p => map.get(p)).filter((x): x is PosterPickItem => !!x);
  if (picked.length > 0) return picked.slice(0, posterSlotCount.value);
  return posterCandidates.value.slice(0, posterSlotCount.value);
});

const posterScopeCharStats = computed(() => {
  if (posterScope.value === '__global__') return null;
  return props.stats.characters.find(c => c.name === posterScope.value) ?? null;
});

function togglePosterPick(path: string): void {
  const idx = posterPickedPaths.value.indexOf(path);
  if (idx >= 0) {
    posterPickedPaths.value.splice(idx, 1);
    return;
  }
  if (posterPickedPaths.value.length >= posterSlotCount.value) {
    toastr?.info?.(`当前版式最多展示 ${posterSlotCount.value} 幅，请先取消一张或切换更大版式`, '海报工坊');
    return;
  }
  posterPickedPaths.value.push(path);
}

function clearPosterPick(): void {
  posterPickedPaths.value = [];
}

/** 0ms 实时缩略预览海报数据（纯 DOM + 复用浏览器图片缓存，不重下原图；导出时走印刷级原图 Canvas） */
const posterPreviewData = computed(() => {
  const scopeChar = posterScope.value === '__global__' ? null : posterScope.value;
  const pal = getPosterPalette(posterTheme.value);
  const { kickerLine, mainTitleLine } = resolvePosterHeadings(
    posterTheme.value,
    scopeChar,
    posterTitle.value,
    posterSubtitle.value,
  );
  const now = new Date();
  const dateText = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;

  const denom = props.stats.totalPresets || 1;
  const displayUnlocked = scopeChar
    ? (posterScopeCharStats.value?.unlockedSlots ?? selectedPosterItems.value.length)
    : props.stats.unlockedPresets;
  const percent = Math.min(100, Math.round((displayUnlocked / denom) * 1000) / 10);
  const ringCircumference = 2 * Math.PI * 16;
  const ringDashOffset = ringCircumference - (ringCircumference * percent) / 100;

  const kpis = scopeChar
    ? [
        { label: '已解锁款式', val: `${posterScopeCharStats.value?.unlockedSlots ?? 0} 款` },
        { label: '收录画片', val: `${posterScopeCharStats.value?.totalImages ?? 0} 张` },
        { label: '盲盒词库池', val: `${props.stats.totalPresets} 款` },
        { label: '甄选展示', val: `${Math.min(posterSlotCount.value, selectedPosterItems.value.length)}/${posterSlotCount.value}` },
      ]
    : [
        { label: '全图鉴解锁', val: `${props.stats.unlockedPresets}/${props.stats.totalPresets}` },
        { label: '累计画片', val: `${props.stats.totalImages} 张` },
        { label: '解锁角色', val: `${props.stats.characterCount} 位` },
        { label: '点亮分类', val: `${unlockedCategoryCount.value}/${normalCategories.value.length}` },
      ];

  const cols = posterSlotCount.value === 12 ? 4 : 3;
  const rows = posterSlotCount.value === 6 ? 2 : 3;
  const slots: Array<PosterPickItem | null> = [];
  for (let i = 0; i < posterSlotCount.value; i++) {
    slots.push(selectedPosterItems.value[i] ?? null);
  }

  return {
    pal,
    kickerLine,
    mainTitleLine,
    dateText,
    percent,
    ringCircumference,
    ringDashOffset,
    scopeLabel: scopeChar ? '角色占比' : '全图鉴进度',
    kpis,
    cols,
    rows,
    slots,
  };
});

watch(posterScope, () => {
  posterPickedPaths.value = [];
  posterPickerChar.value = 'all';
  posterPickerCat.value = 'all';
  posterPickerQuery.value = '';
});

async function handleExportPoster(): Promise<void> {
  if (posterExporting.value) return;
  posterExporting.value = true;
  try {
    const scopeChar = posterScope.value === '__global__' ? null : posterScope.value;
    const ok = await exportStampProgressPoster({
      theme: posterTheme.value,
      stats: props.stats,
      character: scopeChar,
      characterUnlockedSlots: posterScopeCharStats.value?.unlockedSlots,
      characterTotalImages: posterScopeCharStats.value?.totalImages,
      slotCount: posterSlotCount.value,
      pickedItems: selectedPosterItems.value,
      customTitle: posterTitle.value,
      customSubtitle: posterSubtitle.value,
      privacyMask: props.privacyMask,
    });
    if (ok) toastr?.success?.('高清集邮海报已导出保存', '特典集邮册');
    else toastr?.warning?.('海报导出失败，请稍后重试', '特典集邮册');
  } finally {
    posterExporting.value = false;
  }
}

/* ==================== 按角色导出交互式精装盲盒画集（单文件 HTML） ==================== */
const artbookChar = ref<string>(props.activeCharacter || props.stats.characters[0]?.name || '');
const artbookStyle = ref<ArtbookStyleId>(
  props.theme === 'star-journal' ? 'celestial' : props.theme === 'obsidian-gold' ? 'cinema' : 'monograph',
);
const artbookTitle = ref('');
const artbookPreface = ref('');
const artbookStartDate = ref('');
const artbookDateSource = ref('');
const artbookDetectingDate = ref(false);
const artbookIncludeNsfw = ref(false);
const artbookExcludedPaths = ref<Set<string>>(new Set());
const artbookCoverPath = ref('');
const artbookPickerOpen = ref(false);
const artbookPickerCat = ref<string>('all');
const artbookPickerQuery = ref('');
const artbookExporting = ref(false);
const artbookProgress = ref('');

watch(
  () => props.stats.characters,
  chars => {
    if (!chars.length) {
      artbookChar.value = '';
      return;
    }
    if (!artbookChar.value || !chars.some(c => c.name === artbookChar.value)) {
      artbookChar.value = chars[0].name;
    }
  },
  { immediate: true },
);

function toDateInputValue(ts: number | null): string {
  if (!ts) return '';
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

async function detectArtbookStartDateFor(character: string): Promise<void> {
  if (!character) {
    artbookStartDate.value = '';
    artbookDateSource.value = '';
    return;
  }
  artbookDetectingDate.value = true;
  artbookDateSource.value = '';
  try {
    const fallbackTs = artbookCandidates.value.map(c => c.unlockedAt);
    const info = await detectCharacterEarliestDateInfo(character, fallbackTs);
    if (artbookChar.value === character) {
      artbookStartDate.value = toDateInputValue(info.timestamp);
      artbookDateSource.value = info.sourceLabel;
    }
  } finally {
    if (artbookChar.value === character) artbookDetectingDate.value = false;
  }
}

watch(
  artbookChar,
  ch => {
    artbookExcludedPaths.value = new Set();
    artbookCoverPath.value = '';
    artbookPickerCat.value = 'all';
    artbookPickerQuery.value = '';
    void detectArtbookStartDateFor(ch);
  },
  { immediate: true },
);

const artbookCandidates = computed<Array<ArtbookEntryInput & { isNsfw: boolean }>>(() => {
  if (!artbookChar.value) return [];
  const libMap = new Map((albumState.library?.presets ?? []).map(p => [p.id, p]));
  const out: Array<ArtbookEntryInput & { isNsfw: boolean }> = [];
  for (const slot of Object.values(albumState.data.slots)) {
    const preset = libMap.get(slot.presetId) ?? null;
    for (const img of slot.images) {
      if (img.character !== artbookChar.value) continue;
      const isNsfw = isImageRecordNsfw(img, slot, preset);
      if (isNsfw && !artbookIncludeNsfw.value) continue;
      out.push({
        title: slot.originalTitle,
        categoryLabel: preset?.categoryLabel || slot.originalCategoryLabel || '特典',
        path: img.path,
        note: img.note,
        cast: img.cast,
        unlockedAt: img.unlockedAt,
        isNsfw,
      });
    }
  }
  out.sort((a, b) => a.unlockedAt - b.unlockedAt);
  return out;
});

const artbookSelectedEntries = computed(() =>
  artbookCandidates.value.filter(item => !artbookExcludedPaths.value.has(item.path)),
);

/** 有效画集封面路径：若原自选封面已被删除或取消勾选，自动回退为当前入选第一张 */
const effectiveArtbookCoverPath = computed(() => {
  const list = artbookSelectedEntries.value;
  if (!list.length) return '';
  if (artbookCoverPath.value && list.some(item => item.path === artbookCoverPath.value)) {
    return artbookCoverPath.value;
  }
  return list[0].path;
});

const artbookPickerCategories = computed(() => {
  const set = new Set<string>();
  for (const item of artbookCandidates.value) set.add(item.categoryLabel);
  return [...set];
});

const filteredArtbookCandidates = computed(() => {
  const q = artbookPickerQuery.value.trim().toLowerCase();
  const cat = artbookPickerCat.value;
  return artbookCandidates.value.filter(item => {
    if (cat !== 'all' && item.categoryLabel !== cat) return false;
    if (q && !`${item.title} ${item.categoryLabel} ${item.note}`.toLowerCase().includes(q)) return false;
    return true;
  });
});

function toggleArtbookItem(path: string): void {
  const next = new Set(artbookExcludedPaths.value);
  if (next.has(path)) next.delete(path);
  else next.add(path);
  artbookExcludedPaths.value = next;
}

function selectAllFilteredArtbook(): void {
  const next = new Set(artbookExcludedPaths.value);
  for (const item of filteredArtbookCandidates.value) next.delete(item.path);
  artbookExcludedPaths.value = next;
}

function clearFilteredArtbook(): void {
  const next = new Set(artbookExcludedPaths.value);
  for (const item of filteredArtbookCandidates.value) next.add(item.path);
  artbookExcludedPaths.value = next;
}

/* ==================== 集邮册索引备份（导出 / 导入 JSON，完整保留封面/遮罩/原名/墓碑） ==================== */
const backupFileInput = ref<HTMLInputElement | null>(null);

function handleExportBackupJson(): void {
  const json = exportAlbumBackupJson();
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const now = new Date();
  const tag = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = `特典集邮册索引备份_${tag}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toastr?.success?.('已导出集邮册索引备份 JSON', '特典集邮册');
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1800);
  }
}

function triggerImportBackupJson(): void {
  backupFileInput.value?.click();
}

async function handleImportBackupFile(e: Event): Promise<void> {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const res = importAlbumBackupJson(text);
    if (res.ok) {
      toastr?.success?.(
        `备份导入成功！已合并保留 ${res.slotsCount} 款特典 · ${res.imagesCount} 张画片及封面/遮罩设置`,
        '特典集邮册',
      );
    } else {
      toastr?.warning?.(res.error || '导入备份失败', '特典集邮册');
    }
  } catch {
    toastr?.warning?.('读取备份文件失败，请确认文件未损坏', '特典集邮册');
  }
}

async function handleExportArtbook(): Promise<void> {
  if (artbookExporting.value || !artbookChar.value || !artbookSelectedEntries.value.length) return;
  artbookExporting.value = true;
  artbookProgress.value = '准备中…';
  try {
    let customStartTs: number | null = null;
    if (artbookStartDate.value) {
      const [y, m, d] = artbookStartDate.value.split('-').map(Number);
      if (y && m && d) customStartTs = new Date(y, m - 1, d).getTime();
    }
    const ok = await exportCharacterArtbookHtml({
      character: artbookChar.value,
      bookTitle: artbookTitle.value.trim() || `${artbookChar.value} · 特典画集`,
      preface: artbookPreface.value.trim(),
      style: artbookStyle.value,
      coverPath: effectiveArtbookCoverPath.value || artbookSelectedEntries.value[0].path,
      entries: artbookSelectedEntries.value,
      startTimestamp: customStartTs,
      onProgress: (done, total) => {
        artbookProgress.value = `正在装帧画片 ${done} / ${total}…`;
      },
    });
    if (ok) {
      toastr?.success?.(`「${artbookChar.value}」专属交互式精装画集 HTML 已导出！双击即可离线翻阅`, '特典集邮册');
    } else {
      toastr?.warning?.('画集导出失败，请检查所选图片是否可访问', '特典集邮册');
    }
  } finally {
    artbookExporting.value = false;
    artbookProgress.value = '';
  }
}

function formatDate(ts: number): string {
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}
</script>

<template>
  <section class="bsa-stats bsa-scroll">
    <!-- 1. 顶部核心进度总览（彻底移除 0 款绝版卡） -->
    <div class="bsa-stats-hero">
      <div class="bsa-stats-ring-wrap">
        <svg class="bsa-stats-ring" viewBox="0 0 132 132" aria-hidden="true">
          <circle class="bsa-ring-bg" cx="66" cy="66" r="54" />
          <circle
            class="bsa-ring-fg"
            cx="66"
            cy="66"
            r="54"
            :stroke-dasharray="2 * Math.PI * 54"
            :stroke-dashoffset="ringDashOffset"
          />
        </svg>
        <div class="bsa-ring-center">
          <strong class="bsa-ring-pct">{{ stats.percent }}%</strong>
          <span class="bsa-ring-sub">总图鉴进度</span>
        </div>
      </div>

      <div class="bsa-stats-kpis">
        <div class="bsa-kpi">
          <span class="bsa-kpi-label">全图鉴已解锁</span>
          <strong class="bsa-kpi-val">{{ stats.unlockedPresets }} <small>/ {{ stats.totalPresets }}</small></strong>
        </div>
        <div class="bsa-kpi">
          <span class="bsa-kpi-label">累计收录画片</span>
          <strong class="bsa-kpi-val">{{ stats.totalImages }} <small>张</small></strong>
        </div>
        <div class="bsa-kpi">
          <span class="bsa-kpi-label">触发过角色数</span>
          <strong class="bsa-kpi-val">{{ stats.characterCount }} <small>位</small></strong>
        </div>
        <div class="bsa-kpi">
          <span class="bsa-kpi-label">已点亮分类</span>
          <strong class="bsa-kpi-val">{{ unlockedCategoryCount }} <small>/ {{ normalCategories.length }}</small></strong>
        </div>
      </div>
    </div>

    <!-- 2. 纪念海报工坊（在线实时预览 + 拣选展示图 + 6/9/12 版式切换） -->
    <div class="bsa-stats-panel bsa-studio-panel">
      <div class="bsa-studio-head">
        <div>
          <h4 class="bsa-panel-title">
            <BsaIcon name="image" :size="15" />
            <span>纪念海报工坊（实时预览 · 自由拣选展示图）</span>
          </h4>
          <p class="bsa-studio-sub">挑你最爱的特典拼成高清纪念海报，所见即所得。</p>
        </div>
      </div>

      <div class="bsa-studio-grid">
        <!-- 左侧 0ms 轻量缩略实时预览画框（复用原生缓存，导出时再按超清原图合成） -->
        <div class="bsa-preview-stage">
          <div
            class="bsa-preview-frame bsa-poster-live"
            :class="`is-${posterTheme}`"
            :style="{
              '--p-bg-top': posterPreviewData.pal.bgTop,
              '--p-bg-bottom': posterPreviewData.pal.bgBottom,
              '--p-frame': posterPreviewData.pal.frame,
              '--p-paper': posterPreviewData.pal.paper,
              '--p-ink': posterPreviewData.pal.ink,
              '--p-muted': posterPreviewData.pal.muted,
              '--p-accent': posterPreviewData.pal.accent,
              '--p-track': posterPreviewData.pal.barTrack,
              '--p-card': posterPreviewData.pal.cardBg,
            }"
          >
            <div class="bsa-pl-outer-border">
              <div class="bsa-pl-sheet">
                <div class="bsa-pl-kicker">{{ posterPreviewData.kickerLine }}</div>
                <div class="bsa-pl-title">{{ posterPreviewData.mainTitleLine }}</div>
                <div class="bsa-pl-date">RECORDED ON {{ posterPreviewData.dateText }}</div>
                <div class="bsa-pl-rule"></div>

                <div class="bsa-pl-summary">
                  <div class="bsa-pl-ring-wrap">
                    <svg class="bsa-pl-ring" viewBox="0 0 40 40" aria-hidden="true">
                      <circle class="bsa-pl-ring-bg" cx="20" cy="20" r="16" />
                      <circle
                        class="bsa-pl-ring-fg"
                        cx="20"
                        cy="20"
                        r="16"
                        :stroke-dasharray="posterPreviewData.ringCircumference"
                        :stroke-dashoffset="posterPreviewData.ringDashOffset"
                      />
                    </svg>
                    <div class="bsa-pl-ring-num">
                      <strong>{{ posterPreviewData.percent }}%</strong>
                      <span>{{ posterPreviewData.scopeLabel }}</span>
                    </div>
                  </div>
                  <div class="bsa-pl-kpis">
                    <div v-for="k in posterPreviewData.kpis" :key="k.label" class="bsa-pl-kpi">
                      <span>{{ k.label }}</span>
                      <strong>{{ k.val }}</strong>
                    </div>
                  </div>
                </div>

                <div class="bsa-pl-wall-head">
                  甄选特典邮票墙 · {{ posterPreviewData.cols }}×{{ posterPreviewData.rows }}（{{ posterSlotCount }} 幅）
                </div>

                <div
                  class="bsa-pl-grid"
                  :style="{ gridTemplateColumns: `repeat(${posterPreviewData.cols}, minmax(0, 1fr))` }"
                >
                  <div
                    v-for="(item, idx) in posterPreviewData.slots"
                    :key="item ? `${item.path}-${idx}` : `empty-${idx}`"
                    class="bsa-pl-card"
                  >
                    <template v-if="item">
                      <div class="bsa-pl-thumb">
                        <img
                          :src="toImageSrc(item.path)"
                          :alt="item.title"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div class="bsa-pl-cap">{{ item.title }}</div>
                      <div class="bsa-pl-char">{{ item.character }}</div>
                    </template>
                    <div v-else class="bsa-pl-empty">虚位以待</div>
                  </div>
                </div>

                <div class="bsa-pl-foot">BONUS STAMP ALBUM · {{ posterPreviewData.dateText }}</div>
              </div>
            </div>
          </div>
          <p class="bsa-preview-hint">预览为轻量缩略视图 · 导出时按超清原图品质合成 PNG</p>
        </div>

        <!-- 右侧配置 & 拣选控制区 -->
        <div class="bsa-studio-controls">
          <div class="bsa-form-row">
            <label class="bsa-form-label">内容范围</label>
            <select v-model="posterScope" class="bsa-input">
              <option value="__global__">全局盲盒总图鉴</option>
              <option v-for="ch in stats.characters" :key="ch.name" :value="ch.name">
                角色专属：{{ ch.name }}（{{ ch.totalImages }} 张）
              </option>
            </select>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">海报装帧</label>
            <div class="bsa-chip-row">
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterTheme === 'royal-post' }"
                @click="posterTheme = 'royal-post'"
              >
                皇家邮政
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterTheme === 'star-journal' }"
                @click="posterTheme = 'star-journal'"
              >
                星砂手账
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterTheme === 'obsidian-gold' }"
                @click="posterTheme = 'obsidian-gold'"
              >
                黑金典藏
              </button>
            </div>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">展示数量</label>
            <div class="bsa-chip-row">
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterSlotCount === 6 }"
                @click="posterSlotCount = 6"
              >
                6 幅（3×2）
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterSlotCount === 9 }"
                @click="posterSlotCount = 9"
              >
                9 幅（3×3）
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': posterSlotCount === 12 }"
                @click="posterSlotCount = 12"
              >
                12 幅（4×3）
              </button>
            </div>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">主标题与款式副标题（日期自动保留）</label>
            <div class="bsa-dual-inputs">
              <input
                v-model="posterTitle"
                type="text"
                class="bsa-input"
                placeholder="主标题（显示为「集邮档案 · 你的内容」）"
              />
              <input
                v-model="posterSubtitle"
                type="text"
                class="bsa-input"
                placeholder="副标题（留空用款式名，填写则保留英文名）"
              />
            </div>
          </div>

          <div class="bsa-studio-actions">
            <button
              type="button"
              class="bsa-export-btn"
              @click="posterPickerOpen = !posterPickerOpen"
            >
              <BsaIcon name="sparkles" :size="14" />
              <span>
                {{ posterPickerOpen ? '收起挑图面板' : `拣选展示图（已选 ${posterPickedPaths.length || '自动'}/${posterSlotCount}）` }}
              </span>
            </button>

            <button
              type="button"
              class="bsa-export-btn bsa-export-btn--primary"
              :disabled="posterExporting"
              @click="handleExportPoster"
            >
              <BsaIcon name="download" :size="15" />
              <span>{{ posterExporting ? '导出高清中…' : '保存高清 PNG 海报' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 展开的可视化拣选展示图抽屉（带角色/分类筛选与搜索框） -->
      <div v-if="posterPickerOpen" class="bsa-picker-drawer">
        <div class="bsa-picker-head">
          <span>点选想要登上纪念海报的特典（按点选顺序排版，不选则默认展示最新 {{ posterSlotCount }} 幅）</span>
          <button v-if="posterPickedPaths.length" type="button" class="bsa-link-btn" @click="clearPosterPick">
            重置自动精选
          </button>
        </div>

        <div class="bsa-picker-filters">
          <select
            v-if="posterScope === '__global__' && posterPickerCharacters.length > 1"
            v-model="posterPickerChar"
            class="bsa-input bsa-picker-select"
            aria-label="按角色筛选挑图"
          >
            <option value="all">全部角色</option>
            <option v-for="ch in posterPickerCharacters" :key="ch" :value="ch">{{ ch }}</option>
          </select>

          <select
            v-if="posterPickerCategories.length > 1"
            v-model="posterPickerCat"
            class="bsa-input bsa-picker-select"
            aria-label="按分类筛选挑图"
          >
            <option value="all">全部分类</option>
            <option v-for="cat in posterPickerCategories" :key="cat" :value="cat">{{ cat }}</option>
          </select>

          <input
            v-model="posterPickerQuery"
            type="search"
            class="bsa-input bsa-picker-search"
            placeholder="搜索特典名称、角色或分类…"
          />
        </div>

        <div v-if="filteredPosterCandidates.length" class="bsa-picker-grid bsa-scroll">
          <button
            v-for="item in filteredPosterCandidates"
            :key="item.path"
            type="button"
            class="bsa-pick-tile"
            :class="{ 'is-picked': posterPickedPaths.includes(item.path) }"
            @click="togglePosterPick(item.path)"
          >
            <img :src="toImageSrc(item.path)" :alt="item.title" loading="lazy" />
            <span v-if="posterPickedPaths.includes(item.path)" class="bsa-pick-order">
              {{ posterPickedPaths.indexOf(item.path) + 1 }}
            </span>
            <span class="bsa-pick-cap">{{ item.title }}</span>
          </button>
        </div>
        <p v-else class="bsa-empty-tip">当前筛选条件下暂无可展示的特典图。</p>
      </div>
    </div>

    <!-- 3. 按角色导出交互式精装盲盒画集（单文件 HTML） -->
    <div class="bsa-stats-panel bsa-artbook-panel">
      <div class="bsa-studio-head">
        <div>
          <h4 class="bsa-panel-title">
            <BsaIcon name="book-open" :size="15" />
            <span>按角色导出盲盒精装画集（单文件交互翻页 HTML）</span>
          </h4>
          <p class="bsa-studio-sub">
            含硬壳封面、可掀开的半透明硫酸纸扉页、对开盲盒展页与题记；手机电脑离线双击直接翻阅，平时零占酒馆内存。
          </p>
        </div>
      </div>

      <div v-if="stats.characters.length" class="bsa-artbook-body">
        <div class="bsa-artbook-fields">
          <div class="bsa-form-row">
            <label class="bsa-form-label">选择角色</label>
            <select v-model="artbookChar" class="bsa-input">
              <option v-for="ch in stats.characters" :key="ch.name" :value="ch.name">
                {{ ch.name }}（已解锁 {{ ch.unlockedSlots }} 款 · {{ ch.totalImages }} 张）
              </option>
            </select>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">画集装帧风</label>
            <div class="bsa-chip-row">
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': artbookStyle === 'monograph' }"
                @click="artbookStyle = 'monograph'"
              >
                欧式巴洛克金雕
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': artbookStyle === 'celestial' }"
                @click="artbookStyle = 'celestial'"
              >
                中式线装宣纸
              </button>
              <button
                type="button"
                class="bsa-opt-chip"
                :class="{ 'is-active': artbookStyle === 'cinema' }"
                @click="artbookStyle = 'cinema'"
              >
                先锋前卫现代
              </button>
            </div>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">画集书名与扉页寄语</label>
            <div class="bsa-dual-inputs">
              <input
                v-model="artbookTitle"
                type="text"
                class="bsa-input"
                :placeholder="`${artbookChar} · 特典画集`"
              />
              <input
                v-model="artbookPreface"
                type="text"
                class="bsa-input"
                placeholder="自定义扉页寄语（留空将自动按装帧风匹配专属序文）"
              />
            </div>
          </div>

          <div class="bsa-form-row">
            <label class="bsa-form-label">
              相识起始日期（优先最早聊天，可手动微调）
              <small v-if="artbookDetectingDate" style="opacity: 0.7">· 探测中…</small>
              <small v-else-if="artbookDateSource" style="opacity: 0.78">· {{ artbookDateSource }}</small>
            </label>
            <input v-model="artbookStartDate" type="date" class="bsa-input" />
          </div>

          <label class="bsa-check-row">
            <input v-model="artbookIncludeNsfw" type="checkbox" />
            <span>包含私密限定画片（默认跳过以防误分享）</span>
          </label>
        </div>

        <div class="bsa-studio-actions">
          <button type="button" class="bsa-export-btn" @click="artbookPickerOpen = !artbookPickerOpen">
            <BsaIcon name="image" :size="14" />
            <span>
              {{
                artbookPickerOpen
                  ? '收起画片编排'
                  : `挑选画片与封面（已入选 ${artbookSelectedEntries.length}/${artbookCandidates.length} 幅）`
              }}
            </span>
          </button>

          <button
            type="button"
            class="bsa-export-btn bsa-export-btn--primary"
            :disabled="artbookExporting || !artbookSelectedEntries.length"
            @click="handleExportArtbook"
          >
            <BsaIcon name="book-open" :size="15" />
            <span>
              {{ artbookExporting ? artbookProgress : `导出「${artbookChar}」精装画集 HTML` }}
            </span>
          </button>
        </div>

        <div v-if="artbookPickerOpen" class="bsa-picker-drawer">
          <div class="bsa-picker-head">
            <span>点击画片可勾选/取消编入画集；点右上角皇冠可指定为精装硬壳封面</span>
            <div class="bsa-picker-quick-actions">
              <button type="button" class="bsa-link-btn" @click="selectAllFilteredArtbook">
                {{ artbookPickerCat !== 'all' || artbookPickerQuery.trim() ? '全选当前' : '全选' }}
              </button>
              <span class="bsa-picker-sep" aria-hidden="true">·</span>
              <button type="button" class="bsa-link-btn" @click="clearFilteredArtbook">
                {{ artbookPickerCat !== 'all' || artbookPickerQuery.trim() ? '清空当前' : '清空重挑' }}
              </button>
            </div>
          </div>

          <div class="bsa-picker-filters">
            <select
              v-if="artbookPickerCategories.length > 1"
              v-model="artbookPickerCat"
              class="bsa-input bsa-picker-select"
              aria-label="按分类筛选画集画片"
            >
              <option value="all">全部分类</option>
              <option v-for="cat in artbookPickerCategories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <input
              v-model="artbookPickerQuery"
              type="search"
              class="bsa-input bsa-picker-search"
              placeholder="搜索特典名称、分类或题记…"
            />
          </div>

          <div v-if="filteredArtbookCandidates.length" class="bsa-picker-grid bsa-scroll">
            <div
              v-for="entry in filteredArtbookCandidates"
              :key="entry.path"
              class="bsa-pick-tile"
              :class="{ 'is-picked': !artbookExcludedPaths.has(entry.path) }"
              @click="toggleArtbookItem(entry.path)"
            >
              <img :src="toImageSrc(entry.path)" :alt="entry.title" loading="lazy" />
              <button
                type="button"
                class="bsa-cover-crown"
                :class="{ 'is-cover': effectiveArtbookCoverPath === entry.path }"
                title="设为画集封面"
                @click.stop="artbookCoverPath = entry.path"
              >
                <BsaIcon name="crown" :size="11" />
              </button>
              <span class="bsa-pick-cap">{{ entry.title }}</span>
            </div>
          </div>
          <p v-else class="bsa-empty-tip">当前筛选下没有可编入画集的画片。</p>
        </div>
      </div>
      <p v-else class="bsa-empty-tip">还没有收集到任何角色的特典盲盒，先去开盒或扫描旧盲盒吧～</p>
    </div>

    <!-- 4. 分类进度 & 角色名录 -->
    <div class="bsa-stats-columns">
      <div class="bsa-stats-panel">
        <h4 class="bsa-panel-title">
          <BsaIcon name="book" :size="15" />
          <span>各分类解锁进度</span>
        </h4>
        <div v-if="normalCategories.length" class="bsa-cat-bars bsa-scroll">
          <div v-for="cat in normalCategories" :key="cat.id" class="bsa-cat-row">
            <div class="bsa-cat-head">
              <span class="bsa-cat-name">
                {{ cat.name }}
                <small v-if="cat.isNsfw" class="bsa-nsfw-pill">私密</small>
              </span>
              <span class="bsa-cat-num">{{ cat.unlocked }} / {{ cat.total }}（{{ cat.percent }}%）</span>
            </div>
            <div class="bsa-bar-track">
              <div class="bsa-bar-fill" :style="{ width: `${Math.min(100, cat.percent)}%` }" />
            </div>
          </div>
          <p v-if="stats.archivedUnlocked > 0" class="bsa-archived-foot">
            另保留 {{ stats.archivedUnlocked }} 款已从词库移除的历史解锁特典。
          </p>
        </div>
        <p v-else class="bsa-empty-tip">尚未读取到本机盲盒词库分类。</p>
      </div>

      <div class="bsa-stats-panel">
        <h4 class="bsa-panel-title">
          <BsaIcon name="users" :size="15" />
          <span>已触发角色名录（点选直达角色册）</span>
        </h4>
        <div v-if="stats.characters.length" class="bsa-char-rank bsa-scroll">
          <button
            v-for="ch in stats.characters"
            :key="ch.name"
            type="button"
            class="bsa-char-row"
            @click="emit('select-character', ch.name)"
          >
            <div class="bsa-char-thumb">
              <img
                v-if="ch.coverPath"
                :src="toImageSrc(ch.coverPath)"
                :alt="ch.name"
                :class="{ 'is-blurred': privacyMask && ch.coverIsNsfw }"
                loading="lazy"
              />
              <BsaIcon v-else name="user" :size="16" />
            </div>
            <div class="bsa-char-info">
              <span class="bsa-char-name">{{ ch.name }}</span>
              <span class="bsa-char-sub">已解锁 {{ ch.unlockedSlots }} 款 · 共 {{ ch.totalImages }} 张</span>
            </div>
            <span class="bsa-char-date">{{ formatDate(ch.lastUnlockedAt) }}</span>
          </button>
        </div>
        <p v-else class="bsa-empty-tip">还没有收集到任何角色的特典盲盒。</p>
      </div>
    </div>

    <!-- 5. 集邮册索引数据备份（完整保留精选封面、私密遮罩覆写、原名快照与墓碑） -->
    <div class="bsa-stats-panel bsa-backup-panel">
      <div class="bsa-backup-row">
        <div class="bsa-backup-text">
          <h4 class="bsa-panel-title">
            <BsaIcon name="book" :size="15" />
            <span>集邮册索引备份</span>
          </h4>
          <p class="bsa-backup-sub">
            与「扫描旧盲盒」不同，索引备份会完整保留自选图鉴/角色封面、手动私密遮罩、改名原名与删除记录，换设备 1 秒还原。
          </p>
        </div>
        <div class="bsa-backup-actions">
          <button type="button" class="bsa-export-btn" @click="handleExportBackupJson">
            <BsaIcon name="download" :size="14" />
            <span>导出备份 JSON</span>
          </button>
          <button type="button" class="bsa-export-btn" @click="triggerImportBackupJson">
            <BsaIcon name="upload" :size="14" />
            <span>导入合并</span>
          </button>
          <input
            ref="backupFileInput"
            type="file"
            accept=".json,application/json"
            style="display: none"
            @change="handleImportBackupFile"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.bsa-stats {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 18px 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bsa-stats > * {
  flex: 0 0 auto;
}

.bsa-stats-hero {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 20px;
  padding: 16px 18px;
  border-radius: 14px;
  background: var(--bsa-card-bg);
  border: 1px solid var(--bsa-page-line);
  box-shadow: var(--bsa-card-shadow);
}

.bsa-stats-ring-wrap {
  position: relative;
  width: 118px;
  height: 118px;
  flex: 0 0 auto;
}

.bsa-stats-ring {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.bsa-ring-bg {
  fill: none;
  stroke: var(--bsa-page-line);
  stroke-width: 9;
}

.bsa-ring-fg {
  fill: none;
  stroke: var(--bsa-accent);
  stroke-width: 9;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.5s ease;
}

.bsa-ring-center {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.bsa-ring-pct {
  font-family: var(--bsa-font-display);
  font-size: 25px;
  font-weight: 700;
  color: var(--bsa-page-ink);
  line-height: 1.1;
}

.bsa-ring-sub {
  font-size: 11px;
  color: var(--bsa-page-muted);
}

.bsa-stats-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.bsa-kpi {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bsa-kpi-label {
  font-size: 11.5px;
  color: var(--bsa-page-muted);
}

.bsa-kpi-val {
  font-family: var(--bsa-font-serif);
  font-size: 19px;
  font-weight: 700;
  color: var(--bsa-page-ink);
}

.bsa-kpi-val small {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--bsa-page-muted);
}

.bsa-stats-panel {
  flex: 0 0 auto;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow-x: hidden;
  padding: 16px 18px;
  border-radius: 14px;
  background: var(--bsa-card-bg);
  border: 1px solid var(--bsa-page-line);
  box-shadow: var(--bsa-card-shadow);
}

.bsa-studio-head,
.bsa-studio-head > div,
.bsa-artbook-body {
  min-width: 0;
  max-width: 100%;
}

.bsa-panel-title {
  margin: 0 0 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-family: var(--bsa-font-serif);
  font-size: 14.5px;
  font-weight: 700;
  color: var(--bsa-page-ink);
}

.bsa-panel-title span {
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.bsa-studio-sub {
  margin: 0 0 12px;
  font-size: 12px;
  color: var(--bsa-page-muted);
  overflow-wrap: anywhere;
}

/* 海报工坊布局 */
.bsa-studio-grid {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.bsa-preview-stage {
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.bsa-preview-frame {
  position: relative;
  width: 100%;
  max-width: 244px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
}

.bsa-poster-live {
  background: linear-gradient(160deg, var(--p-bg-top), var(--p-bg-bottom));
  padding: 6px;
  color: var(--p-ink);
  user-select: none;
}

.bsa-pl-outer-border {
  border: 1px solid var(--p-frame);
  border-radius: 6px;
  padding: 4px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--p-frame) 35%, transparent);
}

.bsa-pl-sheet {
  position: relative;
  border-radius: 5px;
  background: var(--p-paper);
  padding: 10px 9px 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bsa-poster-live.is-star-journal .bsa-pl-sheet {
  background:
    radial-gradient(circle at 18% 12%, rgba(156, 182, 245, 0.28), transparent 55%),
    radial-gradient(circle at 86% 88%, rgba(208, 172, 224, 0.24), transparent 55%),
    var(--p-paper);
}

.bsa-pl-kicker {
  font-size: 7.5px;
  letter-spacing: 0.08em;
  color: var(--p-accent);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-title {
  font-family: var(--bsa-font-serif, Georgia, serif);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--p-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-date {
  font-size: 7px;
  letter-spacing: 0.08em;
  color: var(--p-muted);
}

.bsa-pl-rule {
  height: 1px;
  background: var(--p-track);
  margin: 1px 0 2px;
}

.bsa-pl-summary {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 6px;
  align-items: center;
}

.bsa-pl-ring-wrap {
  position: relative;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bsa-pl-ring {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.bsa-pl-ring-bg {
  fill: none;
  stroke: var(--p-track);
  stroke-width: 3.6;
}

.bsa-pl-ring-fg {
  fill: none;
  stroke: var(--p-accent);
  stroke-width: 3.6;
  stroke-linecap: round;
}

.bsa-pl-ring-num {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.05;
}

.bsa-pl-ring-num strong {
  font-size: 9px;
  font-weight: 700;
  color: var(--p-ink);
}

.bsa-pl-ring-num span {
  font-size: 5.5px;
  color: var(--p-muted);
}

.bsa-pl-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
}

.bsa-pl-kpi {
  padding: 3px 5px;
  border-radius: 4px;
  background: var(--p-card);
  border: 1px solid var(--p-track);
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.bsa-pl-kpi span {
  font-size: 6px;
  color: var(--p-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-kpi strong {
  font-size: 8.5px;
  font-weight: 700;
  color: var(--p-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-wall-head {
  margin-top: 2px;
  font-size: 8px;
  font-weight: 700;
  color: var(--p-ink);
}

.bsa-pl-grid {
  display: grid;
  gap: 4px;
}

.bsa-pl-card {
  border-radius: 4px;
  background: var(--p-card);
  border: 1px solid var(--p-track);
  padding: 2.5px;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.bsa-pl-thumb {
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 2.5px;
  overflow: hidden;
  background: var(--p-track);
}

.bsa-pl-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
}

.bsa-pl-cap {
  margin-top: 2px;
  font-size: 6.5px;
  font-weight: 700;
  color: var(--p-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-char {
  font-size: 5.5px;
  color: var(--p-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-pl-empty {
  width: 100%;
  aspect-ratio: 3 / 4.8;
  border: 1px dashed var(--p-track);
  border-radius: 2.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6.5px;
  color: var(--p-muted);
}

.bsa-pl-foot {
  margin-top: 2px;
  font-size: 6.5px;
  letter-spacing: 0.08em;
  color: var(--p-muted);
}

.bsa-preview-hint {
  margin: 0;
  font-size: 11px;
  color: var(--bsa-page-muted);
  text-align: center;
}

.bsa-studio-controls,
.bsa-artbook-fields {
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bsa-form-row {
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bsa-form-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--bsa-page-muted);
  overflow-wrap: anywhere;
}

.bsa-input {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  outline: none;
  text-overflow: ellipsis;
}

.bsa-input:focus {
  border-color: var(--bsa-accent);
}

.bsa-dual-inputs {
  min-width: 0;
  max-width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.bsa-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.bsa-opt-chip {
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  cursor: pointer;
}

.bsa-opt-chip.is-active {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
  font-weight: 600;
}

.bsa-check-row {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--bsa-page-muted);
  cursor: pointer;
}

.bsa-studio-actions {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bsa-export-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  padding: 8px 14px;
  border-radius: 9px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}

.bsa-export-btn--primary {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

.bsa-export-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* 可视化拣选图抽屉 */
.bsa-picker-drawer {
  margin-top: 12px;
  padding: 12px;
  border-radius: 10px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
}

.bsa-picker-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 11.5px;
  color: var(--bsa-page-muted);
}

.bsa-picker-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 10px;
}

.bsa-picker-select {
  flex: 0 1 132px;
  min-width: 108px;
}

.bsa-picker-search {
  flex: 1 1 160px;
  min-width: 0;
}

.bsa-link-btn {
  border: none;
  background: transparent;
  color: var(--bsa-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.bsa-picker-quick-actions {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.bsa-picker-sep {
  color: var(--bsa-page-muted);
  opacity: 0.6;
}

.bsa-picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: 8px;
  max-height: 250px;
  overflow-y: auto;
}

.bsa-pick-tile {
  position: relative;
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  border: 2px solid transparent;
  background: var(--bsa-card-bg);
  cursor: pointer;
  opacity: 0.55;
  transition: opacity 0.16s ease, border-color 0.16s ease;
}

.bsa-pick-tile.is-picked {
  border-color: var(--bsa-accent);
  opacity: 1;
}

.bsa-pick-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bsa-pick-order {
  position: absolute;
  top: 4px;
  left: 4px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--bsa-accent);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.bsa-cover-crown {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(14, 16, 22, 0.58);
  color: #ddd;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.bsa-cover-crown.is-cover {
  background: #d8a94c;
  color: #161108;
  border-color: #f6dc9b;
}

.bsa-pick-cap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2px 4px;
  background: rgba(0, 0, 0, 0.62);
  color: #fff;
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 分类与角色双栏 */
.bsa-stats-columns {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.bsa-cat-bars {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
}

.bsa-cat-row {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.bsa-cat-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  max-width: 100%;
  font-size: 12.5px;
  margin-bottom: 4px;
}

.bsa-cat-name {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--bsa-page-ink);
  font-weight: 600;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.bsa-nsfw-pill {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(168, 42, 62, 0.16);
  color: #b83a4e;
  margin-left: 4px;
  white-space: nowrap;
}

.bsa-cat-num {
  flex: 0 0 auto;
  white-space: nowrap;
  color: var(--bsa-page-muted);
  font-size: 11.5px;
}

.bsa-bar-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--bsa-page-line);
  overflow: hidden;
}

.bsa-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--bsa-accent);
  transition: width 0.4s ease;
}

.bsa-archived-foot {
  margin: 4px 0 0;
  font-size: 11.5px;
  color: var(--bsa-page-muted);
}

.bsa-char-rank {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
}

.bsa-char-row {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
  color: var(--bsa-page-ink);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, transform 0.14s ease;
}

.bsa-char-row:hover {
  border-color: var(--bsa-accent);
  transform: translateX(2px);
}

.bsa-char-thumb {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  overflow: hidden;
  flex: 0 0 auto;
  background: var(--bsa-card-bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bsa-page-muted);
}

.bsa-char-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bsa-char-thumb img.is-blurred {
  filter: blur(10px);
}

.bsa-char-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.bsa-char-name {
  font-size: 13px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-char-sub {
  font-size: 11.5px;
  color: var(--bsa-page-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-char-date {
  font-family: var(--bsa-font-display);
  font-size: 11.5px;
  color: var(--bsa-page-muted);
  flex: 0 0 auto;
  white-space: nowrap;
}

.bsa-empty-tip {
  margin: 0;
  font-size: 12.5px;
  color: var(--bsa-page-muted);
}

.bsa-backup-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}

.bsa-backup-text {
  flex: 1 1 240px;
  min-width: 0;
}

.bsa-backup-sub {
  margin: 0;
  font-size: 11.5px;
  color: var(--bsa-page-muted);
  line-height: 1.5;
}

.bsa-backup-actions {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 760px) {
  .bsa-stats {
    padding: 12px 10px 24px;
    gap: 12px;
  }
  .bsa-stats-panel {
    padding: 13px 12px;
  }
  .bsa-stats-hero {
    padding: 14px 12px;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 12px;
  }
  .bsa-stats-kpis {
    width: 100%;
    min-width: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .bsa-studio-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .bsa-preview-frame {
    max-width: 240px;
  }
  .bsa-dual-inputs {
    grid-template-columns: minmax(0, 1fr);
  }
  .bsa-studio-actions {
    flex-direction: column;
  }
  .bsa-export-btn {
    width: 100%;
  }
  .bsa-stats-columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .bsa-backup-actions {
    width: 100%;
    flex-direction: column;
  }
}
</style>
