<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import BsaIcon from '@/components/BsaIcon.vue';
import {
  deleteBonusImageFile,
  openImageInStudio,
  triggerBonusDrawForPreset,
} from '@/core/bridgeClient';
import { isImageRecordNsfw } from '@/core/nsfw';
import {
  extractArtistNameFromMeta,
  fetchImageSidecarMeta,
  formatArtistBundleFromMeta,
  verifyAndPruneMissingImage,
} from '@/core/scanner';
import { downloadImageToDevice, toImageSrc } from '@/st/stApi';
import {
  albumState,
  patchImageArtistName,
  removeStampImage,
  setCharacterCover,
  setGlobalCover,
  setImageManualNsfw,
} from '@/store/albumStore';
import type {
  AlbumThemeId,
  BonusGenerationMetaLike,
  DisplayStampItem,
  StampImageRecord,
} from '@/types/bridge';

const props = defineProps<{
  item: DisplayStampItem | null;
  theme: AlbumThemeId;
  activeCharacter: string | null;
  hasPrevSlot?: boolean;
  hasNextSlot?: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'select-character', character: string): void;
  (e: 'drawn'): void;
  (e: 'sent-to-studio'): void;
  (e: 'prev-slot'): void;
  (e: 'next-slot'): void;
}>();

const flipped = ref(false);
const selectedPath = ref('');
const tempUnmask = ref(false);
const broken = ref(false);
const copiedPrompt = ref(false);
const copiedArtist = ref(false);
const deleteModalOpen = ref(false);
const deleting = ref(false);
const downloading = ref(false);
const lightboxOpen = ref(false);
const lightboxZoomed = ref(false);
const sidecarMeta = ref<BonusGenerationMetaLike | null>(null);
let sidecarLoadSeq = 0;

const gallery = computed<StampImageRecord[]>(() => {
  if (!props.item) return [];
  return props.item.visibleImages.length ? props.item.visibleImages : props.item.allImages;
});

watch(
  () => [props.item?.presetId, props.activeCharacter],
  () => {
    flipped.value = false;
    tempUnmask.value = false;
    broken.value = false;
    deleteModalOpen.value = false;
    deleting.value = false;
    copiedPrompt.value = false;
    copiedArtist.value = false;
    lightboxOpen.value = false;
    lightboxZoomed.value = false;
    sidecarMeta.value = null;
    if (props.item) {
      selectedPath.value = props.item.coverPath || gallery.value[gallery.value.length - 1]?.path || '';
    } else {
      selectedPath.value = '';
    }
  },
  { immediate: true },
);

function openLightbox(): void {
  if (masked.value || broken.value || !currentImage.value) return;
  lightboxZoomed.value = false;
  lightboxOpen.value = true;
}

function closeLightbox(): void {
  lightboxOpen.value = false;
  lightboxZoomed.value = false;
}

const currentImageIndex = computed(() => {
  if (!gallery.value.length) return -1;
  const idx = gallery.value.findIndex(i => i.path === selectedPath.value);
  return idx >= 0 ? idx : gallery.value.length - 1;
});

const currentImage = computed<StampImageRecord | null>(() => {
  if (currentImageIndex.value < 0) return null;
  return gallery.value[currentImageIndex.value] ?? null;
});

// 切换图片时按需读取侧写 JSON（带内存缓存），补齐历史入册图的画师串名称、画师串正文与规格摘要
watch(
  () => [props.item?.presetId, currentImage.value?.path] as const,
  async ([presetId, imgPath]) => {
    const seq = ++sidecarLoadSeq;
    sidecarMeta.value = null;
    copiedArtist.value = false;
    if (!presetId || !imgPath) return;
    const meta = await fetchImageSidecarMeta(imgPath);
    if (seq !== sidecarLoadSeq) return;
    sidecarMeta.value = meta;
    const artistName = extractArtistNameFromMeta(meta);
    if (artistName && currentImage.value && !currentImage.value.artistName) {
      patchImageArtistName(presetId, imgPath, artistName);
    }
  },
  { immediate: true },
);

function stepSameSlotImage(delta: number): void {
  if (gallery.value.length <= 1) return;
  const nextIdx = (currentImageIndex.value + delta + gallery.value.length) % gallery.value.length;
  selectImage(gallery.value[nextIdx].path);
}

// 大图区域与灯箱左右滑动：专门切换同一款盲盒内的多张叠卡（绝不在图片上叠加遮挡按钮）
let stageTouchX = 0;
let stageTouchY = 0;

function onStageTouchStart(e: TouchEvent): void {
  if (e.touches.length !== 1) return;
  stageTouchX = e.touches[0].clientX;
  stageTouchY = e.touches[0].clientY;
}

function onStageTouchEnd(e: TouchEvent): void {
  if (e.changedTouches.length !== 1 || gallery.value.length <= 1) return;
  if (lightboxOpen.value && lightboxZoomed.value) return;
  const dx = e.changedTouches[0].clientX - stageTouchX;
  const dy = e.changedTouches[0].clientY - stageTouchY;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35) {
    stepSameSlotImage(dx < 0 ? 1 : -1);
  }
}

