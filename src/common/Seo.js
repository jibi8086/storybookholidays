import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useI18n } from '../i18n/I18nContext';
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_CODES,
  absoluteLocalizedUrl,
  stripLocaleFromPath,
} from '../i18n/locales';

const SITE_NAME = 'Story Book Holidays';
const SITE_URL = 'https://storybookholidays.com';
const DEFAULT_IMAGE = `${SITE_URL}/assets/images/slide-athirappally.jpg`;
const TWITTER_HANDLE = '@storybookholiday';

const Seo = ({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  noIndex = false,
  keywords,
  jsonLd,
  children,
}) => {
  const { locale, localeMeta, t } = useI18n();
  const barePath = stripLocaleFromPath(path || '/');
  const resolvedDescription = description || t('landing.seoDescription');
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | ${t('landing.seoTitle')}`;
  const canonical = absoluteLocalizedUrl(barePath, locale);
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';
  const jsonLdItems = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : [];

  return (
    <Helmet
      prioritizeSeoTags
      defer={false}
      htmlAttributes={{ lang: localeMeta.htmlLang, dir: localeMeta.dir }}
    >
      <title>{fullTitle}</title>
      <meta name="description" content={resolvedDescription} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />

      {LOCALE_CODES.map((code) => (
        <link
          key={code}
          rel="alternate"
          hrefLang={LOCALES[code].hreflang}
          href={absoluteLocalizedUrl(barePath, code)}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={absoluteLocalizedUrl(barePath, DEFAULT_LOCALE)}
      />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={localeMeta.ogLocale} />
      {LOCALE_CODES.filter((code) => code !== locale).map((code) => (
        <meta
          key={`og-alt-${code}`}
          property="og:locale:alternate"
          content={LOCALES[code].ogLocale}
        />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={TWITTER_HANDLE} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={image} />

      {jsonLdItems.map((item, index) => (
        <script key={`jsonld-${index}`} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}

      {children}
    </Helmet>
  );
};

export const SITE = { name: SITE_NAME, url: SITE_URL, defaultImage: DEFAULT_IMAGE };

export default Seo;
