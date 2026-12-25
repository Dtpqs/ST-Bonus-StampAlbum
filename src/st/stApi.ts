export interface STCharacterLike {
  name?: string;
  avatar?: string;
  create_date?: string | number;
  date_added?: number;
  date_last_chat?: number;
  data?: {
    name?: string;
    create_date?: string | number;
  };
}

export interface STContextLike {
  name2?: string;
  characterId?: string | number | null;
  groupId?: string | null;
  chatId?: string | null;
  chat?: Array<{ name?: string; is_user?: boolean; is_system?: boolean; send_date?: string | number }>;
  chatMetadata?: { create_date?: string | number };
  characters?: STCharacterLike[];
  extensionSettings?: Record<string, unknown>;
  saveSettingsDebounced?: () => void;
  getCurrentChatId?: () => string | null;
  getRequestHeaders?: () => Record<string, string>;
  eventSource?: {
    on?: (event: string, listener: (...args: unknown[]) => void) => void;
  };
  event_types?: Record<string, string>;
}

const SYSTEM_PLACEHOLDER_NAMES = new Set(['sillytavern system', 'system', 'assistant']);

/**
 * 实时读取 SillyTavern 当前真正打开的角色名。
 * 在酒馆主页面（未进聊天）时，ST 默认 name2 为 "SillyTavern System"，此处严格过滤返回空串。
 */
export function resolveLiveChatCharacter(): string {
  const ctx = getSTContext();
  if (!ctx) return '';
  const chatId = (ctx.getCurrentChatId?.() ?? ctx.chatId ?? '') || '';
  const hasActiveTarget =
    !!chatId ||
    (ctx.characterId !== undefined && ctx.characterId !== null && String(ctx.characterId) !== '') ||
    !!ctx.groupId;
  if (!hasActiveTarget) return '';

  const rawName = typeof ctx.name2 === 'string' ? ctx.name2.trim() : '';
  if (rawName && !SYSTEM_PLACEHOLDER_NAMES.has(rawName.toLowerCase())) {
    return rawName;
  }

  // 群聊或特殊场景下 name2 可能为空，回退取最近一条非用户消息的说话角色名
  if (Array.isArray(ctx.chat)) {
    for (let i = ctx.chat.length - 1; i >= 0; i--) {
      const m = ctx.chat[i];
      if (!m || m.is_user || m.is_system) continue;
      const n = typeof m.name === 'string' ? m.name.trim() : '';
      if (n && !SYSTEM_PLACEHOLDER_NAMES.has(n.toLowerCase())) return n;
    }
  }
  return '';
}

export function getSTContext(): STContextLike | null {
  try {
    const st = (globalThis as { SillyTavern?: { getContext?: () => STContextLike } }).SillyTavern;
    return st?.getContext?.() ?? null;
  } catch {
    return null;
  }
}

