import type { ArtbookTemplatePayload } from './baroque';

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildXuanzhiArtbookHtml(payload: ArtbookTemplatePayload): string {
  const defaultPreface = `初遇至今，寒来暑往，已相伴 ${payload.companionDays} 日。拾取散落于日常与梦境间的几幅光影，宣纸线装成册，留待岁月长存。`;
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
<title>${escapeHtml(payload.bookTitle)} — 中式线装宣纸诗画集</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Noto+Serif+SC:wght@400;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  :root {
    --serif: "Noto Serif SC", "Songti SC", "STSong", "FangSong", Georgia, serif;
    --sans: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    --paper: #f7f4ec;
    --paper-soft: #efeae0;
    --ink: #24292d;
    --ink-soft: #687075;
    --vermilion: #b2372c;
    --line: rgba(52, 62, 70, 0.22);
  }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    background: radial-gradient(ellipse 75% 65% at 50% 45%, #f4f0e6 0%, #e6dfd2 72%, #d9d1c2 100%);
    color: var(--ink); font-family: var(--sans); overflow: hidden; -webkit-font-smoothing: antialiased;
  }

  .topbar {
    position: fixed; top: 0; left: 0; right: 0; height: 52px; z-index: 30;
    display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 20px;
    background: rgba(247, 244, 236, 0.86); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(52, 62, 70, 0.14); transition: transform .28s ease, opacity .24s ease;
  }
  body.immersive .topbar { transform: translateY(-100%); opacity: 0; pointer-events: none; }
  .brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
  .brand h1 { font-family: var(--serif); font-size: 15px; letter-spacing: 0.14em; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .brand span { font-size: 11px; letter-spacing: 0.16em; color: var(--vermilion); font-family: var(--serif); white-space: nowrap; }
  .actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .btn {
    border: 1px solid rgba(52, 62, 70, 0.24); background: rgba(255, 255, 255, 0.74);
    color: var(--ink); font-size: 12px; padding: 5px 12px; border-radius: 999px; cursor: pointer;
    transition: all .16s ease; white-space: nowrap;
  }
  .btn:hover:not(:disabled) { border-color: var(--vermilion); color: var(--vermilion); background: #fff; }
  .btn:disabled { opacity: 0.34; cursor: not-allowed; }
  .btn-sm { padding: 5px 9px; font-size: 11.5px; }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid rgba(52, 62, 70, 0.28); background: rgba(247, 244, 236, 0.92);
    color: var(--ink); font-size: 12px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .stage {
    position: fixed; top: 52px; right: 0; bottom: calc(58px + env(safe-area-inset-bottom)); left: 0; z-index: 10;
    display: flex; align-items: center; justify-content: center; padding: 20px 24px; transition: top .28s ease;
  }
  body.immersive .stage { top: 0; }

  .book-shell {
    position: relative; width: min(1060px, 100%); height: min(688px, 100%); border-radius: 3px;
    background: var(--paper);
    box-shadow: 0 28px 64px rgba(42, 46, 50, 0.2), 0 6px 18px rgba(42, 46, 50, 0.1), 0 0 0 1px rgba(52, 62, 70, 0.16);
    overflow: hidden; display: flex; flex-direction: column; transition: width .35s cubic-bezier(.22, 1, .36, 1);
  }
  .book-shell.is-cover {
    width: min(468px, 100%);
    background:
      repeating-linear-gradient(90deg, rgba(255,255,255,0.032) 0 1px, transparent 1px 4px),
      repeating-linear-gradient(0deg, rgba(0,0,0,0.028) 0 1px, transparent 1px 4px),
      linear-gradient(155deg, #3c525f 0%, #2c3f4a 58%, #202f38 100%);
    box-shadow: 0 32px 72px rgba(28, 36, 42, 0.36), inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  }

  .xuan-cover { position: relative; flex: 1; display: flex; cursor: pointer; overflow: hidden; }
  .xuan-cover-body { flex: 1; position: relative; padding: 24px 24px 24px 26px; display: flex; flex-direction: column; justify-content: space-between; }
  .xuan-cover-art {
    position: absolute; top: 24px; right: 16px; bottom: 72px; left: 24px; border-radius: 2px; overflow: hidden;
    box-shadow: 0 14px 32px rgba(14, 20, 24, 0.34); border: 1px solid rgba(255, 255, 255, 0.18);
  }
  .xuan-cover-art img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform .55s ease; }
  .xuan-cover:hover .xuan-cover-art img { transform: scale(1.03); }

  .tiquan {
    position: relative; z-index: 4; align-self: flex-start; margin-top: 8px; margin-left: 8px; padding: 16px 11px;
    background: rgba(248, 245, 238, 0.96); color: var(--ink); border: 1px solid rgba(178, 55, 44, 0.58);
    box-shadow: inset 0 0 0 3px rgba(248, 245, 238, 0.96), inset 0 0 0 4px rgba(178, 55, 44, 0.28), 0 8px 20px rgba(18, 24, 28, 0.28);
    writing-mode: vertical-rl; font-family: var(--serif); display: flex; align-items: center; gap: 10px;
  }
  .tiquan-title { font-size: 19px; font-weight: 700; letter-spacing: 0.22em; }
  .tiquan-sub { font-size: 11px; letter-spacing: 0.18em; color: var(--ink-soft); }

  .cover-seal {
    position: relative; z-index: 4; align-self: flex-start; margin-left: 10px; margin-top: 10px;
    width: 28px; height: 28px; background: var(--vermilion); color: #f8f4eb;
    font-family: var(--serif); font-size: 11px; font-weight: 700; line-height: 1.05;
    display: grid; place-items: center; text-align: center; border-radius: 2px;
    box-shadow: 0 4px 10px rgba(96, 20, 14, 0.32);
  }
  .xuan-cover-foot {
    position: relative; z-index: 4; margin-top: auto; display: flex; justify-content: space-between; align-items: baseline;
    color: rgba(245, 241, 232, 0.92); font-family: var(--serif); font-size: 12px; letter-spacing: 0.1em;
  }

  .thread-spine {
    width: 44px; flex: 0 0 44px; position: relative;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.04) 22%, rgba(0, 0, 0, 0.12));
    border-left: 1px solid rgba(244, 238, 224, 0.26);
  }
  .thread-spine svg { width: 100%; height: 100%; display: block; }

  .xuan-paper {
    flex: 1; min-height: 0; position: relative; background-color: var(--paper);
    background-image:
      radial-gradient(circle at 20% 20%, rgba(255, 254, 250, 0.65), transparent 55%),
      linear-gradient(90deg, rgba(52, 62, 70, 0.04) 0%, transparent 6%, transparent 94%, rgba(52, 62, 70, 0.04) 100%);
    display: flex; flex-direction: column;
  }

  .spread { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 28px 1fr; position: relative; }
  .banxin {
    position: relative; border-left: 1px solid rgba(48, 56, 62, 0.24); border-right: 1px solid rgba(48, 56, 62, 0.24);
    background: linear-gradient(90deg, rgba(40, 44, 48, 0.05), rgba(40, 44, 48, 0.11) 50%, rgba(40, 44, 48, 0.05));
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 34px 0; font-family: var(--serif); font-size: 11px; color: var(--ink-soft);
    writing-mode: vertical-rl; letter-spacing: 0.22em;
  }
  .fishtail { width: 14px; height: 10px; background: var(--ink); opacity: 0.68; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 62%, 0 100%); }

  .sheet { min-width: 0; min-height: 0; padding: 30px 36px; display: flex; flex-direction: column; justify-content: space-between; }

  .xuan-vellum {
    flex: 1; display: flex; flex-direction: column; justify-content: space-between; align-items: center;
    padding: 32px 26px; cursor: pointer; background: rgba(252, 250, 245, 0.8);
    border: 1px solid rgba(52, 62, 70, 0.2);
    box-shadow: inset 0 0 0 5px rgba(252, 250, 245, 0.72), inset 0 0 0 6px rgba(52, 62, 70, 0.1);
    transition: border-color .2s ease, transform .2s ease;
  }
  .xuan-vellum:hover { border-color: var(--vermilion); transform: translateY(-2px); }
  .vellum-vertical { flex: 1; display: flex; flex-direction: row-reverse; align-items: center; justify-content: center; gap: 26px; writing-mode: vertical-rl; font-family: var(--serif); }
  .vv-title { font-size: 26px; font-weight: 700; letter-spacing: 0.26em; color: var(--ink); }
  .vv-text { font-size: 14px; line-height: 2.15; letter-spacing: 0.14em; color: var(--ink-soft); max-height: 310px; }
  .vv-stamp { writing-mode: horizontal-tb; border: 1.5px solid var(--vermilion); color: var(--vermilion); padding: 4px 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; font-family: var(--serif); }
  .vellum-foot { width: 100%; display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid var(--line); font-family: var(--serif); font-size: 12px; color: var(--ink-soft); }
  .vellum-next { color: var(--vermilion); font-weight: 600; letter-spacing: 0.14em; }

  .mount-frame {
    flex: 1; min-height: 0; margin: 10px 0 14px; padding: 8px; background: #fbf9f4;
    border: 1px solid rgba(52, 62, 70, 0.16); box-shadow: 0 14px 32px rgba(36, 42, 48, 0.1);
    display: flex; align-items: center; justify-content: center; cursor: zoom-in; overflow: hidden;
  }
  .mount-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .mount-frame { flex: 0 1 auto; align-self: center; width: fit-content; max-width: 100%; max-height: calc(100% - 62px); padding: 10px; }
  body.fit-contain .mount-frame img { width: auto; height: auto; max-width: 100%; max-height: 500px; object-fit: contain; }

  .sheet-caption { display: flex; justify-content: space-between; align-items: baseline; font-family: var(--serif); font-size: 12px; color: var(--ink-soft); }
  .poem-page { flex: 1; display: flex; flex-direction: row-reverse; align-items: center; justify-content: center; gap: 28px; padding: 16px 12px; }
  .poem-title-col { writing-mode: vertical-rl; font-family: var(--serif); display: flex; align-items: flex-start; gap: 12px; }
  .poem-num { font-size: 12px; letter-spacing: 0.24em; color: var(--vermilion); }
  .poem-title { font-size: 24px; font-weight: 700; letter-spacing: 0.22em; color: var(--ink); }
  .poem-body-col { writing-mode: vertical-rl; font-family: var(--serif); font-size: 15px; line-height: 2.2; letter-spacing: 0.14em; color: var(--ink-soft); max-height: 360px; padding-right: 18px; border-right: 1px solid var(--line); }
  .poem-meta-col { writing-mode: vertical-rl; font-family: var(--serif); font-size: 12px; letter-spacing: 0.18em; color: var(--ink-soft); display: flex; align-items: center; gap: 14px; }
  .red-seal { writing-mode: horizontal-tb; width: 30px; height: 30px; border: 1.5px solid var(--vermilion); color: var(--vermilion); font-family: var(--serif); font-size: 11px; font-weight: 700; display: grid; place-items: center; line-height: 1.05; border-radius: 2px; }

  .bottombar {
    position: fixed; left: 0; right: 0; bottom: 0; min-height: 58px; z-index: 30;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 8px 12px max(8px, env(safe-area-inset-bottom));
    background: rgba(247, 244, 236, 0.9); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid rgba(52, 62, 70, 0.14);
  }
  .pager-jump { display: inline-flex; align-items: center; gap: 6px; font-family: var(--serif); font-size: 12.5px; color: var(--ink); }
  .pager-input { width: 48px; padding: 3px 5px; text-align: center; border-radius: 6px; border: 1px solid rgba(52, 62, 70, 0.26); background: #fff; color: var(--ink); font-family: var(--serif); font-size: 12.5px; outline: none; }
  .pager-label { font-size: 11.5px; color: var(--ink-soft); min-width: 66px; text-align: center; }

  .zoom-mask { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 60; background: rgba(24, 28, 32, 0.94); display: none; align-items: center; justify-content: center; padding: 16px; }
  .zoom-mask.open { display: flex; }
  .zoom-mask img { max-width: 100%; max-height: 100%; object-fit: contain; cursor: zoom-out; }

  .mobile-poem-card { display: none; }

  @media (max-width: 780px) {
    .topbar { padding: 0 12px; gap: 6px; }
    .brand h1 { font-size: 13.5px; }
    .brand span { display: none; }
    .stage { padding: 8px; }
    .book-shell { width: 100% !important; height: 100%; }
    .thread-spine { width: 30px; flex: 0 0 30px; }
    .xuan-cover-body { padding: 16px 14px 16px 16px; }
    .xuan-cover-art { top: 16px; right: 12px; bottom: 62px; left: 16px; }
    .xuan-cover-foot { font-size: 11px; flex-wrap: wrap; gap: 6px; }
    .spread {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .banxin, .sheet--desktop-only { display: none !important; }
    .sheet {
      flex: 0 0 auto; height: auto; padding: 12px 14px 18px;
      justify-content: flex-start; gap: 10px; overflow: visible;
    }
    .mount-frame { flex: 0 0 auto; height: clamp(230px, 44vh, 380px); margin: 2px auto 4px; padding: 8px; width: 100%; }
    body.fit-contain .mount-frame { width: fit-content; max-width: 100%; height: auto; max-height: none; }
    body.fit-contain .mount-frame img { max-width: 100%; max-height: 52vh; }
    .mobile-poem-card { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; padding: 12px 14px; border-top: 1px solid var(--line); background: rgba(255, 253, 248, 0.72); border-radius: 4px; }
    .mobile-poem-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-family: var(--serif); }
    .mobile-poem-title { font-size: 16px; font-weight: 700; letter-spacing: 0.1em; color: var(--ink); }
    .mobile-poem-note { font-family: var(--serif); font-size: 13px; line-height: 1.85; color: var(--ink-soft); letter-spacing: 0.06em; }
    .mobile-poem-meta { display: flex; align-items: center; justify-content: space-between; font-family: var(--serif); font-size: 11.5px; color: var(--ink-soft); }
    .vellum-vertical { writing-mode: horizontal-tb; flex-direction: column; gap: 14px; text-align: center; }
    .vv-text { max-height: none; line-height: 1.95; }
    .pager-label { display: none; }
    .bottombar { gap: 4px; padding: 6px 8px max(6px, env(safe-area-inset-bottom)); }
    .btn { padding: 5px 8px; font-size: 11px; flex-shrink: 0; }
    .pager-input { width: 38px; }
  }
  @media (max-width: 390px) {
    .btn { padding: 4px 6px; font-size: 10.5px; }
    .pager-input { width: 34px; }
  }
</style>
</head>
<body data-style="celestial" class="fit-contain">
  <header class="topbar">
    <div class="brand">
      <h1>${escapeHtml(payload.bookTitle)}</h1>
      <span>中式线装宣纸诗画集</span>
    </div>
    <div class="actions">
      <button class="btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
      <button class="btn" id="btnImmersive">沉浸</button>
    </div>
  </header>
  <button class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

  <main class="stage" id="stage"></main>

  <footer class="bottombar">
    <button class="btn btn-sm" id="btnFirst">⏮ 封面</button>
    <button class="btn" id="btnPrev">‹ 上页</button>
    <div class="pager-jump">
      <span class="pager-label" id="pagerLabel">线装封面</span>
      <input class="pager-input" id="pagerInput" type="number" inputmode="numeric" min="1" value="1" />
      <span id="pagerTotal">/ 1</span>
    </div>
    <button class="btn" id="btnNext">下页 ›</button>
    <button class="btn btn-sm" id="btnLast">末页 ⏭</button>
  </footer>
  <div class="zoom-mask" id="zoomMask"><img id="zoomImg" alt="zoom" /></div>

<script>
(function () {
  'use strict';
  var CN_NUM = ['壹','贰','叁','肆','伍','陆','柒','捌','玖','拾','拾壹','拾贰','拾叁','拾肆','拾伍','拾陆','拾柒','拾捌','拾玖','贰拾'];
  var BOOK = ${safeJson};

  var cursor = 0;
  var stage = document.getElementById('stage');
  var pagerLabel = document.getElementById('pagerLabel');
  var pagerInput = document.getElementById('pagerInput');
  var pagerTotal = document.getElementById('pagerTotal');
  var btnFirst = document.getElementById('btnFirst');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var btnLast = document.getElementById('btnLast');
  var zoomMask = document.getElementById('zoomMask');
  var zoomImg = document.getElementById('zoomImg');

  function totalViews() { return BOOK.pages.length + 2; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function goTo(i) { cursor = Math.min(totalViews() - 1, Math.max(0, i)); render(); }
  function openZoom(src) { zoomImg.src = src; zoomMask.classList.add('open'); }
  zoomMask.addEventListener('click', function () { zoomMask.classList.remove('open'); });

  var THREAD_SVG = '<svg viewBox="0 0 44 680" preserveAspectRatio="none">' +
    '<rect x="0" y="0" width="44" height="24" fill="rgba(242,236,224,0.16)"/>' +
    '<rect x="0" y="656" width="44" height="24" fill="rgba(242,236,224,0.16)"/>' +
    '<line x1="12" y1="24" x2="12" y2="656" stroke="rgba(242,236,224,0.74)" stroke-width="1.6"/>' +
    '<g stroke="rgba(242,236,224,0.9)" stroke-width="2" fill="none">' +
    '<line x1="12" y1="90" x2="44" y2="90"/><circle cx="12" cy="90" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="260" x2="44" y2="260"/><circle cx="12" cy="260" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="420" x2="44" y2="420"/><circle cx="12" cy="420" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="590" x2="44" y2="590"/><circle cx="12" cy="590" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="24" x2="44" y2="24"/><line x1="12" y1="656" x2="44" y2="656"/>' +
    '</g></svg>';

  function render() {
    var tv = totalViews();
    pagerInput.max = String(tv);
    pagerTotal.textContent = '/ ' + tv;
    pagerInput.value = String(cursor + 1);
    btnFirst.disabled = btnPrev.disabled = cursor <= 0;
    btnNext.disabled = btnLast.disabled = cursor >= tv - 1;

    if (cursor === 0) {
      pagerLabel.textContent = '线装封面';
      stage.innerHTML =
        '<div class="book-shell is-cover"><div class="xuan-cover" id="openCover">' +
        '<div class="xuan-cover-body">' +
        '<div class="xuan-cover-art"><img src="' + BOOK.coverDataUrl + '" alt="cover" /></div>' +
        '<div class="tiquan"><span class="tiquan-title">' + esc(BOOK.bookTitle) + '</span><span class="tiquan-sub">' + esc(BOOK.character) + ' · 线装别册</span></div>' +
        '<div class="cover-seal">珍<br/>藏</div>' +
        '<div class="xuan-cover-foot"><span>' + esc(BOOK.dateRangeStr) + ' · 已相伴 ' + BOOK.companionDays + ' 日</span><span>向后翻页 →</span></div>' +
        '</div><div class="thread-spine">' + THREAD_SVG + '</div></div></div>';
      var oc = document.getElementById('openCover');
      if (oc) oc.addEventListener('click', function () { goTo(1); });
      return;
    }

    if (cursor === 1) {
      pagerLabel.textContent = '宣纸扉页';
      var first = BOOK.pages[0];
      stage.innerHTML =
        '<div class="book-shell"><div class="xuan-paper"><div class="spread">' +
        '<div class="sheet"><div class="xuan-vellum" id="vellum">' +
        '<div class="vellum-vertical">' +
        '<div class="vv-title">' + esc(BOOK.character) + '</div>' +
        '<div class="vv-text">' + esc(BOOK.preface) + '</div>' +
        '<div class="vv-stamp">已相伴 ' + BOOK.companionDays + ' 日</div>' +
        '</div>' +
        '<div class="vellum-foot"><span>' + esc(BOOK.dateRangeStr) + ' · 共 ' + BOOK.pages.length + ' 幅</span><span class="vellum-next">向后翻页 →</span></div>' +
        '</div></div>' +
        '<div class="banxin"><span class="fishtail"></span><span>' + esc(BOOK.bookTitle) + ' · 序</span><span class="fishtail" style="transform:rotate(180deg)"></span></div>' +
        '<div class="sheet sheet--desktop-only">' +
        '<div class="sheet-caption"><span>序画 · 卷首</span><span>' + esc(first.date) + '</span></div>' +
        '<div class="mount-frame" id="firstPlate"><img src="' + first.dataUrl + '" alt="" /></div>' +
        '<div class="sheet-caption"><span>' + esc(first.title) + '</span><span>' + esc(first.categoryLabel) + '</span></div>' +
        '</div></div></div></div>';
      var vl = document.getElementById('vellum');
      if (vl) vl.addEventListener('click', function () { goTo(2); });
      var fp = document.getElementById('firstPlate');
      if (fp) fp.addEventListener('click', function () { openZoom(first.dataUrl); });
      return;
    }

    var p = BOOK.pages[cursor - 2];
    var idx = cursor - 1;
    var cnNo = CN_NUM[idx - 1] || String(idx);
    var noteStr = p.note || '清风入卷，将此刻细细拓印于宣纸之上。';
    pagerLabel.textContent = '第 ' + idx + '/' + BOOK.pages.length + ' 幅';

    stage.innerHTML =
      '<div class="book-shell"><div class="xuan-paper"><div class="spread">' +
      '<div class="sheet">' +
      '<div class="sheet-caption"><span>' + esc(p.categoryLabel) + '</span><span>第 ' + cnNo + ' 页</span></div>' +
      '<div class="mount-frame" id="mainPlate"><img src="' + p.dataUrl + '" alt="" /></div>' +
      '<div class="sheet-caption"><span>' + esc(p.title) + '</span><span>' + esc(p.date) + '</span></div>' +
      '<div class="mobile-poem-card">' +
        '<div class="mobile-poem-head"><span class="mobile-poem-title">' + esc(p.title) + '</span><span class="poem-num">卷之' + cnNo + '</span></div>' +
        '<div class="mobile-poem-note">「' + esc(noteStr) + '」</div>' +
        '<div class="mobile-poem-meta"><span>' + esc(p.cast || BOOK.character) + ' · ' + esc(p.date) + '</span><span class="red-seal" style="width:24px;height:24px;font-size:9.5px;">特<br/>典</span></div>' +
      '</div>' +
      '</div>' +
      '<div class="banxin"><span class="fishtail"></span><span>' + esc(BOOK.bookTitle) + ' · ' + cnNo + '</span><span class="fishtail" style="transform:rotate(180deg)"></span></div>' +
      '<div class="sheet sheet--desktop-only">' +
      '<div class="sheet-caption"><span>' + esc(BOOK.character) + '</span><span>已相伴 ' + BOOK.companionDays + ' 日</span></div>' +
      '<div class="poem-page">' +
      '<div class="poem-title-col"><span class="poem-num">卷之' + cnNo + ' · ' + esc(p.categoryLabel) + '</span><h2 class="poem-title">' + esc(p.title) + '</h2></div>' +
      '<div class="poem-body-col">「' + esc(noteStr) + '」</div>' +
      '<div class="poem-meta-col"><span>' + esc(p.date) + '</span><span>' + esc(p.cast || BOOK.character) + '</span><div class="red-seal">特<br/>典</div></div>' +
      '</div>' +
      '<div class="sheet-caption"><span>' + esc(BOOK.dateRangeStr) + '</span><span>中式宣纸线装诗画集</span></div>' +
      '</div></div></div></div>';
    var mp = document.getElementById('mainPlate');
    if (mp) mp.addEventListener('click', function () { openZoom(p.dataUrl); });
  }

  btnFirst.addEventListener('click', function () { goTo(0); });
  btnPrev.addEventListener('click', function () { goTo(cursor - 1); });
  btnNext.addEventListener('click', function () { goTo(cursor + 1); });
  btnLast.addEventListener('click', function () { goTo(totalViews() - 1); });
  pagerInput.addEventListener('change', function () { var n = parseInt(pagerInput.value, 10); if (!isNaN(n)) goTo(n - 1); else pagerInput.value = String(cursor + 1); });
  document.getElementById('btnFitMode').addEventListener('click', function (e) {
    var on = document.body.classList.toggle('fit-contain');
    e.currentTarget.textContent = on ? '画幅：原比例' : '画幅：满幅';
  });
  document.getElementById('btnImmersive').addEventListener('click', function () { document.body.classList.add('immersive'); });
  document.getElementById('btnExitImmersive').addEventListener('click', function () { document.body.classList.remove('immersive'); });
  window.addEventListener('keydown', function (e) {
    if (e.target === pagerInput) return;
    if (e.key === 'ArrowRight') goTo(cursor + 1);
    if (e.key === 'ArrowLeft') goTo(cursor - 1);
    if (e.key === 'Home') goTo(0);
    if (e.key === 'End') goTo(totalViews() - 1);
    if (e.key === 'Escape') { zoomMask.classList.remove('open'); document.body.classList.remove('immersive'); }
  });
  var sx = 0, sy = 0;
  stage.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) goTo(cursor + 1); else goTo(cursor - 1); }
  }, { passive: true });
  render();
})();
</script>
</body>
</html>`;
}
