import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  buildArtbookHtmlDocument,
  computeCompanionPeriod,
  resolveArtbookPeriod,
} from '@/core/artbookExport';
import { isImageRecordNsfw, isPresetNsfw, textLooksNsfw } from '@/core/nsfw';
import { resolvePosterHeadings } from '@/core/posterExport';
import {
  extractArtistNameFromMeta,
  formatArtistBundleFromMeta,
  parseBonusMetaFromTag,
  reconcileDeletedImagesSilently,
  resetScannerStateForTest,
  verifyAndPruneMissingImage,
} from '@/core/scanner';
import { parseSTDateValue, resolveLiveChatCharacter } from '@/st/stApi';
import {
  albumState,
  buildAlbumStats,
  buildDisplayItems,
  collectBonusEntry,
  exportAlbumBackupJson,
  importAlbumBackupJson,
  isImagePathRemoved,
  mergeAlbumData,
  patchImageArtistName,
  removeStampImage,
  removeStampImagesByPaths,
  resetAlbumStoreForTest,
  setCharacterCover,
  setGlobalCover,
  setImageManualNsfw,
  setSortMode,
  sortDisplayItems,
  toggleLayoutMode,
} from '@/store/albumStore';
import type { PublicBonusLibrarySnapshot } from '@/types/bridge';

function mockLibrary(): PublicBonusLibrarySnapshot {
  return {
    bridgeVersion: 1,
    edition: 'winter-snow',
    pluginVersion: '0.0.9',
    revision: 1,
    autoCollect: true,
    allowNsfwInRandom: false,
    categories: [
      { id: 'editorial', name: '画报媒介', builtin: true, baseCategory: 'editorial', isNsfw: false, enabled: true },
      { id: 'custom_daily', name: '玩家自制分类', builtin: false, baseCategory: 'playful', isNsfw: false, enabled: true },
      { id: 'nsfw', name: '私密限定', builtin: true, baseCategory: 'nsfw', isNsfw: true, enabled: true },
    ],
    presets: [
      {
        id: 'winter_song',
        name: '冬日恋歌·新版改名',
        category: 'editorial',
        categoryLabel: '画报媒介',
        isNsfw: false,
        enabled: true,
        builtin: true,
        prompt: 'snowfall, film grain, portrait',
        orientation: 'portrait',
        restyleOutfit: false,
      },
      {
        id: 'unmarked_spicy',
        name: '微醺暗夜',
        category: 'custom_daily',
        categoryLabel: '玩家自制分类',
        isNsfw: false, // 故意未勾 NSFW 分类，靠提示词自动检测
        enabled: true,
        builtin: false,
        prompt: '1girl, completely nude, nipples, bedroom dimly lit',
        orientation: 'auto',
        restyleOutfit: true,
      },
      {
        id: 'glass_cafe',
        name: '午后玻璃花房',
        category: 'editorial',
        categoryLabel: '画报媒介',
        isNsfw: false,
        enabled: true,
        builtin: false,
        prompt: '1girl, glass conservatory, unisex coat, classic afternoon tea',
        orientation: 'auto',
        restyleOutfit: false,
      },
    ],
  };
}

beforeEach(() => {
  resetAlbumStoreForTest();
  resetScannerStateForTest();
  albumState.library = mockLibrary();
  vi.restoreAllMocks();
});

describe('NSFW auto detection engine', () => {
  it('detects NSFW from keywords even when custom category is not marked NSFW', () => {
    const lib = mockLibrary();
    const spicy = lib.presets.find(p => p.id === 'unmarked_spicy')!;
    expect(isPresetNsfw(spicy)).toBe(true);
    expect(textLooksNsfw('1girl, lingerie, bedroom')).toBe(true);
    expect(textLooksNsfw('事后温存 浴后裸')).toBe(true);
  });

  it('does not false-positive on everyday words like glass, classic, or unisex', () => {
    const lib = mockLibrary();
    const safe = lib.presets.find(p => p.id === 'glass_cafe')!;
    expect(isPresetNsfw(safe)).toBe(false);
    expect(textLooksNsfw('glass cup, classic dress, unisex blazer, classroom')).toBe(false);
  });

  it('respects manualNsfw override per image', () => {
    const img = { prompt: '1girl, smile, park', note: '', manualNsfw: true as boolean | undefined };
    expect(isImageRecordNsfw(img, null, null)).toBe(true);
    img.manualNsfw = false;
    expect(isImageRecordNsfw({ prompt: 'nude, explicit', note: '', manualNsfw: false }, null, null)).toBe(false);
  });
});

