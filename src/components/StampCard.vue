<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import BsaIcon from '@/components/BsaIcon.vue';
import { verifyAndPruneMissingImage } from '@/core/scanner';
import { toImageSrc } from '@/st/stApi';
import type { AlbumLayoutMode, AlbumThemeId, DisplayStampItem } from '@/types/bridge';

const props = defineProps<{
  item: DisplayStampItem;
  index: number;
  theme: AlbumThemeId;
  layoutMode: AlbumLayoutMode;
  privacyMask: boolean;
  activeCharacter: string | null;
}>();

const emit = defineEmits<{
  (e: 'open', item: DisplayStampItem): void;
}>();

const broken = ref(false);
const tempPeek = ref(false);

watch(
  () => [props.item.presetId, props.item.coverPath, props.privacyMask],
  () => {
    broken.value = false;
    tempPeek.value = false;
  },
);

const imgSrc = computed(() => (props.item.coverPath ? toImageSrc(props.item.coverPath) : ''));
const masked = computed(() => props.privacyMask && props.item.isNsfw && !tempPeek.value);
const countInView = computed(() => props.item.visibleImages.length);

const serialNo = computed(() => `NO.${String(props.index + 1).padStart(3, '0')}`);

const postmarkDate = computed(() => {
  const ts = props.item.lastUnlockedAt || props.item.firstUnlockedAt;
  if (!ts) return 'POST';
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
});

const charSubtitle = computed(() => {
  if (!props.item.unlocked) return props.item.categoryLabel;
  if (props.activeCharacter) {
    return countInView.value > 1 ? `${props.activeCharacter} · ${countInView.value} 张` : props.activeCharacter;
  }
  const chars = props.item.triggeredCharacters;
  if (!chars.length) return props.item.categoryLabel;
  if (chars.length === 1) return chars[0].name;
  return `${chars[0].name} 等 ${chars.length} 位`;
});

const tapeVariant = computed(() => `bsa-tape--${(props.index % 4) + 1}`);
const tiltStyle = computed(() => {
  if (props.theme !== 'star-journal') return {};
  const angles = [-1.15, 0.95, -0.7, 1.2, -0.9, 0.75];
  return { '--bsa-tilt': `${angles[props.index % angles.length]}deg` };
});

function togglePeek(e: Event): void {
  e.stopPropagation();
  tempPeek.value = !tempPeek.value;
}

function handleImageError(): void {
  broken.value = true;
  const path = props.item.coverPath;
  if (path) {
    void verifyAndPruneMissingImage(path);
  }
}
</script>

