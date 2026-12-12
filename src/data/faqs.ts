export type FaqItemId =
  | 'working-hours'
  | 'booking-confirmation'
  | 'estimates-pricing'
  | 'service-duration'
  | 'location-landmarks'
  | 'services-offered';

export interface FaqItemConfig {
  id: FaqItemId;
}

/**
 * Ordered FAQ list for the homepage accordion.
 * Structured to map 1:1 to the Phase 4 Cloudflare D1 `faqs` table.
 */
export const FAQ_ITEMS: FaqItemConfig[] = [
  { id: 'working-hours' },
  { id: 'booking-confirmation' },
  { id: 'estimates-pricing' },
  { id: 'service-duration' },
  { id: 'location-landmarks' },
  { id: 'services-offered' },
];