// 捕获阶段键盘导航：独立 Esc 分层退出（确认窗 → 灯箱 → 详情页）+ 桌面端 ← / → 方向键切换同款图
function onModalKeydown(e: KeyboardEvent): void {
  if (!props.item) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopImmediatePropagation();
    e.stopPropagation();
    if (deleteModalOpen.value) {
      if (!deleting.value) deleteModalOpen.value = false;
    } else if (lightboxOpen.value) {
      closeLightbox();
    } else {
      emit('close');
    }
    return;
  }

  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    if (deleteModalOpen.value || gallery.value.length <= 1) return;
    if (flipped.value && !lightboxOpen.value) return;
    const active = document.activeElement as HTMLElement | null;
    if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    e.stopPropagation();
    stepSameSlotImage(e.key === 'ArrowRight' ? 1 : -1);
  }
}

onMounted(() => {
  window.addEventListener('keydown', onModalKeydown, true);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onModalKeydown, true);
});

const currentSlot = computed(() => (props.item ? albumState.data.slots[props.item.presetId] ?? null : null));
const currentPreset = computed(
  () => (props.item ? albumState.library?.presets.find(p => p.id === props.item!.presetId) ?? null : null),
);

const currentImgNsfw = computed(() => {
  if (!currentImage.value) return !!props.item?.isNsfw;
  return isImageRecordNsfw(currentImage.value, currentSlot.value, currentPreset.value);
});

const masked = computed(() => albumState.prefs.privacyMask && currentImgNsfw.value && !tempUnmask.value);

const displayArtistName = computed(() => {
  const name = currentImage.value?.artistName?.trim() || sidecarMeta.value?.artist?.name?.trim() || '';
  if (name) return name;
  return sidecarMeta.value?.artist?.prompt?.trim() ? '未命名画师串' : '';
});
const displayArtistBundle = computed(() => formatArtistBundleFromMeta(sidecarMeta.value));

const specSummary = computed(() => {
  const m = sidecarMeta.value;
  if (!m) return '';
  const parts: string[] = [];
  if (m.model) parts.push(m.model);
  if (m.width && m.height) parts.push(`${m.width}×${m.height}`);
  if (m.params?.sampler) parts.push(m.params.sampler);
  if (typeof m.params?.steps === 'number') parts.push(`${m.params.steps} 步`);
  if (typeof m.params?.cfg === 'number') parts.push(`CFG ${m.params.cfg}`);
  if (m.vibes?.length) {
    parts.push(`Vibe: ${m.vibes.map(v => v.name || '未命名').join('、')}`);
  }
  return parts.join(' · ');
});

const isGlobalCover = computed(() => {
  if (!currentSlot.value || !currentImage.value) return false;
  return currentSlot.value.globalCoverPath === currentImage.value.path;
});

const isCharCover = computed(() => {
  if (!props.activeCharacter || !currentSlot.value || !currentImage.value) return false;
  return currentSlot.value.characterCovers[props.activeCharacter] === currentImage.value.path;
});

const isServerDeletableImage = computed(() =>
  /^user\/images\//i.test(currentImage.value?.path ?? ''),
);

function selectImage(path: string): void {
  selectedPath.value = path;
  broken.value = false;
  deleteModalOpen.value = false;
  lightboxZoomed.value = false;
}

function applyCover(scope: 'global' | 'character'): void {
  if (!props.item || !currentImage.value) return;
  if (scope === 'character' && props.activeCharacter) {
    if (setCharacterCover(props.item.presetId, props.activeCharacter, currentImage.value.path)) {
      toastr?.success?.(`已设为「${props.activeCharacter}」专属册封面`, '特典集邮册');
    }
  } else {
    if (setGlobalCover(props.item.presetId, currentImage.value.path)) {
      toastr?.success?.('已设为图鉴封面', '特典集邮册');
    }
  }
}

function toggleManualNsfw(): void {
  if (!props.item || !currentImage.value) return;
  const next = !currentImgNsfw.value;
  setImageManualNsfw(props.item.presetId, currentImage.value.path, next);
  tempUnmask.value = !next;
  toastr?.info?.(next ? '已为这张特典开启私密遮罩' : '已取消这张特典的私密遮罩', '特典集邮册');
}

function requestDeleteImage(): void {
  if (!props.item || !currentImage.value || deleting.value) return;
  deleteModalOpen.value = true;
}

function resolveRemainingInCurrentView(presetId: string): StampImageRecord[] {
  const slot = albumState.data.slots[presetId];
  if (!slot) return [];
  if (props.activeCharacter) {
    return slot.images.filter(i => i.character === props.activeCharacter);
  }
  return slot.images;
}