<template>
  <article
    class="bsa-stamp"
    :class="[
      `bsa-stamp--${theme}`,
      `bsa-stamp--${layoutMode}`,
      item.unlocked ? 'is-unlocked' : 'is-locked',
      { 'is-masked': masked, 'is-archived': item.archived },
    ]"
    :style="tiltStyle"
    role="button"
    tabindex="0"
    @click="emit('open', item)"
    @keydown.enter.prevent="emit('open', item)"
  >
    <!-- 星砂手账：顶部半透明和纸胶带 -->
    <div v-if="theme === 'star-journal'" class="bsa-washi-tape" :class="tapeVariant" aria-hidden="true" />

    <!-- 邮票外框（皇家邮政含真实锯齿齿孔、黑金典藏含透明卡膜高光） -->
    <div class="bsa-stamp-frame">
      <!-- 顶部细眉：编号 + 复数角标/绝版章 -->
      <div class="bsa-stamp-top">
        <span class="bsa-stamp-serial">{{ serialNo }}</span>
        <div class="bsa-stamp-badges">
          <span v-if="item.archived" class="bsa-badge bsa-badge--archived">绝版</span>
          <span v-if="item.unlocked && countInView > 1" class="bsa-badge bsa-badge--count">×{{ countInView }}</span>
          <span v-if="item.isNsfw && !privacyMask" class="bsa-badge bsa-badge--nsfw">私密</span>
        </div>
      </div>

      <!-- 主画窗 -->
      <div class="bsa-stamp-media">
        <template v-if="item.unlocked && imgSrc && !broken">
          <img
            class="bsa-stamp-img"
            :class="{ 'is-blurred': masked }"
            :src="imgSrc"
            :alt="masked ? '私密特典已遮罩' : item.displayTitle"
            loading="lazy"
            decoding="async"
            @error="handleImageError"
          />
          <!-- 黑金典藏透明卡膜反光层 -->
          <div v-if="theme === 'obsidian-gold' && !masked" class="bsa-foil-sheen" aria-hidden="true" />

          <!-- 私密封缄遮罩 -->
          <div v-if="masked" class="bsa-privacy-veil">
            <div class="bsa-seal-emblem">
              <BsaIcon name="lock" :size="18" />
            </div>
            <span class="bsa-veil-title">
              {{ theme === 'royal-post' ? '火漆封缄' : theme === 'star-journal' ? '硫酸纸遮罩' : '私密典藏' }}
            </span>
            <button type="button" class="bsa-peek-btn" title="临时掀开预览" @click="togglePeek">
              <BsaIcon name="eye" :size="13" />
              <span>掀开预览</span>
            </button>
          </div>

          <!-- 临时掀开后的重新盖回小钮 -->
          <button
            v-else-if="privacyMask && item.isNsfw && tempPeek"
            type="button"
            class="bsa-remask-btn"
            title="重新盖上私密遮罩"
            @click="togglePeek"
          >
            <BsaIcon name="eye-off" :size="13" />
          </button>

          <!-- 皇家邮政：双环复古圆形日戳 -->
          <svg
            v-if="theme === 'royal-post' && !masked"
            class="bsa-postmark-svg"
            viewBox="0 0 88 88"
            aria-hidden="true"
          >
            <circle cx="44" cy="44" r="39" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2" />
            <circle cx="44" cy="44" r="31" fill="none" stroke="currentColor" stroke-width="1.2" />
            <line x1="14" y1="36" x2="74" y2="36" stroke="currentColor" stroke-width="1" />
            <line x1="14" y1="52" x2="74" y2="52" stroke="currentColor" stroke-width="1" />
            <text x="44" y="27" text-anchor="middle" font-size="8" letter-spacing="1.6" fill="currentColor">POSTAGE</text>
            <text x="44" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">{{ postmarkDate }}</text>
            <text x="44" y="65" text-anchor="middle" font-size="7.5" letter-spacing="1.4" fill="currentColor">COLLECTED</text>
          </svg>
        </template>

        <!-- 链路失效（原图已被移出或删除） -->
        <div v-else-if="item.unlocked && broken" class="bsa-stamp-broken">
          <BsaIcon name="image" :size="24" />
          <span class="bsa-broken-title">原图链路失效</span>
          <span class="bsa-broken-sub">点击切换同款或整理</span>
        </div>

        <!-- 未解锁占位邮票槽 -->
        <div v-else class="bsa-stamp-empty">
          <div class="bsa-empty-ornament" aria-hidden="true">
            <BsaIcon :name="item.isNsfw && privacyMask ? 'lock' : 'stamp'" :size="24" />
          </div>
          <span class="bsa-empty-label">
            {{ item.isNsfw && privacyMask ? '私密待寄达' : '待寄达 · UNCOLLECTED' }}
          </span>
          <span class="bsa-empty-cat">{{ item.categoryLabel }}</span>
        </div>
      </div>

      <!-- 底部铭牌（始终保留原名称） -->
      <div class="bsa-stamp-foot">
        <div class="bsa-stamp-title" :title="masked && !item.unlocked ? '私密特典' : item.displayTitle">
          {{ !item.unlocked && masked ? '私密限定 · 未解锁' : item.displayTitle }}
        </div>
        <div class="bsa-stamp-meta">
          <span class="bsa-stamp-sub">{{ charSubtitle }}</span>
          <span v-if="item.unlocked" class="bsa-stamp-date">{{ postmarkDate }}</span>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.bsa-stamp {
  position: relative;
  cursor: pointer;
  outline: none;
  user-select: none;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), filter 0.24s ease;
}

.bsa-stamp:focus-visible .bsa-stamp-frame {
  outline: 2px solid var(--bsa-accent);
  outline-offset: 3px;
}

.bsa-stamp:hover {
  transform: translateY(-4px);
}

.bsa-stamp-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--bsa-card-bg);
  box-shadow: var(--bsa-card-shadow);
  overflow: hidden;
  height: 100%;
}

