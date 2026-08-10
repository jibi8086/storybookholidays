import React from 'react';
import Header from '../common/header';
import Footer from '../common/footer';
import Seo from '../common/Seo';
import { Redirect, useParams } from 'react-router-dom';

import DatService from '../services/dataService';
import PackageData from '../services/packageData';
import { getPackageBySlug } from '../services/itineraryAdminApi';
import {
  getPublicPackageSlug,
  resolveApiSlug,
} from '../services/packageAliases';
import { useI18n } from '../i18n/I18nContext';
import { mediaUrl } from '../utils/mediaUrl';

const stripHtml = (value = '') => {
  if (!value) return '';
  if (typeof window !== 'undefined' && window.DOMParser) {
    const parsed = new window.DOMParser().parseFromString(value, 'text/html');
    return (parsed.body.textContent || '').replace(/\s+/g, ' ').trim();
  }
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
};

function PackageInfo() {
  const [packageEntry, setPackageEntry] = React.useState(null);
  const [fallbackPackage, setFallbackPackage] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState('');
  const { slug: routeSlug } = useParams();
  const { t, tp } = useI18n();

  const apiSlug = resolveApiSlug(routeSlug);
  const publicSlug = getPublicPackageSlug(apiSlug);

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await getPackageBySlug(apiSlug);
        setPackageEntry(response.data || null);
        setFallbackPackage(null);
      } catch (error) {
        const fallbackData = await new DatService().getPackageDetails(routeSlug);
        setFallbackPackage(fallbackData || null);
        setPackageEntry(null);
        const isPrerender =
          typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';
        if (!isPrerender && !fallbackData) {
          setErrorMessage('This package could not be found. Browse all packages below.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (routeSlug) {
      fetchData();
    } else {
      setIsLoading(false);
    }
  }, [apiSlug, routeSlug]);

  // Canonicalize legacy / ugly CMS slugs to the preferred public URL
  if (routeSlug && publicSlug && routeSlug !== publicSlug) {
    return <Redirect to={tp(`/package/${publicSlug}`)} />;
  }

  const seoSourceTitle = packageEntry?.title || fallbackPackage?.title || 'Holiday Package';
  const seoDescription =
    packageEntry?.shortDescription ||
    stripHtml(packageEntry?.contentHtml || '').slice(0, 200) ||
    'Private Kerala holiday package with airport pickup, English-speaking driver support, and custom pacing by Story Book Holidays.';
  const seoImage = mediaUrl(packageEntry?.imageUrl || '') || undefined;
  const pageTitle = packageEntry
    ? `${packageEntry.title}${packageEntry.duration ? ` | ${packageEntry.duration}` : ''}`
    : seoSourceTitle;

  return (
    <React.Fragment>
      <Seo
        title={pageTitle}
        description={seoDescription}
        path={`/package/${publicSlug || routeSlug || ''}`}
        image={seoImage}
        type="article"
        keywords={`${seoSourceTitle}, Kerala holiday package, private Kerala tour, houseboat, Story Book Holidays`}
        jsonLd={
          packageEntry
            ? {
                '@context': 'https://schema.org',
                '@type': 'TouristTrip',
                name: packageEntry.title,
                description: seoDescription,
                image: packageEntry.imageUrl,
                touristType: packageEntry.region || 'Leisure',
                itinerary: packageEntry.duration
                  ? {
                      '@type': 'ItemList',
                      name: packageEntry.duration,
                    }
                  : undefined,
                provider: {
                  '@type': 'TravelAgency',
                  name: 'Story Book Holidays',
                  url: 'https://storybookholidays.com',
                  telephone: '+91-94464-60533',
                },
              }
            : undefined
        }
      />
      <Header parent={packageEntry?.title || fallbackPackage?.title || 'Package'} />
      <main className="content">
        <div className="fullwidth-block">
          <div className="container">
            <div className="row">
              <div className="col-md-12 wow fadeInLeft">
                {errorMessage ? (
                  <div className="admin-alert admin-alert-error">
                    {errorMessage}{' '}
                    <a href={tp('/packages')}>{t('common.viewAllPackages')}</a>
                  </div>
                ) : null}
                {isLoading ? <p>{t('common.loadingPackage')}</p> : null}

                {packageEntry ? (
                  <div className="package-detail-article">
                    <h1 className="section-title">{packageEntry.title}</h1>
                    {packageEntry.duration ? (
                      <p className="package-detail-duration">{packageEntry.duration}</p>
                    ) : null}
                    {packageEntry.imageUrl ? (
                      <figure className="package-detail-cover">
                        <img
                          src={mediaUrl(packageEntry.imageUrl)}
                          alt={packageEntry.title}
                          loading="lazy"
                          decoding="async"
                        />
                      </figure>
                    ) : null}
                    {packageEntry.shortDescription ? (
                      <p className="package-detail-summary">{packageEntry.shortDescription}</p>
                    ) : null}
                    <div
                      className="package-detail-html"
                      dangerouslySetInnerHTML={{ __html: packageEntry.contentHtml }}
                    />
                    <div className="package-detail-cta" style={{ marginTop: 32 }}>
                      <a
                        className="button"
                        href={`https://wa.me/919446460533?text=${encodeURIComponent(
                          `Hi Story Book Holidays, I am interested in: ${packageEntry.title}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t('common.enquireWhatsApp')}
                      </a>
                    </div>
                  </div>
                ) : null}

                {!isLoading && !packageEntry && fallbackPackage ? (
                  <div className="package-detail-article">
                    <h1 className="section-title">{fallbackPackage.title}</h1>
                    <figure className="package-detail-cover">
                      <img
                        src={mediaUrl(`/assets/images/packages/${fallbackPackage.image}`)}
                        alt={fallbackPackage.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                    <PackageData packageName={routeSlug} />
                  </div>
                ) : null}

                {!isLoading && !packageEntry && !fallbackPackage ? (
                  <div className="package-detail-article">
                    <h1 className="section-title">{t('common.packageNotFound')}</h1>
                    <p>
                      {t('common.packageNotFoundBody')}{' '}
                      <a href={tp('/packages')}>{t('common.viewAllPackages')}</a>
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </React.Fragment>
  );
}

export default PackageInfo;