async function confirmDeleteImage(): Promise<void> {
  if (!props.item || !currentImage.value || deleting.value) return;
  const presetId = props.item.presetId;
  const path = currentImage.value.path;
  const prevIdx = Math.max(0, currentImageIndex.value);

  deleting.value = true;
  try {
    const fileRes = await deleteBonusImageFile(path);
    removeStampImage(presetId, path, { immediate: true });
    deleteModalOpen.value = false;
    lightboxOpen.value = false;

    const remaining = resolveRemainingInCurrentView(presetId);
    if (!remaining.length) {
      emit('close');
    } else {
      selectedPath.value = remaining[Math.min(prevIdx, remaining.length - 1)].path;
      broken.value = false;
    }
    toastr?.info?.(
      fileRes.deletedFile
        ? '已永久删除原图文件，并同步移出集邮册记录'
        : '已从集邮册移出该条历史图记录（不删磁盘原文件）',
      '特典集邮册',
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : '删除失败，请检查服务端连接';
    toastr?.warning?.(msg, '特典集邮册');
  } finally {
    deleting.value = false;
  }
}

function handleSendToStudio(): void {
  if (!currentImage.value || broken.value) return;
  const ok = openImageInStudio({
    path: currentImage.value.path,
    character: currentImage.value.character,
    prompt: currentImage.value.prompt,
    seed: currentImage.value.seed,
  });
  if (ok) {
    emit('sent-to-studio');
    emit('close');
  } else {
    toastr?.warning?.('未检测到支持绘台联动的柏宝绘·二创冬雪版，请升级冬雪版后再试', '特典集邮册');
  }
}

async function handleDownloadImage(): Promise<void> {
  if (!currentImage.value || downloading.value) return;
  downloading.value = true;
  try {
    const title = props.item?.displayTitle || '特典画片';
    const charName = currentImage.value.character || '';
    const ok = await downloadImageToDevice(
      currentImage.value.path,
      charName ? `${charName}_${title}` : title,
    );
    if (ok) toastr?.success?.('已开始下载原图', '特典集邮册');
    else toastr?.warning?.('原图下载失败，请稍后重试', '特典集邮册');
  } finally {
    downloading.value = false;
  }
}

async function handleImageError(): Promise<void> {
  broken.value = true;
  const presetId = props.item?.presetId;
  const path = currentImage.value?.path;
  if (!presetId || !path) return;
  const prevIdx = Math.max(0, currentImageIndex.value);
  const status = await verifyAndPruneMissingImage(path);
  if (status === 'pruned') {
    const remaining = resolveRemainingInCurrentView(presetId);
    if (!remaining.length) {
      emit('close');
    } else {
      selectedPath.value = remaining[Math.min(prevIdx, remaining.length - 1)].path;
      broken.value = false;
    }
    toastr?.info?.('检测到该原图已删除，已从集邮册同步移出', '特典集邮册');
  }
}

async function copyPrompt(): Promise<void> {
  const text = currentImage.value?.prompt || props.item?.libraryPrompt || '';
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copiedPrompt.value = true;
    setTimeout(() => {
      copiedPrompt.value = false;
    }, 1800);
  } catch {
    toastr?.warning?.('复制失败，请手动选中复制', '特典集邮册');
  }
}

async function copyArtistPrompt(): Promise<void> {
  const text = displayArtistBundle.value || displayArtistName.value;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copiedArtist.value = true;
    setTimeout(() => {
      copiedArtist.value = false;
    }, 1800);
  } catch {
    toastr?.warning?.('复制失败，请手动选中复制', '特典集邮册');
  }
}

function handleDrawNow(): void {
  if (!props.item) return;
  const ok = triggerBonusDrawForPreset(props.item.presetId);
  if (ok) {
    emit('drawn');
    emit('close');
  } else {
    toastr?.warning?.('请先进入一个角色聊天，再从集邮册补抽这一款盲盒', '特典集邮册');
  }
}