/* ==================== 主题 1：皇家邮政 · 真实齿孔邮票 ==================== */
.bsa-stamp--royal-post .bsa-stamp-frame {
  padding: 9px 9px 10px;
  border-radius: 2px;
  background:
    radial-gradient(circle at 0 50%, transparent 4px, var(--bsa-card-bg) 4.4px) left center / 100% 14px repeat-y,
    radial-gradient(circle at 100% 50%, transparent 4px, var(--bsa-card-bg) 4.4px) right center / 100% 14px repeat-y;
  background-color: var(--bsa-card-bg);
  border: 1px solid rgba(173, 137, 74, 0.32);
  /* 齿孔穿孔边缘滤镜微质感 */
  box-shadow:
    inset 0 0 0 3px var(--bsa-card-bg),
    inset 0 0 0 4px rgba(176, 141, 79, 0.42),
    0 10px 24px rgba(42, 27, 12, 0.16),
    0 2px 5px rgba(42, 27, 12, 0.1);
}

.bsa-stamp--royal-post.is-locked .bsa-stamp-frame {
  background: var(--bsa-empty-bg);
  border: 1.5px dashed var(--bsa-empty-border);
  box-shadow: inset 0 0 0 4px rgba(246, 239, 224, 0.6);
}

.bsa-postmark-svg {
  position: absolute;
  right: -10px;
  bottom: -10px;
  width: 68px;
  height: 68px;
  color: rgba(128, 30, 38, 0.68);
  transform: rotate(-16deg);
  pointer-events: none;
  mix-blend-mode: multiply;
}

/* ==================== 主题 2：星砂手账 · 活页手作剪贴 ==================== */
.bsa-stamp--star-journal {
  transform: rotate(var(--bsa-tilt, 0deg));
}

.bsa-stamp--star-journal:hover {
  transform: rotate(0deg) translateY(-5px) scale(1.015);
  z-index: 3;
}

.bsa-stamp--star-journal .bsa-stamp-frame {
  padding: 10px 10px 12px;
  border-radius: 7px;
  border: 1px solid rgba(132, 148, 198, 0.34);
  box-shadow:
    0 10px 24px rgba(45, 58, 98, 0.11),
    0 2px 5px rgba(45, 58, 98, 0.06);
}

.bsa-stamp--star-journal.is-locked .bsa-stamp-frame {
  background: rgba(246, 248, 255, 0.72);
  border: 1.5px dashed rgba(124, 142, 194, 0.45);
  box-shadow: none;
}

.bsa-washi-tape {
  position: absolute;
  top: -9px;
  left: 50%;
  width: 68px;
  height: 19px;
  transform: translateX(-50%) rotate(-2.5deg);
  z-index: 4;
  opacity: 0.86;
  pointer-events: none;
  box-shadow: 0 2px 5px rgba(80, 56, 40, 0.12);
  clip-path: polygon(
    0% 10%, 4% 0%, 96% 0%, 100% 12%,
    98% 35%, 100% 60%, 98% 85%, 100% 100%,
    4% 100%, 0% 88%, 2% 62%, 0% 36%
  );
}

.bsa-tape--1 {
  background: repeating-linear-gradient(
    45deg,
    rgba(138, 164, 224, 0.76) 0 6px,
    rgba(206, 221, 252, 0.84) 6px 12px
  );
}

.bsa-tape--2 {
  background: repeating-linear-gradient(
    -45deg,
    rgba(182, 154, 214, 0.76) 0 6px,
    rgba(232, 218, 248, 0.84) 6px 12px
  );
  transform: translateX(-50%) rotate(2.4deg);
}

.bsa-tape--3 {
  background:
    radial-gradient(circle at 8px 9px, rgba(255, 255, 255, 0.85) 1.4px, transparent 1.7px) 0 0 / 14px 14px,
    rgba(148, 206, 214, 0.74);
}

.bsa-tape--4 {
  background: repeating-linear-gradient(
    90deg,
    rgba(218, 168, 198, 0.74) 0 5px,
    rgba(246, 224, 238, 0.84) 5px 10px
  );
  transform: translateX(-50%) rotate(1.8deg);
}

