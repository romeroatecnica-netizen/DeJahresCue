export const MAIN_DOMAIN_URL = 'https://bastelar.com/';
export const CANONICAL_ORIGIN = 'https://bastelar.com/de/jahresend-steuer-check/';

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

export function getCanonicalUrlForLang(lang: LangCode): string {
  return lang === 'en' ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}?lang=${lang}`;
}

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}