function formatDateTime(ts: number | null | undefined): string {
  if (!ts) return '未知时间';
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
</script>

<template>
  <div v-if="item" class="bsa-detail-mask" @click.self="emit('close')">
    <div class="bsa-detail-sheet" :class="`bsa-theme--${theme}`" role="dialog" aria-modal="true">
      <!-- 顶部栏 -->
      <header class="bsa-detail-head">
        <div class="bsa-detail-titles">
          <div class="bsa-detail-name-row">
            <h3 class="bsa-detail-title">
              {{ !item.unlocked && masked ? '私密限定 · 未解锁' : item.displayTitle }}
            </h3>
            <span class="bsa-detail-cat">{{ item.categoryLabel }}</span>
            <span v-if="item.archived" class="bsa-detail-tag">典藏绝版</span>
          </div>
          <p v-if="item.currentLibraryTitle" class="bsa-detail-renamed">
            原解锁名已保留 · 当前词库名：{{ item.currentLibraryTitle }}
          </p>
        </div>

        <div class="bsa-detail-head-actions">
          <button
            v-if="item.unlocked"
            type="button"
            class="bsa-action-pill"
            :class="{ 'is-active': flipped }"
            @click="flipped = !flipped"
          >
            <BsaIcon name="flip" :size="14" />
            <span>{{ flipped ? '看正面画片' : '翻看邮票背面' }}</span>
          </button>
          <button type="button" class="bsa-close-circle" title="关闭" @click="emit('close')">
            <BsaIcon name="close" :size="16" />
          </button>
        </div>
      </header>

      <!-- 主内容区 -->
      <div class="bsa-detail-body bsa-scroll">
        <!-- 已解锁模式 -->
        <template v-if="item.unlocked && currentImage">
          <!-- 正面：无遮挡大图（点击放大灯箱） + 下方小图切同款 + 双视角换封面 -->
          <div v-if="!flipped" class="bsa-detail-front">
            <div
              class="bsa-detail-stage"
              @touchstart.passive="onStageTouchStart"
              @touchend.passive="onStageTouchEnd"
            >
              <template v-if="!broken">
                <img
                  class="bsa-detail-img"
                  :class="{ 'is-blurred': masked, 'is-clickable': !masked }"
                  :src="toImageSrc(currentImage.path)"
                  :alt="item.displayTitle"
                  :title="masked ? '' : '点击放大查看原图'"
                  @click="openLightbox"
                  @error="handleImageError"
                />
              </template>
              <div v-else class="bsa-detail-broken">
                <BsaIcon name="image" :size="36" />
                <p>原图路径已失效（可能已在图库删除或更换了设备）</p>
                <small>{{ currentImage.path }}</small>
              </div>

              <div v-if="masked && !broken" class="bsa-detail-veil">
                <div class="bsa-veil-seal"><BsaIcon name="lock" :size="22" /></div>
                <p>已启用私密遮罩保护</p>
                <button type="button" class="bsa-veil-open-btn" @click="tempUnmask = true">
                  <BsaIcon name="eye" :size="14" /> 临时掀开查看
                </button>
              </div>
            </div>

            <!-- 题记语录条 -->
            <blockquote v-if="currentImage.note && !masked" class="bsa-detail-note">
              「{{ currentImage.note }}」
            </blockquote>

            <!-- 画师串展示条（正面仅清爽展示画师串名称，不放复制按钮） -->
            <div v-if="displayArtistName && !masked" class="bsa-artist-bar">
              <span class="bsa-artist-tag">
                <BsaIcon name="brush" :size="13" />
                <span class="bsa-artist-label">画师串</span>
                <strong class="bsa-artist-name">{{ displayArtistName }}</strong>
              </span>
            </div>

            <!-- 操作栏：设为图鉴封面 / 标记私密遮罩 / 删除 / 绘台 -->
            <div class="bsa-detail-toolbar">
              <button
                v-if="activeCharacter"
                type="button"
                class="bsa-tool-btn"
                :class="{ 'is-current': isCharCover }"
                @click="applyCover('character')"
              >
                <BsaIcon name="crown" :size="14" />
                <span>{{ isCharCover ? '当前角色封面' : `设为「${activeCharacter}」封面` }}</span>
              </button>

              <button
                type="button"
                class="bsa-tool-btn"
                :class="{ 'is-current': isGlobalCover }"
                @click="applyCover('global')"
              >
                <BsaIcon name="crown" :size="14" />
                <span>{{ isGlobalCover ? '当前图鉴封面' : '设为图鉴封面' }}</span>
              </button>

              <button type="button" class="bsa-tool-btn" @click="toggleManualNsfw">
                <BsaIcon :name="currentImgNsfw ? 'unlock' : 'lock'" :size="14" />
                <span>{{ currentImgNsfw ? '取消私密遮罩' : '标记私密遮罩' }}</span>
              </button>

              <button
                type="button"
                class="bsa-tool-btn bsa-tool-btn--danger"
                :disabled="deleting"
                @click="requestDeleteImage"
              >
                <BsaIcon name="trash" :size="14" />
                <span>删除</span>
              </button>

              <button
                type="button"
                class="bsa-tool-btn bsa-tool-btn--studio"
                :disabled="broken"
                title="送入柏宝绘绘台（图生图 / 重绘 / 修图 / 精准参考）"
                @click="handleSendToStudio"
              >
                <BsaIcon name="send-studio" :size="14" />
                <span>绘台</span>
              </button>
            </div>

            <!-- 同款多图缩略条（叠卡挑选） -->
            <div v-if="gallery.length > 1" class="bsa-strip-section">
              <div class="bsa-strip-label">
                同款已收录 {{ gallery.length }} 张（点选预览或更换封面）
              </div>
              <div class="bsa-strip-list bsa-scroll">
                <button
                  v-for="(img, idx) in gallery"
                  :key="img.path"
                  type="button"
                  class="bsa-strip-thumb"
                  :class="{ 'is-selected': img.path === currentImage.path }"
                  @click="selectImage(img.path)"
                >
                  <img
                    :src="toImageSrc(img.path)"
                    :alt="`第 ${idx + 1} 张`"
                    :class="{
                      'is-blurred': albumState.prefs.privacyMask && isImageRecordNsfw(img, currentSlot, currentPreset),
                    }"
                    loading="lazy"
                  />
                  <span class="bsa-strip-char">{{ img.character }}</span>
                </button>
              </div>
            </div>

            <!-- 触发过的角色徽章栏（总图鉴也能一眼看谁触发过并一键跳转） -->
            <div v-if="item.triggeredCharacters.length" class="bsa-chars-bar">
              <span class="bsa-chars-label">
                <BsaIcon name="users" :size="13" /> 触发过此特典的角色：
              </span>
              <div class="bsa-chars-chips">
                <button
                  v-for="ch in item.triggeredCharacters"
                  :key="ch.name"
                  type="button"
                  class="bsa-char-chip"
                  :class="{ 'is-active': ch.name === activeCharacter }"
                  @click="emit('select-character', ch.name); emit('close')"
                >
                  <span>{{ ch.name }}</span>
                  <small>×{{ ch.count }}</small>
                </button>
              </div>
            </div>
          </div>

          <!-- 背面：明信片档案页 -->
          <div v-else class="bsa-detail-back">
            <div class="bsa-postcard">
              <div class="bsa-postcard-head">
                <span class="bsa-postcard-kicker">POSTCARD ARCHIVE · 特典档案卡</span>
                <span class="bsa-postcard-stamp">{{ formatDateTime(currentImage.unlockedAt) }}</span>
              </div>

              <div class="bsa-postcard-grid">
                <div class="bsa-postcard-row">
                  <span class="bsa-k">保留原名</span>
                  <span class="bsa-v">{{ item.displayTitle }}</span>
                </div>
                <div v-if="item.currentLibraryTitle" class="bsa-postcard-row">
                  <span class="bsa-k">现词库名</span>
                  <span class="bsa-v">{{ item.currentLibraryTitle }}</span>
                </div>
                <div class="bsa-postcard-row">
                  <span class="bsa-k">归属角色</span>
                  <span class="bsa-v">{{ currentImage.character }}</span>
                </div>
                <div v-if="currentImage.cast.length" class="bsa-postcard-row">
                  <span class="bsa-k">画面参演</span>
                  <span class="bsa-v">{{ currentImage.cast.join(' · ') }}</span>
                </div>
                <div class="bsa-postcard-row">
                  <span class="bsa-k">解锁进度</span>
                  <span class="bsa-v">共 {{ item.allImages.length }} 张 · 涉及 {{ item.triggeredCharacters.length }} 位角色</span>
                </div>
                <div v-if="displayArtistName" class="bsa-postcard-row">
                  <span class="bsa-k">画师串</span>
                  <span class="bsa-v bsa-v--artist">
                    <strong>{{ displayArtistName }}</strong>
                    <button
                      v-if="displayArtistBundle && !masked"
                      type="button"
                      class="bsa-copy-btn bsa-copy-btn--inline"
                      @click="copyArtistPrompt"
                    >
                      <BsaIcon :name="copiedArtist ? 'check' : 'copy'" :size="11" />
                      <span>{{ copiedArtist ? '已复制' : '复制' }}</span>
                    </button>
                  </span>
                </div>
                <div v-if="displayArtistBundle && !masked" class="bsa-postcard-row bsa-postcard-row--box">
                  <span class="bsa-k">整串内容</span>
                  <pre class="bsa-prompt-box bsa-prompt-box--artist bsa-scroll">{{ displayArtistBundle }}</pre>
                </div>
                <div v-if="specSummary" class="bsa-postcard-row">
                  <span class="bsa-k">出图规格</span>
                  <span class="bsa-v">{{ specSummary }}</span>
                </div>
                <div v-if="currentImage.seed !== null" class="bsa-postcard-row">
                  <span class="bsa-k">生成种子</span>
                  <span class="bsa-v">{{ currentImage.seed }}</span>
                </div>
                <div class="bsa-postcard-row">
                  <span class="bsa-k">图片链路</span>
                  <span class="bsa-v bsa-v--mono">{{ currentImage.path }}</span>
                </div>
              </div>

              <div v-if="currentImage.note" class="bsa-postcard-note">
                <span class="bsa-k">特典题记</span>
                <p>「{{ currentImage.note }}」</p>
              </div>

              <div v-if="currentImage.prompt" class="bsa-postcard-prompt">
                <div class="bsa-prompt-head">
                  <span class="bsa-k">生图提示词</span>
                  <button type="button" class="bsa-copy-btn" @click="copyPrompt">
                    <BsaIcon :name="copiedPrompt ? 'check' : 'copy'" :size="12" />
                    <span>{{ copiedPrompt ? '已复制' : '复制' }}</span>
                  </button>
                </div>
                <pre class="bsa-prompt-box bsa-scroll">{{ masked ? '（私密遮罩开启中，请先在正面掀开查看）' : currentImage.prompt }}</pre>
              </div>
            </div>
          </div>
        </template>

        <!-- 未解锁模式 -->
        <div v-else class="bsa-locked-detail">
          <div class="bsa-locked-emblem">
            <BsaIcon :name="masked ? 'lock' : 'gift'" :size="36" />
          </div>
          <h4>{{ masked ? '私密限定 · 尚未解锁' : item.displayTitle }}</h4>
          <p class="bsa-locked-desc">
            分类：{{ item.categoryLabel }} · 尚未在任何聊天中收集到这款特典盲盒。
          </p>
          <div v-if="item.libraryPrompt && !masked" class="bsa-locked-preview">
            <span class="bsa-k">盲盒风格指引</span>
            <p>{{ item.libraryPrompt }}</p>
          </div>
          <button
            v-if="albumState.bridgeConnected"
            type="button"
            class="bsa-draw-cta"
            @click="handleDrawNow"
          >
            <BsaIcon name="sparkles" :size="15" />
            <span>去当前楼层补抽这一款</span>
          </button>
        </div>
      </div>

      <!-- 底部跨款切换栏 + 不挡图的同款多图切换控件（支持键盘 ← / → 方向键） -->
      <footer v-if="hasPrevSlot || hasNextSlot || gallery.length > 1" class="bsa-detail-footnav">
        <button
          type="button"
          class="bsa-slot-nav-btn"
          :disabled="!hasPrevSlot"
          @click="emit('prev-slot')"
        >
          <BsaIcon name="chevron-left" :size="15" />
          <span>上一款特典</span>
        </button>

        <div v-if="gallery.length > 1" class="bsa-same-slot-pager" title="点击切换同款图，或按键盘 ← / → 方向键">
          <button
            type="button"
            class="bsa-same-step-btn"
            aria-label="上一张同款图"
            @click="stepSameSlotImage(-1)"
          >
            <BsaIcon name="chevron-left" :size="14" />
          </button>
          <span class="bsa-same-step-label">同款 {{ currentImageIndex + 1 }}/{{ gallery.length }}</span>
          <button
            type="button"
            class="bsa-same-step-btn"
            aria-label="下一张同款图"
            @click="stepSameSlotImage(1)"
          >
            <BsaIcon name="chevron-right" :size="14" />
          </button>
        </div>
        <span v-else class="bsa-slot-nav-hint">点击图片可放大查看</span>

        <button
          type="button"
          class="bsa-slot-nav-btn"
          :disabled="!hasNextSlot"
          @click="emit('next-slot')"
        >
          <span>下一款特典</span>
          <BsaIcon name="chevron-right" :size="15" />
        </button>
      </footer>
    </div>

    <!-- 删除原图二次确认弹窗 -->
    <div
      v-if="deleteModalOpen && currentImage"
      class="bsa-confirm-mask"
      role="alertdialog"
      aria-modal="true"
      aria-label="确认删除图片"
      @click.self="!deleting && (deleteModalOpen = false)"
    >
      <div class="bsa-confirm-card">
        <div class="bsa-confirm-head">
          <span class="bsa-confirm-icon"><BsaIcon name="trash" :size="18" /></span>
          <h4>{{ isServerDeletableImage ? '确认永久删除这张图片？' : '确认移出这条历史图记录？' }}</h4>
        </div>

        <div class="bsa-confirm-preview">
          <div class="bsa-confirm-thumb">
            <img
              :src="toImageSrc(currentImage.path)"
              :alt="item.displayTitle"
              :class="{ 'is-blurred': masked }"
            />
          </div>
          <div class="bsa-confirm-info">
            <strong>{{ item.displayTitle }}</strong>
            <small>{{ currentImage.character }} · {{ formatDateTime(currentImage.unlockedAt) }}</small>
            <small v-if="displayArtistName">画师串：{{ displayArtistName }}</small>
          </div>
        </div>

        <p class="bsa-confirm-desc">
          <template v-if="isServerDeletableImage">
            将同步删除服务器<strong>原始图片文件</strong>、侧写元数据与集邮册记录，删除后无法恢复。
          </template>
          <template v-else>
            该图片为早期历史图，确认后将仅从集邮册移出记录，不删除磁盘原文件。
          </template>
        </p>

        <div class="bsa-confirm-actions">
          <button
            type="button"
            class="bsa-confirm-btn"
            :disabled="deleting"
            @click="deleteModalOpen = false"
          >
            取消
          </button>
          <button
            type="button"
            class="bsa-confirm-btn bsa-confirm-btn--danger"
            :disabled="deleting"
            @click="confirmDeleteImage"
          >
            {{ deleting ? '删除中…' : isServerDeletableImage ? '确认永久删除' : '确认移出' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 全屏无遮挡原图放大灯箱（支持手机左右滑 + 桌面 ← / → 方向键 + 顶栏外置切换与下载） -->
    <div
      v-if="lightboxOpen && currentImage && !masked"
      class="bsa-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="放大查看原图"
      @click.self="closeLightbox"
    >
      <div class="bsa-lightbox-top">
        <div class="bsa-lightbox-left">
          <span class="bsa-lightbox-cap">{{ item.displayTitle }}</span>
          <div v-if="gallery.length > 1" class="bsa-lightbox-pager">
            <button
              type="button"
              class="bsa-lightbox-step"
              aria-label="上一张同款图"
              @click="stepSameSlotImage(-1)"
            >
              <BsaIcon name="chevron-left" :size="15" />
            </button>
            <span class="bsa-lightbox-count">{{ currentImageIndex + 1 }}/{{ gallery.length }}</span>
            <button
              type="button"
              class="bsa-lightbox-step"
              aria-label="下一张同款图"
              @click="stepSameSlotImage(1)"
            >
              <BsaIcon name="chevron-right" :size="15" />
            </button>
          </div>
        </div>
        <div class="bsa-lightbox-actions">
          <button
            type="button"
            class="bsa-lightbox-btn"
            :disabled="downloading"
            title="保存原图到本地设备"
            @click="handleDownloadImage"
          >
            <BsaIcon name="download" :size="15" />
            <span class="bsa-lb-hide-xs">{{ downloading ? '下载中…' : '下载原图' }}</span>
          </button>
          <button
            type="button"
            class="bsa-lightbox-btn"
            @click="lightboxZoomed = !lightboxZoomed"
          >
            <BsaIcon :name="lightboxZoomed ? 'minimize' : 'maximize'" :size="15" />
            <span class="bsa-lb-hide-xs">{{ lightboxZoomed ? '适应屏幕' : '放大原图' }}</span>
          </button>
          <button type="button" class="bsa-lightbox-close" title="关闭灯箱 (Esc)" @click="closeLightbox">
            <BsaIcon name="close" :size="18" />
          </button>
        </div>
      </div>

      <div
        class="bsa-lightbox-canvas bsa-scroll"
        @click.self="closeLightbox"
        @touchstart.passive="onStageTouchStart"
        @touchend.passive="onStageTouchEnd"
      >
        <img
          :src="toImageSrc(currentImage.path)"
          :alt="item.displayTitle"
          class="bsa-lightbox-img"
          :class="{ 'is-zoomed': lightboxZoomed }"
          @click.stop="lightboxZoomed = !lightboxZoomed"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.bsa-detail-mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  height: 100vh;
  height: 100dvh;
  z-index: 20;
  background: rgba(8, 10, 14, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.bsa-detail-sheet {
  width: 100%;
  max-width: 760px;
  max-height: 90%;
  max-height: 90vh;
  max-height: min(90dvh, 840px);
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background: var(--bsa-page-bg);
  color: var(--bsa-page-ink);
  border: 1px solid var(--bsa-cover-border);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.48);
}

.bsa-detail-head {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  background: var(--bsa-cover-bg);
  color: var(--bsa-cover-text);
  border-bottom: 1px solid var(--bsa-cover-border);
}

.bsa-detail-titles {
  min-width: 0;
}

.bsa-detail-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.bsa-detail-title {
  margin: 0;
  font-family: var(--bsa-font-serif);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
}

.bsa-detail-cat,
.bsa-detail-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  color: var(--bsa-cover-accent);
  background: rgba(255, 255, 255, 0.06);
}

.bsa-detail-renamed {
  margin: 4px 0 0;
  font-size: 11.5px;
  color: var(--bsa-cover-muted);
}

.bsa-detail-head-actions {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.bsa-action-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(255, 255, 255, 0.08);
  color: var(--bsa-cover-text);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.18s ease;
}

.bsa-action-pill:hover,
.bsa-action-pill.is-active {
  background: var(--bsa-cover-accent);
  color: #16120c;
  border-color: var(--bsa-cover-accent);
}

.bsa-close-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--bsa-cover-border);
  background: rgba(255, 255, 255, 0.06);
  color: var(--bsa-cover-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.bsa-detail-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 16px 18px 20px;
}

