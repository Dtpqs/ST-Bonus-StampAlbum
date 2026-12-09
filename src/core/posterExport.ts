import { toImageSrc } from '@/st/stApi';
import type { AlbumStatsSummary } from '@/store/albumStore';
import type { AlbumThemeId } from '@/types/bridge';

export type PosterSlotCount = 6 | 9 | 12;

export interface PosterPickItem {
  path: string;
  title: string;
  character: string;
  categoryLabel?: string;
  isNsfw: boolean;
}

export interface PosterExportOptions {
  theme: AlbumThemeId;
  stats: AlbumStatsSummary;
  character: string | null;
  characterUnlockedSlots?: number;
  characterTotalImages?: number;
  slotCount: PosterSlotCount;
  pickedItems: PosterPickItem[];
  /** 主标题自定义部分（始终保留「集邮档案 · 」前缀） */
  customTitle?: string;
  /** 副标题自定义部分（始终保留顶部款式英文名） */
  customSubtitle?: string;
  privacyMask: boolean;
}

export interface ThemePalette {
  bgTop: string;
  bgBottom: string;
  frame: string;
  paper: string;
  paperSoft: string;
  ink: string;
  muted: string;
  accent: string;
  barTrack: string;
  cardBg: string;
  styleEn: string;
  styleZh: string;
}

const PALETTES: Record<AlbumThemeId, ThemePalette> = {
  'royal-post': {
    bgTop: '#143026',
    bgBottom: '#0c1d17',
    frame: '#d8b56c',
    paper: '#f6efe0',
    paperSoft: '#ede1c9',
    ink: '#2b2016',
    muted: '#7a6754',
    accent: '#9a6c2a',
    barTrack: 'rgba(154,108,42,0.2)',
    cardBg: '#fffdf7',
    styleEn: 'ROYAL POSTAGE',
    styleZh: '皇家邮政集邮录',
  },
  'star-journal': {
    bgTop: '#263254',
    bgBottom: '#1c2440',
    frame: '#d4c5f5',
    paper: '#f4f7fd',
    paperSoft: '#e8eef9',
    ink: '#252f49',
    muted: '#6c7898',
    accent: '#5b6fa8',
    barTrack: 'rgba(91,111,168,0.2)',
    cardBg: '#ffffff',
    styleEn: 'STARLIGHT JOURNAL',
    styleZh: '星砂月雾手账',
  },
  'obsidian-gold': {
    bgTop: '#101218',
    bgBottom: '#08090d',
    frame: '#e0bb71',
    paper: '#161820',
    paperSoft: '#11131a',
    ink: '#f3e8d2',
    muted: '#9b917d',
    accent: '#e0bb71',
    barTrack: 'rgba(224,187,113,0.2)',
    cardBg: '#1e212b',
    styleEn: 'ARCHIVE EDITION',
    styleZh: '黑金典藏图鉴',
  },
};

export function getPosterPalette(theme: AlbumThemeId): ThemePalette {
  return PALETTES[theme];
}

