import type { PrimaryServiceId } from '../i18n/types';

export type BeforeAfterPairId = 'paint-correction' | 'body-respray' | 'steam-restoration';

export type GalleryWorkId =
  | 'work-ceramic-gloss'
  | 'work-detailing-reel'
  | 'work-paint-booth-reel'
  | 'work-engine-overhaul'
  | 'work-steam-sanitization'
  | 'work-body-panel-finish';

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
 * Completed Works Gallery (sample photos & videos).
 * Swap `src` / `poster` with real workshop photos & videos (with number plates concealed)
 * and flip `isSample: false` once approved client assets are ready.
 */
export const COMPLETED_WORKS_GALLERY: GalleryWorkItemConfig[] = [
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
    poster: '/images/showroom/story-painting.webp',
    duration: '0:04',
    width: 960,
    height: 540,
    isSample: true,
  },
  {
    id: 'work-ceramic-gloss',
    type: 'photo',
    serviceId: 'detailing',
    src: '/images/showroom/hero-workshop-detailing.webp',
    width: 1600,
    height: 1067,
    isSample: true,
  },
  {
    id: 'work-engine-overhaul',
    type: 'photo',
    serviceId: 'mechanical',
    src: '/images/showroom/hero-workshop-mechanical.webp',
    width: 1600,
    height: 1067,
    isSample: true,
  },
  {
    id: 'work-steam-sanitization',
    type: 'photo',
    serviceId: 'car-wash',
    src: '/images/showroom/story-steam-wash.webp',
    width: 1200,
    height: 670,
    isSample: true,
  },
  {
    id: 'work-body-panel-finish',
    type: 'photo',
    serviceId: 'auto-painting',
    src: '/images/showroom/hero-showroom.webp',
    width: 1600,
    height: 1067,
    isSample: true,
  },
];