.bsa-detail-stage {
  position: relative;
  width: 100%;
  min-height: 220px;
  max-height: 52vh;
  max-height: 52dvh;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
  display: flex;
  align-items: center;
  justify-content: center;
}

.bsa-detail-img {
  max-width: 100%;
  max-height: 52vh;
  max-height: 52dvh;
  object-fit: contain;
  display: block;
}

.bsa-detail-img.is-clickable {
  cursor: zoom-in;
}

.bsa-detail-img.is-blurred {
  filter: blur(28px) brightness(0.65);
}

/* 全屏放大原图灯箱 */
.bsa-lightbox {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  height: 100vh;
  height: 100dvh;
  z-index: 40;
  background: rgba(6, 8, 12, 0.94);
  display: flex;
  flex-direction: column;
}

.bsa-lightbox-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 10px;
  color: #f4efe6;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.56), transparent);
}

.bsa-lightbox-left {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.bsa-lightbox-cap {
  font-family: var(--bsa-font-serif);
  font-size: 13.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-lightbox-pager {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.bsa-lightbox-step {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.bsa-lightbox-step:hover {
  background: rgba(255, 255, 255, 0.18);
}

.bsa-lightbox-count {
  font-size: 11.5px;
  padding: 0 4px;
  font-variant-numeric: tabular-nums;
}

.bsa-lightbox-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}

.bsa-lightbox-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 12px;
  cursor: pointer;
}

.bsa-lightbox-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.bsa-lightbox-canvas {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 14px calc(18px + env(safe-area-inset-bottom, 0px));
}

.bsa-lightbox-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
  cursor: zoom-in;
  border-radius: 4px;
}

.bsa-lightbox-img.is-zoomed {
  max-width: none;
  max-height: none;
  width: auto;
  height: auto;
  cursor: zoom-out;
  margin: auto;
}

.bsa-detail-footnav {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px calc(9px + env(safe-area-inset-bottom, 0px));
  border-top: 1px dashed var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
}

.bsa-slot-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.bsa-slot-nav-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.bsa-slot-nav-hint {
  font-size: 11px;
  color: var(--bsa-page-muted);
  text-align: center;
}

.bsa-same-slot-pager {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 4px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
}

.bsa-same-step-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: var(--bsa-page-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.bsa-same-step-btn:hover {
  background: var(--bsa-accent-soft);
  color: var(--bsa-accent);
}

.bsa-same-step-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--bsa-page-ink);
  padding: 0 2px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.bsa-detail-veil {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: var(--bsa-mask-bg);
  color: var(--bsa-mask-text);
}

.bsa-veil-seal {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1.5px solid var(--bsa-mask-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.bsa-veil-open-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 16px;
  border-radius: 999px;
  border: 1px solid var(--bsa-mask-border);
  background: rgba(255, 255, 255, 0.14);
  color: var(--bsa-mask-text);
  font-size: 13px;
  cursor: pointer;
}

.bsa-detail-broken {
  padding: 28px 16px;
  text-align: center;
  color: var(--bsa-page-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.bsa-detail-note {
  margin: 12px 0 0;
  padding: 8px 14px;
  border-left: 3px solid var(--bsa-accent);
  background: var(--bsa-accent-soft);
  border-radius: 0 8px 8px 0;
  font-family: var(--bsa-font-serif);
  font-size: 13.5px;
  color: var(--bsa-page-ink);
}

.bsa-artist-bar {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 11px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-page-bg-2);
  min-width: 0;
}

.bsa-artist-tag {
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--bsa-accent);
  font-size: 12px;
}

.bsa-artist-label {
  flex: 0 0 auto;
  color: var(--bsa-page-muted);
}

.bsa-artist-name {
  min-width: 0;
  color: var(--bsa-page-ink);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-detail-toolbar {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bsa-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.16s ease;
}

.bsa-tool-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.bsa-tool-btn:hover:not(:disabled) {
  border-color: var(--bsa-accent);
}

.bsa-tool-btn.is-current {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

.bsa-tool-btn--danger {
  color: #c24653;
}

.bsa-tool-btn--studio {
  color: var(--bsa-accent);
  font-weight: 600;
}

/* 删除原图二次确认弹窗 */
.bsa-confirm-mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 45;
  background: rgba(8, 10, 14, 0.66);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.bsa-confirm-card {
  width: 100%;
  max-width: 390px;
  padding: 18px;
  border-radius: 14px;
  background: var(--bsa-page-bg);
  color: var(--bsa-page-ink);
  border: 1px solid var(--bsa-cover-border);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.46);
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.bsa-confirm-head {
  display: flex;
  align-items: center;
  gap: 9px;
}

.bsa-confirm-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: rgba(194, 70, 83, 0.14);
  color: #c24653;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.bsa-confirm-head h4 {
  margin: 0;
  font-family: var(--bsa-font-serif);
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.3;
}

.bsa-confirm-preview {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 9px 10px;
  border-radius: 10px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
}

.bsa-confirm-thumb {
  width: 48px;
  height: 60px;
  border-radius: 6px;
  overflow: hidden;
  flex: 0 0 auto;
  background: var(--bsa-card-bg);
}

.bsa-confirm-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bsa-confirm-thumb img.is-blurred {
  filter: blur(10px);
}

.bsa-confirm-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bsa-confirm-info strong {
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-confirm-info small {
  font-size: 11px;
  color: var(--bsa-page-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-confirm-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--bsa-page-muted);
}

.bsa-confirm-desc strong {
  color: #c24653;
}

.bsa-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.bsa-confirm-btn {
  padding: 7px 15px;
  border-radius: 9px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.bsa-confirm-btn--danger {
  background: #c24653;
  color: #fff;
  border-color: transparent;
}

.bsa-confirm-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.bsa-strip-section {
  margin-top: 14px;
}

.bsa-strip-label {
  font-size: 12px;
  color: var(--bsa-page-muted);
  margin-bottom: 8px;
}

.bsa-strip-list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.bsa-strip-thumb {
  position: relative;
  flex: 0 0 auto;
  width: 68px;
  height: 88px;
  padding: 0;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid transparent;
  background: var(--bsa-page-bg-2);
  cursor: pointer;
}

.bsa-strip-thumb.is-selected {
  border-color: var(--bsa-accent);
}

.bsa-strip-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.bsa-strip-thumb img.is-blurred {
  filter: blur(10px);
}

.bsa-strip-char {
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

.bsa-chars-bar {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed var(--bsa-page-line);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bsa-chars-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--bsa-page-muted);
}

.bsa-chars-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.bsa-char-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 12px;
  cursor: pointer;
}

.bsa-char-chip.is-active {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  border-color: transparent;
}

/* 明信片背面 */
.bsa-postcard {
  padding: 16px;
  border-radius: 10px;
  background: var(--bsa-card-bg);
  border: 1px solid var(--bsa-page-line);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bsa-postcard-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--bsa-page-line);
  font-family: var(--bsa-font-display);
  font-size: 12px;
  color: var(--bsa-accent);
  letter-spacing: 0.08em;
}

.bsa-postcard-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.bsa-postcard-row {
  display: grid;
  grid-template-columns: 78px minmax(0, 1fr);
  gap: 10px;
  font-size: 13px;
  align-items: start;
}

.bsa-postcard-row--box .bsa-k {
  padding-top: 8px;
}

.bsa-prompt-box--artist {
  max-height: 160px;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
}

.bsa-k {
  color: var(--bsa-page-muted);
  font-size: 12px;
}

.bsa-v {
  color: var(--bsa-page-ink);
  word-break: break-word;
}

.bsa-v--artist {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.bsa-copy-btn--inline {
  padding: 2px 7px;
  font-size: 11px;
}

.bsa-v--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  opacity: 0.85;
}

.bsa-postcard-note p {
  margin: 4px 0 0;
  font-family: var(--bsa-font-serif);
  font-size: 14px;
}

.bsa-prompt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.bsa-copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid var(--bsa-page-line);
  background: var(--bsa-chip-bg);
  color: var(--bsa-page-ink);
  font-size: 11.5px;
  cursor: pointer;
}

.bsa-prompt-box {
  margin: 0;
  padding: 10px;
  max-height: 160px;
  overflow: auto;
  border-radius: 8px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
  font-size: 11.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--bsa-page-ink);
}

/* 未解锁详情 */
.bsa-locked-detail {
  padding: 28px 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.bsa-locked-emblem {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  border: 1.5px dashed var(--bsa-empty-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--bsa-accent);
}

.bsa-locked-detail h4 {
  margin: 4px 0 0;
  font-family: var(--bsa-font-serif);
  font-size: 18px;
}

.bsa-locked-desc {
  margin: 0;
  font-size: 13px;
  color: var(--bsa-page-muted);
}

.bsa-locked-preview {
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--bsa-page-bg-2);
  border: 1px solid var(--bsa-page-line);
  font-size: 12.5px;
}

.bsa-locked-preview p {
  margin: 4px 0 0;
  line-height: 1.6;
}

.bsa-draw-cta {
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: 999px;
  border: none;
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 640px) {
  .bsa-detail-mask {
    padding: 0;
    align-items: flex-end;
  }
  .bsa-detail-sheet {
    width: 100%;
    max-height: 92%;
    max-height: 92vh;
    max-height: 92dvh;
    border-radius: 18px 18px 0 0;
  }
  .bsa-detail-head {
    padding: 12px 14px;
  }
  .bsa-detail-body {
    padding: 12px 14px calc(18px + env(safe-area-inset-bottom, 0px));
  }
  .bsa-detail-toolbar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 7px;
  }
  .bsa-tool-btn {
    width: 100%;
    justify-content: center;
    padding: 7px 8px;
    font-size: 12px;
    gap: 5px;
  }
  .bsa-lb-hide-xs {
    display: none;
  }
  .bsa-lightbox-btn {
    padding: 6px 8px;
  }
  .bsa-detail-footnav {
    padding: 8px 10px calc(8px + env(safe-area-inset-bottom, 0px));
    gap: 6px;
  }
  .bsa-slot-nav-btn {
    padding: 5px 9px;
    font-size: 11.5px;
  }
  .bsa-same-step-label {
    font-size: 11px;
  }
}
</style>
