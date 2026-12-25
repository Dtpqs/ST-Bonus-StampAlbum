import { createApp } from 'vue';

import App from '@/App.vue';
import { initBridgeClient } from '@/core/bridgeClient';
import { injectStampAlbumMenuButton } from '@/st/menu';
import { flushPersistAlbumData, hydrateAlbumStore } from '@/store/albumStore';
import '@/styles/themes.css';

const HOST_ID = 'bsa-app-host';

const INHERITED_RESET: Record<string, string> = {
  'font-family': "'PingFang SC','HarmonyOS Sans SC','Microsoft YaHei',system-ui,sans-serif",
  'font-size': '14px',
  'font-weight': '400',
  'line-height': '1.5',
  'letter-spacing': 'normal',
  'text-align': 'left',
  'text-transform': 'none',
  'text-shadow': 'none',
  color: '#2b2118',
  direction: 'ltr',
};

function versionedCssUrl(): string {
  const cssRel = './index.css';
  const url = new URL(/* @vite-ignore */ cssRel, import.meta.url);
  if (typeof __BSA_VERSION__ === 'string' && __BSA_VERSION__) {
    url.searchParams.set('ver', __BSA_VERSION__);
  }
  return url.href;
}

function mountApp(): void {
  let host = document.getElementById(HOST_ID);
  if (!host) {
    host = document.createElement('div');
    host.id = HOST_ID;
    document.body.appendChild(host);
  }
  host.style.setProperty('display', 'contents', 'important');
  for (const [k, v] of Object.entries(INHERITED_RESET)) {
    host.style.setProperty(k, v, 'important');
  }

  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  shadow.textContent = '';

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = versionedCssUrl();
  shadow.appendChild(link);

  const container = document.createElement('div');
  shadow.appendChild(container);

  const app = createApp(App);
  app.mount(container);

  window.addEventListener(
    'pagehide',
    () => {
      void flushPersistAlbumData();
      app.unmount();
    },
    { once: true },
  );
}

async function bootstrapWhenReady(attempt = 0): Promise<void> {
  const hasST = !!(globalThis as { SillyTavern?: { getContext?: unknown } }).SillyTavern?.getContext;
  if (hasST) {
    try {
      await hydrateAlbumStore();
    } catch (err) {
      console.warn('[特典集邮册] 读取历史索引失败，使用空集邮册启动', err);
    }
    initBridgeClient();
    console.log(`[特典集邮册] 已就绪 v${__BSA_VERSION__}`);
    return;
  }
  if (attempt > 40) {
    initBridgeClient();
    return;
  }
  setTimeout(() => void bootstrapWhenReady(attempt + 1), 500);
}

function start(): void {
  mountApp();
  injectStampAlbumMenuButton();
  void bootstrapWhenReady();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
