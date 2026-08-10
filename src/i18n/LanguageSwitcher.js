import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from './I18nContext';
import { LOCALES, LOCALE_CODES, localizePath, stripLocaleFromPath } from './locales';

function LanguageSwitcher({ compact = false }) {
  const { locale, t } = useI18n();
  const location = useLocation();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    if (!open) return undefined;
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const basePath = stripLocaleFromPath(location.pathname);

  return (
    <div className={`language-switcher ${compact ? 'is-compact' : ''}`} ref={ref}>
      <button
        type="button"
        className={`language-switcher-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.language')}
      >
        <i className="fa fa-language" aria-hidden="true" />
        <span>{LOCALES[locale].nativeLabel}</span>
        <i className={`fa fa-chevron-${open ? 'up' : 'down'}`} aria-hidden="true" />
      </button>
      {open ? (
        <ul className="language-switcher-menu" role="listbox">
          {LOCALE_CODES.map((code) => (
            <li key={code} role="option" aria-selected={code === locale}>
              <Link
                to={localizePath(basePath || '/', code)}
                className={`language-switcher-option ${code === locale ? 'is-active' : ''}`}
                hrefLang={LOCALES[code].hreflang}
                onClick={() => setOpen(false)}
              >
                <strong>{LOCALES[code].nativeLabel}</strong>
                <small>{LOCALES[code].label}</small>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default LanguageSwitcher;
