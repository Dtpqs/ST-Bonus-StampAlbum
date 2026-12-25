<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import BsaIcon from '@/components/BsaIcon.vue';
import StampCard from '@/components/StampCard.vue';
import StampDetailModal from '@/components/StampDetailModal.vue';
import StatsView from '@/components/StatsView.vue';
import { getActiveBridge } from '@/core/bridgeClient';
import { scanHistoricalBonuses, type ScanProgress } from '@/core/scanner';
import { toImageSrc } from '@/st/stApi';
import {
  albumState,
  buildAlbumStats,
  buildDisplayItems,
  clearCharacterThemeBinding,
  closeStampAlbum,
  dismissUnlockToast,
  effectiveThemeFor,
  openStampAlbum,
  savePrefsToST,
  setSortMode,
  setTheme,
  sortDisplayItems,
  toggleLayoutMode,
} from '@/store/albumStore';
import type { AlbumSortMode, AlbumThemeId, DisplayStampItem } from '@/types/bridge';

const THEMES: Array<{ id: AlbumThemeId; label: string; badge: string }> = [
  { id: 'royal-post', label: '皇家邮政', badge: '烫金邮册' },
  { id: 'star-journal', label: '星砂手账', badge: '活页剪贴' },
  { id: 'obsidian-gold', label: '黑金典藏', badge: '幻彩卡册' },
];

const SORT_OPTIONS: Array<{ id: AlbumSortMode; label: string; desc: string }> = [
  { id: 'asc', label: '正序', desc: '按词库原顺序' },
  { id: 'desc', label: '倒序', desc: '按词库逆序' },
  { id: 'newest', label: '最新', desc: '最近入册优先' },
  { id: 'oldest', label: '最早', desc: '最早入册优先' },
];

const statusFilter = ref<'all' | 'unlocked' | 'locked'>('all');
const categoryFilter = ref<string>('all');
const categoriesExpanded = ref(false);
const immersive = ref(false);
const pageDirection = ref<'next' | 'prev'>('next');
const searchQuery = ref('');
const currentPage = ref(1);
const detailPresetId = ref<string | null>(null);
const themePickerOpen = ref(false);
const sortMenuOpen = ref(false);
const isMobile = ref(typeof window !== 'undefined' ? window.innerWidth <= 720 : false);

// 历史扫描状态
const scanning = ref(false);
const scanProgress = ref<ScanProgress | null>(null);
let scanAbort: AbortController | null = null;

// 触摸左右翻页手势
let touchStartX = 0;
let touchStartY = 0;

function onResize(): void {
  isMobile.value = window.innerWidth <= 720;
}

function onKeydown(e: KeyboardEvent): void {
  if (!albumState.modalOpen || e.defaultPrevented) return;
  if (e.key === 'Escape') {
    // 详情弹窗打开时，Esc 交由 StampDetailModal 统一分层关闭（确认弹窗 → 放大灯箱 → 详情页）
    if (detailPresetId.value) return;
    else if (sortMenuOpen.value) sortMenuOpen.value = false;
    else if (themePickerOpen.value) themePickerOpen.value = false;
    else if (immersive.value) immersive.value = false;
    else closeStampAlbum();
  }
}

function closePopovers(): void {
  sortMenuOpen.value = false;
  themePickerOpen.value = false;
}

onMounted(() => {
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  window.removeEventListener('keydown', onKeydown);
  scanAbort?.abort();
});

const activeTheme = computed<AlbumThemeId>(() => effectiveThemeFor(albumState.activeCharacter));
const hasCharThemeBinding = computed(
  () => !!(albumState.activeCharacter && albumState.prefs.characterThemes[albumState.activeCharacter]),
);

const stats = computed(() => buildAlbumStats(albumState.library, albumState.data));

const allGlobalItems = computed<DisplayStampItem[]>(() =>
  buildDisplayItems(albumState.library, albumState.data, null, true),
);

const currentViewItems = computed<DisplayStampItem[]>(() =>
  buildDisplayItems(
    albumState.library,
    albumState.data,
    albumState.activeCharacter,
    albumState.prefs.showLockedInCharacterView,
  ),
);

/** 可选分类列表（实时读取本机盲盒分类 + 典藏旧印） */
const categoryTabs = computed<Array<{ id: string; label: string; count: number }>>(() => {
  const counts = new Map<string, { label: string; count: number }>();
  for (const item of currentViewItems.value) {
    const existing = counts.get(item.categoryId);
    if (existing) existing.count += 1;
    else counts.set(item.categoryId, { label: item.archived ? '典藏旧印' : item.categoryLabel, count: 1 });
  }
  const ordered: Array<{ id: string; label: string; count: number }> = [
    { id: 'all', label: '全部分类', count: currentViewItems.value.length },
  ];
  const libCats = albumState.library?.categories ?? [];
  const added = new Set<string>();
  for (const c of libCats) {
    const hit = counts.get(c.id);
    if (hit) {
      ordered.push({ id: c.id, label: c.name, count: hit.count });
      added.add(c.id);
    }
  }
  for (const [id, info] of counts.entries()) {
    if (!added.has(id)) ordered.push({ id, label: info.label, count: info.count });
  }
  return ordered;
});

const sortMode = computed<AlbumSortMode>(() => albumState.prefs.sortMode);
const currentSortLabel = computed(
  () => SORT_OPTIONS.find(o => o.id === sortMode.value)?.label ?? '正序',
);

function chooseSortMode(mode: AlbumSortMode): void {
  setSortMode(mode);
  sortMenuOpen.value = false;
}

/** 过滤并排序后的最终邮票列表（筛选与排序相互独立，支持全部组合） */
const filteredItems = computed<DisplayStampItem[]>(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const st = statusFilter.value;
  const maskOn = albumState.prefs.privacyMask;

  const filtered = currentViewItems.value.filter(item => {
    if (cat !== 'all' && item.categoryId !== cat) return false;
    if (st === 'unlocked' && !item.unlocked) return false;
    if (st === 'locked' && item.unlocked) return false;
    if (q) {
      const hay = [
        item.displayTitle,
        item.currentLibraryTitle ?? '',
        item.categoryLabel,
        ...(albumState.activeCharacter ? [albumState.activeCharacter] : item.triggeredCharacters.map(c => c.name)),
        ...item.visibleImages.map(img => img.artistName ?? ''),
        ...(maskOn && item.isNsfw ? [] : [item.libraryPrompt]),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return sortDisplayItems(filtered, sortMode.value);
});

const layoutMode = computed(() => albumState.prefs.layoutMode);
const pageSize = computed(() => {
  if (layoutMode.value === 'grid24') return 24;
  return isMobile.value ? 9 : 12;
});
const totalPages = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize.value)));

watch(
  [statusFilter, categoryFilter, searchQuery, sortMode, () => albumState.activeCharacter, pageSize, layoutMode],
  () => {
    currentPage.value = 1;
  },
);

