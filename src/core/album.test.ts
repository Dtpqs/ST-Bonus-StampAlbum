import { beforeEach, describe, expect, it } from 'vitest';

import {
  buildArtbookHtmlDocument,
  computeCompanionPeriod,
  resolveArtbookPeriod,
} from '@/core/artbookExport';
import { isImageRecordNsfw, isPresetNsfw, textLooksNsfw } from '@/core/nsfw';
import { resolvePosterHeadings } from '@/core/posterExport';
import { parseBonusMetaFromTag } from '@/core/scanner';
import { parseSTDateValue, resolveLiveChatCharacter } from '@/st/stApi';
import {
  albumState,
  buildAlbumStats,
  buildDisplayItems,
  collectBonusEntry,
  mergeAlbumData,
  removeStampImage,
  resetAlbumStoreForTest,
  setCharacterCover,
  setGlobalCover,
  setImageManualNsfw,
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
  albumState.library = mockLibrary();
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
});
