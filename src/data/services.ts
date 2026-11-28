import type {
  PrimaryServiceId,
  SecondaryCapabilityId,
  ServiceCategory,
} from '../i18n/types';

export interface PrimaryServiceConfig {
  id: PrimaryServiceId;
  code: string;
  category: Exclude<ServiceCategory, 'all'>;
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
    featured: true,
  },
  {
    id: 'car-wash',
    code: '02',
    category: 'wash-detailing',
  },
  {
    id: 'auto-painting',
    code: '03',
    category: 'body-paint',
  },
  {
    id: 'detailing',
    code: '04',
    category: 'wash-detailing',
  },
  {
    id: 'maintenance',
    code: '05',
    category: 'maintenance',
  },
];

export const SECONDARY_CAPABILITIES: SecondaryCapabilityConfig[] = [
  { id: 'oil-change', parentCategory: 'maintenance' },
  { id: 'steam-wash', parentCategory: 'wash-detailing' },
  { id: 'denting', parentCategory: 'body-paint' },
  { id: 'ac-service', parentCategory: 'maintenance' },
  { id: 'electrical', parentCategory: 'mechanical' },
  { id: 'diagnostics', parentCategory: 'mechanical' },
  { id: 'tyres', parentCategory: 'maintenance' },
  { id: 'brakes', parentCategory: 'mechanical' },
  { id: 'alignment', parentCategory: 'maintenance' },
];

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
