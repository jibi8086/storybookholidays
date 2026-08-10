/**
 * Clean public slugs ↔ live API slugs.
 * Keeps SEO-friendly URLs while the CMS still stores legacy slugs.
 */
const ALIAS_TO_API_SLUG = {
  // Clean preferred URLs
  'exotic-kerala':
    'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey-kovalam',
  'kerala-7-nights-munnar-thekkady-alleppey-kovalam':
    'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey-kovalam',
  'kerala-8-days-kochi-munnar-thekkady-alleppey-varkala-kovalam':
    'www-storybookholidays-com-kerala-tour-package-kochi-munnar-thekkady-alleppey-varkala-kovalam',
  'kerala-munnar-alleppey':
    'www-storybookholidays-com-kerala-tour-package-munnar-alleppey',
  'kerala-honeymoon-munnar-thekkady-alleppey':
    'www-storybookholidays-com-kerala-honeymoon-package-munnar-thekkady-alleppey',
  'kerala-honeymoon':
    'www-storybookholidays-com-kerala-honeymoon-package-munnar-thekkady-alleppey',
  'wayanad-honeymoon': 'www-storybookholidays-com-wayanad-honeymoon-package',
  'wonderful-kerala':
    'wonderful-kerala-tour-package-munnar-vagamon-alleppey-varkala-kovalam',
  'offbeat-kerala':
    'www-storybookholidays-com-kerala-tour-package-athirappally-valparai-pollachi-thattekkadu-vagamon-marari-offbeat-kerala-slow-travel-journey',
  'golden-triangle-kerala':
    'www-storybookholidays-com-golden-triangle-kerala-luxury-tour-package',
  'south-india-kerala-backwaters':
    'south-india-cultural-tour-package-kerala-backwaters-15-days',

  // Legacy fallback package names from older site links
  'simple-kerala':
    'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey',
  'kerala-backwater':
    'www-storybookholidays-com-kerala-tour-package-munnar-alleppey',
  'moemorising-munnar':
    'www-storybookholidays-com-kerala-tour-package-munnar-alleppey',
  'memorising-munnar':
    'www-storybookholidays-com-kerala-tour-package-munnar-alleppey',
  'wayanad-wild': 'www-storybookholidays-com-wayanad-honeymoon-package',
  'amazing-kerala':
    'www-storybookholidays-com-kerala-honeymoon-package-munnar-thekkady-alleppey',
  'best-kerala':
    'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey',
};

const API_SLUG_TO_PUBLIC = Object.entries(ALIAS_TO_API_SLUG).reduce(
  (acc, [publicSlug, apiSlug]) => {
    if (!acc[apiSlug]) {
      acc[apiSlug] = publicSlug;
    }
    return acc;
  },
  {}
);

// Prefer the most descriptive clean slug when multiple aliases map to one API slug
const PREFERRED_PUBLIC_SLUG = {
  'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey-kovalam':
    'exotic-kerala',
  'www-storybookholidays-com-kerala-tour-package-kochi-munnar-thekkady-alleppey-varkala-kovalam':
    'kerala-8-days-kochi-munnar-thekkady-alleppey-varkala-kovalam',
  'www-storybookholidays-com-kerala-tour-package-munnar-alleppey':
    'kerala-munnar-alleppey',
  'www-storybookholidays-com-kerala-honeymoon-package-munnar-thekkady-alleppey':
    'kerala-honeymoon',
  'www-storybookholidays-com-wayanad-honeymoon-package': 'wayanad-honeymoon',
  'wonderful-kerala-tour-package-munnar-vagamon-alleppey-varkala-kovalam':
    'wonderful-kerala',
  'www-storybookholidays-com-kerala-tour-package-athirappally-valparai-pollachi-thattekkadu-vagamon-marari-offbeat-kerala-slow-travel-journey':
    'offbeat-kerala',
  'www-storybookholidays-com-golden-triangle-kerala-luxury-tour-package':
    'golden-triangle-kerala',
  'south-india-cultural-tour-package-kerala-backwaters-15-days':
    'south-india-kerala-backwaters',
  'www-storybookholidays-com-kerala-tour-package-munnar-thekkady-alleppey':
    'best-kerala',
};

export const resolveApiSlug = (slug = '') => ALIAS_TO_API_SLUG[slug] || slug;

export const getPublicPackageSlug = (slug = '') =>
  PREFERRED_PUBLIC_SLUG[slug] || API_SLUG_TO_PUBLIC[slug] || slug;

export const getPackagePath = (slug = '') =>
  `/package/${getPublicPackageSlug(slug)}`;

export const PACKAGE_ALIAS_REDIRECTS = Object.entries(ALIAS_TO_API_SLUG)
  .filter(([publicSlug, apiSlug]) => publicSlug !== getPublicPackageSlug(apiSlug))
  .map(([fromSlug, apiSlug]) => ({
    from: `/package/${fromSlug}`,
    to: `/package/${getPublicPackageSlug(apiSlug)}`,
  }));

export const UGLY_SLUG_REDIRECTS = Object.entries(PREFERRED_PUBLIC_SLUG).map(
  ([apiSlug, publicSlug]) => ({
    source: `/package/${apiSlug}`,
    destination: `/package/${publicSlug}`,
    type: 301,
  })
);

export default ALIAS_TO_API_SLUG;