export function normalizeImagePath(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw.trim();
  // 去掉协议/域名
  s = s.replace(/^https?:\/\/[^/]+/i, '');
  // 去掉 query / hash
  s = s.replace(/[?#].*$/, '');
  try {
    s = decodeURIComponent(s);
  } catch {
    /* 保留原串 */
  }
  s = s.replace(/^\/+/, '');
  return s;
}

/** 转为浏览器安全 <img src>（逐段编码，避免角色名里含 # ? 空格导致 404） */
export function toImageSrc(normalizedPath: string): string {
  const clean = normalizeImagePath(normalizedPath);
  if (!clean) return '';
  return (
    '/' +
    clean
      .split('/')
      .filter(Boolean)
      .map(seg => encodeURIComponent(seg))
      .join('/')
  );
}

export function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

/** 独立持久化 JSON 到 ST 的 /user/files/<filename>，零膨胀 settings.json */
export async function uploadUserFileJson(filename: string, data: unknown): Promise<boolean> {
  const ctx = getSTContext();
  if (!ctx?.getRequestHeaders) return false;
  try {
    const json = JSON.stringify(data);
    const res = await fetch('/api/files/upload', {
      method: 'POST',
      headers: ctx.getRequestHeaders(),
      body: JSON.stringify({
        name: filename,
        data: utf8ToBase64(json),
      }),
    });
    return res.ok;
  } catch (err) {
    console.warn('[特典集邮册] 保存独立数据文件失败', err);
    return false;
  }
}

/** 从 /user/files/<filename> 拉取独立持久化 JSON（防缓存） */
export async function fetchUserFileJson<T>(filename: string, timeoutMs = 6000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`/user/files/${encodeURIComponent(filename)}?t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function postStApi(endpoint: string, body: Record<string, unknown>): Promise<unknown> {
  const ctx = getSTContext();
  if (!ctx?.getRequestHeaders) throw new Error('SillyTavern 上下文不可用');
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: ctx.getRequestHeaders(),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`ST 接口失败 (${res.status})`);
  return await res.json();
}

export async function listUserImageFolders(): Promise<string[]> {
  const raw = await postStApi('/api/images/folders', {});
  return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
}

export async function listUserImages(
  folder: string,
  sortOrder: 'asc' | 'desc' = 'desc',
): Promise<string[]> {
  const raw = await postStApi('/api/images/list', {
    folder,
    sortField: 'date',
    sortOrder,
  });
  return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
}

/** 解析 SillyTavern 聊天文件名或各类日期字段（毫秒/秒时间戳、YYYY-MM-DD、YYYYMMDD、中文年月日、英文序数词、"December 5th, 2026 8:15pm"、"@14h30m05s" 等） */
export function parseSTDateValue(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    if (raw > 946684800000 && raw < 4102444800000) return raw;
    // 兼容 10 位秒级时间戳（2000-01-01 ~ 2100-01-01）
    if (raw > 946684800 && raw < 4102444800) return raw * 1000;
    return null;
  }
  if (typeof raw !== 'string') return null;
  const s = raw.trim();
  if (!s) return null;

  // 纯数字字符串（秒或毫秒）
  if (/^\d{10,13}$/.test(s)) {
    const n = Number(s);
    if (n > 946684800000 && n < 4102444800000) return n;
    if (n > 946684800 && n < 4102444800) return n * 1000;
  }

  // 1) YYYY-MM-DD / YYYY/M/D / YYYY.M.D / YYYY年M月D日
  const ymd = s.match(/(\d{4})[./年-](\d{1,2})[./月-](\d{1,2})/);
  if (ymd) {
    const y = Number(ymd[1]);
    const m = Number(ymd[2]);
    const d = Number(ymd[3]);
    if (y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      const dt = new Date(y, m - 1, d).getTime();
      if (Number.isFinite(dt) && dt > 946684800000) return dt;
    }
  }

  // 2) 紧凑 8 位日期 YYYYMMDD（前后非数字，防误伤长 ID）
  const compact = s.match(/(?:^|[^\d])(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[^\d]|$)/);
  if (compact) {
    const dt = new Date(Number(compact[1]), Number(compact[2]) - 1, Number(compact[3])).getTime();
    if (Number.isFinite(dt) && dt > 946684800000) return dt;
  }

  // 3) 英文自然日期（含序数词 st/nd/rd/th、@14h30m05s、8:15pm）
  const normalized = s
    .replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, '$1')
    .replace(/@(\d{1,2})h\s*(\d{1,2})m(?:\s*(\d{1,2})s)?(?:\s*\d+ms)?/i, ' $1:$2:$3')
    .replace(/(\d)(am|pm)\b/i, '$1 $2');
  const parsed = Date.parse(normalized);
  if (Number.isFinite(parsed) && parsed > 946684800000 && parsed < 4102444800000) return parsed;
  return null;
}

export interface EarliestDateDetectionResult {
  timestamp: number | null;
  sourceLabel: string;
}

function findMatchingCharacters(ctx: STContextLike | null, character: string): STCharacterLike[] {
  if (!Array.isArray(ctx?.characters) || !character) return [];
  const target = character.trim().toLowerCase();
  const exact: STCharacterLike[] = [];
  const loose: STCharacterLike[] = [];
  for (const c of ctx.characters) {
    if (!c) continue;
    const n1 = (c.name || '').trim().toLowerCase();
    const n2 = (c.data?.name || '').trim().toLowerCase();
    const av = (c.avatar || '').replace(/\.png$/i, '').trim().toLowerCase();
    if (n1 === target || n2 === target || av === target) {
      exact.push(c);
    } else if (
      (n1 && (n1.startsWith(target) || target.startsWith(n1))) ||
      (av && (av.startsWith(target) || target.startsWith(av)))
    ) {
      loose.push(c);
    }
  }
  return exact.length ? exact : loose;
}

/**
 * 探测某角色「最早开始聊天」的时间戳与来源说明：
 * 优先级严格按：最早历史聊天（含重命名聊天 metadata.create_date / last_mes）> 当前聊天首条消息 > 角色卡入库时间 > 第一张柏宝绘图 > 盲盒兜底
 */
export async function detectCharacterEarliestDateInfo(
  character: string,
  fallbackTimestamps: number[] = [],
): Promise<EarliestDateDetectionResult> {
  const cleanChar = character.trim();
  if (!cleanChar) return { timestamp: null, sourceLabel: '' };

  const chatDates: number[] = [];
  const ctx = getSTContext();

  // 源 1：当前打开的聊天（单聊直接读 metadata + 首条消息；群聊也能扫该角色最早发言）
  const liveChar = resolveLiveChatCharacter();
  const isSameSingleChat = liveChar && liveChar.toLowerCase() === cleanChar.toLowerCase();
  if (isSameSingleChat) {
    const metaTs = parseSTDateValue(ctx?.chatMetadata?.create_date);
    if (metaTs) chatDates.push(metaTs);
  }
  if (Array.isArray(ctx?.chat)) {
    for (let i = 0; i < Math.min(ctx.chat.length, isSameSingleChat ? 12 : 40); i++) {
      const msg = ctx.chat[i];
      if (!msg) continue;
      if (!isSameSingleChat && (msg.name || '').trim().toLowerCase() !== cleanChar.toLowerCase()) continue;
      const ts = parseSTDateValue(msg.send_date);
      if (ts) {
        chatDates.push(ts);
        break;
      }
    }
  }

  // 源 2：收集全部候选角色卡 avatar_url（支持同名多卡、改名卡、删卡残余 chats 目录）
  const matchedChars = findMatchingCharacters(ctx, cleanChar);
  const avatarCandidates = new Set<string>();
  for (const c of matchedChars) {
    if (c.avatar) avatarCandidates.add(c.avatar);
  }
  // 即使角色卡被删或改名，只要 chats/<角色名>/ 目录还在也能直接命中
  if (!avatarCandidates.size) {
    avatarCandidates.add(`${cleanChar}.png`);
  }

  for (const avatarUrl of avatarCandidates) {
    try {
      // 先用轻量 simple: true 快速列出全部历史聊天文件名
      const simpleRaw = await postStApi('/api/characters/chats', {
        avatar_url: avatarUrl,
        simple: true,
      });
      if (!Array.isArray(simpleRaw) || !simpleRaw.length) continue;

      let hasUnnamedOrUndated = false;
      for (const item of simpleRaw) {
        const fname =
          typeof item === 'string'
            ? item
            : item && typeof item === 'object'
              ? String((item as { file_name?: unknown; file_id?: unknown }).file_name ?? (item as { file_id?: unknown }).file_id ?? '')
              : '';
        const ts = parseSTDateValue(fname);
        if (ts) chatDates.push(ts);
        else if (fname) hasUnnamedOrUndated = true;
      }

      // 关键：若存在被重命名（文件名无日期）的历史聊天，补查一次带 metadata 的单角色聊天列表，提取 chat_metadata.create_date 与 last_mes
      if (hasUnnamedOrUndated) {
        try {
          const richRaw = await postStApi('/api/characters/chats', {
            avatar_url: avatarUrl,
            metadata: true,
          });
          if (Array.isArray(richRaw)) {
            for (const entry of richRaw) {
              if (!entry || typeof entry !== 'object') continue;
              const obj = entry as {
                file_name?: unknown;
                file_id?: unknown;
                last_mes?: unknown;
                chat_metadata?: { create_date?: unknown };
              };
              const candidates = [
                parseSTDateValue(obj.chat_metadata?.create_date),
                parseSTDateValue(obj.file_name),
                parseSTDateValue(obj.file_id),
                parseSTDateValue(obj.last_mes),
              ].filter((v): v is number => v !== null);
              if (candidates.length) chatDates.push(Math.min(...candidates));
            }
          }
        } catch {
          /* 深查失败保留已拿到结果 */
        }
      }
    } catch {
      /* 忽略单卡查询异常 */
    }
  }

  if (chatDates.length > 0) {
    return { timestamp: Math.min(...chatDates), sourceLabel: '已自动读取最早聊天记录日期' };
  }

  // 源 3：角色卡入库 / 创建 / 上次聊天时间
  const cardDates: number[] = [];
  for (const c of matchedChars) {
    const vals = [
      parseSTDateValue(c.date_added),
      parseSTDateValue(c.create_date),
      parseSTDateValue(c.data?.create_date),
      parseSTDateValue(c.date_last_chat),
    ];
    for (const v of vals) {
      if (v) cardDates.push(v);
    }
  }
  if (cardDates.length > 0) {
    return { timestamp: Math.min(...cardDates), sourceLabel: '已读取角色卡入库日期（未查到带日期历史聊天）' };
  }

  // 源 4：回退该角色 `柏宝绘_<角色>` 图库目录最早第 1 张柏宝绘图的侧写 createdAt
  const imgCandidates: number[] = [];
  try {
    const folders = await listUserImageFolders();
    const targetFolder = `柏宝绘_${cleanChar}`;
    if (folders.includes(targetFolder)) {
      const ascFiles = await listUserImages(targetFolder, 'asc');
      const firstBbi = ascFiles.find(f => /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(f));
      if (firstBbi) {
        const sidecarUrl = sidecarPathForImage(firstBbi);
        if (sidecarUrl) {
          const res = await fetch(sidecarUrl);
          if (res.ok) {
            const sc = (await res.json()) as { createdAt?: unknown };
            const ts = parseSTDateValue(sc?.createdAt);
            if (ts) imgCandidates.push(ts);
          }
        }
      }
    }
  } catch {
    /* 探测失败静默回退 */
  }
  if (imgCandidates.length > 0) {
    return { timestamp: Math.min(...imgCandidates), sourceLabel: '已读取该角色首张生图日期' };
  }

  // 源 5：最终回退盲盒最早解锁日
  const validFallback = fallbackTimestamps.filter(
    ts => typeof ts === 'number' && Number.isFinite(ts) && ts > 946684800000,
  );
  if (!validFallback.length) return { timestamp: null, sourceLabel: '未探测到日期，请手动选择' };
  return { timestamp: Math.min(...validFallback), sourceLabel: '未查到更早聊天记录，暂按首张特典日（可手动修改）' };
}

export async function detectCharacterEarliestTimestamp(
  character: string,
  fallbackTimestamps: number[] = [],
): Promise<number | null> {
  const info = await detectCharacterEarliestDateInfo(character, fallbackTimestamps);
  return info.timestamp;
}

/** 与冬雪版 storage.ts 保持同一口径的侧写 JSON 路径推导 */
export function sidecarPathForImage(imagePath: string): string {
  const file = imagePath.split('/').pop() ?? '';
  if (!/^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(file)) return '';
  const base = file.replace(/\.[^./]*$/, '');
  return `/user/files/${base}.json`;
}

export type ImageProbeStatus = 'exists' | 'missing' | 'unknown';

/**
 * 通过轻量 HEAD 请求核验图片文件是否真的从磁盘删除：
 * - 仅当服务端明确返回 404 / 410 时才返回 'missing'；
 * - 断网、超时、5xx、401/403/405/429 等一切不确定状态均返回 'unknown'，严禁误删记录。
 */
export async function probeImageExists(
  imagePath: string,
  timeoutMs = 4500,
  signal?: AbortSignal,
): Promise<ImageProbeStatus> {
  const src = toImageSrc(imagePath);
  if (!src) return 'unknown';
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(src, {
      method: 'HEAD',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (res.status === 404 || res.status === 410) return 'missing';
    if (res.ok || res.status === 304) return 'exists';
    return 'unknown';
  } catch {
    return 'unknown';
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

/** 直接删除 ST user/images/ 下的原图文件（未连新版冬雪版时的兜底删除）。404 视为已删除。 */
export async function deleteServerUserImage(rawPath: string): Promise<boolean> {
  const norm = normalizeImagePath(rawPath);
  if (!norm || !/^user\/images\//i.test(norm)) return false;
  const ctx = getSTContext();
  if (!ctx?.getRequestHeaders) throw new Error('SillyTavern 上下文不可用');
  const res = await fetch('/api/images/delete', {
    method: 'POST',
    headers: ctx.getRequestHeaders(),
    body: JSON.stringify({ path: norm }),
  });
  if (res.ok || res.status === 404) return true;
  const text = await res.text().catch(() => '');
  throw new Error(`图片删除失败 (${res.status})${text ? `：${text.slice(0, 160)}` : ''}`);
}

/** 顺手清理图片配套侧写 JSON（/user/files/bbi_xxx.json），404 或失败不阻断主流程。 */
export async function deleteServerSidecarForImage(rawPath: string): Promise<void> {
  const sidecar = sidecarPathForImage(normalizeImagePath(rawPath));
  if (!sidecar) return;
  const ctx = getSTContext();
  if (!ctx?.getRequestHeaders) return;
  try {
    await fetch('/api/files/delete', {
      method: 'POST',
      headers: ctx.getRequestHeaders(),
      body: JSON.stringify({ path: sidecar.replace(/^\/+/, '') }),
    });
  } catch {
    /* 侧写删除失败留作孤儿，不阻断删图 */
  }
}

/** 触发浏览器下载原图文件（优先同源 fetch 转 blob，兼容手机与桌面端真实原名保存）。 */
export async function downloadImageToDevice(rawPath: string, suggestedTitle?: string): Promise<boolean> {
  const norm = normalizeImagePath(rawPath);
  const src = toImageSrc(norm);
  if (!src) return false;
  const origFile = norm.split('/').pop() || 'stamp.png';
  const extMatch = origFile.match(/\.[a-z0-9]+$/i);
  const ext = extMatch ? extMatch[0].toLowerCase() : '.png';
  const safeBase = (suggestedTitle || '').replace(/[\\/:*?"<>|]/g, '_').trim();
  const filename = safeBase ? `${safeBase}${ext}` : origFile;

  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1800);
    }
  } catch {
    try {
      const a = document.createElement('a');
      a.href = src;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    } catch {
      return false;
    }
  }
}
