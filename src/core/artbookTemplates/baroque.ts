export interface ArtbookTemplatePayload {
  character: string;
  bookTitle: string;
  preface: string;
  style: 'monograph' | 'celestial' | 'cinema';
  startDate: string;
  endDate: string;
  dateRangeStr: string;
  companionDays: number;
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
}

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildBaroqueArtbookHtml(payload: ArtbookTemplatePayload): string {
  const defaultPreface = `帷幕尚未拉起之前，所有值得私藏的瞬间都该被妥善装裱、缄于火漆之下。从初遇的那场晚风算起，我们已在这座私人沙龙里共度了 ${payload.companionDays} 天——这册编号档案从不对外展陈，只留待漫长的冬夜里，在壁炉与烛影间重温那些令心跳失衡的华美幕间。`;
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
<title>${escapeHtml(payload.bookTitle)} — 欧式巴洛克金雕典藏本</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Noto+Serif+SC:wght@400;500;600;700;900&display=swap');

  :root {
    --bg-obsidian: #0a0807;
    --emerald-deep: #0b1c17;
    --ivory-1: #f7efe0;
    --ink-ivory: #241911;
    --ink-ivory-soft: #68523d;
    --gold-bright: #fff3c4;
    --gold-main: #dfb764;
    --gold-foil: linear-gradient(135deg, #fff6d1 0%, #e5be67 28%, #9b6e22 54%, #f7df99 78%, #b68432 100%);
    --gold-text: linear-gradient(180deg, #fff8dc 0%, #ecc774 48%, #b38231 100%);
    --crimson-wax: radial-gradient(circle at 32% 28%, #c93b4f 0%, #861828 58%, #470912 100%);
    --font-ornate: 'Cinzel Decorative', 'Cinzel', Georgia, serif;
    --font-latin: 'Cinzel', 'Cormorant Garamond', Georgia, serif;
    --font-italic: 'Cormorant Garamond', Georgia, serif;
    --font-serif: 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    overflow: hidden; background: var(--bg-obsidian); color: #f6ebd6;
    font-family: var(--font-serif); -webkit-font-smoothing: antialiased;
  }

  .palace-backdrop {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(56% 50% at 22% 16%, rgba(223, 183, 100, 0.16), transparent 68%),
      radial-gradient(50% 48% at 82% 84%, rgba(134, 24, 40, 0.22), transparent 68%),
      radial-gradient(62% 52% at 50% 50%, rgba(19, 44, 36, 0.34), transparent 76%),
      linear-gradient(180deg, #090706 0%, #110c0a 100%);
  }

  .damask-veil {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none; opacity: 0.24;
    background-image:
      radial-gradient(circle at 50% 50%, rgba(223, 183, 100, 0.18) 0 1px, transparent 1.5px),
      repeating-linear-gradient(45deg, rgba(223, 183, 100, 0.05) 0 1px, transparent 1px 22px),
      repeating-linear-gradient(-45deg, rgba(223, 183, 100, 0.05) 0 1px, transparent 1px 22px);
    background-size: 32px 32px;
  }

  .app-shell {
    position: relative; z-index: 1; width: 100%; height: 100%;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 14px 20px max(16px, env(safe-area-inset-bottom)); gap: 12px;
  }

  .top-bar {
    width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    transition: opacity 0.22s ease, transform 0.22s ease;
  }
  body.immersive .top-bar { opacity: 0; pointer-events: none; height: 0; overflow: hidden; margin: -6px 0; }

  .brand-crest { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .brand-fleur { color: var(--gold-main); font-size: 16px; text-shadow: 0 0 12px rgba(223, 183, 100, 0.5); flex-shrink: 0; }
  .brand-label { font-family: var(--font-latin); font-size: 12px; letter-spacing: 0.18em; color: var(--gold-bright); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .top-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .top-btn {
    appearance: none; border: 1px solid rgba(223, 183, 100, 0.48);
    background: linear-gradient(180deg, rgba(223, 183, 100, 0.14), rgba(18, 12, 8, 0.72));
    color: var(--gold-bright); font-family: var(--font-serif); font-size: 12px; letter-spacing: 0.08em;
    padding: 6px 13px; border-radius: 999px; cursor: pointer;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    transition: border-color 0.2s, background 0.2s, transform 0.15s; flex-shrink: 0;
  }
  .top-btn:hover { border-color: var(--gold-bright); background: linear-gradient(180deg, rgba(223, 183, 100, 0.28), rgba(45, 30, 12, 0.85)); }
  .top-btn:active { transform: scale(0.97); }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid rgba(223, 183, 100, 0.65); background: rgba(16, 12, 8, 0.85);
    color: var(--gold-bright); font-family: var(--font-serif); font-size: 12px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .book-stage { position: relative; flex: 1; width: 100%; max-width: 1120px; min-height: 0; display: flex; align-items: center; justify-content: center; }

  .folio-frame {
    position: relative; width: 100%; height: 100%; max-height: 700px; border-radius: 16px; overflow: hidden;
    background: var(--emerald-deep); border: 1.5px solid rgba(223, 183, 100, 0.62);
    box-shadow: 0 36px 96px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(255, 243, 196, 0.14) inset, 0 0 64px rgba(223, 183, 100, 0.12);
  }
  .folio-frame::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, #dfb764 20%, #fff6d1 50%, #dfb764 80%, transparent);
    z-index: 30; pointer-events: none;
  }
  .folio-frame.is-turning-next { animation: turnNext 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
  .folio-frame.is-turning-prev { animation: turnPrev 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes turnNext { 0% { opacity: 0.36; transform: translateX(22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }
  @keyframes turnPrev { 0% { opacity: 0.36; transform: translateX(-22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }

  .page-viewport { width: 100%; height: 100%; position: relative; }

  /* 封面 */
  .baroque-cover {
    position: relative; width: 100%; height: 100%;
    background:
      radial-gradient(62% 58% at 50% 42%, rgba(223, 183, 100, 0.16), transparent 68%),
      radial-gradient(80% 70% at 15% 15%, rgba(134, 24, 40, 0.25), transparent 65%),
      linear-gradient(155deg, #163026 0%, #0b1b16 52%, #07110e 100%);
    overflow: hidden; cursor: pointer; display: grid; grid-template-columns: 1.08fr 0.92fr; align-items: stretch;
  }
  .baroque-cover::before {
    content: ''; position: absolute; top: 0; right: 0; bottom: 0; left: 0;
    background-image:
      radial-gradient(circle at 50% 50%, rgba(245, 223, 157, 0.08) 0 1px, transparent 1.5px),
      repeating-linear-gradient(45deg, rgba(223, 183, 100, 0.045) 0 1px, transparent 1px 18px),
      repeating-linear-gradient(-45deg, rgba(223, 183, 100, 0.045) 0 1px, transparent 1px 18px);
    background-size: 26px 26px; pointer-events: none; z-index: 1;
  }
  .cover-filigree-frame { position: absolute; top: 10px; right: 10px; bottom: 10px; left: 10px; z-index: 12; pointer-events: none; }
  .cover-filigree-frame svg { width: 100%; height: 100%; display: block; }

  .cover-arch-col { position: relative; z-index: 4; padding: 36px 22px 36px 44px; display: flex; align-items: center; justify-content: center; }
  .gilded-arch-outer {
    position: relative; width: 100%; height: 100%; max-width: 470px; max-height: 610px; padding: 11px;
    border-radius: 240px 240px 14px 14px; background: var(--gold-foil);
    box-shadow: 0 26px 64px rgba(0, 0, 0, 0.72), 0 0 36px rgba(223, 183, 100, 0.24), inset 0 2px 5px rgba(255, 250, 224, 0.75);
    display: flex;
  }
  .arch-crown-jewel { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 138px; height: 36px; z-index: 6; filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.65)); }
  .gilded-arch-inner { position: relative; width: 100%; height: 100%; padding: 6px; border-radius: 230px 230px 9px 9px; background: #14090c; border: 1px solid rgba(255, 243, 196, 0.65); overflow: hidden; }
  .gilded-arch-inner img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; border-radius: 224px 224px 6px 6px; display: block; transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1); }
  .baroque-cover:hover .gilded-arch-inner img { transform: scale(1.045); }
  .arch-gloss { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(135deg, rgba(255, 245, 204, 0.16) 0%, transparent 38%, transparent 70%, rgba(12, 8, 6, 0.42) 100%); pointer-events: none; border-radius: 224px 224px 6px 6px; }

  .cover-royal-col { position: relative; z-index: 5; padding: 46px 52px 42px 24px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
  .royal-top-crest { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .royal-emblem-svg { width: 112px; height: 54px; filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.55)); }
  .royal-latin-kicker { font-family: var(--font-ornate); font-size: 11.5px; letter-spacing: 0.24em; color: var(--gold-bright); text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6); }
  .royal-title-block { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px 14px; }
  .royal-divider { width: 86%; height: 18px; display: block; }
  .royal-cn-name {
    font-family: var(--font-serif); font-size: clamp(36px, 4.6vw, 58px); font-weight: 900; letter-spacing: 0.14em; line-height: 1.1;
    background: var(--gold-text); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.6)); word-break: break-word;
  }
  .royal-edition-name { font-family: var(--font-serif); font-size: 15px; letter-spacing: 0.22em; color: #f6ebd6; font-weight: 600; }
  .royal-days-medallion {
    display: inline-flex; align-items: center; gap: 10px; padding: 7px 18px; border-radius: 999px;
    background: linear-gradient(180deg, rgba(134, 24, 40, 0.72), rgba(71, 9, 18, 0.88));
    border: 1px solid rgba(223, 183, 100, 0.72);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45), inset 0 1px 2px rgba(255, 243, 196, 0.35);
    font-size: 12.5px; letter-spacing: 0.14em; color: var(--gold-bright);
  }
  .royal-bottom-seal { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cover-date-band { font-family: var(--font-latin); font-size: 13px; letter-spacing: 0.18em; color: rgba(245, 223, 157, 0.88); }
  .cover-cta-row { display: inline-flex; align-items: center; gap: 14px; }
  .wax-seal-3d {
    width: 50px; height: 50px; border-radius: 50%; background: var(--crimson-wax); border: 2px solid rgba(245, 223, 157, 0.55);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65), inset 0 2px 6px rgba(255, 210, 215, 0.35), inset 0 -4px 8px rgba(40, 4, 10, 0.75);
    display: inline-flex; align-items: center; justify-content: center;
    font-family: var(--font-ornate); font-size: 18px; font-weight: 700; color: var(--gold-bright); flex-shrink: 0;
  }
  .gilded-cta-btn {
    display: inline-flex; align-items: center; gap: 10px; padding: 11px 22px; border-radius: 999px;
    background: linear-gradient(135deg, rgba(223, 183, 100, 0.24), rgba(140, 96, 32, 0.36));
    border: 1px solid var(--gold-main); color: var(--gold-bright);
    font-family: var(--font-serif); font-size: 13px; letter-spacing: 0.16em;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42); transition: transform 0.22s, background 0.22s, color 0.22s;
  }
  .baroque-cover:hover .gilded-cta-btn { background: var(--gold-foil); color: #1c1206; font-weight: 700; transform: translateX(3px); }

  /* 扉页 */
  .frontispiece-page {
    position: relative; width: 100%; height: 100%;
    background: radial-gradient(60% 60% at 24% 20%, rgba(255, 253, 245, 0.85), transparent 64%), radial-gradient(50% 50% at 85% 85%, rgba(202, 162, 88, 0.22), transparent 64%), var(--ivory-1);
    color: var(--ink-ivory); display: grid; grid-template-columns: 1fr 1fr; cursor: pointer; overflow: hidden;
  }
  .frontispiece-page::after {
    content: ''; position: absolute; top: 0; bottom: 0; left: 50%; width: 44px; transform: translateX(-50%);
    background: linear-gradient(90deg, transparent, rgba(72, 46, 18, 0.08) 38%, rgba(42, 26, 10, 0.18) 50%, rgba(72, 46, 18, 0.08) 62%, transparent);
    pointer-events: none; z-index: 6;
  }
  .exlibris-left { position: relative; padding: 36px 40px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
  .exlibris-card {
    position: relative; width: 100%; height: 100%; padding: 28px 26px;
    border: 1.5px solid rgba(176, 134, 62, 0.62);
    box-shadow: inset 0 0 0 6px var(--ivory-1), inset 0 0 0 7.5px rgba(176, 134, 62, 0.34);
    display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center;
    background: rgba(255, 251, 242, 0.65);
  }
  .exlibris-latin { font-family: var(--font-ornate); font-size: 11px; letter-spacing: 0.24em; color: #8b6524; }
  .exlibris-days-hero { display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .exlibris-big-num {
    font-family: var(--font-ornate); font-size: clamp(60px, 7.2vw, 94px); font-weight: 700; line-height: 0.9;
    background: linear-gradient(180deg, #b6842c 0%, #6d4a13 100%); -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .exlibris-days-sub { font-family: var(--font-serif); font-size: 13.5px; letter-spacing: 0.2em; color: #7c1929; font-weight: 600; }
  .exlibris-ledger { width: 100%; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid rgba(164, 126, 62, 0.38); border-bottom: 1px solid rgba(164, 126, 62, 0.38); }
  .ledger-cell { padding: 10px 8px; border-right: 1px solid rgba(164, 126, 62, 0.24); }
  .ledger-cell:nth-child(2n) { border-right: none; }
  .ledger-cell:nth-child(1), .ledger-cell:nth-child(2) { border-bottom: 1px solid rgba(164, 126, 62, 0.24); }
  .ledger-k { font-family: var(--font-latin); font-size: 9.5px; letter-spacing: 0.16em; color: var(--ink-ivory-soft); margin-bottom: 4px; }
  .ledger-v { font-family: var(--font-serif); font-size: 13px; font-weight: 700; color: var(--ink-ivory); }

  .exlibris-right { position: relative; padding: 42px 44px 36px 42px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
  .preface-header { border-bottom: 1px solid rgba(164, 126, 62, 0.36); padding-bottom: 14px; }
  .preface-kicker { font-family: var(--font-latin); font-size: 11px; letter-spacing: 0.24em; color: #861828; margin-bottom: 6px; }
  .preface-title { font-family: var(--font-serif); font-size: clamp(22px, 2.6vw, 30px); font-weight: 700; letter-spacing: 0.1em; color: var(--ink-ivory); }
  .preface-copy { font-family: var(--font-serif); font-size: 15.5px; line-height: 2.1; color: #463526; text-align: justify; }
  .drop-cap {
    float: left; font-family: var(--font-serif); font-size: 46px; line-height: 0.92; font-weight: 900;
    margin: 4px 12px 0 0; padding: 6px 10px; color: #fff6dc;
    background: linear-gradient(145deg, #861828, #4d0b15); border: 1px solid #d4aa56;
    box-shadow: 0 6px 14px rgba(77, 11, 21, 0.28);
  }
  .frontispiece-next {
    display: flex; align-items: center; justify-content: space-between; padding: 13px 20px;
    border: 1px solid rgba(164, 126, 62, 0.65); background: linear-gradient(90deg, rgba(134, 24, 40, 0.08), rgba(212, 170, 86, 0.16));
    color: #7c1929; font-size: 13px; font-weight: 700; letter-spacing: 0.18em; transition: transform 0.2s, background 0.2s;
  }
  .frontispiece-page:hover .frontispiece-next { transform: translateX(4px); background: linear-gradient(90deg, rgba(134, 24, 40, 0.14), rgba(212, 170, 86, 0.28)); }

  /* 版式 A：卢浮宫鎏金画框 */
  .spread-salon {
    width: 100%; height: 100%; display: grid; grid-template-columns: 1.32fr 0.88fr;
    background: radial-gradient(64% 64% at 34% 48%, rgba(223, 183, 100, 0.14), transparent 70%), linear-gradient(150deg, #163329 0%, #0b1c17 62%, #07120e 100%);
    color: #f6ebd6; position: relative;
  }
  .salon-gallery-wall { position: relative; padding: 28px 26px 28px 34px; display: flex; align-items: center; justify-content: center; min-height: 0; }
  .baroque-picture-frame {
    position: relative; width: 100%; height: 100%; max-height: 620px; padding: 14px; border-radius: 6px;
    background: var(--gold-foil);
    box-shadow: 0 28px 66px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 248, 220, 0.45) inset, 0 0 36px rgba(223, 183, 100, 0.16);
    cursor: zoom-in; display: flex; transition: width 0.25s ease, height 0.25s ease;
  }
  .baroque-picture-mat {
    position: relative; width: 100%; height: 100%; padding: 6px;
    background: radial-gradient(circle at 50% 45%, #23180e 0%, #120c07 100%);
    border: 1.5px solid #6b4b18; box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.8);
    overflow: hidden; display: flex; align-items: center; justify-content: center;
  }
  .baroque-picture-mat img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
  .baroque-picture-frame:hover .baroque-picture-mat img { transform: scale(1.03); }
  body.fit-contain .baroque-picture-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 620px; }
  body.fit-contain .baroque-picture-mat { width: auto; height: auto; max-width: 100%; max-height: 592px; }
  body.fit-contain .baroque-picture-mat img { width: auto; height: auto; max-width: 100%; max-height: 576px; object-fit: contain; }

  .frame-corner { position: absolute; width: 34px; height: 34px; z-index: 5; pointer-events: none; }
  .frame-corner.tl { top: 4px; left: 4px; }
  .frame-corner.tr { top: 4px; right: 4px; transform: scaleX(-1); }
  .frame-corner.bl { bottom: 4px; left: 4px; transform: scaleY(-1); }
  .frame-corner.br { bottom: 4px; right: 4px; transform: scale(-1); }

  .salon-plaque-col {
    padding: 34px 36px 30px 26px; border-left: 1px solid rgba(223, 183, 100, 0.24);
    display: flex; flex-direction: column; justify-content: space-between; gap: 16px;
    background: linear-gradient(180deg, rgba(10, 22, 18, 0.48), rgba(7, 15, 12, 0.82));
  }
  .plaque-roman { font-family: var(--font-ornate); font-size: 13px; letter-spacing: 0.24em; color: var(--gold-main); }
  .plaque-title-gold {
    font-family: var(--font-serif); font-size: clamp(23px, 2.6vw, 32px); font-weight: 700; letter-spacing: 0.08em; line-height: 1.3;
    background: var(--gold-text); -webkit-background-clip: text; background-clip: text; color: transparent; margin-top: 8px;
  }
  .plaque-en-sub { font-family: var(--font-italic); font-style: italic; font-size: 14.5px; letter-spacing: 0.14em; color: rgba(245, 223, 157, 0.78); margin-top: 6px; }
  .plaque-note-dark { font-family: var(--font-serif); font-size: 14.5px; line-height: 2; color: rgba(246, 235, 214, 0.86); }
  .brass-museum-plate {
    padding: 14px 16px; border-radius: 6px;
    background: linear-gradient(135deg, rgba(223, 183, 100, 0.18), rgba(114, 78, 22, 0.14));
    border: 1px solid rgba(223, 183, 100, 0.52); display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
  }
  .brass-item span { display: block; font-family: var(--font-latin); font-size: 9.5px; letter-spacing: 0.16em; color: rgba(245, 223, 157, 0.68); margin-bottom: 3px; }
  .brass-item strong { font-size: 13px; color: var(--gold-bright); letter-spacing: 0.06em; }

  /* 版式 B：凡尔赛象牙宣 × 哥特拱门 */
  .spread-ivory {
    width: 100%; height: 100%; display: grid; grid-template-columns: 0.92fr 1.28fr;
    background: radial-gradient(60% 60% at 80% 20%, rgba(255, 253, 246, 0.82), transparent 64%), var(--ivory-1);
    color: var(--ink-ivory); position: relative;
  }
  .ivory-text-col { padding: 34px 32px 30px 38px; border-right: 1px solid rgba(164, 126, 62, 0.34); display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
  .ivory-roman-giant { font-family: var(--font-ornate); font-size: clamp(46px, 5.4vw, 72px); line-height: 0.9; color: rgba(164, 126, 62, 0.32); letter-spacing: 0.06em; }
  .ivory-title { font-family: var(--font-serif); font-size: clamp(22px, 2.5vw, 30px); font-weight: 700; letter-spacing: 0.08em; color: var(--ink-ivory); line-height: 1.3; margin-top: 6px; }
  .ivory-en { font-family: var(--font-italic); font-style: italic; font-size: 14.5px; letter-spacing: 0.12em; color: #861828; margin-top: 4px; }
  .ivory-note { font-family: var(--font-serif); font-size: 14.5px; line-height: 2; color: #4b3928; }
  .ivory-footer-stamp { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(164, 126, 62, 0.36); font-family: var(--font-latin); font-size: 11.5px; letter-spacing: 0.14em; color: var(--ink-ivory-soft); }
  .ivory-arch-stage { padding: 26px 34px; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 50%, rgba(202, 162, 88, 0.14), transparent 72%); min-height: 0; }
  .ivory-arch-window {
    position: relative; width: 100%; height: 100%; max-width: 470px; max-height: 615px; padding: 10px;
    border-radius: 235px 235px 10px 10px; background: var(--gold-foil);
    box-shadow: 0 24px 52px rgba(56, 36, 12, 0.24); cursor: zoom-in; display: flex; transition: border-radius 0.25s ease;
  }
  .ivory-arch-inner {
    width: 100%; height: 100%; padding: 0; border-radius: 225px 225px 4px 4px;
    background: #140d08; border: 1.5px solid rgba(255, 248, 224, 0.72);
    overflow: hidden; display: flex; align-items: center; justify-content: center; transition: border-radius 0.25s ease;
  }
  .ivory-arch-inner img {
    width: 100%; height: 100%; object-fit: cover; object-position: center 22%;
    border-radius: 0; display: block;
  }
  body.fit-contain .ivory-arch-window { width: fit-content; height: fit-content; max-width: 100%; max-height: 615px; border-radius: 10px; }
  body.fit-contain .ivory-arch-inner { width: auto; height: auto; max-width: 100%; max-height: 595px; padding: 4px; background: #fbf6ea; border: 1.5px solid rgba(176, 134, 62, 0.45); border-radius: 6px; }
  body.fit-contain .ivory-arch-inner img { width: auto; height: auto; max-width: 100%; max-height: 583px; object-fit: contain; border-radius: 4px; }

  /* 版式 C：勃艮第红丝绒夜宴 */
  .spread-velvet {
    width: 100%; height: 100%; padding: 26px 34px; display: grid; grid-template-columns: 1.24fr 0.96fr; gap: 26px;
    background: radial-gradient(62% 58% at 72% 24%, rgba(223, 183, 100, 0.16), transparent 68%), linear-gradient(145deg, #35101c 0%, #1b070e 58%, #100408 100%);
    color: #f6ebd6; position: relative;
  }
  .velvet-frame {
    position: relative; border-radius: 10px; padding: 10px;
    background: linear-gradient(145deg, rgba(245, 223, 157, 0.85), rgba(132, 92, 28, 0.9), rgba(245, 223, 157, 0.72));
    box-shadow: 0 26px 62px rgba(0, 0, 0, 0.7); cursor: zoom-in; display: flex; min-height: 0;
  }
  .velvet-frame-inner { width: 100%; height: 100%; padding: 4px; border-radius: 5px; background: radial-gradient(circle at 50% 45%, #240a12 0%, #120408 100%); border: 1.5px solid #1e080f; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .velvet-frame-inner img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .velvet-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 100%; align-self: center; justify-self: center; }
  body.fit-contain .velvet-frame-inner { width: auto; height: auto; }
  body.fit-contain .velvet-frame-inner img { width: auto; height: auto; max-width: 100%; max-height: 590px; object-fit: contain; }

  .velvet-info-col { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
  .velvet-ornate-card {
    flex: 1; padding: 24px 24px 20px; border-radius: 10px; background: rgba(18, 6, 10, 0.62);
    border: 1px solid rgba(223, 183, 100, 0.48); box-shadow: inset 0 0 0 4px rgba(223, 183, 100, 0.08);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
  }
  .velvet-badge-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .royal-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; border: 1px solid rgba(223, 183, 100, 0.65); background: rgba(223, 183, 100, 0.12); color: var(--gold-bright); font-size: 11px; letter-spacing: 0.14em; }

  .zoom-pill {
    position: absolute; right: 16px; bottom: 16px; padding: 5px 12px; border-radius: 999px;
    background: rgba(14, 10, 8, 0.74); border: 1px solid rgba(223, 183, 100, 0.55);
    color: var(--gold-bright); font-family: var(--font-latin); font-size: 10.5px; letter-spacing: 0.14em;
    pointer-events: none; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  }

  /* 底部胶囊翻页 */
  .dock-bar { width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: center; }
  .dock-capsule {
    display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 999px;
    background: rgba(14, 11, 9, 0.86); border: 1px solid rgba(223, 183, 100, 0.42);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 12px 34px rgba(0, 0, 0, 0.58);
  }
  .dock-btn {
    appearance: none; border: 1px solid transparent; background: rgba(223, 183, 100, 0.09); color: #f6ebd6;
    font-family: var(--font-serif); font-size: 12px; height: 34px; padding: 0 13px; border-radius: 999px;
    cursor: pointer; transition: background 0.18s, border-color 0.18s, color 0.18s;
    display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;
  }
  .dock-btn:hover:not(:disabled) { background: rgba(223, 183, 100, 0.24); border-color: rgba(223, 183, 100, 0.72); color: var(--gold-bright); }
  .dock-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  .dock-jump { display: inline-flex; align-items: center; gap: 6px; padding: 0 10px; font-family: var(--font-latin); font-size: 12px; color: rgba(245, 223, 157, 0.8); }
  .dock-jump input {
    width: 44px; height: 30px; border-radius: 8px; border: 1px solid rgba(223, 183, 100, 0.45);
    background: rgba(8, 6, 5, 0.85); color: var(--gold-bright); font-family: var(--font-latin); font-size: 12.5px; font-weight: 700; text-align: center; outline: none;
  }

  .lightbox {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 99;
    background: rgba(8, 6, 5, 0.94); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; gap: 14px;
  }
  .lightbox.is-open { display: flex; }
  .lightbox img { max-width: 94vw; max-height: 82vh; object-fit: contain; border-radius: 8px; border: 2px solid rgba(223, 183, 100, 0.58); box-shadow: 0 24px 80px rgba(0, 0, 0, 0.85); }
  .lightbox-meta { font-family: var(--font-serif); font-size: 13px; letter-spacing: 0.12em; color: var(--gold-bright); text-align: center; }
  .lightbox-close {
    position: absolute; top: 18px; right: 20px; width: 40px; height: 40px; border-radius: 50%;
    border: 1px solid rgba(223, 183, 100, 0.52); background: rgba(18, 12, 8, 0.85); color: var(--gold-bright);
    font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center;
  }

  @media (max-width: 820px) {
    .app-shell { padding: 8px 10px max(10px, env(safe-area-inset-bottom)); gap: 8px; }
    .brand-label { font-size: 10.5px; letter-spacing: 0.1em; }
    .top-btn { font-size: 11px; padding: 5px 10px; }
    .folio-frame { max-height: none; border-radius: 14px; }
    .baroque-cover {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
      box-shadow: inset 0 0 0 6px rgba(223, 183, 100, 0.16), inset 0 0 0 7px rgba(223, 183, 100, 0.48);
    }
    .cover-filigree-frame { display: none; }
    .cover-arch-col { flex: 0 0 auto; padding: 26px 20px 10px; align-items: flex-start; justify-content: center; }
    .gilded-arch-outer { width: min(68vw, 290px); max-width: 100%; aspect-ratio: 3 / 4; height: auto; max-height: 44vh; }
    .cover-royal-col { flex: 0 0 auto; padding: 8px 18px 24px; gap: 10px; justify-content: flex-start; }
    .royal-emblem-svg { display: none; }
    .royal-title-block { padding: 8px 6px; gap: 8px; }
    .royal-cn-name { font-size: clamp(30px, 8.8vw, 44px); }

    .frontispiece-page {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .frontispiece-page::after { display: none; }
    .exlibris-left { flex: 0 0 auto; padding: 14px 14px 8px; }
    .exlibris-card { height: auto; padding: 18px 16px; gap: 12px; }
    .exlibris-right { flex: 0 0 auto; padding: 10px 18px 22px; }

    .spread-salon, .spread-ivory, .spread-velvet {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch; gap: 0;
    }
    .salon-gallery-wall {
      flex: 0 0 auto; width: 100%; padding: 12px 14px 10px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    .baroque-picture-frame {
      width: 100%; height: clamp(300px, 56vh, 480px); max-height: none; padding: 10px;
    }
    body.fit-contain .baroque-picture-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none;
    }
    body.fit-contain .baroque-picture-mat { max-height: none; }
    body.fit-contain .baroque-picture-mat img { max-width: 100%; max-height: 58vh; }
    .salon-plaque-col {
      flex: 0 0 auto; padding: 14px 18px 22px; border-left: none;
      border-top: 1px solid rgba(223, 183, 100, 0.24);
    }

    /* 用 order:-1 保证顶部从 0px 自然流式展开，绝不裁顶不重叠 */
    .ivory-arch-stage {
      order: -1; flex: 0 0 auto; width: 100%; padding: 12px 16px 10px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    .ivory-arch-window {
      width: min(86vw, 370px); aspect-ratio: 3 / 4; height: auto; max-height: 62vh; padding: 9px;
      border-radius: 190px 190px 10px 10px;
    }
    .ivory-arch-inner { padding: 0; border-radius: 181px 181px 4px 4px; }
    .ivory-arch-inner img { border-radius: 0; }
    body.fit-contain .ivory-arch-window {
      width: fit-content; max-width: 100%; aspect-ratio: auto; height: auto; max-height: none; border-radius: 10px;
    }
    body.fit-contain .ivory-arch-inner { max-height: none; padding: 4px; border-radius: 6px; }
    body.fit-contain .ivory-arch-inner img { max-width: 100%; max-height: 58vh; border-radius: 4px; }
    .ivory-text-col {
      order: 1; flex: 0 0 auto; padding: 14px 18px 22px; border-right: none;
      border-top: 1px solid rgba(164, 126, 62, 0.34);
    }

    .spread-velvet { padding: 12px 14px 20px; gap: 14px; }
    .velvet-frame {
      flex: 0 0 auto; width: 100%; height: clamp(300px, 56vh, 480px); max-height: none;
    }
    body.fit-contain .velvet-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none; margin: 0 auto;
    }
    body.fit-contain .velvet-frame-inner img { max-width: 100%; max-height: 58vh; }
    .velvet-info-col { flex: 0 0 auto; }

    .dock-capsule { width: 100%; justify-content: space-between; padding: 5px 7px; gap: 4px; }
    .dock-btn { padding: 0 9px; font-size: 11px; height: 32px; flex-shrink: 0; }
    .dock-jump { padding: 0 3px; font-size: 11px; flex-shrink: 0; }
    .dock-jump input { width: 36px; height: 28px; }
  }
  @media (max-width: 390px) {
    .dock-btn { padding: 0 7px; font-size: 10.5px; }
    .dock-jump input { width: 32px; }
    .brand-label { max-width: 48vw; }
  }
</style>
</head>
<body data-style="monograph" class="fit-contain">
  <div class="palace-backdrop"></div>
  <div class="damask-veil"></div>

  <div class="app-shell">
    <header class="top-bar">
      <div class="brand-crest">
        <span class="brand-fleur">⚜</span>
        <span class="brand-label">${escapeHtml(payload.bookTitle)} · BAROQUE FOLIO</span>
      </div>
      <div class="top-actions">
        <button type="button" class="top-btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
        <button type="button" class="top-btn" id="btnImmersive">沉浸</button>
      </div>
    </header>
    <button type="button" class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

    <main class="book-stage">
      <div class="folio-frame" id="folioFrame">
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
  var ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  var state = { page: 0, totalPages: 2 + BOOK.pages.length };
  var folioFrame = document.getElementById('folioFrame');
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

  function coverFiligreeSvg() {
    return '<svg viewBox="0 0 1100 680" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff4c4"/><stop offset="35%" stop-color="#d9ae57"/><stop offset="70%" stop-color="#8f6520"/><stop offset="100%" stop-color="#f7de96"/></linearGradient></defs>' +
      '<rect x="6" y="6" width="1088" height="668" rx="10" fill="none" stroke="url(#goldStroke)" stroke-width="2"/>' +
      '<rect x="14" y="14" width="1072" height="652" rx="6" fill="none" stroke="url(#goldStroke)" stroke-width="0.9" stroke-dasharray="6 4" opacity="0.72"/>' +
      '<path d="M16 92 C16 40 40 16 92 16 M22 70 C24 38 38 24 70 22 M28 48 C42 48 48 42 48 28" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="34" cy="34" r="4.5" fill="#f7de96"/>' +
      '<path d="M1084 92 C1084 40 1060 16 1008 16 M1078 70 C1076 38 1062 24 1030 22 M1072 48 C1058 48 1052 42 1052 28" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="1066" cy="34" r="4.5" fill="#f7de96"/>' +
      '<path d="M16 588 C16 640 40 664 92 664 M22 610 C24 642 38 656 70 658 M28 632 C42 632 48 638 48 652" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="34" cy="646" r="4.5" fill="#f7de96"/>' +
      '<path d="M1084 588 C1084 640 1060 664 1008 664 M1078 610 C1076 642 1062 656 1030 658 M1072 632 C1058 632 1052 638 1052 652" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="1066" cy="646" r="4.5" fill="#f7de96"/>' +
      '</svg>';
  }
  function crownSvg() {
    return '<svg class="arch-crown-jewel" viewBox="0 0 140 38" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="crownG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff7d4"/><stop offset="50%" stop-color="#dfb764"/><stop offset="100%" stop-color="#9e7122"/></linearGradient></defs><path d="M12 30 C32 28 46 18 54 10 C60 18 65 18 70 4 C75 18 80 18 86 10 C94 18 108 28 128 30 C108 33 90 34 70 34 C50 34 32 33 12 30 Z" fill="url(#crownG)" stroke="#5b3d10" stroke-width="1"/><circle cx="70" cy="21" r="4.5" fill="#9c1b2e" stroke="#fff4c4" stroke-width="1.2"/></svg>';
  }
  function ornamentDividerSvg() {
    return '<svg class="royal-divider" viewBox="0 0 320 20" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="10" x2="124" y2="10" stroke="#dfb764" stroke-width="1" opacity="0.7"/><line x1="196" y1="10" x2="312" y2="10" stroke="#dfb764" stroke-width="1" opacity="0.7"/><path d="M134 10 Q147 2 160 10 Q173 18 186 10 Q173 2 160 10 Q147 18 134 10 Z" fill="#f7df99"/><circle cx="160" cy="10" r="3.2" fill="#9c1b2e" stroke="#fff6d1" stroke-width="1"/></svg>';
  }
  function cornerFoliageSvg(cls) {
    return '<svg class="frame-corner ' + cls + '" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M2 36 C2 16 16 2 36 2 L36 8 C20 8 8 20 8 36 Z" fill="#fff3c4" opacity="0.92"/><path d="M12 34 C12 20 20 12 34 12" fill="none" stroke="#8a5e18" stroke-width="1.5"/><circle cx="14" cy="14" r="3" fill="#9c1b2e" stroke="#fff3c4" stroke-width="1"/></svg>';
  }

  function renderCover() {
    var monogram = BOOK.character ? BOOK.character.slice(0, 1) : 'R';
    return '<section class="baroque-cover" data-action="next">' +
      '<div class="cover-filigree-frame">' + coverFiligreeSvg() + '</div>' +
      '<div class="cover-arch-col"><div class="gilded-arch-outer">' + crownSvg() +
        '<div class="gilded-arch-inner"><img src="' + BOOK.coverDataUrl + '" alt="' + esc(BOOK.character) + '"/><div class="arch-gloss"></div></div>' +
      '</div></div>' +
      '<div class="cover-royal-col">' +
        '<div class="royal-top-crest">' +
          '<svg class="royal-emblem-svg" viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg"><path d="M14 42 C34 38 46 22 60 8 C74 22 86 38 106 42" fill="none" stroke="#dfb764" stroke-width="1.4"/><path d="M36 44 C48 34 54 24 60 14 C66 24 72 34 84 44" fill="none" stroke="#fff3c4" stroke-width="1.1"/><circle cx="60" cy="30" r="8" fill="#861828" stroke="#f7df99" stroke-width="1.4"/><text x="60" y="34" text-anchor="middle" fill="#fff4c4" font-family="Georgia,serif" font-size="10">⚜</text></svg>' +
          '<div class="royal-latin-kicker">EDITION ROYALE · BAROQUE FOLIO</div>' +
        '</div>' +
        '<div class="royal-title-block">' +
          ornamentDividerSvg() +
          '<h1 class="royal-cn-name">' + esc(BOOK.character) + '</h1>' +
          '<div class="royal-edition-name">' + esc(BOOK.bookTitle) + '</div>' +
          '<div class="royal-days-medallion">✦ 已相伴 ' + esc(BOOK.companionDays) + ' 天 · 私藏 ' + esc(BOOK.pages.length) + ' 幅 ✦</div>' +
          ornamentDividerSvg() +
        '</div>' +
        '<div class="royal-bottom-seal">' +
          '<div class="cover-date-band">' + esc(BOOK.dateRangeStr) + '</div>' +
          '<div class="cover-cta-row"><span class="wax-seal-3d">' + esc(monogram) + '</span><span class="gilded-cta-btn">向后翻页 · OUVRIR →</span></div>' +
        '</div>' +
      '</div></section>';
  }

  function renderFrontispiece() {
    var firstChar = BOOK.preface.slice(0, 1);
    var restText = BOOK.preface.slice(1);
    var monogram = BOOK.character ? BOOK.character.slice(0, 1) : 'R';
    return '<section class="frontispiece-page" data-action="next">' +
      '<div class="exlibris-left"><div class="exlibris-card">' +
        '<div class="exlibris-latin">EX LIBRIS · 宫廷藏书票</div>' +
        '<div class="exlibris-days-hero"><div class="wax-seal-3d" style="margin-bottom:8px;">' + esc(monogram) + '</div><div class="exlibris-big-num">' + esc(BOOK.companionDays) + '</div><div class="exlibris-days-sub">已相伴时光 · DAYS IN ARCHIVE</div></div>' +
        '<div class="exlibris-ledger">' +
          '<div class="ledger-cell"><div class="ledger-k">SUBJECT</div><div class="ledger-v">' + esc(BOOK.character) + '</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">PLATES</div><div class="ledger-v">共 ' + esc(BOOK.pages.length) + ' 幅私藏</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">FIRST CONTACT</div><div class="ledger-v">' + esc(BOOK.startDate) + '</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">LATEST ENTRY</div><div class="ledger-v">' + esc(BOOK.endDate) + '</div></div>' +
        '</div>' +
      '</div></div>' +
      '<div class="exlibris-right">' +
        '<div class="preface-header"><div class="preface-kicker">OVERTURE · 沙龙序幕</div><h2 class="preface-title">' + esc(BOOK.bookTitle) + '</h2></div>' +
        '<p class="preface-copy"><span class="drop-cap">' + esc(firstChar) + '</span>' + esc(restText) + '</p>' +
        '<div class="frontispiece-next"><span>向后翻页 · 步入鎏金画廊</span><span>SUITE →</span></div>' +
      '</div></section>';
  }

  function renderPlate(p, idx) {
    var roman = ROMAN[idx] || String(idx + 1);
    var mode = idx % 3;
    var noteText = p.note || '在壁炉与烛影交错的私人沙龙里，这幅作品已被细心装裱并永久归档。';
    var numStr = String(p.index).padStart(2, '0');
    if (mode === 0) {
      return '<section class="spread-salon">' +
        '<div class="salon-gallery-wall"><div class="baroque-picture-frame" data-zoom="' + idx + '">' +
          cornerFoliageSvg('tl') + cornerFoliageSvg('tr') + cornerFoliageSvg('bl') + cornerFoliageSvg('br') +
          '<div class="baroque-picture-mat"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="zoom-pill">INSPECT ⤢</span></div>' +
        '</div></div>' +
        '<div class="salon-plaque-col"><div>' +
          '<div class="plaque-roman">SALON D’OR · PLATE ' + esc(roman) + '</div>' +
          '<h2 class="plaque-title-gold">' + esc(p.title) + '</h2>' +
          '<div class="plaque-en-sub">' + esc(p.cast || BOOK.character) + '</div>' +
          '<div style="margin:14px 0;">' + ornamentDividerSvg() + '</div>' +
          '<p class="plaque-note-dark">' + esc(noteText) + '</p>' +
        '</div>' +
        '<div class="brass-museum-plate">' +
          '<div class="brass-item"><span>COLLECTION</span><strong>' + esc(p.categoryLabel) + '</strong></div>' +
          '<div class="brass-item"><span>DATE</span><strong>' + esc(p.date) + '</strong></div>' +
          '<div class="brass-item"><span>SUBJECT</span><strong>' + esc(BOOK.character) + '</strong></div>' +
          '<div class="brass-item"><span>ARCHIVE NO.</span><strong>NO.' + esc(numStr) + '</strong></div>' +
        '</div></div></section>';
    }
    if (mode === 1) {
      return '<section class="spread-ivory">' +
        '<div class="ivory-text-col"><div>' +
          '<div class="ivory-roman-giant">' + esc(roman) + '</div>' +
          '<h2 class="ivory-title">' + esc(p.title) + '</h2>' +
          '<div class="ivory-en">' + esc(p.cast || BOOK.character) + '</div>' +
        '</div>' +
        '<p class="ivory-note">' + esc(noteText) + '</p>' +
        '<div class="ivory-footer-stamp"><span>' + esc(p.categoryLabel) + ' · ' + esc(p.date) + '</span><span>⚜ ' + esc(BOOK.character) + '</span></div></div>' +
        '<div class="ivory-arch-stage"><div class="ivory-arch-window" data-zoom="' + idx + '">' +
          '<div class="ivory-arch-inner"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div>' +
          '<span class="zoom-pill">ZOOM ⤢</span>' +
        '</div></div></section>';
    }
    return '<section class="spread-velvet">' +
      '<div class="velvet-frame" data-zoom="' + idx + '"><div class="velvet-frame-inner"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div><span class="zoom-pill">ZOOM ⤢</span></div>' +
      '<div class="velvet-info-col"><div class="velvet-ornate-card"><div>' +
        '<div class="velvet-badge-row"><span class="royal-pill">⚜ ' + esc(p.categoryLabel) + '</span><span class="plaque-roman">PLATE ' + esc(roman) + '</span></div>' +
        '<h2 class="plaque-title-gold" style="margin-top:14px;">' + esc(p.title) + '</h2>' +
        '<div class="plaque-en-sub">' + esc(p.cast || BOOK.character) + '</div>' +
        '<div style="margin:14px 0;">' + ornamentDividerSvg() + '</div>' +
        '<p class="plaque-note-dark">' + esc(noteText) + '</p>' +
      '</div>' +
      '<div class="brass-museum-plate">' +
        '<div class="brass-item"><span>COLLECTED ON</span><strong>' + esc(p.date) + '</strong></div>' +
        '<div class="brass-item"><span>TIMELINE</span><strong>已相伴 ' + esc(BOOK.companionDays) + ' 天</strong></div>' +
      '</div></div></div></section>';
  }

  function render(direction) {
    state.totalPages = 2 + BOOK.pages.length;
    if (state.page < 0) state.page = 0;
    if (state.page >= state.totalPages) state.page = state.totalPages - 1;
    var html = state.page === 0 ? renderCover() : state.page === 1 ? renderFrontispiece() : renderPlate(BOOK.pages[state.page - 2], state.page - 2);
    pageViewport.innerHTML = html;
    folioFrame.classList.remove('is-turning-next', 'is-turning-prev');
    void folioFrame.offsetWidth;
    if (direction === 'next') folioFrame.classList.add('is-turning-next');
    if (direction === 'prev') folioFrame.classList.add('is-turning-prev');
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
        lightboxMeta.textContent = 'PLATE ' + (ROMAN[idx] || (idx + 1)) + ' · ' + p.title + ' · ' + p.date;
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
  folioFrame.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  folioFrame.addEventListener('touchend', function (e) {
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