watch(totalPages, max => {
  if (currentPage.value > max) currentPage.value = max;
});

const pagedItems = computed<DisplayStampItem[]>(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredItems.value.slice(start, start + pageSize.value);
});

const detailIndexInFiltered = computed(() => {
  if (!detailPresetId.value) return -1;
  return filteredItems.value.findIndex(i => i.presetId === detailPresetId.value);
});

const hasPrevDetailSlot = computed(() => detailIndexInFiltered.value > 0);
const hasNextDetailSlot = computed(
  () => detailIndexInFiltered.value >= 0 && detailIndexInFiltered.value < filteredItems.value.length - 1,
);

function stepDetailSlot(delta: number): void {
  const idx = detailIndexInFiltered.value;
  if (idx < 0) return;
  const target = filteredItems.value[idx + delta];
  if (!target) return;
  detailPresetId.value = target.presetId;
  // 顺便让底层书页跟着同步翻到对应页码
  const targetPage = Math.floor((idx + delta) / pageSize.value) + 1;
  if (targetPage !== currentPage.value) {
    pageDirection.value = delta > 0 ? 'next' : 'prev';
    currentPage.value = targetPage;
  }
}

const detailItem = computed<DisplayStampItem | null>(() => {
  if (!detailPresetId.value) return null;
  return (
    currentViewItems.value.find(i => i.presetId === detailPresetId.value) ??
    allGlobalItems.value.find(i => i.presetId === detailPresetId.value) ??
    null
  );
});

// 打开时若带了 focusPresetId，自动直接展开该枚邮票详情；关闭时自动退出沉浸全屏
watch(
  () => [albumState.modalOpen, albumState.focusPresetId] as const,
  ([open, focusId]) => {
    if (!open) {
      immersive.value = false;
      return;
    }
    if (open && focusId) {
      detailPresetId.value = focusId;
      albumState.focusPresetId = null;
    }
  },
);

const currentChatCharacter = computed(() => albumState.currentChatCharacter);

const characterOptions = computed<string[]>(() => {
  const list = stats.value.characters.map(c => c.name);
  if (currentChatCharacter.value && !list.includes(currentChatCharacter.value)) {
    return [currentChatCharacter.value, ...list];
  }
  return list;
});

function handleAllCategoryClick(): void {
  categoryFilter.value = 'all';
  categoriesExpanded.value = !categoriesExpanded.value;
}

function handlePickCategory(catId: string): void {
  categoryFilter.value = catId;
  categoriesExpanded.value = false;
}

const headerProgressText = computed(() => {
  if (albumState.activeCharacter) {
    const unlockedCount = currentViewItems.value.filter(i => i.unlocked).length;
    const imgs = currentViewItems.value.reduce((s, i) => s + i.visibleImages.length, 0);
    return `已收集 ${unlockedCount} 款 · 共 ${imgs} 张`;
  }
  return `全图鉴 ${stats.value.unlockedPresets} / ${stats.value.totalPresets} 款（${stats.value.percent}%）`;
});

function selectCharacter(charName: string | null): void {
  albumState.activeCharacter = charName;
  albumState.activeTab = 'album';
  categoryFilter.value = 'all';
  statusFilter.value = 'all';
}

function togglePrivacyMask(): void {
  albumState.prefs.privacyMask = !albumState.prefs.privacyMask;
  savePrefsToST();
}

function toggleShowLockedInChar(): void {
  albumState.prefs.showLockedInCharacterView = !albumState.prefs.showLockedInCharacterView;
  savePrefsToST();
}

function chooseTheme(id: AlbumThemeId, bindCurrentChar: boolean): void {
  setTheme(id, bindCurrentChar ? albumState.activeCharacter : null);
  themePickerOpen.value = false;
}

function resetCharTheme(): void {
  if (albumState.activeCharacter) {
    clearCharacterThemeBinding(albumState.activeCharacter);
  }
}

async function startHistoryScan(): Promise<void> {
  if (scanning.value) {
    scanAbort?.abort();
    return;
  }
  scanning.value = true;
  scanAbort = new AbortController();
  try {
    const result = await scanHistoricalBonuses(p => {
      scanProgress.value = p;
    }, scanAbort.signal);
    if (result.phase === 'cancelled') {
      toastr?.info?.(`已停止扫描，本次已补录 ${result.newlyAddedCount} 张历史特典`, '特典集邮册');
    } else if (result.newlyAddedCount > 0) {
      toastr?.success?.(`扫描完成！共发现 ${result.discoveredCount} 张特典，新补录 ${result.newlyAddedCount} 张入册`, '特典集邮册');
    } else {
      toastr?.info?.('扫描完成，历史特典均已全部收录在册', '特典集邮册');
    }
  } finally {
    scanning.value = false;
    scanAbort = null;
  }
}

function prevPage(): void {
  if (currentPage.value > 1) {
    pageDirection.value = 'prev';
    currentPage.value -= 1;
  }
}

function nextPage(): void {
  if (currentPage.value < totalPages.value) {
    pageDirection.value = 'next';
    currentPage.value += 1;
  }
}

function jumpToPage(e: Event): void {
  const input = e.target as HTMLInputElement;
  const val = Number.parseInt(input.value, 10);
  if (Number.isFinite(val)) {
    const next = Math.min(totalPages.value, Math.max(1, val));
    pageDirection.value = next >= currentPage.value ? 'next' : 'prev';
    currentPage.value = next;
  }
  input.value = String(currentPage.value);
}

function onTouchStart(e: TouchEvent): void {
  if (e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}

function onTouchEnd(e: TouchEvent): void {
  if (e.changedTouches.length !== 1) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
    if (dx < 0) nextPage();
    else prevPage();
  }
}

function openFromToast(): void {
  const t = albumState.toast;
  if (!t) return;
  dismissUnlockToast();
  openStampAlbum({ presetId: t.presetId, tab: 'album' });
}
</script>

