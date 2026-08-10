import React from 'react';
import Header from '../common/header';
import Footer from '../common/footer';
import Seo from '../common/Seo';
import { getPackagePath, resolveApiSlug } from '../services/packageAliases';
import { getPackageBySlug } from '../services/itineraryAdminApi';
import { useI18n } from '../i18n/I18nContext';
import { mediaUrl } from '../utils/mediaUrl';

const marketPackageMap = {
  uk: [
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
    { labelKey: 'honeymoon', slug: 'kerala-honeymoon', fallbackImage: '/assets/images/packages/package6.jpg' },
    { labelKey: 'wonderful', slug: 'wonderful-kerala', fallbackImage: '/assets/images/packages/package7.jpg' },
  ],
  europe: [
    { labelKey: 'offbeat', slug: 'offbeat-kerala', fallbackImage: '/assets/images/slide-athirappally.jpg' },
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
    { labelKey: 'wayanad', slug: 'wayanad-honeymoon', fallbackImage: '/assets/images/packages/package5.jpg' },
  ],
  usa: [
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
    { labelKey: 'golden', slug: 'golden-triangle-kerala', fallbackImage: '/assets/images/india-card.jpg' },
    { labelKey: 'south', slug: 'south-india-kerala-backwaters', fallbackImage: '/assets/images/slide-kumarakam.jpg' },
  ],
  australia: [
    { labelKey: 'wonderful', slug: 'wonderful-kerala', fallbackImage: '/assets/images/packages/package7.jpg' },
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
    { labelKey: 'honeymoon', slug: 'kerala-honeymoon', fallbackImage: '/assets/images/packages/package6.jpg' },
  ],
  uae: [
    { labelKey: 'short', slug: 'kerala-munnar-alleppey', fallbackImage: '/assets/images/packages/package1.jpg' },
    { labelKey: 'wayanad', slug: 'wayanad-honeymoon', fallbackImage: '/assets/images/packages/package5.jpg' },
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
  ],
  nri: [
    { labelKey: 'exotic', slug: 'exotic-kerala', fallbackImage: '/assets/images/packages/package14.jpg' },
    { labelKey: 'best', slug: 'best-kerala', fallbackImage: '/assets/images/packages/package7.jpg' },
    { labelKey: 'wonderful', slug: 'wonderful-kerala', fallbackImage: '/assets/images/packages/package4.jpg' },
  ],
};

const packageLabelFallback = {
  exotic: 'Exotic Kerala',
  honeymoon: 'Kerala honeymoon',
  wonderful: 'Wonderful Kerala',
  offbeat: 'Offbeat Kerala',
  wayanad: 'Wayanad',
  golden: 'Golden Triangle + Kerala',
  south: 'South India + backwaters',
  short: 'Munnar + Alleppey',
  best: 'Best of Kerala',
};

const marketHeroImages = {
  uk: '/assets/images/slide7.jpg',
  europe: '/assets/images/slide-athirappally.jpg',
  usa: '/assets/images/slide4.jpg',
  australia: '/assets/images/kerala-card.jpg',
  uae: '/assets/images/slide-kumarakam.jpg',
  nri: '/assets/images/slide7.jpg',
};

const marketNav = [
  { key: 'uk', path: '/kerala-holidays-from-uk' },
  { key: 'europe', path: '/kerala-tours-from-europe' },
  { key: 'usa', path: '/kerala-vacation-packages-usa' },
  { key: 'australia', path: '/kerala-holidays-from-australia' },
  { key: 'uae', path: '/kerala-packages-from-uae' },
  { key: 'nri', path: '/kerala-packages-for-nri' },
];

