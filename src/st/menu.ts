import { openStampAlbum } from '@/store/albumStore';

const MENU_ITEM_ID = 'bsa-extensions-menu-item';

/**
 * 向 SillyTavern 底部魔法棒扩展菜单（#extensionsMenu）注入「特典集邮册」快捷入口。
 * 若 DOM 尚未渲染完成，使用 MutationObserver 等待出现后自动挂载一次。
 */
export function injectStampAlbumMenuButton(): void {
  const tryMount = (): boolean => {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return false;
    if (document.getElementById(MENU_ITEM_ID)) return true;

    const item = document.createElement('div');
    item.id = MENU_ITEM_ID;
    item.className = 'list-group-item flex-container flexGap5 interactable';
    item.tabIndex = 0;
    item.title = '打开特典集邮册';
    item.innerHTML =
      '<i class="fa-solid fa-stamp" aria-hidden="true"></i><span>特典集邮册</span>';

    const open = () => {
      openStampAlbum({ tab: 'album' });
      // 点开后顺手收起魔法棒菜单
      const btn = document.getElementById('extensionsMenuButton');
      if (btn && menu.style.display !== 'none') {
        menu.style.display = 'none';
      }
    };

    item.addEventListener('click', open);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });

    menu.appendChild(item);
    return true;
  };

  if (tryMount()) return;

  const observer = new MutationObserver(() => {
    if (tryMount()) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 30000);
}
