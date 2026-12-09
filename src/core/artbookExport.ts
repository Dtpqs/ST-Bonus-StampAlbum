import { toImageSrc } from '@/st/stApi';
import { buildBaroqueArtbookHtml, type ArtbookTemplatePayload } from './artbookTemplates/baroque';
import { buildXuanzhiArtbookHtml } from './artbookTemplates/xuanzhi';
import { buildAvantGardeArtbookHtml } from './artbookTemplates/avantgarde';

export type ArtbookStyleId = 'monograph' | 'celestial' | 'cinema';

export interface ArtbookEntryInput {
  title: string;
  categoryLabel: string;
  path: string;
  note: string;
  cast: string[];
  unlockedAt: number;
}

export interface ArtbookExportOptions {
  character: string;
  bookTitle: string;
  preface: string;
  style: ArtbookStyleId;
  coverPath: string;
  entries: ArtbookEntryInput[];
  /** 优先使用的起始时间戳（最早聊天日期 / 生成第一张图片的时间，或用户手动微调的初遇日） */
  startTimestamp?: number | null;
  onProgress?: (done: number, total: number) => void;
}

function formatDate(ts: number): string {
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

/** 计算从最早聊天日/第一张图起始日到当天的日期区间与相伴天数（防无效 0 时间戳） */
export function computeCompanionPeriod(
  timestamps: number[],
  nowMs = Date.now(),
): { firstDateStr: string; todayDateStr: string; dateRangeStr: string; companionDays: number } {
  const valid = timestamps.filter(ts => typeof ts === 'number' && Number.isFinite(ts) && ts > 946684800000);
  const firstMs = valid.length ? Math.min(...valid) : nowMs;
  const effectiveFirst = Math.min(firstMs, nowMs);

  const firstDateStr = formatDate(effectiveFirst);
  const todayDateStr = formatDate(nowMs);
  const dateRangeStr = `${firstDateStr} ～ ${todayDateStr}`;

  const d1 = new Date(effectiveFirst);
  const d2 = new Date(nowMs);
  const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
  const companionDays = Math.max(1, Math.floor((utc2 - utc1) / 86400000) + 1);

  return { firstDateStr, todayDateStr, dateRangeStr, companionDays };
}

/** 读取图片并高质量编码内嵌 dataURL（长边限 1800px，0.92 高品质） */
async function imagePathToEmbeddedDataUrl(path: string): Promise<string | null> {
  const src = toImageSrc(path);
  if (!src) return null;
  try {
    const img = await new Promise<HTMLImageElement | null>(resolve => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => resolve(null);
      el.src = src;
    });
    if (!img) return null;
    const maxEdge = 1800;
    const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', 0.92);
  } catch {
    return null;
  }
}

export function buildArtbookHtmlDocument(params: {
  character: string;
  bookTitle: string;
  preface: string;
  style: ArtbookStyleId;
  dateRangeStr: string;
  companionDays: number;
  startDate?: string;
  endDate?: string;
  coverDataUrl: string;
  pages: Array<{
    index: number;
    title: string;
    categoryLabel: string;
    note: string;
    cast: string;
    date: string;
    dataUrl: string;
  }>;
}): string {
  const parts = params.dateRangeStr.split(/[～~—-]/).map(s => s.trim()).filter(Boolean);
  const payload: ArtbookTemplatePayload = {
    character: params.character,
    bookTitle: params.bookTitle,
    preface: params.preface,
    style: params.style,
    startDate: params.startDate || parts[0] || params.dateRangeStr,
    endDate: params.endDate || parts[parts.length - 1] || params.dateRangeStr,
    dateRangeStr: params.dateRangeStr,
    companionDays: params.companionDays,
    coverDataUrl: params.coverDataUrl,
    pages: params.pages,
  };

  if (params.style === 'celestial') return buildXuanzhiArtbookHtml(payload);
  if (params.style === 'cinema') return buildAvantGardeArtbookHtml(payload);
  return buildBaroqueArtbookHtml(payload);
}

/** 根据显式起始时间戳优先计算相伴周期（避免被盲盒首张图日期反向覆盖） */
export function resolveArtbookPeriod(
  startTimestamp: number | null | undefined,
  entryTimestamps: number[],
  nowMs = Date.now(),
): { firstDateStr: string; todayDateStr: string; dateRangeStr: string; companionDays: number } {
  const hasExplicitStart =
    typeof startTimestamp === 'number' &&
    Number.isFinite(startTimestamp) &&
    startTimestamp > 946684800000;
  const seeds = hasExplicitStart ? [startTimestamp] : entryTimestamps;
  return computeCompanionPeriod(seeds, nowMs);
}

/** 现场打包并下载角色专属交互式翻页盲盒画集（单文件 HTML，用完即释放零常驻内存） */
export async function exportCharacterArtbookHtml(opts: ArtbookExportOptions): Promise<boolean> {
  if (!opts.entries.length) return false;
  const total = opts.entries.length + 1;
  let done = 0;
  opts.onProgress?.(0, total);

  const coverDataUrl = (await imagePathToEmbeddedDataUrl(opts.coverPath || opts.entries[0].path)) ?? '';
  done += 1;
  opts.onProgress?.(done, total);

  const pages: Array<{
    index: number;
    title: string;
    categoryLabel: string;
    note: string;
    cast: string;
    date: string;
    dataUrl: string;
  }> = [];

  for (let i = 0; i < opts.entries.length; i++) {
    const entry = opts.entries[i];
    const dataUrl = await imagePathToEmbeddedDataUrl(entry.path);
    done += 1;
    opts.onProgress?.(done, total);
    if (!dataUrl) continue;
    pages.push({
      index: pages.length + 1,
      title: entry.title,
      categoryLabel: entry.categoryLabel,
      note: entry.note,
      cast: entry.cast.join(' · '),
      date: formatDate(entry.unlockedAt),
      dataUrl,
    });
  }

  if (!pages.length) return false;

  const period = resolveArtbookPeriod(
    opts.startTimestamp,
    opts.entries.map(e => e.unlockedAt),
  );

  const html = buildArtbookHtmlDocument({
    character: opts.character,
    bookTitle: opts.bookTitle.trim() || `${opts.character} · 特典画集`,
    preface: opts.preface.trim(),
    style: opts.style,
    startDate: period.firstDateStr,
    endDate: period.todayDateStr,
    dateRangeStr: period.dateRangeStr,
    companionDays: period.companionDays,
    coverDataUrl: coverDataUrl || pages[0].dataUrl,
    pages,
  });

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const a = document.createElement('a');
    a.href = url;
    const safeChar = opts.character.replace(/[\\/:*?"<>|]/g, '_');
    a.download = `${safeChar}_盲盒特典画集_${period.todayDateStr.replace(/\./g, '')}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1800);
  }
  return true;
}
