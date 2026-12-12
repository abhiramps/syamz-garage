/**
 * Runtime site feature flags & UI defaults.
 *
 * Phase 1: Shutter preloader defaults to disabled for instant LCP (<= 2.5s),
 * while remaining configurable via env var (`VITE_ENABLE_SHUTTER_PRELOADER`),
 * local preference (`syamz-garage-preloader`), or the footer "Replay Intro" control.
 * Phase 4: Will hydrate from Cloudflare D1 `site_settings` via `/admin`.
 */

export const PRELOADER_STORAGE_KEY = 'syamz-garage-preloader';

export const SITE_CONFIG = {
  shutterPreloaderEnabledByDefault: false,
} as const;

export function isShutterPreloaderEnabled(): boolean {
  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(PRELOADER_STORAGE_KEY);
      if (stored === 'enabled') return true;
      if (stored === 'disabled') return false;
    } catch {
      // Ignore storage access restrictions
    }
  }

  if (import.meta.env.VITE_ENABLE_SHUTTER_PRELOADER === 'true') {
    return true;
  }

  return SITE_CONFIG.shutterPreloaderEnabledByDefault;
}
