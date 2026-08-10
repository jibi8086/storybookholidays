export const DEFAULT_LOCALE = 'en';

export const LOCALES = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    dir: 'ltr',
    ogLocale: 'en_GB',
    hreflang: 'en',
    htmlLang: 'en',
    countries: ['UK', 'USA', 'Australia', 'UAE', 'Europe'],
  },
  ar: {
    code: 'ar',
    label: 'Arabic',
    nativeLabel: 'العربية',
    dir: 'rtl',
    ogLocale: 'ar_AE',
    hreflang: 'ar',
    htmlLang: 'ar',
    countries: ['UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Middle East'],
  },
  fr: {
    code: 'fr',
    label: 'French',
    nativeLabel: 'Français',
    dir: 'ltr',
    ogLocale: 'fr_FR',
    hreflang: 'fr',
    htmlLang: 'fr',
    countries: ['France', 'Belgium', 'Switzerland', 'Canada'],
  },
  de: {
    code: 'de',
    label: 'German',
    nativeLabel: 'Deutsch',
    dir: 'ltr',
    ogLocale: 'de_DE',
    hreflang: 'de',
    htmlLang: 'de',
    countries: ['Germany', 'Austria', 'Switzerland'],
  },
  es: {
    code: 'es',
    label: 'Spanish',
    nativeLabel: 'Español',
    dir: 'ltr',
    ogLocale: 'es_ES',
    hreflang: 'es',
    htmlLang: 'es',
    countries: ['Spain', 'Latin America', 'USA Hispanic'],
  },
};

export const LOCALE_CODES = Object.keys(LOCALES);

export const NON_DEFAULT_LOCALES = LOCALE_CODES.filter(
  (code) => code !== DEFAULT_LOCALE
);

export const isValidLocale = (code) => LOCALE_CODES.includes(code);

/** Strip leading locale segment from a pathname. */
export const stripLocaleFromPath = (pathname = '/') => {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length && isValidLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  if (parts[0] === DEFAULT_LOCALE) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return pathname || '/';
};

/** Detect locale from pathname (`/ar/kerala` → ar). */
export const getLocaleFromPath = (pathname = '/') => {
  const first = pathname.split('/').filter(Boolean)[0];
  if (isValidLocale(first)) {
    return first;
  }
  return DEFAULT_LOCALE;
};

/**
 * Build a localized path.
 * English (default) stays unprefixed for existing SEO URLs.
 * Other languages use /ar, /fr, /de, /es prefixes.
 */
export const localizePath = (path = '/', locale = DEFAULT_LOCALE) => {
  const clean = stripLocaleFromPath(path);
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  if (!locale || locale === DEFAULT_LOCALE) {
    return normalized === '' ? '/' : normalized;
  }
  if (normalized === '/') {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
};

/** Absolute URL for a locale + path */
export const absoluteLocalizedUrl = (path = '/', locale = DEFAULT_LOCALE) => {
  const SITE_URL = 'https://storybookholidays.com';
  const localized = localizePath(path, locale);
  if (localized === '/') {
    return SITE_URL;
  }
  return `${SITE_URL}${localized}`;
};
