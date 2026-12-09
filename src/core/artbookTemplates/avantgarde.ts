import type { ArtbookTemplatePayload } from './baroque';

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildAvantGardeArtbookHtml(payload: ArtbookTemplatePayload): string {
  const defaultPreface = `把每一次心跳加速与灯火明灭，都压制成高反差银盐与冷光波段。这不是规整的纪念相册，而是一册持续显影的当代特刊——记录从初次对话至今共 ${payload.companionDays} 天，所有未被时间稀释的锋芒与偏爱。`;
  const effectivePayload = {
    ...payload,
    preface: payload.preface.trim() || defaultPreface,
  };
  const safeJson = JSON.stringify(effectivePayload).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${escapeHtml(payload.bookTitle)} — 先锋前卫现代艺术志</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;700;900&family=Noto+Serif+SC:wght@400;600;700&display=swap');

  :root {
    --bg-void: #06070c;
    --paper-dark: #0e1017;
    --ink-light: #f4f6fb;
    --ink-muted: #8f98ad;
    --ink-dark: #0c0e14;
    --electric: #3d6bff;
    --cyan: #00e5ff;
    --acid: #d8ff2e;
    --hairline-dark: rgba(255, 255, 255, 0.12);
    --hairline-light: rgba(12, 14, 20, 0.14);
    --holo: linear-gradient(110deg, #3d6bff 0%, #00e5ff 28%, #d8ff2e 55%, #ff3d9a 80%, #3d6bff 100%);
    --chrome: linear-gradient(135deg, #ffffff 0%, #a5b0c7 30%, #f8fbff 54%, #69748b 78%, #ffffff 100%);
    --font-display: 'Syne', 'Space Grotesk', 'Noto Sans SC', sans-serif;
    --font-sans: 'Space Grotesk', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-serif: 'Noto Serif SC', Georgia, serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    overflow: hidden; background: var(--bg-void); color: var(--ink-light);
    font-family: var(--font-sans); -webkit-font-smoothing: antialiased;
  }

  .stage-backdrop {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(60% 55% at 18% 15%, rgba(61, 107, 255, 0.22), transparent 70%),
      radial-gradient(50% 50% at 86% 82%, rgba(216, 255, 46, 0.10), transparent 68%),
      radial-gradient(45% 45% at 78% 18%, rgba(255, 61, 154, 0.12), transparent 65%),
      linear-gradient(180deg, #06070c 0%, #090b12 100%);
  }

  .stage-grid {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background-image: linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(circle at 50% 50%, black 35%, transparent 92%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, black 35%, transparent 92%);
  }

  .app-shell {
    position: relative; z-index: 1; width: 100%; height: 100%;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 14px 20px max(16px, env(safe-area-inset-bottom)); gap: 12px;
  }

  .top-hud {
    width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.12em; color: var(--ink-muted); text-transform: uppercase;
    transition: opacity 0.22s ease;
  }
  body.immersive .top-hud { opacity: 0; pointer-events: none; height: 0; overflow: hidden; margin: -6px 0; }
  .hud-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .hud-pulse { width: 8px; height: 8px; border-radius: 50%; background: var(--acid); box-shadow: 0 0 12px var(--acid); flex-shrink: 0; }
  .hud-title { color: var(--ink-light); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hud-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

  .hud-btn {
    appearance: none; border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(20, 23, 34, 0.72);
    color: var(--ink-light); font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em;
    padding: 6px 12px; border-radius: 999px; cursor: pointer;
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.15s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .hud-btn:hover { border-color: var(--acid); color: var(--acid); background: rgba(216, 255, 46, 0.08); }
  .hud-btn:active { transform: scale(0.97); }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid var(--acid); background: rgba(12, 14, 22, 0.88); color: var(--acid);
    font-family: var(--font-mono); font-size: 11px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .book-stage { position: relative; flex: 1; width: 100%; max-width: 1120px; min-height: 0; display: flex; align-items: center; justify-content: center; }

  .zine-frame {
    position: relative; width: 100%; height: 100%; max-height: 700px; border-radius: 18px; overflow: hidden;
    background: var(--paper-dark); border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 34px 90px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.04) inset, 0 0 60px rgba(61, 107, 255, 0.14);
  }
  .zine-frame::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: var(--holo); background-size: 220% 100%; animation: holoFlow 8s linear infinite; z-index: 25; pointer-events: none;
  }
  @keyframes holoFlow { 0% { background-position: 0% 50%; } 100% { background-position: 220% 50%; } }
  .zine-frame.is-turning-next { animation: turnNext 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
  .zine-frame.is-turning-prev { animation: turnPrev 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes turnNext { 0% { opacity: 0.35; transform: translateX(22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }
  @keyframes turnPrev { 0% { opacity: 0.35; transform: translateX(-22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }

  .page-viewport { width: 100%; height: 100%; position: relative; }

  /* 封面 */
  .cover-page { position: relative; width: 100%; height: 100%; background: #07080d; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; }
  .cover-hero-img { position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%; filter: contrast(1.06) saturate(1.06); transform: scale(1.02); transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
  .cover-page:hover .cover-hero-img { transform: scale(1.055); }
  .cover-vignette { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(180deg, rgba(6, 7, 12, 0.72) 0%, rgba(6, 7, 12, 0.16) 36%, rgba(6, 7, 12, 0.34) 62%, rgba(6, 7, 12, 0.94) 100%), radial-gradient(65% 60% at 85% 12%, rgba(61, 107, 255, 0.28), transparent 65%); pointer-events: none; }
  .cover-prism { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(125deg, transparent 34%, rgba(0, 229, 255, 0.08) 46%, rgba(216, 255, 46, 0.08) 52%, rgba(255, 61, 154, 0.07) 58%, transparent 70%); pointer-events: none; mix-blend-mode: screen; }

  .cover-top { position: relative; z-index: 3; padding: 26px 32px 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
  .cover-masthead { display: flex; flex-direction: column; gap: 8px; }
  .cover-issue-line { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; color: rgba(244, 246, 251, 0.85); text-transform: uppercase; }
  .acid-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: var(--acid); color: #090b10; font-family: var(--font-mono); font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
  .cover-zine-wordmark { font-family: var(--font-display); font-size: clamp(26px, 4.2vw, 52px); font-weight: 800; line-height: 0.92; letter-spacing: -0.04em; background: var(--chrome); -webkit-background-clip: text; background-clip: text; color: transparent; text-transform: uppercase; }

  .orbit-seal { position: relative; width: 96px; height: 96px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .orbit-seal svg { width: 100%; height: 100%; animation: slowSpin 22s linear infinite; }
  .orbit-center-num { position: absolute; font-family: var(--font-display); font-size: 18px; font-weight: 800; color: var(--acid); letter-spacing: -0.03em; }
  @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .cover-bottom { position: relative; z-index: 3; padding: 0 32px 26px; display: flex; flex-direction: column; gap: 18px; }
  .cover-subject-wrap { display: flex; flex-direction: column; gap: 8px; }
  .cover-en-ghost { font-family: var(--font-display); font-size: clamp(12px, 1.5vw, 15px); font-weight: 700; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.72); text-transform: uppercase; }
  .cover-cn-title { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .cover-cn-name { font-family: var(--font-sans); font-size: clamp(34px, 5.2vw, 66px); font-weight: 900; letter-spacing: 0.08em; line-height: 1.02; color: #ffffff; text-shadow: 0 10px 34px rgba(0, 0, 0, 0.55); word-break: break-word; }
  .cover-edition-tag { display: inline-flex; flex-direction: column; padding: 7px 12px; border-left: 3px solid var(--acid); background: rgba(12, 14, 22, 0.65); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .cover-edition-tag strong { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--ink-light); }
  .cover-edition-tag span { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; color: var(--acid); margin-top: 2px; }

  .cover-footer-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 14px; border-top: 1px solid rgba(255, 255, 255, 0.2); }
  .barcode-block { display: flex; align-items: center; gap: 12px; }
  .barcode-svg { height: 30px; width: auto; opacity: 0.9; }
  .cover-meta-col { display: flex; flex-direction: column; gap: 3px; font-family: var(--font-mono); }
  .cover-meta-col .date-range { font-size: 12px; color: #ffffff; letter-spacing: 0.1em; font-weight: 600; }
  .cover-meta-col .days-note { font-size: 10px; color: rgba(244, 246, 251, 0.68); letter-spacing: 0.12em; }
  .cover-cta {
    display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 999px;
    background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.34); color: #ffffff;
    font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
  }
  .cover-page:hover .cover-cta { background: var(--acid); border-color: var(--acid); color: #090b10; transform: translateX(3px); }

  /* 扉页 */
  .colophon-page { position: relative; width: 100%; height: 100%; background: linear-gradient(135deg, #0b0d14 0%, #111524 52%, #0a0c12 100%); display: grid; grid-template-columns: 1.05fr 0.95fr; overflow: hidden; cursor: pointer; }
  .colophon-giant-bg { position: absolute; right: -24px; bottom: -48px; font-family: var(--font-display); font-size: clamp(180px, 28vw, 340px); font-weight: 800; line-height: 0.85; color: transparent; -webkit-text-stroke: 1.5px rgba(61, 107, 255, 0.24); letter-spacing: -0.06em; pointer-events: none; user-select: none; }
  .colophon-left { position: relative; z-index: 2; padding: 38px 36px 32px 42px; border-right: 1px solid var(--hairline-dark); display: flex; flex-direction: column; justify-content: space-between; gap: 20px; }
  .colophon-kicker { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; color: var(--cyan); text-transform: uppercase; }
  .colophon-headline { font-family: var(--font-sans); font-size: clamp(24px, 3vw, 38px); font-weight: 900; line-height: 1.18; letter-spacing: 0.04em; color: #ffffff; margin-top: 10px; }
  .colophon-headline em { font-style: normal; background: linear-gradient(90deg, #ffffff 0%, #8fb0ff 60%, #d8ff2e 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .spec-table { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--hairline-dark); border-left: 1px solid var(--hairline-dark); }
  .spec-cell { padding: 13px 14px; border-right: 1px solid var(--hairline-dark); border-bottom: 1px solid var(--hairline-dark); background: rgba(255, 255, 255, 0.02); }
  .spec-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; color: var(--ink-muted); text-transform: uppercase; margin-bottom: 5px; }
  .spec-val { font-family: var(--font-mono); font-size: 13.5px; font-weight: 600; color: #ffffff; letter-spacing: 0.04em; }
  .spec-val.is-acid { color: var(--acid); }
  .colophon-right { position: relative; z-index: 2; padding: 38px 40px 32px 36px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; }
  .glass-manifesto { padding: 26px 26px 24px; border-radius: 14px; background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.14); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35); display: flex; flex-direction: column; gap: 14px; }
  .manifesto-tag { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; color: var(--acid); text-transform: uppercase; }
  .manifesto-body { font-family: var(--font-serif); font-size: 15px; line-height: 1.95; color: rgba(244, 246, 251, 0.88); letter-spacing: 0.03em; }
  .manifesto-sig { padding-top: 12px; border-top: 1px dashed rgba(255, 255, 255, 0.16); display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted); }
  .colophon-next-bar { display: flex; align-items: center; justify-content: space-between; padding: 13px 18px; border-radius: 12px; background: linear-gradient(90deg, rgba(61, 107, 255, 0.24), rgba(216, 255, 46, 0.12)); border: 1px solid rgba(216, 255, 46, 0.42); color: #ffffff; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.14em; transition: transform 0.2s, background 0.2s; }
  .colophon-page:hover .colophon-next-bar { transform: translateX(4px); background: linear-gradient(90deg, rgba(61, 107, 255, 0.38), rgba(216, 255, 46, 0.22)); }

  /* 版式 A */
  .spread-a { width: 100%; height: 100%; display: grid; grid-template-columns: 1.42fr 0.92fr; background: var(--paper-dark); }
  .spread-a-visual { position: relative; overflow: hidden; background: radial-gradient(circle at 50% 45%, #121626 0%, #05060a 100%); cursor: zoom-in; display: flex; align-items: center; justify-content: center; padding: 0; min-height: 0; }
  .spread-a-visual img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
  .spread-a-visual:hover img { transform: scale(1.03); }
  body.fit-contain .spread-a-visual { padding: 18px; }
  body.fit-contain .spread-a-visual img { width: auto; height: auto; max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4px; box-shadow: 0 18px 46px rgba(0, 0, 0, 0.65); }

  .viewfinder-tl, .viewfinder-br { position: absolute; width: 24px; height: 24px; pointer-events: none; z-index: 3; }
  .viewfinder-tl { top: 18px; left: 18px; border-top: 2px solid var(--acid); border-left: 2px solid var(--acid); }
  .viewfinder-br { bottom: 18px; right: 18px; border-bottom: 2px solid var(--acid); border-right: 2px solid var(--acid); }
  .plate-float-index { position: absolute; left: 20px; bottom: 14px; font-family: var(--font-display); font-size: clamp(54px, 7vw, 88px); font-weight: 800; line-height: 0.85; color: rgba(255, 255, 255, 0.92); mix-blend-mode: difference; pointer-events: none; letter-spacing: -0.05em; }
  .spread-a-panel { padding: 30px 30px 26px; border-left: 1px solid var(--hairline-dark); display: flex; flex-direction: column; justify-content: space-between; gap: 16px; background: radial-gradient(90% 50% at 100% 0%, rgba(61, 107, 255, 0.14), transparent 70%), var(--paper-dark); }
  .panel-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .cat-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 4px; background: var(--electric); color: #ffffff; font-family: var(--font-mono); font-size: 10px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; }
  .mono-code { font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted); letter-spacing: 0.12em; }
  .plate-title-dark { font-family: var(--font-sans); font-size: clamp(23px, 2.6vw, 32px); font-weight: 900; line-height: 1.2; letter-spacing: 0.03em; color: #ffffff; margin-top: 10px; }
  .plate-sub-en { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--acid); text-transform: uppercase; margin-top: 6px; }
  .chrome-rule { width: 100%; height: 1px; background: linear-gradient(90deg, var(--acid), rgba(255, 255, 255, 0.18), transparent); margin: 14px 0; }
  .plate-note-dark { font-family: var(--font-serif); font-size: 14px; line-height: 1.9; color: rgba(244, 246, 251, 0.82); }
  .meta-matrix { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding-top: 14px; border-top: 1px solid var(--hairline-dark); font-family: var(--font-mono); font-size: 11px; }
  .meta-item span { display: block; font-size: 9px; letter-spacing: 0.14em; color: var(--ink-muted); text-transform: uppercase; margin-bottom: 3px; }
  .meta-item strong { color: #ffffff; font-weight: 600; }

  /* 版式 B：液态银白画廊 */
  .spread-b { width: 100%; height: 100%; display: grid; grid-template-columns: 0.92fr 1.38fr; background: linear-gradient(150deg, #f3f5fa 0%, #e4e9f2 100%); color: var(--ink-dark); position: relative; overflow: hidden; }
  .spread-b::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 6px; background: var(--electric); }
  .spread-b-panel { position: relative; padding: 32px 28px 28px 36px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; border-right: 1px solid var(--hairline-light); }
  .outline-num-light { font-family: var(--font-display); font-size: clamp(64px, 8vw, 108px); font-weight: 800; line-height: 0.84; color: transparent; -webkit-text-stroke: 2px #0c0e14; letter-spacing: -0.06em; }
  .plate-title-light { font-family: var(--font-sans); font-size: clamp(22px, 2.5vw, 32px); font-weight: 900; line-height: 1.2; color: var(--ink-dark); letter-spacing: 0.02em; }
  .plate-en-blue { font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.16em; color: var(--electric); text-transform: uppercase; margin-top: 6px; }
  .plate-note-light { font-family: var(--font-serif); font-size: 14px; line-height: 1.9; color: #2b3242; }
  .silver-ruler { display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; background: #0c0e14; color: #ffffff; border-radius: 6px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em; }
  .silver-ruler em { font-style: normal; color: var(--acid); }
  .spread-b-stage { padding: 26px 30px; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; background-image: radial-gradient(rgba(12, 14, 20, 0.1) 1px, transparent 1px); background-size: 18px 18px; min-height: 0; }
  .silver-art-frame { position: relative; width: 100%; height: 100%; max-height: 590px; padding: 12px; border-radius: 12px; background: #0d1018; box-shadow: 0 24px 55px rgba(15, 22, 42, 0.28); cursor: zoom-in; display: flex; flex-direction: column; min-height: 0; }
  .silver-art-wrap { flex: 1; min-height: 0; width: 100%; background: #06080d; border-radius: 6px; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 0; }
  .silver-art-wrap img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; border-radius: 6px; display: block; }
  body.fit-contain .silver-art-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 590px; }
  body.fit-contain .silver-art-wrap { flex: 0 1 auto; width: auto; padding: 4px; }
  body.fit-contain .silver-art-wrap img { width: auto; height: auto; max-width: 100%; max-height: 530px; object-fit: contain; border-radius: 4px; }
  .frame-caption-strip { padding: 9px 4px 1px; display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 10px; color: rgba(244, 246, 251, 0.72); letter-spacing: 0.12em; }

  /* 版式 C：酸性网格实验卡 */
  .spread-c { width: 100%; height: 100%; position: relative; background: linear-gradient(rgba(61, 107, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(61, 107, 255, 0.08) 1px, transparent 1px), #090b11; background-size: 28px 28px; padding: 26px 32px; display: grid; grid-template-columns: 1.25fr 1fr; gap: 26px; align-items: stretch; }
  .acid-card-visual { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(216, 255, 46, 0.38); background: radial-gradient(circle at 50% 45%, #121520 0%, #050609 100%); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); cursor: zoom-in; display: flex; align-items: center; justify-content: center; padding: 0; min-height: 0; }
  .acid-card-visual img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .acid-card-visual { width: fit-content; height: fit-content; max-width: 100%; max-height: 100%; align-self: center; justify-self: center; padding: 8px; }
  body.fit-contain .acid-card-visual img { width: auto; height: auto; max-width: 100%; max-height: 590px; object-fit: contain; border-radius: 8px; }
  .acid-badge-corner { position: absolute; top: 14px; left: 14px; padding: 5px 11px; border-radius: 999px; background: rgba(9, 11, 17, 0.78); border: 1px solid rgba(216, 255, 46, 0.65); color: var(--acid); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .acid-right-stack { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; min-width: 0; }
  .acid-glass-box { padding: 22px 24px; border-radius: 14px; background: rgba(18, 22, 34, 0.78); border: 1px solid rgba(255, 255, 255, 0.14); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); display: flex; flex-direction: column; gap: 12px; }
  .swatch-row { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 12px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); }
  .swatch-dot { width: 24px; height: 24px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.24); flex-shrink: 0; }
  .swatch-meta { margin-left: auto; font-family: var(--font-mono); font-size: 10px; color: var(--ink-muted); letter-spacing: 0.12em; text-align: right; }
  .zoom-hint-pill { position: absolute; right: 14px; bottom: 14px; padding: 5px 10px; border-radius: 999px; background: rgba(9, 11, 17, 0.72); border: 1px solid rgba(255, 255, 255, 0.22); color: rgba(255, 255, 255, 0.9); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); pointer-events: none; }

  /* 底部悬浮胶囊 */
  .dock-bar { width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: center; }
  .dock-capsule { display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 999px; background: rgba(16, 19, 29, 0.84); border: 1px solid rgba(255, 255, 255, 0.15); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45); }
  .dock-btn { appearance: none; border: 1px solid transparent; background: rgba(255, 255, 255, 0.06); color: var(--ink-light); font-family: var(--font-mono); font-size: 12px; font-weight: 500; height: 34px; padding: 0 13px; border-radius: 999px; cursor: pointer; transition: background 0.18s, color 0.18s, border-color 0.18s; display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; }
  .dock-btn:hover:not(:disabled) { background: rgba(61, 107, 255, 0.28); border-color: rgba(61, 107, 255, 0.65); color: #ffffff; }
  .dock-btn:disabled { opacity: 0.32; cursor: not-allowed; }
  .dock-jump { display: inline-flex; align-items: center; gap: 6px; padding: 0 10px; font-family: var(--font-mono); font-size: 12px; color: var(--ink-muted); }
  .dock-jump input { width: 44px; height: 30px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(6, 7, 12, 0.8); color: var(--acid); font-family: var(--font-mono); font-size: 12px; font-weight: 600; text-align: center; outline: none; }

  .lightbox { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 99; background: rgba(5, 6, 11, 0.94); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; gap: 14px; }
  .lightbox.is-open { display: flex; }
  .lightbox img { max-width: 94vw; max-height: 82vh; object-fit: contain; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.16); box-shadow: 0 24px 80px rgba(0, 0, 0, 0.8); }
  .lightbox-meta { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.1em; color: rgba(244, 246, 251, 0.82); text-align: center; }
  .lightbox-close { position: absolute; top: 18px; right: 20px; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.24); background: rgba(20, 23, 34, 0.85); color: #ffffff; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; }

  @media (max-width: 820px) {
    .app-shell { padding: 8px 10px max(10px, env(safe-area-inset-bottom)); gap: 8px; }
    .top-hud { font-size: 10px; }
    .hud-btn { font-size: 10.5px; padding: 5px 10px; }
    .zine-frame { max-height: none; border-radius: 14px; }
    .cover-top { padding: 16px 16px 0; }
    .orbit-seal { width: 64px; height: 64px; }
    .orbit-center-num { font-size: 13px; }
    .cover-bottom { padding: 0 16px 16px; gap: 10px; }
    .cover-cn-name { font-size: clamp(30px, 8.8vw, 46px); }
    .cover-footer-bar { flex-direction: column; align-items: stretch; gap: 10px; }
    .cover-cta { justify-content: center; }

    .colophon-page {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .colophon-left { flex: 0 0 auto; padding: 18px 16px 14px; border-right: none; border-bottom: 1px solid var(--hairline-dark); gap: 14px; }
    .colophon-right { flex: 0 0 auto; padding: 14px 16px 20px; gap: 14px; }
    .glass-manifesto { padding: 16px; }

    /* 全部改为自然纵向 flex 流式排版，彻底杜绝行高挤压与顶部裁切 */
    .spread-a, .spread-b, .spread-c {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch; gap: 0;
    }

    .spread-a-visual {
      flex: 0 0 auto; width: 100%; height: clamp(230px, 44vh, 380px); padding: 0;
    }
    body.fit-contain .spread-a-visual {
      height: auto; padding: 12px 12px 8px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    body.fit-contain .spread-a-visual img { max-width: 100%; max-height: 52vh; }
    .spread-a-panel {
      flex: 0 0 auto; padding: 14px 16px 22px; border-left: none;
      border-top: 1px solid var(--hairline-dark);
    }

    /* 版式 B 用 order:-1 让画框稳居顶部不裁顶不留大空隙 */
    .spread-b-stage {
      order: -1; flex: 0 0 auto; width: 100%; padding: 12px 14px 10px;
      display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
    }
    .silver-art-frame {
      width: 100%; height: clamp(230px, 44vh, 380px); max-height: none;
    }
    body.fit-contain .silver-art-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none;
    }
    body.fit-contain .silver-art-wrap img { max-width: 100%; max-height: 48vh; }
    .spread-b-panel {
      order: 1; flex: 0 0 auto; padding: 14px 16px 22px 20px; border-right: none;
      border-top: 1px solid var(--hairline-light);
    }
    .outline-num-light { font-size: 46px; }

    .spread-c { padding: 12px 14px 20px; gap: 14px; }
    .acid-card-visual {
      flex: 0 0 auto; width: 100%; height: clamp(230px, 44vh, 380px);
    }
    body.fit-contain .acid-card-visual {
      width: fit-content; max-width: 100%; height: auto; max-height: none; margin: 0 auto;
    }
    body.fit-contain .acid-card-visual img { max-width: 100%; max-height: 52vh; }
    .acid-right-stack { flex: 0 0 auto; }
    .acid-glass-box { padding: 16px; }

    .dock-capsule { width: 100%; justify-content: space-between; padding: 5px 7px; gap: 4px; }
    .dock-btn { padding: 0 9px; font-size: 11px; height: 32px; flex-shrink: 0; }
    .dock-jump { padding: 0 3px; font-size: 11px; flex-shrink: 0; }
    .dock-jump input { width: 36px; height: 28px; }
  }
  @media (max-width: 390px) {
    .dock-btn { padding: 0 7px; font-size: 10.5px; }
    .dock-jump input { width: 32px; }
    .hud-title { max-width: 46vw; }
  }
</style>
</head>
<body data-style="cinema" class="fit-contain">
  <div class="stage-backdrop"></div>
  <div class="stage-grid"></div>

  <div class="app-shell">
    <header class="top-hud">
      <div class="hud-brand">
        <span class="hud-pulse"></span>
        <span class="hud-title">${escapeHtml(payload.bookTitle)} // AVANT-GARDE</span>
      </div>
      <div class="hud-actions">
        <button type="button" class="hud-btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
        <button type="button" class="hud-btn" id="btnImmersive">沉浸</button>
      </div>
    </header>
    <button type="button" class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

    <main class="book-stage">
      <div class="zine-frame" id="zineFrame">
        <div class="page-viewport" id="pageViewport"></div>
      </div>
    </main>

    <nav class="dock-bar" aria-label="画集翻页导航">
      <div class="dock-capsule">
        <button type="button" class="dock-btn" id="btnFirst">首</button>
        <button type="button" class="dock-btn" id="btnPrev">← 上页</button>
        <div class="dock-jump">
          <input type="number" id="pageInput" inputmode="numeric" min="1" value="1" aria-label="跳转页码" />
          <span id="pageTotal">/ 1</span>
        </div>
        <button type="button" class="dock-btn" id="btnNext">下页 →</button>
        <button type="button" class="dock-btn" id="btnLast">尾</button>
      </div>
    </nav>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="关闭放大预览">×</button>
    <img id="lightboxImg" src="" alt="" />
    <div class="lightbox-meta" id="lightboxMeta"></div>
  </div>

<script>
(function () {
  'use strict';
  var BOOK = ${safeJson};
  var PALETTES = [
    ['#0c1020', '#3d6bff', '#d8ff2e', '#d6dde8'],
    ['#edf0f5', '#0e1118', '#3d6bff', '#92a1bd'],
    ['#0a0c12', '#d8ff2e', '#ff3d9a', '#00e5ff']
  ];

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  var state = { page: 0, totalPages: 2 + BOOK.pages.length };
  var zineFrame = document.getElementById('zineFrame');
  var pageViewport = document.getElementById('pageViewport');
  var btnFirst = document.getElementById('btnFirst');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var btnLast = document.getElementById('btnLast');
  var pageInput = document.getElementById('pageInput');
  var pageTotal = document.getElementById('pageTotal');
  var btnFitMode = document.getElementById('btnFitMode');
  var btnImmersive = document.getElementById('btnImmersive');
  var btnExitImmersive = document.getElementById('btnExitImmersive');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxMeta = document.getElementById('lightboxMeta');
  var lightboxClose = document.getElementById('lightboxClose');

  function barcodeMarkup() {
    var bars = [3,1,2,1,4,1,1,2,3,1,2,2,1,3,1,1,4,2,1,2,3,1,1,2,3];
    var x = 0, rects = '';
    for (var i = 0; i < bars.length; i++) {
      var w = bars[i] * 2;
      if (i % 2 === 0) rects += '<rect x="' + x + '" y="0" width="' + w + '" height="30" fill="#ffffff"/>';
      x += w + 1;
    }
    return '<svg class="barcode-svg" viewBox="0 0 ' + x + ' 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + rects + '</svg>';
  }

  function orbitSealMarkup(days) {
    return '<div class="orbit-seal" aria-hidden="true"><svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><path id="orbitTextPath" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"/></defs><circle cx="60" cy="60" r="56" fill="rgba(9,11,17,0.58)" stroke="rgba(255,255,255,0.28)" stroke-width="1"/><circle cx="60" cy="60" r="28" fill="none" stroke="#d8ff2e" stroke-width="1" stroke-dasharray="3 3"/><text fill="#f4f6fb" font-family="monospace" font-size="8.5" letter-spacing="3.2"><textPath href="#orbitTextPath">AVANT-GARDE ARCHIVE • SPECIAL ISSUE • </textPath></text></svg><span class="orbit-center-num">' + esc(days) + 'D</span></div>';
  }

  function renderCover() {
    return '<section class="cover-page" data-action="next">' +
      '<img class="cover-hero-img" src="' + BOOK.coverDataUrl + '" alt="' + esc(BOOK.character) + '"/>' +
      '<div class="cover-vignette"></div><div class="cover-prism"></div>' +
      '<div class="cover-top"><div class="cover-masthead"><div class="cover-issue-line"><span class="acid-pill">ISSUE 01</span><span>COLLECTED ' + esc(BOOK.pages.length) + ' PLATES</span></div><div class="cover-zine-wordmark">AVANT<br/>ARCHIVE</div></div>' + orbitSealMarkup(BOOK.companionDays) + '</div>' +
      '<div class="cover-bottom">' +
        '<div class="cover-subject-wrap"><div class="cover-en-ghost">SPECIAL MONOGRAPH // EDITION</div><div class="cover-cn-title"><h1 class="cover-cn-name">' + esc(BOOK.character) + '</h1><div class="cover-edition-tag"><strong>' + esc(BOOK.bookTitle) + '</strong><span>COMPANION · 已相伴 ' + esc(BOOK.companionDays) + ' 天</span></div></div></div>' +
        '<div class="cover-footer-bar"><div class="barcode-block">' + barcodeMarkup() + '<div class="cover-meta-col"><span class="date-range">' + esc(BOOK.dateRangeStr) + '</span><span class="days-note">FIRST CONTACT TO PRESENT · DIGITAL EDITION</span></div></div><div class="cover-cta">向后翻页 // ENTER →</div></div>' +
      '</div></section>';
  }

  function renderColophon() {
    return '<section class="colophon-page" data-action="next">' +
      '<div class="colophon-giant-bg">' + esc(BOOK.companionDays) + '</div>' +
      '<div class="colophon-left"><div><div class="colophon-kicker"><span>●</span><span>OPENING MANIFESTO // 扉页档案</span></div><h2 class="colophon-headline">与 <em>' + esc(BOOK.character) + '</em> 的<br/>第 ' + esc(BOOK.companionDays) + ' 天视觉切片</h2></div>' +
      '<div class="spec-table">' +
        '<div class="spec-cell"><div class="spec-label">SUBJECT / 档案主角</div><div class="spec-val">' + esc(BOOK.character) + '</div></div>' +
        '<div class="spec-cell"><div class="spec-label">DAYS / 相伴计时</div><div class="spec-val is-acid">' + esc(BOOK.companionDays) + ' DAYS</div></div>' +
        '<div class="spec-cell"><div class="spec-label">TIMELINE / 时间跨度</div><div class="spec-val">' + esc(BOOK.dateRangeStr) + '</div></div>' +
        '<div class="spec-cell"><div class="spec-label">PLATES / 收录画幅</div><div class="spec-val">' + esc(String(BOOK.pages.length).padStart(2, '0')) + ' WORKS</div></div>' +
      '</div></div>' +
      '<div class="colophon-right"><div class="glass-manifesto"><div class="manifesto-tag">// CURATOR NOTE · 卷首语</div><p class="manifesto-body">' + esc(BOOK.preface) + '</p><div class="manifesto-sig"><span>STAMP ALBUM ARTBOOK</span><span>EDITION · AVANT-GARDE</span></div></div><div class="colophon-next-bar"><span>向后翻页 · 进入正文画廊</span><span>NEXT →</span></div></div>' +
    '</section>';
  }

  function renderPlate(p, idx) {
    var mode = idx % 3;
    var num = String(p.index).padStart(2, '0');
    var noteStr = p.note || '在失焦与锐利交界处截取这一瞬，封存进高反差视觉档案。';
    if (mode === 0) {
      return '<section class="spread-a">' +
        '<div class="spread-a-visual" data-zoom="' + idx + '"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="viewfinder-tl"></span><span class="viewfinder-br"></span><span class="plate-float-index">' + esc(num) + '</span><span class="zoom-hint-pill">ZOOM ⤢</span></div>' +
        '<div class="spread-a-panel"><div><div class="panel-top-row"><span class="cat-chip">' + esc(p.categoryLabel) + '</span><span class="mono-code">NO.' + esc(num) + ' / ' + esc(String(BOOK.pages.length).padStart(2, '0')) + '</span></div><h2 class="plate-title-dark">' + esc(p.title) + '</h2><div class="plate-sub-en">' + esc(p.cast || BOOK.character) + '</div><div class="chrome-rule"></div><p class="plate-note-dark">' + esc(noteStr) + '</p></div>' +
        '<div class="meta-matrix"><div class="meta-item"><span>COLLECTED</span><strong>' + esc(p.date) + '</strong></div><div class="meta-item"><span>SUBJECT</span><strong>' + esc(BOOK.character) + '</strong></div><div class="meta-item"><span>EDITION</span><strong>AVANT-GARDE</strong></div><div class="meta-item"><span>SERIES</span><strong>' + esc(p.categoryLabel) + '</strong></div></div></div></section>';
    }
    if (mode === 1) {
      return '<section class="spread-b">' +
        '<div class="spread-b-panel"><div><div class="outline-num-light">' + esc(num) + '</div><h2 class="plate-title-light">' + esc(p.title) + '</h2><div class="plate-en-blue">' + esc(p.cast || BOOK.character) + '</div></div><p class="plate-note-light">' + esc(noteStr) + '</p><div class="silver-ruler"><span>' + esc(p.categoryLabel) + ' · ' + esc(p.date) + '</span><em>' + esc(BOOK.character) + '</em></div></div>' +
        '<div class="spread-b-stage"><div class="silver-art-frame" data-zoom="' + idx + '"><div class="silver-art-wrap"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div><div class="frame-caption-strip"><span>ARCHIVE PLATE // ' + esc(num) + '</span><span>TAP TO INSPECT ⤢</span></div></div></div></section>';
    }
    var pal = PALETTES[idx % PALETTES.length];
    var swatches = '';
    for (var s = 0; s < pal.length; s++) swatches += '<span class="swatch-dot" style="background:' + pal[s] + '"></span>';
    return '<section class="spread-c">' +
      '<div class="acid-card-visual" data-zoom="' + idx + '"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="acid-badge-corner">PLATE ' + esc(num) + ' // ' + esc(p.categoryLabel) + '</span><span class="zoom-hint-pill">ZOOM ⤢</span></div>' +
      '<div class="acid-right-stack"><div class="acid-glass-box"><div class="panel-top-row"><span class="acid-pill">EXPERIMENTAL</span><span class="mono-code">' + esc(p.date) + '</span></div><h2 class="plate-title-dark">' + esc(p.title) + '</h2><div class="plate-sub-en">' + esc(p.cast || BOOK.character) + '</div><p class="plate-note-dark">' + esc(noteStr) + '</p></div><div class="swatch-row">' + swatches + '<div class="swatch-meta">COLOR SPECTRUM<br/>' + esc(BOOK.dateRangeStr) + '</div></div></div></section>';
  }

  function render(direction) {
    state.totalPages = 2 + BOOK.pages.length;
    if (state.page < 0) state.page = 0;
    if (state.page >= state.totalPages) state.page = state.totalPages - 1;
    var html = state.page === 0 ? renderCover() : state.page === 1 ? renderColophon() : renderPlate(BOOK.pages[state.page - 2], state.page - 2);
    pageViewport.innerHTML = html;
    zineFrame.classList.remove('is-turning-next', 'is-turning-prev');
    void zineFrame.offsetWidth;
    if (direction === 'next') zineFrame.classList.add('is-turning-next');
    if (direction === 'prev') zineFrame.classList.add('is-turning-prev');
    pageInput.max = String(state.totalPages);
    pageInput.value = String(state.page + 1);
    pageTotal.textContent = '/ ' + state.totalPages;
    btnFirst.disabled = btnPrev.disabled = state.page === 0;
    btnNext.disabled = btnLast.disabled = state.page === state.totalPages - 1;
  }

  function goTo(t) {
    var c = Math.max(0, Math.min(state.totalPages - 1, t));
    if (c === state.page) return;
    var dir = c > state.page ? 'next' : 'prev';
    state.page = c;
    render(dir);
  }

  pageViewport.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]');
    if (z) {
      var idx = parseInt(z.getAttribute('data-zoom'), 10);
      var p = BOOK.pages[idx];
      if (p) {
        lightboxImg.src = p.dataUrl;
        lightboxMeta.textContent = 'NO.' + String(p.index).padStart(2, '0') + ' · ' + p.title + ' · ' + p.date;
        lightbox.classList.add('is-open');
      }
      return;
    }
    if (e.target.closest('[data-action="next"]')) goTo(state.page + 1);
  });

  btnFirst.addEventListener('click', function () { goTo(0); });
  btnPrev.addEventListener('click', function () { goTo(state.page - 1); });
  btnNext.addEventListener('click', function () { goTo(state.page + 1); });
  btnLast.addEventListener('click', function () { goTo(state.totalPages - 1); });
  pageInput.addEventListener('change', function () { var v = parseInt(pageInput.value, 10); if (!isNaN(v)) goTo(v - 1); else pageInput.value = String(state.page + 1); });
  btnFitMode.addEventListener('click', function () { var on = document.body.classList.toggle('fit-contain'); btnFitMode.textContent = on ? '画幅：原比例' : '画幅：满幅'; });
  btnImmersive.addEventListener('click', function () { document.body.classList.add('immersive'); });
  btnExitImmersive.addEventListener('click', function () { document.body.classList.remove('immersive'); });
  lightboxClose.addEventListener('click', function () { lightbox.classList.remove('is-open'); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

  document.addEventListener('keydown', function (e) {
    if (lightbox.classList.contains('is-open')) { if (e.key === 'Escape') lightbox.classList.remove('is-open'); return; }
    if (document.activeElement === pageInput) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(state.page + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(state.page - 1);
    else if (e.key === 'Home') goTo(0);
    else if (e.key === 'End') goTo(state.totalPages - 1);
    else if (e.key === 'Escape') document.body.classList.remove('immersive');
  });

  var tx = 0, ty = 0;
  zineFrame.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  zineFrame.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) goTo(state.page + 1); else goTo(state.page - 1); }
  }, { passive: true });

  render();
})();
</script>
</body>
</html>`;
}
