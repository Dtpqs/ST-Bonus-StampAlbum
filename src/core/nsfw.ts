import type { PublicBonusPreset, StampImageRecord, StampSlotRecord } from '@/types/bridge';

/**
 * NSFW 双轨自动识别引擎：
 * 1. 分类/快照显式标记为 NSFW（category === 'nsfw' 或 isNsfw === true）
 * 2. 词条名称、词条指引提示词、或出图实际 prompt 命中精准词边界 NSFW 词表
 *    （使用词边界防止把 ass 误判进 glass/class，防止把 sex 误判进 unisex）
 * 3. 单张图片支持用户手动覆写 manualNsfw (true / false)
 */

const EN_NSFW_REGEX =
  /\b(nsfw|r18|r-18|explicit|questionable|nude|completely\s+nude|naked|topless|bottomless|nipples?|areolae?|pussy|vagina|vaginal|penis|cock|testicles?|scrotum|cum|ejaculation|semen|fellatio|blowjob|paizuri|titfuck|handjob|footjob|sex|having\s+sex|intercourse|penetration|cowgirl\s+position|doggy\s+style|missionary|gangbang|threesome|orgasm|ahegao|bdsm|bondage|shibari|lactation|breast\s+grab|grope|groping|uncensored|censored|mosaic\s+censoring|bar\s+censor|erection|cameltoe|spread\s+pussy|spread\s+legs\s+nude|lingerie|micro\s+bikini|pasties|see-through\s+nipples?|camel\s+toe|sex\s+toy|vibrator|dildo|masturbation|fingering|cunnilingus|anilingus|anal|butt\s+plug|spitroast|imminent\s+rape|tentacle\s+sex|after\s+sex|post-sex|sweaty\s+sex|love\s+hotel\s+bed\s+nude)\b/i;

const ZH_NSFW_REGEX =
  /(私密限定|色情|情色|裸体|全裸|半裸|露点|乳头|乳晕|性爱|做爱|交合|高潮|潮吹|阿黑颜|束缚调教|绳艺调教|口交|乳交|足交|手交|自慰|情趣内衣|情趣睡衣|成人限定|里番|禁断床笫|床事|欢爱|事后温存|浴后裸|无码|肉欲|色气满满|18禁|R18)/i;

export function textLooksNsfw(text: string | null | undefined): boolean {
  if (!text || typeof text !== 'string') return false;
  return EN_NSFW_REGEX.test(text) || ZH_NSFW_REGEX.test(text);
}

export function isPresetNsfw(preset: Pick<PublicBonusPreset, 'category' | 'isNsfw' | 'name' | 'prompt'>): boolean {
  if (preset.isNsfw || preset.category === 'nsfw') return true;
  return textLooksNsfw(preset.name) || textLooksNsfw(preset.prompt);
}

export function isImageRecordNsfw(
  image: Pick<StampImageRecord, 'manualNsfw' | 'prompt' | 'note'>,
  slot?: Pick<StampSlotRecord, 'isNsfwSnapshot' | 'originalCategory' | 'originalTitle'> | null,
  preset?: Pick<PublicBonusPreset, 'category' | 'isNsfw' | 'name' | 'prompt'> | null,
): boolean {
  if (typeof image.manualNsfw === 'boolean') return image.manualNsfw;
  if (preset && isPresetNsfw(preset)) return true;
  if (slot && (slot.isNsfwSnapshot || slot.originalCategory === 'nsfw' || textLooksNsfw(slot.originalTitle))) {
    return true;
  }
  return textLooksNsfw(image.prompt) || textLooksNsfw(image.note);
}

export function isSlotCoverNsfw(
  coverImage: StampImageRecord | null,
  slot: StampSlotRecord | null,
  preset: PublicBonusPreset | null,
): boolean {
  if (coverImage) {
    return isImageRecordNsfw(coverImage, slot, preset);
  }
  if (preset) return isPresetNsfw(preset);
  if (slot) {
    return !!(slot.isNsfwSnapshot || slot.originalCategory === 'nsfw' || textLooksNsfw(slot.originalTitle));
  }
  return false;
}
