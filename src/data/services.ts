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
    image: '/images/showroom/story-mechanical.webp',
    relatedCapabilities: ['diagnostics', 'electrical', 'brakes'],
    featured: true,
  },
  {
    id: 'car-wash',
    code: '02',
    category: 'wash-detailing',
    image: '/images/showroom/story-steam-wash.webp',
    relatedCapabilities: ['steam-wash'],
  },
  {
    id: 'auto-painting',
    code: '03',
    category: 'body-paint',
    image: '/images/showroom/story-painting.webp',
    relatedCapabilities: ['denting'],
  },
  {
    id: 'detailing',
    code: '04',
    category: 'wash-detailing',
    image: '/images/showroom/story-detailing.webp',
    relatedCapabilities: ['steam-wash'],
  },
  {
    id: 'maintenance',
    code: '05',
    category: 'maintenance',
    image: '/images/showroom/story-maintenance.webp',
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
    image: '/images/showroom/hero-workshop-mechanical.webp',
  },
  {
    id: 'showroom',
    image: '/images/showroom/hero-showroom.webp',
  },
  {
    id: 'detailing',
    image: '/images/showroom/hero-workshop-detailing.webp',
  },
  {
    id: 'electrical',
    image: '/images/showroom/hero-workshop-electrical.webp',
  },
];

export const SHOWROOM_MEDIA = {
  hero: '/images/showroom/hero-showroom.webp',
  compareBefore: '/images/showroom/compare-before.webp',
  compareAfter: '/images/showroom/compare-after.webp',
} as const;

export const CONTACT_CONSTANTS = {
  phoneE164: '+971555416655',
  phoneHref: 'tel:+971555416655',
  whatsappBaseUrl: 'https://wa.me/971555416655',
  email: 'tagarageshj@gmail.com',
  emailHref: 'mailto:tagarageshj@gmail.com',
  trn: '104839620200003',
  poBoxNumber: '20151',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Industrial+Area+Police+Station+Industrial+Area+11+Sharjah+UAE',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Industrial%20Area%20Police%20Station,%20Industrial%20Area%2011,%20Sharjah,%20UAE&t=m&z=15&ie=UTF8&iwloc=&output=embed',
} as const;