<template>
  <div class="bsa-root" :class="`bsa-theme--${activeTheme}`">
    <!-- 新邮票入册轻通知浮条（全站常驻，点击直达详情） -->
    <Transition name="bsa-toast-slide">
      <div
        v-if="albumState.toast && !albumState.modalOpen"
        class="bsa-unlock-toast"
        role="status"
        @click="openFromToast"
      >
        <div class="bsa-toast-thumb">
          <img
            :src="toImageSrc(albumState.toast.path)"
            :alt="albumState.toast.title"
            :class="{ 'is-blurred': albumState.prefs.privacyMask && albumState.toast.isNsfw }"
          />
        </div>
        <div class="bsa-toast-info">
          <span class="bsa-toast-kicker">
            <BsaIcon name="sparkles" :size="12" />
            {{ albumState.toast.isNewSlot ? '新特典解锁入册' : '特典已收入集邮册' }}
          </span>
          <strong class="bsa-toast-title">
            {{ albumState.prefs.privacyMask && albumState.toast.isNsfw ? '私密限定特典' : albumState.toast.title }}
          </strong>
          <small class="bsa-toast-sub">{{ albumState.toast.character }} · 点此翻阅集邮册</small>
        </div>
        <button type="button" class="bsa-toast-close" title="关闭提示" @click.stop="dismissUnlockToast">
          <BsaIcon name="close" :size="13" />
        </button>
      </div>
    </Transition>

    <!-- 独立集邮册主画册空间 -->
    <Transition name="bsa-fade">
      <div v-if="albumState.modalOpen" class="bsa-overlay" @click.self="closeStampAlbum">
        <div
          class="bsa-book-shell"
          :class="{ 'is-immersive': immersive && albumState.activeTab === 'album' }"
          role="dialog"
          aria-modal="true"
          aria-label="特典集邮册"
          @click="closePopovers"
        >
          <!-- 纯净集邮页沉浸模式下的悬浮退出按钮 -->
          <button
            v-if="immersive && albumState.activeTab === 'album'"
            type="button"
            class="bsa-immersive-exit"
            title="退出全屏阅读"
            @click="immersive = false"
          >
            <BsaIcon name="minimize" :size="14" />
            <span>退出全屏</span>
          </button>

          <!-- 皇家邮政：四角复古烫金角花装饰 -->
          <template v-if="activeTheme === 'royal-post'">
            <span class="bsa-corner bsa-corner--tl" aria-hidden="true" />
            <span class="bsa-corner bsa-corner--tr" aria-hidden="true" />
            <span class="bsa-corner bsa-corner--bl" aria-hidden="true" />
            <span class="bsa-corner bsa-corner--br" aria-hidden="true" />
          </template>

          <!-- 顶部书壳装帧栏（桌面单行，手机清晰双行绝不叠字；全屏沉浸模式下隐藏） -->
          <header v-show="!immersive || albumState.activeTab !== 'album'" class="bsa-topbar">
            <div class="bsa-topbar-main">
              <div class="bsa-brand">
                <div class="bsa-brand-emblem">
                  <BsaIcon name="stamp" :size="18" />
                </div>
                <div class="bsa-brand-titles">
                  <div class="bsa-brand-row">
                    <h2 class="bsa-brand-name">特典集邮册</h2>
                    <span class="bsa-brand-edition">
                      {{
                        activeTheme === 'royal-post'
                          ? 'ROYAL POSTAGE'
                          : activeTheme === 'star-journal'
                            ? 'STARLIGHT JOURNAL'
                            : 'ARCHIVE EDITION'
                      }}
                    </span>
                  </div>
                  <div class="bsa-brand-progress">{{ headerProgressText }}</div>
                </div>
              </div>

              <div class="bsa-top-tools">
                <!-- 私密遮罩总开关 -->
                <button
                  type="button"
                  class="bsa-icon-pill"
                  :class="{ 'is-on': albumState.prefs.privacyMask }"
                  :title="albumState.prefs.privacyMask ? '私密遮罩已开启（自动按分类和NSFW词条遮挡）' : '私密遮罩已关闭'"
                  @click="togglePrivacyMask"
                >
                  <BsaIcon :name="albumState.prefs.privacyMask ? 'lock' : 'unlock'" :size="14" />
                  <span class="bsa-hide-sm">{{ albumState.prefs.privacyMask ? '私密遮罩' : '遮罩已关' }}</span>
                </button>

                <!-- 历史旧盲盒扫描补录 -->
                <button
                  type="button"
                  class="bsa-icon-pill"
                  :class="{ 'is-scanning': scanning }"
                  title="扫描当前聊天与本机历史盲盒侧写，补录旧盲盒"
                  @click="startHistoryScan"
                >
                  <BsaIcon name="scan" :size="14" />
                  <span class="bsa-hide-sm">{{ scanning ? '停止扫描' : '扫描旧盲盒' }}</span>
                </button>

                <!-- 三套视觉风格切换 -->
                <div class="bsa-theme-popover-wrap" @click.stop>
                  <button
                    type="button"
                    class="bsa-icon-pill"
                    title="切换集邮册装帧风格"
                    @click="
                      sortMenuOpen = false;
                      themePickerOpen = !themePickerOpen;
                    "
                  >
                    <BsaIcon name="palette" :size="14" />
                    <span class="bsa-hide-sm">装帧风格</span>
                  </button>

                  <div v-if="themePickerOpen" class="bsa-theme-menu">
                    <div class="bsa-theme-menu-head">
                      <span>选择集邮册风格</span>
                      <small v-if="albumState.activeCharacter">可为「{{ albumState.activeCharacter }}」单独绑定</small>
                    </div>
                    <div class="bsa-theme-options">
                      <div
                        v-for="t in THEMES"
                        :key="t.id"
                        class="bsa-theme-opt"
                        :class="{ 'is-active': activeTheme === t.id }"
                      >
                        <button type="button" class="bsa-theme-opt-main" @click="chooseTheme(t.id, false)">
                          <span class="bsa-theme-swatch" :class="`bsa-swatch--${t.id}`" />
                          <span class="bsa-theme-opt-text">
                            <strong>{{ t.label }}</strong>
                            <small>{{ t.badge }}</small>
                          </span>
                        </button>
                        <button
                          v-if="albumState.activeCharacter"
                          type="button"
                          class="bsa-theme-bind-btn"
                          @click="chooseTheme(t.id, true)"
                        >
                          仅绑此角色
                        </button>
                      </div>
                    </div>
                    <button
                      v-if="hasCharThemeBinding"
                      type="button"
                      class="bsa-theme-reset-btn"
                      @click="resetCharTheme"
                    >
                      恢复跟随全局装帧风格
                    </button>
                  </div>
                </div>

                <button type="button" class="bsa-close-btn" title="关闭集邮册" @click="closeStampAlbum">
                  <BsaIcon name="close" :size="17" />
                </button>
              </div>
            </div>

            <!-- 主页签：集邮册 vs 独立统计（桌面并入顶栏，手机优雅成独立第二行通栏） -->
            <div class="bsa-seg-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                :aria-selected="albumState.activeTab === 'album'"
                class="bsa-seg-btn"
                :class="{ 'is-active': albumState.activeTab === 'album' }"
                @click="albumState.activeTab = 'album'"
              >
                <BsaIcon name="book" :size="14" />
                <span>集邮册</span>
              </button>
              <button
                type="button"
                role="tab"
                :aria-selected="albumState.activeTab === 'stats'"
                class="bsa-seg-btn"
                :class="{ 'is-active': albumState.activeTab === 'stats' }"
                @click="albumState.activeTab = 'stats'"
              >
                <BsaIcon name="chart" :size="14" />
                <span>进度统计与其他</span>
              </button>
            </div>
          </header>

          <!-- 版本门禁温和提示（仅在未检测到冬雪版 0.0.9+ 时出现） -->
          <div v-if="!albumState.bridgeConnected" class="bsa-compat-banner">
            <BsaIcon name="sparkles" :size="14" />
            <span>
              当前未检测到冬雪版 v0.0.9+ 联动接口（旧版或原版不触发自动联动）。你仍可翻看已保存的本地记录，升级冬雪版至 v0.0.9+ 后将自动同步本机盲盒词库与自动入册。
            </span>
          </div>

          <!-- 历史扫描实时进度条 -->
          <div v-if="scanning && scanProgress" class="bsa-scan-bar">
            <span>
              <template v-if="scanProgress.phase === 'chat'">正在快速扫描当前聊天记录…</template>
              <template v-else-if="scanProgress.phase === 'folders'">
                正在读取角色图库目录 {{ scanProgress.scannedFolders }} / {{ scanProgress.totalFolders }}…
              </template>
              <template v-else>
                正在解析侧写元数据 {{ scanProgress.scannedFiles }} / {{ scanProgress.totalFiles }} · 已新补录
                {{ scanProgress.newlyAddedCount }} 张
              </template>
            </span>
            <button type="button" class="bsa-scan-cancel" @click="startHistoryScan">停止</button>
          </div>

          <!-- 书页内芯（左活页环装饰 + 内容区） -->
          <div class="bsa-book-body">
            <!-- 星砂手账：左侧金属活页装订环 -->
            <div v-if="activeTheme === 'star-journal'" class="bsa-binder-rings" aria-hidden="true">
              <span v-for="n in 6" :key="n" class="bsa-ring-unit">
                <i class="bsa-ring-hole" />
                <i class="bsa-ring-wire" />
              </span>
            </div>

            <div class="bsa-book-page">
              <!-- 页签 1：集邮册主浏览页（使用 v-show 保活，切统计再切回零重载秒开） -->
              <div v-show="albumState.activeTab === 'album'" class="bsa-tab-pane">
                <!-- 视角 & 筛选工具栏（沉浸全屏模式下隐藏，只留纯净集邮页） -->
                <div v-show="!immersive" class="bsa-controls">
                  <!-- 行 1：全局总图鉴 + 按角色查看（手机整齐双栏） + 搜索与当前角色直达 -->
                  <div class="bsa-controls-top">
                    <div class="bsa-view-switcher">
                      <button
                        type="button"
                        class="bsa-pill-btn"
                        :class="{ 'is-active': !albumState.activeCharacter }"
                        @click="selectCharacter(null)"
                      >
                        <BsaIcon name="book" :size="13" />
                        <span>全局总图鉴</span>
                      </button>

                      <div class="bsa-char-select-wrap" :class="{ 'is-selected': !!albumState.activeCharacter }">
                        <BsaIcon name="user" :size="13" class="bsa-char-select-ico" />
                        <select
                          class="bsa-char-select"
                          :value="albumState.activeCharacter ?? ''"
                          aria-label="按角色查看集邮册"
                          @change="selectCharacter(($event.target as HTMLSelectElement).value || null)"
                        >
                          <option value="">按角色查看</option>
                          <option v-for="ch in characterOptions" :key="ch" :value="ch">
                            {{ ch }}
                          </option>
                        </select>
                        <BsaIcon name="chevron-down" :size="12" class="bsa-char-select-arrow" />
                      </div>
                    </div>

                    <div class="bsa-search-line">
                      <div class="bsa-search-box">
                        <BsaIcon name="search" :size="13" class="bsa-search-ico" />
                        <input
                          v-model="searchQuery"
                          type="search"
                          class="bsa-search-input"
                          placeholder="搜索盲盒名、分类、角色或画师串…"
                        />
                      </div>

                      <button
                        v-if="currentChatCharacter"
                        type="button"
                        class="bsa-current-char-btn"
                        :class="{ 'is-active': albumState.activeCharacter === currentChatCharacter }"
                        :title="`快速查看当前聊天角色「${currentChatCharacter}」的集邮册`"
                        @click="
                          selectCharacter(
                            albumState.activeCharacter === currentChatCharacter ? null : currentChatCharacter,
                          )
                        "
                      >
                        <span class="bsa-live-dot" aria-hidden="true" />
                        <span class="bsa-current-char-text">{{ currentChatCharacter }}</span>
                      </button>
                    </div>
                  </div>

                  <!-- 行 2：分类两行滑动区，点击「全部分类」下方展开全部分类，再点收起 -->
                  <div class="bsa-cat-section">
                    <div
                      class="bsa-cat-tabs bsa-scroll"
                      :class="{ 'is-expanded': categoriesExpanded }"
                    >
                      <button
                        type="button"
                        class="bsa-cat-tab bsa-cat-tab--all"
                        :class="{ 'is-active': categoryFilter === 'all', 'is-open': categoriesExpanded }"
                        :aria-expanded="categoriesExpanded"
                        @click="handleAllCategoryClick"
                      >
                        <span>全部分类</span>
                        <small>{{ currentViewItems.length }}</small>
                        <BsaIcon
                          name="chevron-down"
                          :size="12"
                          class="bsa-cat-chevron"
                          :class="{ 'is-rotated': categoriesExpanded }"
                        />
                      </button>

                      <button
                        v-for="tab in categoryTabs.slice(1)"
                        :key="tab.id"
                        type="button"
                        class="bsa-cat-tab"
                        :class="{ 'is-active': categoryFilter === tab.id }"
                        @click="handlePickCategory(tab.id)"
                      >
                        <span>{{ tab.label }}</span>
                        <small>{{ tab.count }}</small>
                      </button>
                    </div>
                  </div>

                  <!-- 行 3：全部 / 已解锁 / 未解锁 + 紧挨右侧的排序下拉 + 布局切换与全屏 -->
                  <div class="bsa-controls-bottom">
                    <div class="bsa-status-group">
                      <template v-if="!albumState.activeCharacter || albumState.prefs.showLockedInCharacterView">
                        <button
                          type="button"
                          class="bsa-mini-tab"
                          :class="{ 'is-active': statusFilter === 'all' }"
                          @click="statusFilter = 'all'"
                        >
                          全部
                        </button>
                        <button
                          type="button"
                          class="bsa-mini-tab"
                          :class="{ 'is-active': statusFilter === 'unlocked' }"
                          @click="statusFilter = 'unlocked'"
                        >
                          已解锁
                        </button>
                        <button
                          type="button"
                          class="bsa-mini-tab"
                          :class="{ 'is-active': statusFilter === 'locked' }"
                          @click="statusFilter = 'locked'"
                        >
                          未解锁
                        </button>
                      </template>

                      <button
                        v-if="albumState.activeCharacter"
                        type="button"
                        class="bsa-mini-tab"
                        :class="{ 'is-active': albumState.prefs.showLockedInCharacterView }"
                        title="在角色册中显示未解锁空槽"
                        @click="toggleShowLockedInChar"
                      >
                        {{ albumState.prefs.showLockedInCharacterView ? '已含空槽' : '仅看已解锁' }}
                      </button>

                      <!-- 排序下拉按钮（位于未解锁右侧，承接“最近入册”并支持正序/倒序/最新/最早） -->
                      <div class="bsa-sort-popover-wrap" @click.stop>
                        <button
                          type="button"
                          class="bsa-sort-trigger"
                          :class="{ 'is-active': sortMode !== 'asc' || sortMenuOpen }"
                          :aria-expanded="sortMenuOpen"
                          aria-haspopup="listbox"
                          title="切换特典排序方式（正序 / 倒序 / 最新 / 最早）"
                          @click="
                            themePickerOpen = false;
                            sortMenuOpen = !sortMenuOpen;
                          "
                        >
                          <BsaIcon name="sort" :size="12" />
                          <span>{{ currentSortLabel }}</span>
                          <BsaIcon
                            name="chevron-down"
                            :size="11"
                            class="bsa-sort-arrow"
                            :class="{ 'is-rotated': sortMenuOpen }"
                          />
                        </button>

                        <div v-if="sortMenuOpen" class="bsa-sort-menu" role="listbox" aria-label="排序方式">
                          <button
                            v-for="opt in SORT_OPTIONS"
                            :key="opt.id"
                            type="button"
                            role="option"
                            :aria-selected="sortMode === opt.id"
                            class="bsa-sort-opt"
                            :class="{ 'is-active': sortMode === opt.id }"
                            @click="chooseSortMode(opt.id)"
                          >
                            <span class="bsa-sort-opt-text">
                              <strong>{{ opt.label }}</strong>
                              <small>{{ opt.desc }}</small>
                            </span>
                            <BsaIcon v-if="sortMode === opt.id" name="check" :size="13" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div class="bsa-right-tools">
                      <button
                        type="button"
                        class="bsa-layout-btn"
                        :class="{ 'is-dense': layoutMode === 'grid24' }"
                        :title="layoutMode === 'grid24' ? '当前 24 图库模式，点击切回 9 宫格' : '当前 9 宫格模式，点击切到 24 图库模式'"
                        @click="toggleLayoutMode"
                      >
                        <BsaIcon :name="layoutMode === 'grid24' ? 'grid24' : 'grid9'" :size="13" />
                        <span>{{ layoutMode === 'grid24' ? '24图库' : '9宫格' }}</span>
                      </button>

                      <button
                        type="button"
                        class="bsa-fullscreen-btn"
                        title="全屏只看集邮页（隐藏上方操作面板）"
                        @click="immersive = true"
                      >
                        <BsaIcon name="maximize" :size="14" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- 邮票书页网格区（取消阻塞式 out-in 切换，翻页直出顺滑，支持手势翻页） -->
                <main
                  class="bsa-page-stage bsa-scroll"
                  @touchstart.passive="onTouchStart"
                  @touchend.passive="onTouchEnd"
                >
                  <div
                    v-if="pagedItems.length"
                    class="bsa-stamp-grid"
                    :class="`bsa-stamp-grid--${layoutMode}`"
                  >
                    <StampCard
                      v-for="(item, idx) in pagedItems"
                      :key="`${item.presetId}-${albumState.activeCharacter ?? 'all'}`"
                      :item="item"
                      :index="(currentPage - 1) * pageSize + idx"
                      :theme="activeTheme"
                      :layout-mode="layoutMode"
                      :privacy-mask="albumState.prefs.privacyMask"
                      :active-character="albumState.activeCharacter"
                      @open="detailPresetId = $event.presetId"
                    />
                  </div>

                  <div v-else class="bsa-empty-stage">
                    <div class="bsa-empty-badge"><BsaIcon name="stamp" :size="30" /></div>
                    <h4 v-if="albumState.activeCharacter">「{{ albumState.activeCharacter }}」还没有收录到符合条件的特典</h4>
                    <h4 v-else>当前筛选下没有匹配的特典盲盒</h4>
                    <p>
                      <template v-if="searchQuery || categoryFilter !== 'all' || statusFilter !== 'all'">
                        试试清空搜索词或切回「全部分类」。
                      </template>
                      <template v-else>
                        在聊天里开启画集特典盲盒会自动收入此册；也可以点上方「扫描旧盲盒」一键补录以前抽到的特典～
                      </template>
                    </p>
                  </div>
                </main>

                <!-- 底部翻页栏（手机端单手拇指热区） -->
                <footer class="bsa-pager">
                  <button
                    type="button"
                    class="bsa-page-btn"
                    :disabled="currentPage <= 1"
                    @click="prevPage"
                  >
                    <BsaIcon name="chevron-left" :size="16" />
                    <span>上一页</span>
                  </button>

                  <div class="bsa-page-indicator">
                    <label class="bsa-page-jump">
                      <span>第</span>
                      <input
                        class="bsa-page-input"
                        type="number"
                        inputmode="numeric"
                        min="1"
                        :max="totalPages"
                        :value="currentPage"
                        aria-label="跳转到指定页码"
                        @change="jumpToPage"
                      />
                      <span>/ {{ totalPages }} 页</span>
                    </label>
                    <span class="bsa-page-total">共 {{ filteredItems.length }} 款</span>
                  </div>

                  <button
                    type="button"
                    class="bsa-page-btn"
                    :disabled="currentPage >= totalPages"
                    @click="nextPage"
                  >
                    <span>下一页</span>
                    <BsaIcon name="chevron-right" :size="16" />
                  </button>
                </footer>
              </div>

              <!-- 页签 2：独立集邮进度统计与纪念海报/画集导出页 -->
              <StatsView
                v-if="albumState.activeTab === 'stats'"
                :stats="stats"
                :all-global-items="allGlobalItems"
                :current-view-items="currentViewItems"
                :theme="activeTheme"
                :active-character="albumState.activeCharacter"
                :privacy-mask="albumState.prefs.privacyMask"
                @select-character="selectCharacter"
                @open-preset="
                  albumState.activeTab = 'album';
                  detailPresetId = $event;
                "
                @back-to-album="albumState.activeTab = 'album'"
              />
            </div>
          </div>
        </div>

        <!-- 邮票详情翻面弹窗 -->
        <StampDetailModal
          :item="detailItem"
          :theme="activeTheme"
          :active-character="albumState.activeCharacter"
          :has-prev-slot="hasPrevDetailSlot"
          :has-next-slot="hasNextDetailSlot"
          @close="detailPresetId = null"
          @select-character="selectCharacter"
          @drawn="closeStampAlbum"
          @sent-to-studio="closeStampAlbum"
          @prev-slot="stepDetailSlot(-1)"
          @next-slot="stepDetailSlot(1)"
        />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* ==================== 新邮票入册轻通知浮条 ==================== */