/** 导出供单测验证的标题/副标题排版纯函数 */
export function resolvePosterHeadings(
  theme: AlbumThemeId,
  character: string | null,
  customTitle?: string,
  customSubtitle?: string,
): { kickerLine: string; mainTitleLine: string } {
  const pal = PALETTES[theme];
  const sub = (customSubtitle || '').trim();
  const kickerLine = sub ? `${pal.styleEn} · ${sub}` : `${pal.styleEn} · ${pal.styleZh}`;
  const rawMain = (customTitle || '').trim();
  const fallbackName = character ? character : '全局特典图鉴';
  const mainTitleLine = `集邮档案 · ${rawMain || fallbackName}`;
  return { kickerLine, mainTitleLine };
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const ir = img.width / img.height;
  const tr = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (ir > tr) {
    sw = img.height * tr;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / tr;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

/**
 * 印刷级超清纪念海报渲染（单张邮票 ≥ 460×620px，12 张 4×3 采用 2240px 宽大画布，绝不模糊）。
 * - 顶部副标题：默认「英文款式名 · 中文款式名」；用户修改副标题时保留英文款式名；
 * - 主标题：始终保留「集邮档案 · XXXX」格式；
 * - 日期行：始终保留，绝不被副标题覆盖。
 */
export async function renderStampProgressPosterCanvas(
  opts: PosterExportOptions,
  scale = 1,
): Promise<HTMLCanvasElement | null> {
  const cols = opts.slotCount === 12 ? 4 : 3;
  const rows = opts.slotCount === 6 ? 2 : 3; // 3×2, 3×3, 4×3
  const W = cols === 4 ? 2240 : 1800;
  const outerPad = 80;
  const contentLeft = 148;
  const contentW = W - contentLeft * 2; // 3列=1504px, 4列=1944px
  const gapX = cols === 4 ? 32 : 40;
  const gapY = 36;
  const cardW = Math.floor((contentW - gapX * (cols - 1)) / cols); // 3列=474px, 4列=462px
  const cardH = Math.round(cardW * 1.38); // ~640px 超清竖构图邮票
  const gridTop = 768;
  const H = gridTop + rows * cardH + (rows - 1) * gapY + 210;

  const pal = PALETTES[opts.theme];
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.scale(scale, scale);

  // 1. 书壳底色与双线烫金框
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, pal.bgTop);
  bgGrad.addColorStop(1, pal.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = pal.frame;
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.globalAlpha = 0.45;
  ctx.strokeRect(52, 52, W - 104, H - 104);
  ctx.globalAlpha = 1;

  // 2. 内页画板
  drawRoundedRect(ctx, outerPad, outerPad, W - outerPad * 2, H - outerPad * 2, 26);
  ctx.fillStyle = pal.paper;
  ctx.fill();

  // 星砂手账：水彩星雾晕染
  if (opts.theme === 'star-journal') {
    const g1 = ctx.createRadialGradient(280, 220, 40, 280, 220, 680);
    g1.addColorStop(0, 'rgba(156, 182, 245, 0.25)');
    g1.addColorStop(1, 'rgba(156, 182, 245, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(outerPad, outerPad, W - outerPad * 2, H - outerPad * 2);

    const g2 = ctx.createRadialGradient(W - 280, H - 300, 40, W - 280, H - 300, 740);
    g2.addColorStop(0, 'rgba(208, 172, 224, 0.22)');
    g2.addColorStop(1, 'rgba(208, 172, 224, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(outerPad, outerPad, W - outerPad * 2, H - outerPad * 2);
  }

  // 3. 页眉副标题（款式英文名 + 可自定义副标题） + 主标题（「集邮档案 · XXXX」） + 永久保留日期行
  const { kickerLine, mainTitleLine } = resolvePosterHeadings(
    opts.theme,
    opts.character,
    opts.customTitle,
    opts.customSubtitle,
  );
  const now = new Date();
  const dateText = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;

  ctx.fillStyle = pal.accent;
  ctx.font = '600 32px "Cormorant Garamond", "Noto Serif SC", serif';
  ctx.fillText(kickerLine.slice(0, 46), contentLeft, 178);

  ctx.fillStyle = pal.ink;
  ctx.font = '700 66px "Noto Serif SC", "Songti SC", serif';
  ctx.fillText(mainTitleLine.slice(0, 24), contentLeft, 268);

  ctx.fillStyle = pal.muted;
  ctx.font = '500 30px "Cormorant Garamond", "Noto Serif SC", serif';
  ctx.fillText(`RECORDED ON ${dateText}`, contentLeft, 326);

  ctx.strokeStyle = pal.barTrack;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(contentLeft, 362);
  ctx.lineTo(W - contentLeft, 362);
  ctx.stroke();

  // 4. 环形进度 + 四项核心数字
  const activeCatCount = opts.stats.categories.filter(c => !c.archived && c.unlocked > 0).length;
  const totalCatCount = opts.stats.categories.filter(c => !c.archived).length;
  const denom = opts.stats.totalPresets || 1;
  const displayUnlocked = opts.character
    ? (opts.characterUnlockedSlots ?? opts.pickedItems.length)
    : opts.stats.unlockedPresets;
  const displayPercent = Math.min(100, Math.round((displayUnlocked / denom) * 1000) / 10);

  const cx = contentLeft + 152;
  const cy = 530;
  const radius = 114;
  ctx.lineWidth = 20;
  ctx.strokeStyle = pal.barTrack;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = pal.accent;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * displayPercent) / 100);
  ctx.stroke();

  ctx.fillStyle = pal.ink;
  ctx.textAlign = 'center';
  ctx.font = '700 50px "Cormorant Garamond", serif';
  ctx.fillText(`${displayPercent}%`, cx, cy + 12);
  ctx.fillStyle = pal.muted;
  ctx.font = '500 24px "PingFang SC", sans-serif';
  ctx.fillText(opts.character ? '角色占比' : '全图鉴进度', cx, cy + 48);
  ctx.textAlign = 'left';

  const statBlocks = opts.character
    ? [
        { label: '已解锁特典款式', val: `${opts.characterUnlockedSlots ?? 0} 款` },
        { label: '该角色收录画片', val: `${opts.characterTotalImages ?? 0} 张` },
        { label: '本机盲盒词库池', val: `${opts.stats.totalPresets} 款` },
        { label: '本次甄选展示', val: `${Math.min(opts.slotCount, opts.pickedItems.length)} / ${opts.slotCount} 幅` },
      ]
    : [
        { label: '全图鉴已解锁', val: `${opts.stats.unlockedPresets} / ${opts.stats.totalPresets}` },
        { label: '累计收录画片', val: `${opts.stats.totalImages} 张` },
        { label: '参与解锁角色', val: `${opts.stats.characterCount} 位` },
        { label: '已点亮分类', val: `${activeCatCount} / ${totalCatCount}` },
      ];

  const kpiAreaLeft = contentLeft + 340;
  const kpiAreaW = W - contentLeft - kpiAreaLeft;
  const kpiGap = 28;
  const kpiW = Math.floor((kpiAreaW - kpiGap) / 2);
  const kpiH = 112;

  statBlocks.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = kpiAreaLeft + col * (kpiW + kpiGap);
    const by = 414 + row * (kpiH + 24);
    drawRoundedRect(ctx, bx, by, kpiW, kpiH, 16);
    ctx.fillStyle = pal.cardBg;
    ctx.fill();
    ctx.strokeStyle = pal.barTrack;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = pal.muted;
    ctx.font = '500 24px "PingFang SC", sans-serif';
    ctx.fillText(b.label, bx + 26, by + 42);

    ctx.fillStyle = pal.ink;
    ctx.font = '700 40px "Noto Serif SC", serif';
    ctx.fillText(b.val, bx + 26, by + 90);
  });

  // 5. 超清邮票拼贴展墙（3×2 / 3×3 / 4×3）
  ctx.fillStyle = pal.ink;
  ctx.font = '700 36px "Noto Serif SC", serif';
  ctx.fillText(`甄选特典邮票墙 · ${cols}×${rows}（${opts.slotCount} 幅）`, contentLeft, 728);

  const visibleList = opts.pickedItems
    .filter(item => !(opts.privacyMask && item.isNsfw))
    .slice(0, opts.slotCount);

  const loadedImgs = await Promise.all(visibleList.map(item => loadImage(toImageSrc(item.path))));
  const pad = 16;
  const footH = 104;

  for (let i = 0; i < opts.slotCount; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = contentLeft + col * (cardW + gapX);
    const y = gridTop + row * (cardH + gapY);

    drawRoundedRect(ctx, x, y, cardW, cardH, 14);
    ctx.fillStyle = pal.cardBg;
    ctx.fill();
    ctx.strokeStyle = pal.barTrack;
    ctx.lineWidth = 2;
    ctx.stroke();

    const item = visibleList[i];
    const img = loadedImgs[i];
    if (item && img) {
      ctx.save();
      drawRoundedRect(ctx, x + pad, y + pad, cardW - pad * 2, cardH - footH, 8);
      ctx.clip();
      drawCoverImage(ctx, img, x + pad, y + pad, cardW - pad * 2, cardH - footH);
      ctx.restore();

      ctx.fillStyle = pal.ink;
      ctx.font = '700 28px "Noto Serif SC", serif';
      const title = item.title.length > 11 ? `${item.title.slice(0, 11)}…` : item.title;
      ctx.fillText(title, x + pad + 4, y + cardH - 46);

      ctx.fillStyle = pal.muted;
      ctx.font = '500 21px "PingFang SC", sans-serif';
      ctx.fillText(item.character, x + pad + 4, y + cardH - 16);
    } else {
      ctx.strokeStyle = pal.barTrack;
      ctx.setLineDash([10, 10]);
      ctx.strokeRect(x + 24, y + 24, cardW - 48, cardH - footH - 16);
      ctx.setLineDash([]);
      ctx.fillStyle = pal.muted;
      ctx.textAlign = 'center';
      ctx.font = '500 26px "Noto Serif SC", serif';
      ctx.fillText(item ? '图片暂不可用' : '虚位以待', x + cardW / 2, y + cardH / 2 - 18);
      ctx.textAlign = 'left';
    }
  }

  // 6. 页脚
  ctx.fillStyle = pal.muted;
  ctx.font = '500 28px "Cormorant Garamond", "Noto Serif SC", serif';
  ctx.fillText(`BONUS STAMP ALBUM · ${dateText}`, contentLeft, H - 118);

  return canvas;
}

export async function exportStampProgressPoster(opts: PosterExportOptions): Promise<boolean> {
  const canvas = await renderStampProgressPosterCanvas(opts, 1);
  if (!canvas) return false;
  const blob: Blob | null = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const now = new Date();
  const dateTag = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  try {
    const a = document.createElement('a');
    a.href = url;
    const safeName = (opts.character || '全局图鉴').replace(/[\\/:*?"<>|]/g, '_');
    a.download = `特典集邮海报_${safeName}_${opts.slotCount}幅_${dateTag}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1800);
  }
  return true;
}