/* ==================== 主题 3：黑金典藏 · 幻彩箔片珍藏卡 ==================== */
.bsa-stamp--obsidian-gold .bsa-stamp-frame {
  padding: 8px 8px 10px;
  border-radius: 10px;
  background: linear-gradient(160deg, #1d2029 0%, #14161d 100%);
  border: 1px solid rgba(228, 193, 122, 0.28);
  box-shadow:
    inset 0 1px 0 rgba(255, 232, 184, 0.14),
    0 12px 28px rgba(0, 0, 0, 0.52);
}

.bsa-stamp--obsidian-gold:hover .bsa-stamp-frame {
  border-color: rgba(235, 200, 128, 0.66);
  box-shadow:
    inset 0 1px 0 rgba(255, 236, 192, 0.26),
    0 16px 34px rgba(0, 0, 0, 0.68),
    0 0 18px rgba(228, 193, 122, 0.14);
}

.bsa-stamp--obsidian-gold.is-locked .bsa-stamp-frame {
  background: rgba(20, 22, 29, 0.65);
  border: 1px dashed rgba(228, 193, 122, 0.24);
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.45);
}

.bsa-foil-sheen {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  background: linear-gradient(
    118deg,
    transparent 20%,
    rgba(255, 235, 185, 0.08) 38%,
    rgba(255, 245, 214, 0.24) 48%,
    rgba(196, 226, 255, 0.1) 56%,
    transparent 72%
  );
  transform: translateX(-110%);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.bsa-stamp--obsidian-gold:hover .bsa-foil-sheen {
  transform: translateX(110%);
}

/* ==================== 邮票内部结构 ==================== */
.bsa-stamp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 0 2px 6px;
}

.bsa-stamp-serial {
  font-family: var(--bsa-font-display);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--bsa-page-muted);
}

.bsa-stamp-badges {
  display: flex;
  align-items: center;
  gap: 4px;
}

.bsa-badge {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  line-height: 1.45;
  letter-spacing: 0.03em;
}

.bsa-badge--count {
  background: var(--bsa-chip-active-bg);
  color: var(--bsa-chip-active-text);
}

.bsa-badge--archived {
  background: rgba(145, 96, 46, 0.18);
  color: var(--bsa-accent);
  border: 1px solid var(--bsa-page-line);
}

.bsa-badge--nsfw {
  background: rgba(168, 42, 62, 0.16);
  color: #b83a4e;
}

.bsa-stamp-media {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 4px;
  overflow: hidden;
  background: var(--bsa-page-bg-2);
}

.bsa-stamp--obsidian-gold .bsa-stamp-media {
  border-radius: 6px;
  border: 1px solid rgba(228, 193, 122, 0.16);
}

.bsa-stamp-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.32s ease, filter 0.25s ease;
}

.bsa-stamp:hover .bsa-stamp-img:not(.is-blurred) {
  transform: scale(1.035);
}

.bsa-stamp-img.is-blurred {
  filter: blur(22px) saturate(0.55) brightness(0.7);
  transform: scale(1.12);
}

/* 私密封缄遮罩 */
.bsa-privacy-veil {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: var(--bsa-mask-bg);
  border: 1px solid var(--bsa-mask-border);
  color: var(--bsa-mask-text);
  text-align: center;
}

.bsa-seal-emblem {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid var(--bsa-mask-border);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
}

.bsa-veil-title {
  font-family: var(--bsa-font-serif);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.bsa-peek-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--bsa-mask-border);
  background: rgba(255, 255, 255, 0.12);
  color: var(--bsa-mask-text);
  font-size: 11px;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.15s ease;
}

.bsa-peek-btn:hover {
  background: rgba(255, 255, 255, 0.22);
  transform: scale(1.04);
}

.bsa-remask-btn {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(15, 16, 20, 0.68);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
}

/* 失效 / 未解锁 */
.bsa-stamp-broken,
.bsa-stamp-empty {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px;
  text-align: center;
  color: var(--bsa-page-muted);
}