function MarketPage({ marketKey }) {
  const { t, tp } = useI18n();
  const market = t(`markets.${marketKey}`);
  const packageDefs = marketPackageMap[marketKey] || [];
  const [packages, setPackages] = React.useState(() =>
    packageDefs.map((item) => ({
      slug: item.slug,
      label: packageLabelFallback[item.labelKey] || item.labelKey,
      image: item.fallbackImage,
      duration: '',
      shortDescription: '',
    }))
  );

  React.useEffect(() => {
    let isMounted = true;

    const loadPackages = async () => {
      const results = await Promise.all(
        packageDefs.map(async (item) => {
          const base = {
            slug: item.slug,
            label: packageLabelFallback[item.labelKey] || item.labelKey,
            image: item.fallbackImage,
            duration: '',
            shortDescription: '',
          };

          try {
            const response = await getPackageBySlug(resolveApiSlug(item.slug));
            const data = response.data || {};
            return {
              ...base,
              label: data.title || base.label,
              image: mediaUrl(data.imageUrl || item.fallbackImage),
              duration: data.duration || '',
              shortDescription: data.shortDescription || '',
            };
          } catch (error) {
            return {
              ...base,
              image: mediaUrl(item.fallbackImage),
            };
          }
        })
      );

      if (isMounted) {
        setPackages(results);
      }
    };

    loadPackages();

    return () => {
      isMounted = false;
    };
  }, [marketKey]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!market || typeof market !== 'object') {
    return null;
  }

  const heroImage = mediaUrl(marketHeroImages[marketKey] || '/assets/images/kerala-card.jpg');
  const heroImageAbsolute = heroImage.startsWith('http')
    ? heroImage
    : `https://storybookholidays.com${heroImage}`;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (market.faqs || []).map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <React.Fragment>
      <Seo
        title={market.title}
        description={market.description}
        path={market.path}
        keywords={market.keywords}
        image={heroImageAbsolute}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: market.heading,
            description: market.description,
            url: `https://storybookholidays.com${tp(market.path)}`,
            about: 'Kerala holiday packages',
            image: heroImageAbsolute,
          },
          faqJsonLd,
        ]}
      />
      <Header parent={market.title} />
      <main className="content market-page">
        <section
          className="market-hero"
          style={{ backgroundImage: `url('${heroImage}')` }}
        >
          <div className="market-hero-overlay" />
          <div className="container market-hero-content">
            <p className="section-kicker">{t('marketKicker')}</p>
            <h1 className="section-title">{market.heading}</h1>
            <p>{market.intro}</p>
            <div className="hero-actions">
              <a
                href="https://wa.me/919446460533?text=Hello%20Storybook%20Holidays%20-%20I%20want%20a%20Kerala%20holiday%20quote"
                className="button"
                target="_blank"
                rel="noreferrer"
              >
                {t('common.getWhatsAppQuote')}
              </a>
              <a href={tp('/kerala')} className="button button-outline">
                {t('common.viewKeralaHub')}
              </a>
            </div>
          </div>
        </section>

        <section className="fullwidth-block">
          <div className="container">
            <p>
              <strong>{t('common.currencyGuidance')}:</strong> {market.currency} ·{' '}
              {t('common.flightsNote')}
            </p>

            <h2 className="section-title">{market.whyTitle}</h2>
            <ul style={{ maxWidth: 720, lineHeight: 1.8 }}>
              {(market.bullets || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="section-title" style={{ marginTop: 36 }}>
              {market.packagesTitle}
            </h2>
            <div className="offers-grid">
              {packages.map((pack) => (
                <article className="offer travel-offer" key={pack.slug}>
                  <figure className="featured-image">
                    <img
                      src={mediaUrl(pack.image)}
                      className="package-image"
                      alt={pack.label}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="offer-body">
                    {pack.duration ? (
                      <span className="offer-duration">{pack.duration}</span>
                    ) : null}
                    <h3 className="entry-title">
                      <a href={tp(getPackagePath(pack.slug))}>{pack.label}</a>
                    </h3>
                    {pack.shortDescription ? <p>{pack.shortDescription}</p> : null}
                    <a href={tp(getPackagePath(pack.slug))} className="button">
                      {t('common.seeDetails')}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <h2 className="section-title" style={{ marginTop: 40 }}>
              {market.faqTitle}
            </h2>
            <div style={{ maxWidth: 760 }}>
              {(market.faqs || []).map((item) => (
                <div key={item.q} style={{ marginBottom: 20 }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{item.q}</h3>
                  <p style={{ lineHeight: 1.7 }}>{item.a}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 36 }}>
              <p className="section-kicker">{t('common.alsoExploring')}</p>
              <p>
                {marketNav.map((item, index) => (
                  <React.Fragment key={item.key}>
                    {index > 0 ? ' · ' : null}
                    <a href={tp(item.path)}>{t(`marketLabels.${item.key}`)}</a>
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </React.Fragment>
  );
}

export default MarketPage;
