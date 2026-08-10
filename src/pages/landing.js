import React from 'react';
import Seo from '../common/Seo';
import { setStoredRegion } from '../context/regionStorage';
import { useI18n } from '../i18n/I18nContext';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { localizePath } from '../i18n/locales';

const backgroundSlides = [
  '/assets/images/slide-athirappally.jpg',
  '/assets/images/slide7.jpg',
  '/assets/images/slide-kumarakam.jpg',
  '/assets/images/slide4.jpg',
];

function Landing() {
  const { t, tp, locale } = useI18n();
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [loadedSlides, setLoadedSlides] = React.useState(() => new Set([0]));

  const regions = [
    {
      key: 'kerala',
      label: t('landing.regionKerala'),
      storageLabel: 'Kerala',
      tagline: t('landing.keralaTag'),
      description: t('landing.keralaDesc'),
      image: '/assets/images/kerala-card.jpg',
      href: tp('/kerala'),
      action: t('landing.chooseKerala'),
      available: true,
    },
    {
      key: 'india',
      label: t('landing.regionIndia'),
      storageLabel: 'India',
      tagline: t('landing.indiaTag'),
      description: t('landing.indiaDesc'),
      image: '/assets/images/india-card.jpg',
      href: tp('/india'),
      action: t('landing.chooseIndia'),
      available: true,
    },
    {
      key: 'world',
      label: t('landing.regionWorld'),
      storageLabel: 'World',
      tagline: t('landing.worldTag'),
      description: t('landing.worldDesc'),
      image: '/assets/images/world-card.jpg',
      href: tp('/world'),
      action: t('landing.chooseWorld'),
      available: true,
    },
  ];

  React.useEffect(() => {
    if (loadedSlides.size >= backgroundSlides.length) return undefined;
    const nextIndex = (activeSlide + 1) % backgroundSlides.length;
    if (loadedSlides.has(nextIndex)) return undefined;
    const preloadImg = new Image();
    preloadImg.src = backgroundSlides[nextIndex];
    preloadImg.onload = () => {
      setLoadedSlides((prev) => {
        if (prev.has(nextIndex)) return prev;
        const updated = new Set(prev);
        updated.add(nextIndex);
        return updated;
      });
    };
    return () => {
      preloadImg.onload = null;
    };
  }, [activeSlide, loadedSlides]);

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % backgroundSlides.length);
    }, 5500);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="region-landing">
      <Seo
        title={t('landing.seoTitle')}
        description={t('landing.seoDescription')}
        path={localizePath('/', locale)}
        keywords={t('landing.keywords')}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TravelAgency',
          name: 'Story Book Holidays',
          url: 'https://storybookholidays.com',
          logo: 'https://storybookholidays.com/favicon.png',
          image: 'https://storybookholidays.com/assets/images/slide-athirappally.jpg',
          telephone: '+91-94464-60533',
          email: 'info@storybookholidays.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Opp. Sreevalsam Auditorium, Theru Road',
            addressLocality: 'Nileshwar',
            addressRegion: 'Kasaragod, Kerala',
            addressCountry: 'IN',
          },
          areaServed: [
            'Kerala',
            'India',
            'United Kingdom',
            'Europe',
            'United States',
            'Australia',
            'United Arab Emirates',
            'France',
            'Germany',
            'Spain',
            'Worldwide',
          ],
          knowsLanguage: ['English', 'Arabic', 'French', 'German', 'Spanish', 'Malayalam', 'Hindi'],
          availableLanguage: ['en', 'ar', 'fr', 'de', 'es'],
        }}
      />
      <div className="region-landing-bg" aria-hidden="true">
        {backgroundSlides.map((image, index) => (
          <div
            key={image}
            className={`region-landing-slide ${index === activeSlide ? 'is-active' : ''}`}
            style={loadedSlides.has(index) ? { backgroundImage: `url('${image}')` } : undefined}
          />
        ))}
        <div className="region-landing-overlay" />
      </div>

      <header className="region-landing-header">
        <a href={tp('/')} className="region-landing-brand">
          <img src="/assets/images/logo/logo.png" alt="Story Book Holidays" />
          <div>
            <strong>Story Book Holidays</strong>
            <span>{t('landing.brandTagline')}</span>
          </div>
        </a>
        <div className="region-landing-header-actions">
          <LanguageSwitcher />
          <a
            href="https://wa.me/919446460533?text=Hello%20Storybook%20Holidays!"
            className="button region-landing-cta"
            target="_blank"
            rel="noreferrer"
          >
            {t('common.planOnWhatsApp')}
          </a>
        </div>
      </header>

      <main className="region-landing-main">
        <div className="region-landing-intro">
          <span className="region-landing-eyebrow">{t('landing.eyebrow')}</span>
          <h1>{t('landing.title')}</h1>
          <p>{t('landing.subtitle')}</p>
        </div>

        <div className="region-card-grid">
          {regions.map((region) => (
            <a
              key={region.key}
              href={region.href}
              className={`region-card ${region.available ? '' : 'is-soon'}`}
              style={{ backgroundImage: `url('${region.image}')` }}
              onClick={() => {
                if (region.available) {
                  setStoredRegion(region.storageLabel);
                }
              }}
            >
              <div className="region-card-overlay" />
              <div className="region-card-content">
                <span className="region-card-tagline">{region.tagline}</span>
                <h2>{region.label}</h2>
                <p>{region.description}</p>
                <span className="region-card-action">{region.action}</span>
              </div>
            </a>
          ))}
        </div>
      </main>

      <footer className="region-landing-footer">
        <small>
          © {new Date().getFullYear()} Story Book Holidays. {t('landing.rightsReserved')}
        </small>
      </footer>
    </div>
  );
}

export default Landing;