.bsa-unlock-toast {
  position: fixed;
  right: 18px;
  bottom: calc(22px + env(safe-area-inset-bottom, 0px));
  z-index: 2147483000;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 9px 12px 9px 9px;
  max-width: min(330px, calc(100vw - 28px));
  border-radius: 12px;
  background: var(--bsa-cover-bg);
  color: var(--bsa-cover-text);
  border: 1px solid var(--bsa-cover-border);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42);
  cursor: pointer;
}

.bsa-toast-thumb {
  width: 44px;
  height: 54px;
  border-radius: 6px;
  overflow: hidden;
  flex: 0 0 auto;
  border: 1px solid var(--bsa-cover-border);
}

.bsa-toast-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bsa-toast-thumb img.is-blurred {
  filter: blur(10px);
}

.bsa-toast-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bsa-toast-kicker {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--bsa-cover-accent);
}

.bsa-toast-title {
  font-family: var(--bsa-font-serif);
  font-size: 13.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-toast-sub {
  font-size: 11px;
  color: var(--bsa-cover-muted);
}

.bsa-toast-close {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: var(--bsa-cover-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* ==================== 全屏独立画册容器 ==================== */
.bsa-overlay {
  position: fixed;
  /* 展开四方向定位 + %/vh/dvh 三层渐进兜底，杜绝移动端 WebView 不认 inset/dvh 导致塌陷上推 */
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  height: 100vh;
  height: 100dvh;
  z-index: 2147483050;
  background: var(--bsa-backdrop);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  overflow: hidden;
}

.bsa-book-shell {
  position: relative;
  width: 100%;
  max-width: 1140px;
  height: 90%;
  height: 90vh;
  height: min(90dvh, 880px);
  max-height: 880px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  overflow: hidden;
  background: var(--bsa-cover-bg);
  border: 1.5px solid var(--bsa-cover-border);
  box-shadow:
    0 32px 76px rgba(0, 0, 0, 0.56),
    inset 0 0 0 4px rgba(255, 255, 255, 0.04);
}

/* 皇家邮政：四角烫金包角 */
.bsa-corner {
  position: absolute;
  width: 22px;
  height: 22px;
  z-index: 6;
  pointer-events: none;
  border-color: var(--bsa-cover-accent);
  opacity: 0.72;
}
.bsa-corner--tl {
  top: 7px;
  left: 7px;
  border-top: 2px solid;
  border-left: 2px solid;
  border-top-left-radius: 6px;
}
.bsa-corner--tr {
  top: 7px;
  right: 7px;
  border-top: 2px solid;
  border-right: 2px solid;
  border-top-right-radius: 6px;
}
.bsa-corner--bl {
  bottom: 7px;
  left: 7px;
  border-bottom: 2px solid;
  border-left: 2px solid;
  border-bottom-left-radius: 6px;
}
.bsa-corner--br {
  bottom: 7px;
  right: 7px;
  border-bottom: 2px solid;
  border-right: 2px solid;
  border-bottom-right-radius: 6px;
}

/* 顶部装帧栏（桌面单行；手机端自动变为两行绝不重叠） */
.bsa-topbar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  color: var(--bsa-cover-text);
  border-bottom: 1px solid var(--bsa-cover-border);
}

.bsa-topbar-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.bsa-top-tools {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 0 0 auto;
}

.bsa-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.bsa-brand-emblem {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(255, 255, 255, 0.07);
  color: var(--bsa-cover-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.bsa-brand-titles {
  min-width: 0;
}

.bsa-brand-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.bsa-brand-name {
  margin: 0;
  font-family: var(--bsa-font-serif);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.bsa-brand-edition {
  font-family: var(--bsa-font-display);
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--bsa-cover-accent);
  opacity: 0.9;
  white-space: nowrap;
}

.bsa-brand-progress {
  font-size: 12px;
  color: var(--bsa-cover-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-seg-tabs {
  flex: 0 0 auto;
  display: inline-flex;
  padding: 3px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(0, 0, 0, 0.18);
  order: -1;
}

.bsa-seg-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--bsa-cover-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.bsa-seg-btn.is-active {
  background: var(--bsa-cover-accent);
  color: #19130b;
}

.bsa-icon-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(255, 255, 255, 0.07);
  color: var(--bsa-cover-text);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease;
}

.bsa-icon-pill:hover {
  background: rgba(255, 255, 255, 0.15);
}

.bsa-icon-pill.is-on {
  border-color: var(--bsa-cover-accent);
  color: var(--bsa-cover-accent);
}

.bsa-icon-pill.is-scanning {
  border-color: #f0b86c;
  color: #f0b86c;
}

.bsa-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(255, 255, 255, 0.07);
  color: var(--bsa-cover-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 主题浮层选择器 */
.bsa-theme-popover-wrap {
  position: relative;
}

.bsa-theme-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 272px;
  padding: 12px;
  border-radius: 12px;
  background: var(--bsa-page-bg);
  color: var(--bsa-page-ink);
  border: 1px solid var(--bsa-cover-border);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.36);
  z-index: 15;
}

.bsa-theme-menu-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 700;
}

.bsa-theme-menu-head small {
  font-size: 11px;
  font-weight: 400;
  color: var(--bsa-page-muted);
}

.bsa-theme-options {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.bsa-theme-opt {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-card-bg);
}

.bsa-theme-opt.is-active {
  border-color: var(--bsa-accent);
  box-shadow: 0 0 0 1px var(--bsa-accent);
}

.bsa-theme-opt-main {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 4px;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.bsa-theme-swatch {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  flex: 0 0 auto;
  border: 1px solid rgba(0, 0, 0, 0.14);
}

.bsa-swatch--royal-post {
  background: linear-gradient(135deg, #16362b 50%, #f4ebd8 50%);
}
.bsa-swatch--star-journal {
  background: linear-gradient(135deg, #323e66 50%, #edf2fc 50%);
}
.bsa-swatch--obsidian-gold {
  background: linear-gradient(135deg, #0d0f14 55%, #e2be74 100%);
}

.bsa-theme-opt-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.bsa-theme-opt-text strong {
  font-size: 12.5px;
}

.bsa-theme-opt-text small {
  font-size: 11px;
  color: var(--bsa-page-muted);
}

.bsa-theme-bind-btn {
  flex: 0 0 auto;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
  color: var(--bsa-page-ink);
  font-size: 11px;
  cursor: pointer;
}

.bsa-theme-reset-btn {
  margin-top: 8px;
  width: 100%;
  padding: 6px;
  border-radius: 8px;
  border: 1px dashed var(--bsa-page-line);
  background: transparent;
  color: var(--bsa-page-muted);
  font-size: 11.5px;
  cursor: pointer;
}

/* 兼容提醒条 & 扫描进度条 */
.bsa-compat-banner,
.bsa-scan-bar {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 18px;
  font-size: 12px;
  background: rgba(224, 187, 113, 0.14);
  color: var(--bsa-cover-text);
  border-bottom: 1px solid var(--bsa-cover-border);
}

.bsa-compat-banner {
  justify-content: flex-start;
}

.bsa-scan-cancel {
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  background: transparent;
  color: var(--bsa-cover-text);
  font-size: 11.5px;
  cursor: pointer;
}

/* 书页主体 + 星砂手账活页环 */
.bsa-book-body {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  max-width: 100%;
  overflow: hidden;
  display: flex;
  padding: 10px;
  gap: 0;
}

.bsa-binder-rings {
  flex: 0 0 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  padding: 28px 0;
  z-index: 2;
  margin-right: -12px;
  pointer-events: none;
}

.bsa-ring-unit {
  position: relative;
  width: 26px;
  height: 16px;
  display: flex;
  align-items: center;
}

.bsa-ring-hole {
  position: absolute;
  right: 0;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(114, 86, 66, 0.28);
  box-shadow: inset 1px 1px 2px rgba(64, 44, 30, 0.35);
}

.bsa-ring-wire {
  position: absolute;
  left: 0;
  right: 4px;
  height: 7px;
  border-radius: 999px;
  background: linear-gradient(180deg, #f3f6ff 0%, #aeb9da 52%, #6d7aa4 100%);
  box-shadow: 0 2px 4px rgba(34, 42, 74, 0.3);
}

.bsa-book-page {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: 12px;
  border: 1px solid var(--bsa-page-line);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--bsa-page-ink);
}

.bsa-tab-pane {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.bsa-theme--star-journal .bsa-book-page {
  padding-left: 10px;
}

/* 筛选与视角控制条 */
.bsa-controls {
  position: relative;
  z-index: 6;
  flex: 0 0 auto;
  padding: 11px 18px 9px;
  border-bottom: 1px dashed var(--bsa-page-line);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bsa-controls-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.bsa-view-switcher {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bsa-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.bsa-pill-btn.is-active {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

.bsa-char-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.bsa-char-select-ico {
  position: absolute;
  left: 11px;
  pointer-events: none;
  color: var(--bsa-page-muted);
}

.bsa-char-select-arrow {
  position: absolute;
  right: 10px;
  pointer-events: none;
  color: var(--bsa-page-muted);
}

.bsa-char-select-wrap.is-selected .bsa-char-select {
  border-color: var(--bsa-accent);
  color: var(--bsa-accent);
  font-weight: 600;
}

.bsa-char-select {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  padding: 6px 26px 6px 29px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  min-width: 124px;
  max-width: 190px;
  cursor: pointer;
  text-overflow: ellipsis;
}

.bsa-search-line {
  flex: 1 1 240px;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.bsa-search-box {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 210px;
  max-width: 300px;
  min-width: 0;
}

.bsa-search-ico {
  position: absolute;
  left: 10px;
  color: var(--bsa-page-muted);
  pointer-events: none;
}

.bsa-search-input {
  width: 100%;
  padding: 6px 10px 6px 30px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  outline: none;
}

.bsa-search-input:focus {
  border-color: var(--bsa-accent);
}

.bsa-current-char-btn {
  flex: 0 0 auto;
  max-width: 136px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-accent-soft);
  color: var(--bsa-accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.bsa-current-char-btn.is-active {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

.bsa-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex: 0 0 auto;
}

.bsa-current-char-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 分类区：默认最多显示两行可滑动；点击「全部分类」在下方展开完整列表，再点收起 */
.bsa-cat-section {
  position: relative;
}

.bsa-cat-tabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-content: flex-start;
  gap: 6px;
  max-height: 64px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1px 2px 3px 0;
  transition: max-height 0.22s ease;
}

.bsa-cat-tabs.is-expanded {
  max-height: 36vh;
  max-height: 36dvh;
  padding: 8px;
  border-radius: 10px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
}

.bsa-cat-tab {
  flex: 0 0 auto;
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  line-height: 1.35;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
}

.bsa-cat-tab > span {
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-cat-tab small {
  opacity: 0.72;
  font-size: 11px;
}

.bsa-cat-tab.is-active {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

.bsa-cat-chevron {
  transition: transform 0.2s ease;
}

.bsa-cat-chevron.is-rotated {
  transform: rotate(180deg);
}

.bsa-controls-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 8px;
}

.bsa-status-group {
  flex: 1 1 auto;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.bsa-mini-tab {
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--bsa-page-muted);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.bsa-mini-tab.is-active {
  border-color: var(--bsa-page-line);
  background: var(--bsa-accent-soft);
  color: var(--bsa-accent);
  font-weight: 600;
}

.bsa-sort-popover-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.bsa-sort-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 9px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
}

.bsa-sort-trigger:hover,
.bsa-sort-trigger.is-active {
  border-color: var(--bsa-accent);
  background: var(--bsa-accent-soft);
  color: var(--bsa-accent);
}

.bsa-sort-arrow {
  transition: transform 0.18s ease;
}

.bsa-sort-arrow.is-rotated {
  transform: rotate(180deg);
}

.bsa-sort-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 162px;
  padding: 5px;
  border-radius: 11px;
  background: var(--bsa-card-bg);
  color: var(--bsa-page-ink);
  border: 1px solid var(--bsa-cover-border);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.28);
  z-index: 16;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bsa-sort-opt {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 9px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--bsa-page-ink);
  text-align: left;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease;
}

.bsa-sort-opt:hover {
  background: var(--bsa-page-bg-2);
}

.bsa-sort-opt.is-active {
  background: var(--bsa-accent-soft);
  color: var(--bsa-accent);
}

.bsa-sort-opt-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.bsa-sort-opt-text strong {
  font-size: 12.5px;
  font-weight: 600;
}

.bsa-sort-opt-text small {
  font-size: 10.5px;
  color: var(--bsa-page-muted);
}

.bsa-sort-opt.is-active .bsa-sort-opt-text small {
  color: inherit;
  opacity: 0.82;
}

.bsa-right-tools {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
}

.bsa-fullscreen-btn {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.16s ease, color 0.16s ease;
}

.bsa-fullscreen-btn:hover {
  border-color: var(--bsa-accent);
  color: var(--bsa-accent);
}

.bsa-immersive-exit {
  position: absolute;
  top: calc(14px + env(safe-area-inset-top, 0px));
  right: 16px;
  z-index: 12;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(16, 20, 28, 0.72);
  color: #f6f3ec;
  backdrop-filter: blur(8px);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28);
}

.bsa-book-shell.is-immersive .bsa-book-body {
  padding: 6px;
}

.bsa-book-shell.is-immersive .bsa-page-stage {
  padding-top: 46px;
}

/* 书页翻转微过渡 */
.bsa-page-next-enter-active,
.bsa-page-next-leave-active,
.bsa-page-prev-enter-active,
.bsa-page-prev-leave-active {
  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.bsa-page-next-enter-from {
  opacity: 0;
  transform: translateX(18px);
}
.bsa-page-next-leave-to {
  opacity: 0;
  transform: translateX(-18px);
}
.bsa-page-prev-enter-from {
  opacity: 0;
  transform: translateX(-18px);
}
.bsa-page-prev-leave-to {
  opacity: 0;
  transform: translateX(18px);
}

.bsa-layout-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.16s ease;
}

.bsa-layout-btn.is-dense {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

/* 书页邮票网格区 */
.bsa-page-stage {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 20px 20px;
}

.bsa-stamp-grid {
  display: grid;
}

.bsa-stamp-grid--grid9 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px 16px;
}

.bsa-stamp-grid--grid24 {
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px 10px;
}

.bsa-empty-stage {
  min-height: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  color: var(--bsa-page-muted);
  padding: 24px;
}

.bsa-empty-badge {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 1.5px dashed var(--bsa-empty-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bsa-accent);
}

.bsa-empty-stage h4 {
  margin: 4px 0 0;
  font-family: var(--bsa-font-serif);
  font-size: 16px;
  color: var(--bsa-page-ink);
}

.bsa-empty-stage p {
  margin: 0;
  font-size: 13px;
  max-width: 420px;
}

/* 底部翻页栏 */
.bsa-pager {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 18px;
  border-top: 1px dashed var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
}

.bsa-page-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.bsa-page-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.bsa-page-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--bsa-font-serif);
}

.bsa-page-jump {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 700;
}

.bsa-page-input {
  width: 48px;
  padding: 2px 4px;
  text-align: center;
  border-radius: 6px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-family: var(--bsa-font-serif);
  font-size: 13px;
  font-weight: 700;
  outline: none;
}

.bsa-page-input:focus {
  border-color: var(--bsa-accent);
}

.bsa-page-total {
  font-size: 12px;
  color: var(--bsa-page-muted);
}

/* 过渡动画 */
.bsa-fade-enter-active,
.bsa-fade-leave-active {
  transition: opacity 0.2s ease;
}
.bsa-fade-enter-from,
.bsa-fade-leave-to {
  opacity: 0;
}

.bsa-toast-slide-enter-active,
.bsa-toast-slide-leave-active {
  transition: all 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}
.bsa-toast-slide-enter-from,
.bsa-toast-slide-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

/* ==================== 移动端深度适配（单手触控 + 零重叠） ==================== */
@media (max-width: 960px) {
  .bsa-stamp-grid--grid9 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px 12px;
  }
  .bsa-stamp-grid--grid24 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px 8px;
  }
}

@media (max-width: 720px) {
  .bsa-unlock-toast {
    left: 14px;
    right: 14px;
    max-width: none;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  }
  .bsa-overlay {
    padding: 0;
    align-items: stretch;
    justify-content: stretch;
  }
  .bsa-book-shell {
    width: 100%;
    max-width: none;
    height: 100%;
    height: 100vh;
    height: 100dvh;
    max-height: 100%;
    max-height: 100vh;
    max-height: 100dvh;
    border-radius: 0;
    border: none;
  }
  .bsa-corner {
    display: none;
  }
  /* 手机顶栏清晰双行：上行标题+工具图标，下行通栏页签切换，绝不叠字 */
  .bsa-topbar {
    flex-direction: column;
    align-items: stretch;
    gap: 9px;
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
  }
  .bsa-topbar-main {
    width: 100%;
    gap: 8px;
  }
  .bsa-seg-tabs {
    order: 0;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .bsa-seg-btn {
    justify-content: center;
    padding: 6px 10px;
    font-size: 12.5px;
  }
  .bsa-top-tools {
    gap: 6px;
  }
  .bsa-icon-pill {
    padding: 0;
    width: 32px;
    height: 32px;
    justify-content: center;
  }
  .bsa-close-btn {
    width: 32px;
    height: 32px;
  }
  .bsa-brand-edition,
  .bsa-hide-sm {
    display: none;
  }
  .bsa-brand-name {
    font-size: 15.5px;
  }
  .bsa-brand-progress {
    font-size: 11px;
  }
  .bsa-brand-emblem {
    width: 32px;
    height: 32px;
  }
  .bsa-book-body {
    padding: 6px;
  }
  .bsa-binder-rings {
    display: none;
  }
  .bsa-theme--star-journal .bsa-book-page {
    padding-left: 0;
  }
  /* 手机控制区强迫症级齐平排版 */
  .bsa-controls {
    padding: 10px 10px 8px;
    gap: 8px;
  }
  .bsa-controls-top {
    flex-direction: column;
    align-items: stretch;
    gap: 7px;
  }
  .bsa-view-switcher {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    width: 100%;
  }
  .bsa-pill-btn {
    width: 100%;
    padding: 6px 8px;
    font-size: 12px;
  }
  .bsa-char-select-wrap {
    width: 100%;
  }
  .bsa-char-select {
    max-width: none;
    min-width: 0;
    width: 100%;
    font-size: 12px;
  }
  .bsa-search-line {
    width: 100%;
    flex: 0 0 auto;
    gap: 7px;
  }
  .bsa-search-box {
    max-width: none;
    flex: 1 1 auto;
  }
  .bsa-current-char-btn {
    max-width: 118px;
    padding: 5px 9px;
    font-size: 11.5px;
  }
  .bsa-cat-tabs {
    max-height: 60px;
    gap: 5px;
  }
  .bsa-cat-tab {
    padding: 3px 8px;
    font-size: 11.5px;
  }
  .bsa-controls-bottom {
    gap: 6px;
  }
  .bsa-mini-tab {
    padding: 4px 7px;
    font-size: 11.5px;
  }
  .bsa-sort-trigger {
    padding: 4px 7px;
    font-size: 11.5px;
    gap: 3px;
  }
  .bsa-sort-menu {
    left: 50%;
    transform: translateX(-50%);
    min-width: 152px;
  }
  .bsa-layout-btn {
    padding: 4px 8px;
    font-size: 11.5px;
  }
  .bsa-page-stage {
    padding: 10px 10px 14px;
  }
  /* 手机端默认 9 宫格（3列），图库模式 24 图（4列） */
  .bsa-stamp-grid--grid9 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px 8px;
  }
  .bsa-stamp-grid--grid24 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 7px 6px;
  }
  .bsa-pager {
    padding: 9px 10px calc(9px + env(safe-area-inset-bottom, 0px));
  }
  .bsa-page-btn {
    padding: 6px 11px;
    font-size: 12px;
  }
}
</style>
