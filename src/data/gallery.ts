import type { PrimaryServiceId } from '../i18n/types';

export type BeforeAfterPairId = 'paint-correction' | 'body-respray' | 'steam-restoration';

export type GalleryWorkId =
  | 'work-exterior-facade'
  | 'work-mechanical-hall'
  | 'work-engine-overhaul'
  | 'work-paint-booth'
  | 'work-performance-bay'
  | 'work-wash-steam-bay'
  | 'work-reception-lounge'
  | 'work-detailing-reel'
  | 'work-paint-booth-reel';

export type GalleryMediaType = 'photo' | 'video';

export interface BeforeAfterPairConfig {
  id: BeforeAfterPairId;
  serviceId: PrimaryServiceId;
  beforeImage: string;
  afterImage: string;
  /** True while using placeholder/sample imagery; set to false once replaced with real approved photos. */
  isSample: boolean;
}

export interface GalleryWorkItemConfig {
  id: GalleryWorkId;
  type: GalleryMediaType;
  serviceId: PrimaryServiceId;
  src: string;
  poster?: string;
  duration?: string;
  width: number;
  height: number;
  /** True while using placeholder/sample media; set to false once replaced with real approved work. */
  isSample: boolean;
}

/**
 * Multi-pair Before & After comparisons.
 * Structured to map 1:1 to the Phase 4 Cloudflare D1 `gallery` table.
 */
export const BEFORE_AFTER_PAIRS: BeforeAfterPairConfig[] = [
  {
    id: 'paint-correction',
    serviceId: 'detailing',
    beforeImage: '/images/showroom/compare-before.webp',
    afterImage: '/images/showroom/compare-after.webp',
    isSample: true,
  },
  {
    id: 'body-respray',
    serviceId: 'auto-painting',
    beforeImage: '/images/showroom/story-painting.webp',
    afterImage: '/images/showroom/hero-showroom.webp',
    isSample: true,
  },
  {
    id: 'steam-restoration',
    serviceId: 'car-wash',
    beforeImage: '/images/showroom/story-steam-wash.webp',
    afterImage: '/images/showroom/story-detailing.webp',
    isSample: true,
  },
];

/**
 * Workshop Showcase Gallery (real AI-enhanced workshop photos with plates concealed + sample short reels).
 */
export const COMPLETED_WORKS_GALLERY: GalleryWorkItemConfig[] = [
  {
    id: 'work-exterior-facade',
    type: 'photo',
    serviceId: 'maintenance',
    src: '/images/workshop/workshop-exterior-facade.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-mechanical-hall',
    type: 'photo',
    serviceId: 'mechanical',
    src: '/images/workshop/workshop-mechanical-hall.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-engine-overhaul',
    type: 'photo',
    serviceId: 'mechanical',
    src: '/images/workshop/workshop-engine-overhaul.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-paint-booth',
    type: 'photo',
    serviceId: 'auto-painting',
    src: '/images/workshop/workshop-paint-booth.webp',
    width: 1248,
    height: 832,
    isSample: false,
  },
  {
    id: 'work-performance-bay',
    type: 'photo',
    serviceId: 'detailing',
    src: '/images/workshop/workshop-performance-bay.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-wash-steam-bay',
    type: 'photo',
    serviceId: 'car-wash',
    src: '/images/workshop/workshop-wash-steam-bay.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-reception-lounge',
    type: 'photo',
    serviceId: 'maintenance',
    src: '/images/workshop/workshop-reception-lounge.webp',
    width: 1344,
    height: 756,
    isSample: false,
  },
  {
    id: 'work-detailing-reel',
    type: 'video',
    serviceId: 'detailing',
    src: '/videos/gallery/sample-detailing-polish.mp4',
    poster: '/images/showroom/compare-after.webp',
    duration: '0:04',
    width: 960,
    height: 540,
    isSample: true,
  },
  {
    id: 'work-paint-booth-reel',
    type: 'video',
    serviceId: 'auto-painting',
    src: '/videos/gallery/sample-paint-booth.mp4',
    poster: '/images/workshop/workshop-paint-booth.webp',
    duration: '0:04',
    width: 960,
    height: 540,
    isSample: true,
  },
];
