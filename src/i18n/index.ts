import { LangCode } from '../utils/seoConfig';
import { TRANSLATIONS_PART_1 } from './translationsPart1';
import { TRANSLATIONS_PART_2 } from './translationsPart2';
import { TranslationBundle } from './types';

export type { TranslationBundle };

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  ...TRANSLATIONS_PART_1,
  ...TRANSLATIONS_PART_2,
};
