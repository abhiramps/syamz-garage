import type {
  HeroSlideId,
  PrimaryServiceId,
  SecondaryCapabilityId,
  ServiceCategory,
} from '../i18n/types';

export interface PrimaryServiceConfig {
  id: PrimaryServiceId;
  code: string;
  category: Exclude<ServiceCategory, 'all'>;
  image: string;
  relatedCapabilities: SecondaryCapabilityId[];
  featured?: boolean;
}

export interface SecondaryCapabilityConfig {
  id: SecondaryCapabilityId;
  parentCategory: Exclude<ServiceCategory, 'all'>;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'all',
  'mechanical',
  'wash-detailing',
  'body-paint',
  'maintenance',
];

export const PRIMARY_SERVICES: PrimaryServiceConfig[] = [
  {
    id: 'mechanical',
    code: '01',
    category: 'mechanical',
    image: '/images/workshop/workshop-engine-overhaul.webp',
    relatedCapabilities: ['diagnostics', 'electrical', 'brakes'],
    featured: true,
  },
  {
    id: 'car-wash',
    code: '02',
    category: 'wash-detailing',
    image: '/images/workshop/workshop-wash-steam-bay.webp',
    relatedCapabilities: ['steam-wash'],
  },
  {
    id: 'auto-painting',
    code: '03',
    category: 'body-paint',
    image: '/images/workshop/workshop-paint-booth.webp',
    relatedCapabilities: ['denting'],
  },
  {
    id: 'detailing',
    code: '04',
    category: 'wash-detailing',
    image: '/images/workshop/workshop-performance-bay.webp',
    relatedCapabilities: ['steam-wash'],
  },
  {
    id: 'maintenance',
    code: '05',
    category: 'maintenance',
    image: '/images/workshop/workshop-mechanical-hall.webp',
    relatedCapabilities: [
      'oil-change',
      'ac-service',
      // Temporarily disabled — coming soon:
      // 'tyres',
      // 'alignment',
    ],
  },
];

/**
 * Exact 5-step Pinned Scroll-Storytelling sequence ("The SyamZ Standard"):
 * 1. Mechanical Diagnostics -> 2. Precision Auto Painting -> 3. Ceramic Detailing
 * -> 4. Steam Wash -> 5. Scheduled Maintenance
 */
export const STORY_SEQUENCE: PrimaryServiceConfig[] = [
  PRIMARY_SERVICES.find((s) => s.id === 'mechanical')!,
  PRIMARY_SERVICES.find((s) => s.id === 'auto-painting')!,
  PRIMARY_SERVICES.find((s) => s.id === 'detailing')!,
  PRIMARY_SERVICES.find((s) => s.id === 'car-wash')!,
  PRIMARY_SERVICES.find((s) => s.id === 'maintenance')!,
];

export const SECONDARY_CAPABILITIES: SecondaryCapabilityConfig[] = [
  { id: 'oil-change', parentCategory: 'maintenance' },
  { id: 'steam-wash', parentCategory: 'wash-detailing' },
  { id: 'denting', parentCategory: 'body-paint' },
  { id: 'ac-service', parentCategory: 'maintenance' },
  { id: 'electrical', parentCategory: 'mechanical' },
  { id: 'diagnostics', parentCategory: 'mechanical' },
  // Temporarily disabled — coming soon:
  // { id: 'tyres', parentCategory: 'maintenance' },
  { id: 'brakes', parentCategory: 'mechanical' },
  // { id: 'alignment', parentCategory: 'maintenance' },
];

export interface HeroSlideConfig {
  id: HeroSlideId;
  image: string;
}

export const HERO_CAROUSEL_SLIDES: HeroSlideConfig[] = [
  {
    id: 'mechanical',
    image: '/images/workshop/workshop-mechanical-hall.webp',
  },
  {
    id: 'showroom',
    image: '/images/workshop/workshop-exterior-facade.webp',
  },
  {
    id: 'detailing',
    image: '/images/workshop/workshop-performance-bay.webp',
  },
  {
    id: 'wash',
    image: '/images/workshop/workshop-wash-steam-bay.webp',
  },
];

export const SHOWROOM_MEDIA = {
  hero: '/images/workshop/workshop-exterior-facade.webp',
  compareBefore: '/images/showroom/compare-before.webp',
  compareAfter: '/images/showroom/compare-after.webp',
} as const;

export const CONTACT_CONSTANTS = {
  phoneE164: '+971555416655',
  phoneHref: 'tel:+971555416655',
  whatsappBaseUrl: 'https://wa.me/971555416655',
  email: 'syamzgarageuae@gmail.com',
  emailHref: 'mailto:syamzgarageuae@gmail.com',
  trn: '104839620200003',
  poBoxNumber: '20151',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=25.301495%2C55.428600',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1803.4!2d55.428600!3d25.301495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDE4JzA1LjQiTiA1NcKwMjUnNDMuMCJF!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae',
} as const;
