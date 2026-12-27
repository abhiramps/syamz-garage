import { FAQ_ITEMS } from '../data/faqs';
import {
  PRIVACY_POLICY_PATH,
  SERVICE_PAGE_ROUTES,
  SITE_ORIGIN,
  getServiceRouteBySlug,
  type ServicePageRouteConfig,
} from '../data/seoRoutes';
import { ar } from '../i18n/ar';
import { en } from '../i18n/en';
import type { Language } from '../i18n/types';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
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

export function buildAutoRepairSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID,
    name: 'SyamZ Garage®',
    alternateName: [
      'سيامز مرآب',
      'Tareeq Al Fakhr Auto Maintenance L.L.C.',
      'طريق الفخر لصيانة السيارات ذ.م.م',
    ],
    legalName: 'Tareeq Al Fakhr Auto Maintenance L.L.C.',
    slogan: 'Complete Auto Care',
    description:
      'Multi-bay automotive repair, car wash, steam wash, auto painting, denting, ceramic detailing, and scheduled maintenance workshop in Industrial Area 11, Sharjah, U.A.E. (Opp. Industrial Area Police Station).',
    url: `${SITE_ORIGIN}/`,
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
      streetAddress: 'Industrial Area 11, Opp. Industrial Area Police Station',
      postOfficeBoxNumber: '20151',
      addressLocality: 'Sharjah',
      addressRegion: 'Sharjah',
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
        name: 'Sharjah',
      },
      {
        '@type': 'Country',
        name: 'United Arab Emirates',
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
      name: 'Complete Auto Care Services',
      itemListElement: SERVICE_PAGE_ROUTES.map((route) => ({
        '@type': 'Offer',
        url: `${SITE_ORIGIN}${route.path}`,
        itemOffered: {
          '@type': 'Service',
          name: route.copy.en.shortTitle,
          description: route.copy.en.metaDescription,
          url: `${SITE_ORIGIN}${route.path}`,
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
    alternateName: 'سيامز مرآب',
    url: `${SITE_ORIGIN}/`,
    inLanguage: ['en-AE', 'ar-AE'],
    publisher: {
      '@id': BUSINESS_ID,
    },
  };
}

function buildHomepageFaqSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: en.faq.items[item.id].question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: en.faq.items[item.id].answer,
      },
    })),
  };
}

function buildServiceSchemas(route: ServicePageRouteConfig): Record<string, unknown>[] {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  const serviceSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: route.copy.en.h1,
    serviceType: route.copy.en.shortTitle,
    description: route.copy.en.metaDescription,
    url: canonicalUrl,
    image: `${SITE_ORIGIN}${route.image}`,
    provider: {
      '@type': 'AutoRepair',
      '@id': BUSINESS_ID,
      name: 'SyamZ Garage®',
      telephone: '+971555416655',
      url: `${SITE_ORIGIN}/`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Sharjah',
    },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.copy.en.shortTitle,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: route.copy.en.faqs.map((faq) => ({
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

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function getRouteSeoMeta(
  pathname: string,
  language: Language = 'en',
): RouteSeoMeta {
  const cleanPath = normalizePathname(pathname);
  const dict = language === 'ar' ? ar : en;

  if (cleanPath === '/') {
    return {
      title: dict.meta.pageTitle,
      description: dict.meta.metaDescription,
      canonicalUrl: `${SITE_ORIGIN}/`,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_ALT,
      jsonLdBlocks: [
        buildAutoRepairSchema(),
        buildWebSiteSchema(),
        buildHomepageFaqSchema(),
      ],
    };
  }

  if (cleanPath.startsWith('/services/')) {
    const slug = cleanPath.slice('/services/'.length);
    const serviceRoute = getServiceRouteBySlug(slug);
    if (serviceRoute) {
      const copy = serviceRoute.copy[language];
      return {
        title: copy.metaTitle,
        description: copy.metaDescription,
        canonicalUrl: `${SITE_ORIGIN}${serviceRoute.path}`,
        robots: INDEX_ROBOTS,
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}${serviceRoute.image}`,
        ogImageAlt: `${copy.h1} — SyamZ Garage® Sharjah`,
        jsonLdBlocks: buildServiceSchemas(serviceRoute),
      };
    }
  }

  if (cleanPath === PRIVACY_POLICY_PATH) {
    const canonicalUrl = `${SITE_ORIGIN}${PRIVACY_POLICY_PATH}`;
    return {
      title:
        language === 'ar'
          ? 'إشعار الخصوصية | سيامز مرآب — الشارقة، إ.ع.م'
          : 'Privacy Notice | SyamZ Garage® — Sharjah, UAE',
      description:
        language === 'ar'
          ? 'كيف تتعامل شركة طريق الفخر لصيانة السيارات ذ.م.م (سيامز مرآب) في الشارقة مع بيانات الحجز وصور المركبات وتفضيلات المتصفح.'
          : 'How SyamZ Garage® (Tareeq Al Fakhr Auto Maintenance L.L.C., Sharjah) handles booking details, workshop media, and local browser preferences.',
      canonicalUrl,
      robots: INDEX_ROBOTS,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageAlt: DEFAULT_OG_ALT,
      jsonLdBlocks: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Notice | SyamZ Garage®',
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
              name: 'Home',
              item: `${SITE_ORIGIN}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Privacy Notice',
              item: canonicalUrl,
            },
          ],
        },
      ],
    };
  }

  return {
    title:
      language === 'ar'
        ? 'الصفحة غير موجودة (404) | سيامز مرآب'
        : 'Page Not Found (404) | SyamZ Garage®',
    description:
      language === 'ar'
        ? 'الصفحة التي تبحث عنها غير متوفرة. عد إلى الصفحة الرئيسية لسيامز مرآب في المنطقة الصناعية 11 بالشارقة.'
        : 'The requested page could not be found. Return to SyamZ Garage® in Industrial Area 11, Sharjah, U.A.E.',
    canonicalUrl: `${SITE_ORIGIN}/`,
    robots: NOINDEX_ROBOTS,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_ALT,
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

export function applyClientSeoMeta(pathname: string, language: Language): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteSeoMeta(pathname, language);
  document.title = meta.title;
  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[name="robots"]', meta.robots);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[property="og:url"]', meta.canonicalUrl);
  setMetaContent('meta[property="og:image"]', meta.ogImage);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);
  setMetaContent('meta[name="twitter:image"]', meta.ogImage);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = meta.canonicalUrl;
  }
}
