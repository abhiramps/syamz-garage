/**
 * Lightweight, privacy-safe GA4 analytics helper.
 *
 * Activates automatically when `VITE_GA4_MEASUREMENT_ID` is configured
 * (e.g. `G-XXXXXXXXXX`). When unset, all calls are safe no-ops.
 */

export type AnalyticsEventName =
  | 'click_call'
  | 'click_whatsapp'
  | 'click_email'
  | 'click_directions'
  | 'booking_request_submit'
  | 'booking_dispatch_whatsapp'
  | 'booking_dispatch_email';

export interface AnalyticsEventParams {
  location?: string;
  language?: string;
  service_count?: number;
  service_id?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function getMeasurementId(): string | undefined {
  const id = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  return typeof id === 'string' && id.trim().length > 0 ? id.trim() : undefined;
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  const measurementId = getMeasurementId();
  if (!measurementId) return;

  initialized = true;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: AnalyticsEventParams,
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params ?? {});
}
