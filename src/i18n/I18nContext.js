import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_LOCALE,
  LOCALES,
  getLocaleFromPath,
  localizePath,
  stripLocaleFromPath,
} from './locales';
import { getCatalog } from './translations';

const I18nContext = React.createContext({
  locale: DEFAULT_LOCALE,
  dir: 'ltr',
  t: (key) => key,
  tp: (path) => path,
  localeMeta: LOCALES[DEFAULT_LOCALE],
});

const getByPath = (object, path) =>
  path.split('.').reduce((acc, part) => (acc && acc[part] != null ? acc[part] : undefined), object);

export function I18nProvider({ children }) {
  const location = useLocation();
  const locale = getLocaleFromPath(location.pathname);
  const localeMeta = LOCALES[locale] || LOCALES[DEFAULT_LOCALE];
  const catalog = getCatalog(locale);
  const fallback = getCatalog(DEFAULT_LOCALE);

  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = localeMeta.htmlLang;
    document.documentElement.dir = localeMeta.dir;
    document.body.classList.toggle('is-rtl', localeMeta.dir === 'rtl');
  }, [localeMeta]);

  const t = React.useCallback(
    (key, vars) => {
      let value = getByPath(catalog, key);
      if (value == null) {
        value = getByPath(fallback, key);
      }
      if (value == null) {
        return key;
      }
      if (typeof value === 'string' && vars) {
        return Object.keys(vars).reduce(
          (text, name) => text.replace(new RegExp(`{{\\s*${name}\\s*}}`, 'g'), String(vars[name])),
          value
        );
      }
      return value;
    },
    [catalog, fallback]
  );

  const tp = React.useCallback((path) => localizePath(path, locale), [locale]);

  const value = React.useMemo(
    () => ({
      locale,
      dir: localeMeta.dir,
      localeMeta,
      t,
      tp,
      stripPath: stripLocaleFromPath,
    }),
    [locale, localeMeta, t, tp]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return React.useContext(I18nContext);
}

export default I18nContext;