.bsa-empty-ornament {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px dashed var(--bsa-empty-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0.72;
}

.bsa-empty-label {
  font-family: var(--bsa-font-display);
  font-size: 11px;
  letter-spacing: 0.08em;
  opacity: 0.85;
}

.bsa-empty-cat,
.bsa-broken-sub {
  font-size: 11px;
  opacity: 0.65;
}

.bsa-broken-title {
  font-size: 12px;
  font-weight: 600;
}

/* 底部铭牌 */
.bsa-stamp-foot {
  padding: 8px 2px 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bsa-stamp-title {
  font-family: var(--bsa-font-serif);
  font-size: 13px;
  font-weight: 700;
  color: var(--bsa-page-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bsa-stamp-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  color: var(--bsa-page-muted);
}

.bsa-stamp-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsa-stamp-date {
  flex: 0 0 auto;
  font-family: var(--bsa-font-display);
  font-size: 11px;
  opacity: 0.85;
}

/* ==================== 紧凑档位适配（手机9宫格 & 图库24格） ==================== */
.bsa-stamp--grid24 .bsa-stamp-frame {
  padding: 5px 5px 6px;
}

.bsa-stamp--grid24 .bsa-washi-tape {
  width: 44px;
  height: 13px;
  top: -6px;
}

.bsa-stamp--grid24 .bsa-stamp-top {
  padding: 0 1px 4px;
}

.bsa-stamp--grid24 .bsa-stamp-serial {
  font-size: 9.5px;
}

.bsa-stamp--grid24 .bsa-badge {
  font-size: 9px;
  padding: 0 4px;
}

.bsa-stamp--grid24 .bsa-postmark-svg {
  width: 44px;
  height: 44px;
  right: -7px;
  bottom: -7px;
}

.bsa-stamp--grid24 .bsa-stamp-foot {
  padding: 5px 1px 0;
  gap: 1px;
}

.bsa-stamp--grid24 .bsa-stamp-title {
  font-size: 11px;
}

.bsa-stamp--grid24 .bsa-stamp-meta {
  font-size: 9.5px;
}

.bsa-stamp--grid24 .bsa-stamp-date {
  display: none;
}

.bsa-stamp--grid24 .bsa-empty-ornament {
  width: 30px;
  height: 30px;
}

.bsa-stamp--grid24 .bsa-empty-label {
  font-size: 9.5px;
}

.bsa-stamp--grid24 .bsa-empty-cat {
  display: none;
}

.bsa-stamp--grid24 .bsa-seal-emblem {
  width: 28px;
  height: 28px;
}

.bsa-stamp--grid24 .bsa-veil-title {
  font-size: 10px;
}

.bsa-stamp--grid24 .bsa-peek-btn {
  padding: 2px 6px;
  font-size: 9.5px;
}

@media (max-width: 720px) {
  /* 手机 9 宫格（3列）精细收紧内边距，保持优雅邮票细节不拥挤 */
  .bsa-stamp--grid9 .bsa-stamp-frame {
    padding: 6px 6px 7px;
  }
  .bsa-stamp--grid9 .bsa-washi-tape {
    width: 48px;
    height: 14px;
    top: -7px;
  }
  .bsa-stamp--grid9 .bsa-stamp-top {
    padding: 0 1px 4px;
  }
  .bsa-stamp--grid9 .bsa-stamp-serial {
    font-size: 9.5px;
  }
  .bsa-stamp--grid9 .bsa-badge {
    font-size: 9px;
    padding: 0 4px;
  }
  .bsa-stamp--grid9 .bsa-postmark-svg {
    width: 46px;
    height: 46px;
    right: -7px;
    bottom: -7px;
  }
  .bsa-stamp--grid9 .bsa-stamp-foot {
    padding: 5px 1px 0;
  }
  .bsa-stamp--grid9 .bsa-stamp-title {
    font-size: 11.5px;
  }
  .bsa-stamp--grid9 .bsa-stamp-meta {
    font-size: 10px;
  }
  .bsa-stamp--grid9 .bsa-stamp-date {
    display: none;
  }
  .bsa-stamp--grid9 .bsa-empty-ornament {
    width: 34px;
    height: 34px;
  }
  .bsa-stamp--grid9 .bsa-empty-label {
    font-size: 9.5px;
  }
  /* 手机 24 图库（4列）极简清爽展示 */
  .bsa-stamp--grid24 .bsa-stamp-top {
    display: none;
  }
  .bsa-stamp--grid24 .bsa-stamp-frame {
    padding: 3px 3px 5px;
  }
  .bsa-stamp--grid24 .bsa-stamp-title {
    font-size: 10px;
  }
  .bsa-stamp--grid24 .bsa-stamp-meta {
    display: none;
  }
  .bsa-stamp--grid24 .bsa-veil-title,
  .bsa-stamp--grid24 .bsa-peek-btn {
    display: none;
  }
}
</style>
