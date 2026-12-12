/**
 * Runtime site feature flags & UI defaults.
 *
 * Phase 1: Shutter preloader defaults to disabled for instant LCP (<= 2.5s),
 * while remaining configurable via env var (`VITE_ENABLE_SHUTTER_PRELOADER`),
 * local preference (`syamz-garage-preloader`), or the footer "Replay Intro" control.
 * Phase 4: Will hydrate from Cloudflare D1 `site_settings` via `/admin`.
 */

export const PRELOADER_STORAGE_KEY = 'syamz-garage-preloader';
export const PRELOADER_SESSION_SEEN_KEY = 'syamz-garage-preloader-seen';

export const SITE_CONFIG = {
  shutterPreloaderEnabledByDefault: true,
} as const;

export type SocialPlatformId = 'instagram' | 'facebook' | 'tiktok' | 'youtube';

export interface SocialLinkConfig {
  id: SocialPlatformId;
  label: string;
  /** Set to empty string '' to hide a platform; replace sample URLs with verified official profiles. */
  url: string;
  isSample?: boolean;
}

/**
 * Official social media links displayed in the footer.
 * TODO: Replace sample handles with verified SyamZ Garage official profile URLs.
 */
export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/syamzgarage',
    isSample: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/syamzgarage',
    isSample: true,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@syamzgarage',
    isSample: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@syamzgarage',
    isSample: true,
  },
];

export function getActiveSocialLinks(): SocialLinkConfig[] {
  return SOCIAL_LINKS.filter((item) => item.url.trim().length > 0);
}

export function markShutterPreloaderSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_SEEN_KEY, '1');
  } catch {
    // Ignore storage access restrictions
  }
}

export function isShutterPreloaderEnabled(): boolean {
  // Never render the blocking shutter overlay into static pre-rendered SSR HTML
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const stored = window.localStorage.getItem(PRELOADER_STORAGE_KEY);
    if (stored === 'enabled') return true;
    if (stored === 'disabled') return false;
  } catch {
    // Ignore storage access restrictions
  }

  try {
    if (window.sessionStorage.getItem(PRELOADER_SESSION_SEEN_KEY) === '1') {
      return false;
    }
  } catch {
    // Ignore storage access restrictions
  }

  if (import.meta.env.VITE_ENABLE_SHUTTER_PRELOADER === 'true') {
    return true;
  }

  return SITE_CONFIG.shutterPreloaderEnabledByDefault;
}
