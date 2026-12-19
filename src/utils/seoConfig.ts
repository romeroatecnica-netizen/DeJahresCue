export const MAIN_DOMAIN_URL = 'https://bastelar.com/';
export const CANONICAL_ORIGIN = 'https://bastelar.com/de/dejahrescue/';
export const PRIVACY_URL = 'https://bastelar.com/privacy/';
export const CONTACT_EMAIL = 'contacto@bastelar.com';
export const SITEMAP_URL = 'https://bastelar.com/de/dejahrescue/sitemap.xml';

export const RELATED_TOOLS = [
  {
    id: 'gridsplitcue',
    name: 'GridSplitCue',
    url: 'https://bastelar.com/g/gridsplitcue/',
    descKey: 'relGridSplitDesc',
  },
  {
    id: 'casetrailcue',
    name: 'CaseTrailCue',
    url: 'https://bastelar.com/g/casetrailcue/',
    descKey: 'relCaseTrailDesc',
  },
  {
    id: 'followauditcue',
    name: 'FollowAuditCue',
    url: 'https://bastelar.com/g/followauditcue/',
    descKey: 'relFollowAuditDesc',
  },
  {
    id: 'roofsolarcue',
    name: 'RoofSolarCue',
    url: 'https://bastelar.com/g/roofsolarcue/',
    descKey: 'relRoofSolarDesc',
  },
] as const;

export const SUPPORTED_LANGS = [
  'en',
  'es',
  'de',
  'fr',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export const LANG_LABELS: Record<LangCode, { native: string; code: string; rtl?: boolean }> = {
  en: { native: 'English', code: 'EN' },
  es: { native: 'Español', code: 'ES' },
  de: { native: 'Deutsch', code: 'DE' },
  fr: { native: 'Français', code: 'FR' },
  pt: { native: 'Português', code: 'PT' },
  ar: { native: 'العربية', code: 'AR', rtl: true },
  hi: { native: 'हिन्दी', code: 'HI' },
  ru: { native: 'Русский', code: 'RU' },
  zh: { native: '中文', code: 'ZH' },
  ja: { native: '日本語', code: 'JA' },
};

/**
 * Canonical URL remains fixed at the clean folder route regardless of active UI language.
 */
export function getCanonicalUrlForLang(_lang: LangCode): string {
  return CANONICAL_ORIGIN;
}

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}
