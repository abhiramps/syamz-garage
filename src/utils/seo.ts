import { FAQ_ITEMS } from '../data/faqs';
import {
  PRIVACY_POLICY_PATH,
  SERVICE_PAGE_ROUTES,
  SITE_ORIGIN,
  getServiceRouteBySlug,
  isArabicPath,
  localizePath,
  stripLocalePrefix,
  type ServicePageRouteConfig,
} from '../data/seoRoutes';
import { ar } from '../i18n/ar';
import { en } from '../i18n/en';
import type { Language } from '../i18n/types';

export interface RouteSeoMeta {
  lang: Language;
  dir: 'ltr' | 'rtl';
  ogLocale: 'en_AE' | 'ar_AE';
  ogLocaleAlternate: 'ar_AE' | 'en_AE';
  title: string;
  description: string;
  canonicalUrl: string;
  alternates?: {
    enUrl: string;
    arUrl: string;
    xDefaultUrl: string;
  };
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  jsonLdBlocks: Record<string, unknown>[];
  isNotFound?: boolean;
}

const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, follow';

const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
const DEFAULT_OG_ALT =
  'SyamZ Garage® — Complete Auto Care in Industrial Area 11, Sharjah, U.A.E.';

const BUSINESS_ID = `${SITE_ORIGIN}/#business`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export function buildAutoRepairSchema(
  language: Language = 'en',
): Record<string, unknown> {
  const isAr = language === 'ar';
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID,
    name: isAr ? 'سيامز مرآب | SyamZ Garage®' : 'SyamZ Garage®',
    alternateName: [
      'سيامز مرآب',
      'Tareeq Al Fakhr Auto Maintenance L.L.C.',
      'طريق الفخر لصيانة السيارات ذ.م.م',
    ],
    legalName: isAr
      ? 'طريق الفخر لصيانة السيارات ذ.م.م'
      : 'Tareeq Al Fakhr Auto Maintenance L.L.C.',
    slogan: isAr ? 'عناية متكاملة بالسيارات' : 'Complete Auto Care',
    description: isAr
      ? 'ورشة متكاملة لصيانة وإصلاح السيارات والغسيل بالبخار والسمكرة والصبغ بالفرن والتلميع والصيانة الدورية في المنطقة الصناعية 11 بالشارقة، إ.ع.م (مقابل مركز شرطة المنطقة الصناعية).'
      : 'Multi-bay automotive repair, car wash, steam wash, auto painting, denting, ceramic detailing, and scheduled maintenance workshop in Industrial Area 11, Sharjah, U.A.E. (Opp. Industrial Area Police Station).',
    url: `${SITE_ORIGIN}${localizePath('/', language)}`,
    logo: `${SITE_ORIGIN}/android-chrome-512x512.png`,
    image: [
      `${SITE_ORIGIN}/og-image.png`,
      `${SITE_ORIGIN}/images/workshop/workshop-exterior-facade.webp`,
      `${SITE_ORIGIN}/images/workshop/workshop-mechanical-hall.webp`,
    ],
    telephone: '+971555416655',
    email: 'syamzgarageuae@gmail.com',
    taxID: '104839620200003',
    address: {
      '@type': 'PostalAddress',
      streetAddress: isAr
        ? 'المنطقة الصناعية 11، مقابل مركز شرطة المنطقة الصناعية'
        : 'Industrial Area 11, Opp. Industrial Area Police Station',
      postOfficeBoxNumber: '20151',
      addressLocality: isAr ? 'الشارقة' : 'Sharjah',
      addressRegion: isAr ? 'الشارقة' : 'Sharjah',
      addressCountry: 'AE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 25.301495,
      longitude: 55.4286,
    },
    currenciesAccepted: 'AED',
    openingHours: 'Mo-Su 08:00-21:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '21:00',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: isAr ? 'الشارقة' : 'Sharjah',
      },
      {
        '@type': 'Country',
        name: isAr ? 'الإمارات العربية المتحدة' : 'United Arab Emirates',
      },
    ],
    hasMap:
      'https://www.google.com/maps/search/?api=1&query=25.301495%2C55.428600',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+971555416655',
      contactType: 'customer service',
      email: 'syamzgarageuae@gmail.com',
      availableLanguage: ['English', 'Arabic'],
      areaServed: 'AE',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isAr ? 'خدمات العناية المتكاملة بالسيارات' : 'Complete Auto Care Services',
      itemListElement: SERVICE_PAGE_ROUTES.map((route) => ({
        '@type': 'Offer',
        url: `${SITE_ORIGIN}${localizePath(route.path, language)}`,
        itemOffered: {
          '@type': 'Service',
          name: route.copy[language].shortTitle,
          description: route.copy[language].metaDescription,
          url: `${SITE_ORIGIN}${localizePath(route.path, language)}`,
        },
      })),
    },
  };
}