describe('albumStore core behaviors', () => {
  it('tracks global bonus progress across characters while preserving original title on rename', () => {
    const r1 = collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色A/bbi_a-1.png',
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌·原名', category: 'editorial', categoryLabel: '画报媒介' },
        prompt: '<bbi_image>snow</bbi_image>',
        seed: 11,
        floor: 2,
        chatId: 'c1',
        unlockedAt: 1000,
      },
      { persist: false },
    );
    expect(r1.added).toBe(true);
    expect(r1.isNewSlot).toBe(true);

    const r2 = collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色B/bbi_b-2.png',
        character: '角色B',
        bonus: { presetId: 'winter_song', title: '冬日恋歌·新版改名', category: 'editorial' },
        prompt: '<bbi_image>snow 2</bbi_image>',
        seed: 22,
        floor: 3,
        chatId: 'c2',
        unlockedAt: 2000,
      },
      { persist: false },
    );
    expect(r2.added).toBe(true);
    expect(r2.isNewSlot).toBe(false);

    const globalItems = buildDisplayItems(albumState.library, albumState.data, null, true);
    const winter = globalItems.find(i => i.presetId === 'winter_song')!;
    expect(winter.unlocked).toBe(true);
    // 改名后正面保留原名，同时提供当前词库名用于背面对照
    expect(winter.displayTitle).toBe('冬日恋歌·原名');
    expect(winter.currentLibraryTitle).toBe('冬日恋歌·新版改名');
    expect(winter.triggeredCharacters).toEqual([
      { name: '角色A', count: 1 },
      { name: '角色B', count: 1 },
    ]);

    const stats = buildAlbumStats(albumState.library, albumState.data);
    expect(stats.totalPresets).toBe(3);
    expect(stats.unlockedPresets).toBe(1);
    expect(stats.totalImages).toBe(2);
    expect(stats.characterCount).toBe(2);
  });

  it('supports independent cover selection in global album vs character album', () => {
    collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色A/bbi_a-1.png',
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'a1',
        seed: 1,
        floor: 1,
        chatId: 'c1',
        unlockedAt: 1000,
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色A/bbi_a-2.png',
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'a2',
        seed: 2,
        floor: 2,
        chatId: 'c1',
        unlockedAt: 2000,
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色B/bbi_b-1.png',
        character: '角色B',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'b1',
        seed: 3,
        floor: 1,
        chatId: 'c2',
        unlockedAt: 3000,
      },
      { persist: false },
    );

    // 总图鉴设为 角色B 的图，角色A 专属册设为 角色A 第 2 张图
    expect(setGlobalCover('winter_song', 'user/images/柏宝绘_角色B/bbi_b-1.png')).toBe(true);
    expect(setCharacterCover('winter_song', '角色A', 'user/images/柏宝绘_角色A/bbi_a-2.png')).toBe(true);

    const globalView = buildDisplayItems(albumState.library, albumState.data, null, true).find(
      i => i.presetId === 'winter_song',
    )!;
    const charAView = buildDisplayItems(albumState.library, albumState.data, '角色A', false).find(
      i => i.presetId === 'winter_song',
    )!;

    expect(globalView.coverPath).toBe('user/images/柏宝绘_角色B/bbi_b-1.png');
    expect(charAView.coverPath).toBe('user/images/柏宝绘_角色A/bbi_a-2.png');
    expect(charAView.visibleImages).toHaveLength(2);
  });

  it('retains deleted preset slots as archived collectibles and handles image removal cleanly', () => {
    collectBonusEntry(
      {
        path: '/user/images/柏宝绘_角色A/bbi_old-1.png',
        character: '角色A',
        bonus: { presetId: 'deleted_legacy_preset', title: '已下架绝版特典', category: 'au', categoryLabel: 'AU 变身' },
        prompt: 'fantasy',
        seed: 9,
        floor: 5,
        chatId: 'c1',
        unlockedAt: 1500,
      },
      { persist: false },
    );

    const items = buildDisplayItems(albumState.library, albumState.data, null, true);
    const archived = items.find(i => i.presetId === 'deleted_legacy_preset')!;
    expect(archived).toBeDefined();
    expect(archived.archived).toBe(true);
    expect(archived.displayTitle).toBe('已下架绝版特典');

    expect(setImageManualNsfw('deleted_legacy_preset', 'user/images/柏宝绘_角色A/bbi_old-1.png', true)).toBe(true);
    expect(removeStampImage('deleted_legacy_preset', 'user/images/柏宝绘_角色A/bbi_old-1.png')).toBe(true);
    expect(albumState.data.slots.deleted_legacy_preset).toBeUndefined();
  });

  it('parses <bonus> metadata from sidecar tags and merges album snapshots without data loss', () => {
    const meta = parseBonusMetaFromTag(
      '<bbi_image><bonus>{"presetId":"retro_film","title":"复古胶片","category":"editorial","cast":["角色A","角色B"],"note":"定格此刻"}</bonus>1girl</bbi_image>',
    );
    expect(meta).toEqual({
      presetId: 'retro_film',
      title: '复古胶片',
      category: 'editorial',
      cast: ['角色A', '角色B'],
      note: '定格此刻',
    });

    const a = {
      v: 1 as const,
      updatedAt: 2000,
      slots: {
        s1: {
          presetId: 's1',
          originalTitle: '特典一',
          originalCategory: 'editorial',
          originalCategoryLabel: '画报媒介',
          firstUnlockedAt: 1000,
          lastUnlockedAt: 1000,
          globalCoverPath: 'user/images/柏宝绘_A/1.png',
          characterCovers: { A: 'user/images/柏宝绘_A/1.png' },
          isNsfwSnapshot: false,
          images: [
            {
              id: 'i1',
              path: 'user/images/柏宝绘_A/1.png',
              character: 'A',
              cast: [],
              note: '',
              prompt: '',
              seed: 1,
              floor: 1,
              chatId: null,
              unlockedAt: 1000,
            },
          ],
        },
      },
    };
    const b = {
      v: 1 as const,
      updatedAt: 1500,
      slots: {
        s1: {
          ...a.slots.s1,
          images: [
            {
              id: 'i2',
              path: 'user/images/柏宝绘_B/2.png',
              character: 'B',
              cast: [],
              note: '',
              prompt: '',
              seed: 2,
              floor: 2,
              chatId: null,
              unlockedAt: 1200,
            },
          ],
        },
      },
    };

    const merged = mergeAlbumData(a, b);
    expect(merged.slots.s1.images).toHaveLength(2);
    expect(merged.slots.s1.globalCoverPath).toBe('user/images/柏宝绘_A/1.png');
  });

  it('filters SillyTavern System placeholder and toggles grid9 / grid24 layout mode', () => {
    const g = globalThis as { SillyTavern?: { getContext: () => unknown } };
    g.SillyTavern = {
      getContext: () => ({ name2: 'SillyTavern System', chatId: '', characterId: undefined }),
    };
    expect(resolveLiveChatCharacter()).toBe('');

    g.SillyTavern = {
      getContext: () => ({ name2: '林清辞', getCurrentChatId: () => 'chat-1', characterId: 0 }),
    };
    expect(resolveLiveChatCharacter()).toBe('林清辞');
    delete g.SillyTavern;

    expect(albumState.prefs.layoutMode).toBe('grid9');
    expect(toggleLayoutMode()).toBe('grid24');
    expect(toggleLayoutMode()).toBe('grid9');
  });

  it('builds all three distinct bespoke artbook HTML styles with fit-mode toggle and strict startTimestamp priority', () => {
    const earliestChatTs = new Date(2026, 7, 12, 10, 0, 0).getTime();
    const firstBonusTs = new Date(2026, 11, 5, 10, 0, 0).getTime();
    const nowTs = new Date(2026, 11, 9, 21, 0, 0).getTime();

    const period = computeCompanionPeriod([0, firstBonusTs, nowTs], nowTs);
    expect(period.dateRangeStr).toBe('2026.12.05 ～ 2026.12.09');
    expect(period.companionDays).toBe(5);

    // 显式起始日（最早聊天日或手动指定日）必须严格优先，不被盲盒解锁日覆盖
    const chatPeriod = resolveArtbookPeriod(earliestChatTs, [firstBonusTs], nowTs);
    expect(chatPeriod.firstDateStr).toBe('2026.08.12');
    expect(chatPeriod.companionDays).toBeGreaterThan(100);

    const laterManualTs = new Date(2026, 11, 8, 9, 0, 0).getTime();
    const manualPeriod = resolveArtbookPeriod(laterManualTs, [firstBonusTs], nowTs);
    expect(manualPeriod.firstDateStr).toBe('2026.12.08');
    expect(manualPeriod.companionDays).toBe(2);

    const baseArgs = {
      character: '林清辞',
      bookTitle: '林清辞 · 霜雪特典画集',
      preface: '',
      startDate: chatPeriod.firstDateStr,
      endDate: chatPeriod.todayDateStr,
      dateRangeStr: chatPeriod.dateRangeStr,
      companionDays: chatPeriod.companionDays,
      coverDataUrl: 'data:image/jpeg;base64,AAA',
      pages: [
        {
          index: 1,
          title: '前卫时尚杂志封面',
          categoryLabel: '画报媒介',
          note: '镜头定格瞬间',
          cast: '林清辞',
          date: '2026.12.05',
          dataUrl: 'data:image/jpeg;base64,BBB',
        },
      ],
    };

    const cases = [
      { style: 'monograph' as const, marker: 'baroque-cover', defaultWord: '帷幕尚未拉起之前' },
      { style: 'celestial' as const, marker: 'thread-spine', defaultWord: '宣纸线装成册' },
      { style: 'cinema' as const, marker: 'orbit-seal', defaultWord: '高反差银盐' },
    ];

    for (const c of cases) {
      const html = buildArtbookHtmlDocument({ ...baseArgs, style: c.style });
      expect(html).toContain('<!DOCTYPE html>');
      expect(html).toContain(`data-style="${c.style}"`);
      expect(html).toContain(c.marker);
      expect(html).toContain(c.defaultWord);
      expect(html).toContain('btnFirst');
      expect(html).toContain('btnLast');
      expect(html).toContain('btnFitMode');
      expect(html).toContain('class="fit-contain"');
      expect(html).not.toContain('column-reverse');
      expect(html).toContain('向后翻页');
      expect(html).toContain('已相伴');
      const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/i);
      expect(scriptMatch).not.toBeNull();
      expect(() => new Function(scriptMatch![1])).not.toThrow();
    }
  });

  it('formats poster headings keeping English style kicker and 集邮档案 prefix, and parses ST dates', () => {
    const def = resolvePosterHeadings('royal-post', '林清辞');
    expect(def.kickerLine).toBe('ROYAL POSTAGE · 皇家邮政集邮录');
    expect(def.mainTitleLine).toBe('集邮档案 · 林清辞');

    const custom = resolvePosterHeadings('star-journal', '林清辞', '霜雪物语', '冬日限定记忆');
    expect(custom.kickerLine).toBe('STARLIGHT JOURNAL · 冬日限定记忆');
    expect(custom.mainTitleLine).toBe('集邮档案 · 霜雪物语');

    expect(parseSTDateValue('December 5, 2026 8:15pm')).toBeGreaterThan(946684800000);
    expect(parseSTDateValue('August 12th, 2026 8:15pm')).toBeGreaterThan(946684800000);
    expect(parseSTDateValue('2026年8月12日')).toBeGreaterThan(946684800000);
    expect(parseSTDateValue('主线归档_20260812.jsonl')).toBeGreaterThan(946684800000);
    expect(parseSTDateValue(1754985600)).toBe(1754985600000);
    expect(parseSTDateValue('2026-12-05')).toBeGreaterThan(946684800000);
    expect(parseSTDateValue(0)).toBeNull();
  });

  it('prevents deleted/removed paths from resurrecting across mergeAlbumData and re-collection', () => {
    const p1 = 'user/images/柏宝绘_角色A/bbi_a-1.png';
    const p2 = 'user/images/柏宝绘_角色A/bbi_a-2.png';
    collectBonusEntry(
      {
        path: p1,
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'a1',
        seed: 1,
        floor: 1,
        chatId: 'c1',
        unlockedAt: 1000,
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: p2,
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'a2',
        seed: 2,
        floor: 2,
        chatId: 'c1',
        unlockedAt: 2000,
      },
      { persist: false },
    );

    // 模拟设备 B 缓存了删除前的旧快照
    const staleDeviceSnapshot = JSON.parse(JSON.stringify(albumState.data));

    // 设备 A 移出 p1
    expect(removeStampImage('winter_song', p1, { persist: false })).toBe(true);
    expect(isImagePathRemoved(p1, 1000)).toBe(true);
    expect(albumState.data.slots.winter_song.images).toHaveLength(1);

    // 1) 无论哪一侧做 primary，合并旧快照绝不能把 p1 复活
    const merged1 = mergeAlbumData(albumState.data, staleDeviceSnapshot);
    const merged2 = mergeAlbumData(staleDeviceSnapshot, albumState.data);
    expect(merged1.slots.winter_song.images.map(i => i.path)).toEqual([p2]);
    expect(merged2.slots.winter_song.images.map(i => i.path)).toEqual([p2]);

    // 2) 聊天破指针或历史扫描再次试图收录 p1 时被墓碑拦截
    const reAdded = collectBonusEntry(
      {
        path: p1,
        character: '角色A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'a1',
        seed: 1,
        floor: 1,
        chatId: 'c1',
        unlockedAt: 1000,
      },
      { persist: false },
    );
    expect(reAdded.added).toBe(false);
    expect(albumState.data.slots.winter_song.images.map(i => i.path)).toEqual([p2]);

    // 3) 批量按路径同步删除：默认只为实际存在于集邮册里的特典图写墓碑，不因外部普通图删除污染墓碑
    const pUnseen = 'user/images/柏宝绘_角色A/bbi_a-unseen.png';
    const pruned = removeStampImagesByPaths([`/${p2}`, pUnseen], { persist: false });
    expect(pruned).toBe(1);
    expect(albumState.data.slots.winter_song).toBeUndefined();
    expect(isImagePathRemoved(p2, 2000)).toBe(true);
    expect(isImagePathRemoved(pUnseen, 1000)).toBe(false);

    // 显式开启 recordUnknownTombstones 时可为已确认失效的未入册特典写墓碑
    removeStampImagesByPaths([pUnseen], { persist: false, recordUnknownTombstones: true });
    expect(isImagePathRemoved(pUnseen, 1000)).toBe(true);
  });

  it('reconciles 404 deleted images safely while guarding against network errors and mass-loss migration', async () => {
    const g = globalThis as { SillyTavern?: { getContext: () => unknown } };
    g.SillyTavern = {
      getContext: () => ({ getRequestHeaders: () => ({ 'Content-Type': 'application/json' }) }),
    };

    try {
      const pAlive = 'user/images/柏宝绘_雪鸮/bbi_s-alive.png';
      const pDeleted = 'user/images/柏宝绘_雪鸮/bbi_s-deleted.png';
      const pServerErr = 'user/images/柏宝绘_雪鸮/bbi_s-500.png';

      for (const [idx, path] of [pAlive, pDeleted, pServerErr].entries()) {
        collectBonusEntry(
          {
            path,
            character: '雪鸮',
            bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
            prompt: 'snow',
            seed: idx,
            floor: idx,
            chatId: 'c1',
            unlockedAt: 1000 + idx * 100,
          },
          { persist: false },
        );
      }

      const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url === '/api/images/folders') {
          return new Response(JSON.stringify(['柏宝绘_雪鸮']), { status: 200 });
        }
        if (url === '/api/images/list') {
          // 服务端目录里只剩 pAlive
          return new Response(JSON.stringify(['bbi_s-alive.png']), { status: 200 });
        }
        if (init?.method === 'HEAD') {
          if (url.includes('bbi_s-deleted.png')) return new Response(null, { status: 404 });
          if (url.includes('bbi_s-500.png')) return new Response(null, { status: 500 });
          return new Response(null, { status: 200 });
        }
        if (url === '/api/files/upload') {
          return new Response(JSON.stringify({ ok: true }), { status: 200 });
        }
        return new Response(null, { status: 404 });
      });
      vi.stubGlobal('fetch', fetchMock);

      const res = await reconcileDeletedImagesSilently({ force: true });
      expect(res.skippedMassLoss).toBe(false);
      expect(res.removedCount).toBe(1);
      // 404 的被删掉且落墓碑；500 抖动的绝不误删；存活的完好保留
      expect(albumState.data.slots.winter_song.images.map(i => i.path)).toEqual([pAlive, pServerErr]);
      expect(isImagePathRemoved(pDeleted, 1100)).toBe(true);

      // 测试搬家空盘保护闸：服务端没有任何 柏宝绘_* 目录时绝不删任何记录
      fetchMock.mockImplementation(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url === '/api/images/folders') return new Response(JSON.stringify([]), { status: 200 });
        return new Response(null, { status: 404 });
      });
      const guardRes = await reconcileDeletedImagesSilently({ force: true });
      expect(guardRes.skippedMassLoss).toBe(true);
      expect(guardRes.removedCount).toBe(0);
      expect(albumState.data.slots.winter_song.images).toHaveLength(2);
      // 空盘保护激活时，单图 404 自愈也不会误删
      expect(await verifyAndPruneMissingImage(pAlive)).toBe('protected');
    } finally {
      delete g.SillyTavern;
      vi.unstubAllGlobals();
    }
  });

  it('sorts display items by asc / desc / newest / oldest independently of status filters', () => {
    // mockLibrary 有 3 款：winter_song(0), unmarked_spicy(1), glass_cafe(2)
    // 解锁 glass_cafe(较早 1000) 和 winter_song(较晚 5000)，unmarked_spicy 保持未解锁
    collectBonusEntry(
      {
        path: 'user/images/柏宝绘_A/bbi_g-1.png',
        character: 'A',
        bonus: { presetId: 'glass_cafe', title: '午后玻璃花房', category: 'editorial' },
        prompt: 'cafe',
        seed: 1,
        floor: 1,
        chatId: 'c1',
        unlockedAt: 1000,
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: 'user/images/柏宝绘_A/bbi_w-1.png',
        character: 'A',
        bonus: { presetId: 'winter_song', title: '冬日恋歌', category: 'editorial' },
        prompt: 'snow',
        seed: 2,
        floor: 2,
        chatId: 'c1',
        unlockedAt: 5000,
      },
      { persist: false },
    );

    const all = buildDisplayItems(albumState.library, albumState.data, null, true);
    expect(sortDisplayItems(all, 'asc').map(i => i.presetId)).toEqual([
      'winter_song',
      'unmarked_spicy',
      'glass_cafe',
    ]);
    expect(sortDisplayItems(all, 'desc').map(i => i.presetId)).toEqual([
      'glass_cafe',
      'unmarked_spicy',
      'winter_song',
    ]);
    // 最新：已解锁按 lastUnlockedAt 降序在前，未解锁排在最后
    expect(sortDisplayItems(all, 'newest').map(i => i.presetId)).toEqual([
      'winter_song',
      'glass_cafe',
      'unmarked_spicy',
    ]);
    // 最早：已解锁按 firstUnlockedAt 升序在前，未解锁排在最后
    expect(sortDisplayItems(all, 'oldest').map(i => i.presetId)).toEqual([
      'glass_cafe',
      'winter_song',
      'unmarked_spicy',
    ]);

    // 筛选「未解锁」时切最新/倒序均正常展示，不为空不报错
    const lockedOnly = all.filter(i => !i.unlocked);
    expect(sortDisplayItems(lockedOnly, 'newest').map(i => i.presetId)).toEqual(['unmarked_spicy']);
    expect(sortDisplayItems(lockedOnly, 'desc').map(i => i.presetId)).toEqual(['unmarked_spicy']);

    expect(setSortMode('newest')).toBe('newest');
    expect(albumState.prefs.sortMode).toBe('newest');
  });

  it('tracks artistName metadata, patches legacy entries, and preserves covers/tombstones across backup export/import', () => {
    expect(extractArtistNameFromMeta({ artist: { name: '冬雪厚涂串', prompt: 'artist:foo' } })).toBe('冬雪厚涂串');
    expect(extractArtistNameFromMeta(null)).toBe('');

    const p1 = 'user/images/柏宝绘_姜执道/bbi_j-1.png';
    const p2 = 'user/images/柏宝绘_姜执道/bbi_j-2.png';
    const pDeleted = 'user/images/柏宝绘_姜执道/bbi_j-del.png';

    collectBonusEntry(
      {
        path: p1,
        character: '姜执道',
        bonus: { presetId: 'winter_song', title: '冬日恋歌·原名快照', category: 'editorial' },
        prompt: 'snow',
        seed: 11,
        floor: 1,
        chatId: 'c1',
        unlockedAt: 1000,
        artistName: '琥珀胶片串',
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: p2,
        character: '姜执道',
        bonus: { presetId: 'winter_song', title: '冬日恋歌·原名快照', category: 'editorial' },
        prompt: 'snow 2',
        seed: 22,
        floor: 2,
        chatId: 'c1',
        unlockedAt: 2000,
      },
      { persist: false },
    );
    collectBonusEntry(
      {
        path: pDeleted,
        character: '姜执道',
        bonus: { presetId: 'glass_cafe', title: '午后玻璃花房', category: 'editorial' },
        prompt: 'cafe',
        seed: 33,
        floor: 3,
        chatId: 'c1',
        unlockedAt: 3000,
      },
      { persist: false },
    );

    // 懒读回填老图画师串名
    expect(patchImageArtistName('winter_song', p2, '清透水彩串')).toBe(true);
    expect(albumState.data.slots.winter_song.images.find(i => i.path === p2)?.artistName).toBe('清透水彩串');

    // 设置精选封面 + 手动私密标记 + 删除一条留墓碑
    expect(setGlobalCover('winter_song', p1)).toBe(true);
    expect(setImageManualNsfw('winter_song', p1, true)).toBe(true);
    expect(removeStampImage('glass_cafe', pDeleted, { persist: false })).toBe(true);

    const backupText = exportAlbumBackupJson();

    // 模拟换设备：本地空库并误扫描到 pDeleted，导入备份后必须完整还原封面/私密标记/画师串/原名且压制 pDeleted
    resetAlbumStoreForTest();
    albumState.library = mockLibrary();
    collectBonusEntry(
      {
        path: pDeleted,
        character: '姜执道',
        bonus: { presetId: 'glass_cafe', title: '午后玻璃花房', category: 'editorial' },
        prompt: 'cafe',
        seed: 33,
        floor: 3,
        chatId: 'c1',
        unlockedAt: 3000,
      },
      { persist: false },
    );

    const res = importAlbumBackupJson(backupText);
    expect(res.ok).toBe(true);
    expect(res.slotsCount).toBe(1);
    expect(res.imagesCount).toBe(2);
    expect(albumState.data.slots.glass_cafe).toBeUndefined();
    expect(albumState.data.slots.winter_song.originalTitle).toBe('冬日恋歌·原名快照');
    expect(albumState.data.slots.winter_song.globalCoverPath).toBe(p1);
    const restoredP1 = albumState.data.slots.winter_song.images.find(i => i.path === p1)!;
    expect(restoredP1.manualNsfw).toBe(true);
    expect(restoredP1.artistName).toBe('琥珀胶片串');

    // 非法 JSON 备份返回友好错误
    expect(importAlbumBackupJson('not json').ok).toBe(false);
    expect(importAlbumBackupJson('{}').ok).toBe(false);
  });

  it('formats full artist bundle with positive, quality, and negative sections', () => {
    const full = formatArtistBundleFromMeta({
      backend: 'nai',
      model: 'nai-diffusion-4-5-full',
      negative: 'lowres, bad anatomy, jpeg artifacts',
      artist: {
        id: 'art1',
        name: '琥珀胶片串',
        prompt: '0.8::artist:demo_a::, 0.5::artist:demo_b::',
      },
      params: {
        quality: 'very aesthetic, masterpiece, no text',
      },
    });
    expect(full).toBe(
      '【正面】\n0.8::artist:demo_a::, 0.5::artist:demo_b::\n\n【质量词】\nvery aesthetic, masterpiece, no text\n\n【负面】\nlowres, bad anatomy, jpeg artifacts',
    );

    // 缺少质量词时只输出正面与负面，不留空块
    const posAndNeg = formatArtistBundleFromMeta({
      negative: 'lowres, blurry',
      artist: { name: '简约串', prompt: 'artist:simple' },
    });
    expect(posAndNeg).toBe('【正面】\nartist:simple\n\n【负面】\nlowres, blurry');

    // 未选用画师串时（artist 为 null）不误拼整串内容
    expect(
      formatArtistBundleFromMeta({
        negative: 'lowres',
        artist: null,
        params: { quality: 'masterpiece' },
      }),
    ).toBe('');
  });
});