function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'SyamZ Garage®',
    alternateName: [
      'سيامز مرآب',
      'Tareeq Al Fakhr Auto Maintenance L.L.C.',
      'طريق الفخر لصيانة السيارات ذ.م.م',
    ],
    url: `${SITE_ORIGIN}/`,
    inLanguage: ['en-AE', 'ar-AE'],
    publisher: {
      '@id': BUSINESS_ID,
    },
  };
}

function buildHomepageFaqSchema(language: Language): Record<string, unknown> {
  const dict = language === 'ar' ? ar : en;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: dict.faq.items[item.id].question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: dict.faq.items[item.id].answer,
      },
    })),
  };
}

function buildServiceSchemas(
  route: ServicePageRouteConfig,
  language: Language,
): Record<string, unknown>[] {
  const isAr = language === 'ar';
  const copy = route.copy[language];
  const canonicalUrl = `${SITE_ORIGIN}${localizePath(route.path, language)}`;
  const homeUrl = `${SITE_ORIGIN}${localizePath('/', language)}`;

  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: copy.h1,
    serviceType: copy.shortTitle,
    description: copy.metaDescription,
    url: canonicalUrl,
    image: `${SITE_ORIGIN}${route.image}`,
    provider: {
      '@type': 'AutoRepair',
      '@id': BUSINESS_ID,
      name: isAr ? 'سيامز مرآب | SyamZ Garage®' : 'SyamZ Garage®',
      telephone: '+971555416655',
      url: homeUrl,
    },
    areaServed: {
      '@type': 'City',
      name: isAr ? 'الشارقة' : 'Sharjah',
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isAr ? 'الرئيسية' : 'Home',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: copy.shortTitle,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return [serviceSchema, breadcrumbSchema, faqSchema];
}

function buildAlternates(basePath: string) {
  const enUrl = `${SITE_ORIGIN}${localizePath(basePath, 'en')}`;
  const arUrl = `${SITE_ORIGIN}${localizePath(basePath, 'ar')}`;
  return {
    enUrl,
    arUrl,
    xDefaultUrl: enUrl,
  };
}

export function getRouteSeoMeta(
  pathname: string,
  language?: Language,
): RouteSeoMeta {
  const resolvedLang: Language = language ?? (isArabicPath(pathname) ? 'ar' : 'en');
  const isAr = resolvedLang === 'ar';
  const basePath = stripLocalePrefix(pathname);
  const dict = isAr ? ar : en;
  const ogLocale = isAr ? 'ar_AE' : 'en_AE';
  const ogLocaleAlternate = isAr ? 'en_AE' : 'ar_AE';
  const defaultOgAlt = isAr
    ? 'سيامز مرآب (طريق الفخر لصيانة السيارات ذ.م.م) — عناية متكاملة بالسيارات في المنطقة الصناعية 11 بالشارقة'
    : DEFAULT_OG_ALT;

  if (basePath === '/') {
    const alternates = buildAlternates('/');
    return {
      lang: resolvedLang,
      dir: isAr ? 'rtl' : 'ltr',
      ogLocale,
      ogLocaleAlternate,
      title: dict.meta.pageTitle,
      description: dict.meta.metaDescription,
      canonicalUrl: isAr ? alternates.arUrl : alternates.enUrl,
      alternates,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: defaultOgAlt,
      jsonLdBlocks: [
        buildAutoRepairSchema(resolvedLang),
        buildWebSiteSchema(),
        buildHomepageFaqSchema(resolvedLang),
      ],
    };
  }

  if (basePath.startsWith('/services/')) {
    const slug = basePath.slice('/services/'.length);
    const serviceRoute = getServiceRouteBySlug(slug);
    if (serviceRoute) {
      const copy = serviceRoute.copy[resolvedLang];
      const alternates = buildAlternates(serviceRoute.path);
      return {
        lang: resolvedLang,
        dir: isAr ? 'rtl' : 'ltr',
        ogLocale,
        ogLocaleAlternate,
        title: copy.metaTitle,
        description: copy.metaDescription,
        canonicalUrl: isAr ? alternates.arUrl : alternates.enUrl,
        alternates,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}${serviceRoute.image}`,
        ogImageAlt: isAr
          ? `${copy.h1} — سيامز مرآب الشارقة`
          : `${copy.h1} — SyamZ Garage® Sharjah`,
        jsonLdBlocks: buildServiceSchemas(serviceRoute, resolvedLang),
      };
    }
  }

  if (basePath === PRIVACY_POLICY_PATH) {
    const alternates = buildAlternates(PRIVACY_POLICY_PATH);
    const canonicalUrl = isAr ? alternates.arUrl : alternates.enUrl;
    const homeUrl = `${SITE_ORIGIN}${localizePath('/', resolvedLang)}`;
    return {
      lang: resolvedLang,
      dir: isAr ? 'rtl' : 'ltr',
      ogLocale,
      ogLocaleAlternate,
      title: isAr
        ? 'إشعار الخصوصية | سيامز مرآب (طريق الفخر لصيانة السيارات) — الشارقة'
        : 'Privacy Notice | SyamZ Garage® — Sharjah, UAE',
      description: isAr
        ? 'كيف تتعامل شركة طريق الفخر لصيانة السيارات ذ.م.م (سيامز مرآب) في الشارقة مع بيانات الحجز وصور المركبات وتفضيلات المتصفح.'
        : 'How SyamZ Garage® (Tareeq Al Fakhr Auto Maintenance L.L.C., Sharjah) handles booking details, workshop media, and local browser preferences.',
      canonicalUrl,
      alternates,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: defaultOgAlt,
      jsonLdBlocks: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: isAr ? 'إشعار الخصوصية | سيامز مرآب' : 'Privacy Notice | SyamZ Garage®',
          url: canonicalUrl,
          isPartOf: { '@id': WEBSITE_ID },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: isAr ? 'الرئيسية' : 'Home',
              item: homeUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: isAr ? 'إشعار الخصوصية' : 'Privacy Notice',
              item: canonicalUrl,
            },
          ],
        },
      ],
    };
  }

  return {
    lang: resolvedLang,
    dir: isAr ? 'rtl' : 'ltr',
    ogLocale,
    ogLocaleAlternate,
    title: isAr
      ? 'الصفحة غير موجودة (404) | سيامز مرآب'
      : 'Page Not Found (404) | SyamZ Garage®',
    description: isAr
      ? 'الصفحة التي تبحث عنها غير متوفرة. عد إلى الصفحة الرئيسية لسيامز مرآب في المنطقة الصناعية 11 بالشارقة.'
      : 'The requested page could not be found. Return to SyamZ Garage® in Industrial Area 11, Sharjah, U.A.E.',
    canonicalUrl: `${SITE_ORIGIN}${localizePath('/', resolvedLang)}`,
    robots: NOINDEX_ROBOTS,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: defaultOgAlt,
    jsonLdBlocks: [],
    isNotFound: true,
  };
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

function setAlternateLink(hreflang: string, href: string | undefined): void {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  const existing = document.querySelector<HTMLLinkElement>(selector);
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    existing.href = href;
  } else {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    link.href = href;
    document.head.appendChild(link);
  }
}

export function applyClientSeoMeta(pathname: string, language: Language): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteSeoMeta(pathname, language);
  document.title = meta.title;
  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[name="robots"]', meta.robots);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[property="og:locale:alternate"]', meta.ogLocaleAlternate);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:url"]', meta.canonicalUrl);
  setMetaContent('meta[property="og:image"]', meta.ogImage);
  setMetaContent('meta[property="og:image:alt"]', meta.ogImageAlt);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
  setMetaContent('meta[name="twitter:image"]', meta.ogImage);
  setMetaContent('meta[name="twitter:image:alt"]', meta.ogImageAlt);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = meta.canonicalUrl;
  }
  setAlternateLink('en-AE', meta.alternates?.enUrl);
  setAlternateLink('ar-AE', meta.alternates?.arUrl);
  setAlternateLink('x-default', meta.alternates?.xDefaultUrl);
}
