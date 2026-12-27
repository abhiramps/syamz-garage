import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getServiceRouteByServiceId } from '../data/seoRoutes';
import {
  CONTACT_CONSTANTS,
  PRIMARY_SERVICES,
  SECONDARY_CAPABILITIES,
  SERVICE_CATEGORIES,
  type PrimaryServiceConfig,
} from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { trackEvent } from '../utils/analytics';
import type { SelectableServiceId, ServiceCategory } from '../i18n/types';
import {
  ArrowIcon,
  CheckIcon,
  PrimaryServiceIcon,
  SecondaryCapabilityIcon,
  WhatsAppIcon,
} from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

interface VisualServicesShowcaseProps {
  selectedServices: SelectableServiceId[];
  onToggleService: (id: SelectableServiceId, scrollToBooking?: boolean) => void;
  onBookSpecificService: (id: SelectableServiceId) => void;
}

export function VisualServicesShowcase({
  selectedServices,
  onToggleService,
  onBookSpecificService,
}: VisualServicesShowcaseProps) {
  const { localizePath, t } = useLanguage();
  const { setLocked } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [inspectedService, setInspectedService] =
    useState<PrimaryServiceConfig | null>(null);

  useEffect(() => {
    if (!inspectedService) return;
    setLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setLocked(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [inspectedService, setLocked]);

  const filteredPrimary =
    activeCategory === 'all'
      ? PRIMARY_SERVICES
      : PRIMARY_SERVICES.filter((item) => item.category === activeCategory);

  const filteredSecondary =
    activeCategory === 'all'
      ? SECONDARY_CAPABILITIES
      : SECONDARY_CAPABILITIES.filter((item) => item.parentCategory === activeCategory);

  const handleBookFromModal = (id: SelectableServiceId) => {
    setInspectedService(null);
    onBookSpecificService(id);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white text-[#0B0C0E] dark:bg-[#0B0D12] dark:text-white py-12 sm:py-24 border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-0 bg-motorsport-grid opacity-45 dark:opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.services.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.services.subheading}
          </p>
        </div>

        {/* Full-Width Category Filter Bar */}
        <div className="mt-7 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label={t.services.eyebrow}
            className="no-scrollbar flex items-center gap-2.5 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-1 snap-x"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`snap-start shrink-0 min-h-[44px] rounded-full px-4 sm:px-5 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#E11D2A] text-white shadow-[0_0_18px_rgba(225,29,42,0.4)]'
                      : 'border border-slate-200 bg-[#F8F9FA] text-slate-700 hover:border-slate-300 hover:text-[#0B0C0E] dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                  }`}
                >
                  {t.services.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Bleed Visual Image Cards with Hover Zoom & Diagonal Crimson Slashes */}
        <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
          {filteredPrimary.map((service, idx) => {
            const copy = t.services.primaryItems[service.id];
            const isSelected = selectedServices.includes(service.id);
            const spanClass =
              filteredPrimary.length === 5 && idx < 2
                ? 'lg:col-span-3'
                : filteredPrimary.length === 5
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: idx * 0.04 }}
                onClick={() => setInspectedService(service)}
                className={`group relative flex min-h-[300px] sm:min-h-[380px] lg:min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border cursor-pointer text-start transition-colors duration-300 shadow-lg dark:shadow-none dark:ring-1 dark:ring-inset dark:ring-white/10 ${spanClass} ${
                  isSelected
                    ? 'border-[#E11D2A] ring-2 ring-[#E11D2A]/45'
                    : 'border-slate-200 dark:border-white/12 hover:border-[#E11D2A]/75'
                }`}
              >
                {/* Full-bleed Hover-Zoom Image */}
                <img
                  src={service.image}
                  alt={copy.title}
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                />

                {/* Localized Bottom Scrim for Legible Typography while Keeping Upper Subject Vivid */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/92 via-[#07080A]/38 via-50% to-transparent transition-opacity duration-300 group-hover:via-[#07080A]/26" />

                {/* Signature Diagonal Crimson Accent Slash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 end-0 h-28 w-28 overflow-hidden rtl:-scale-x-100"
                >
                  <div className="absolute -top-6 -right-10 h-4 w-40 rotate-45 bg-[#E11D2A]/90 shadow-[0_0_20px_rgba(225,29,42,0.8)] transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Top Badge & Icon */}
                <div className="relative z-10 flex items-start justify-between p-4 sm:p-6">
                  <div className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-white/15 bg-black/75 sm:backdrop-blur-sm text-white transition-colors group-hover:border-[#E11D2A]">
                    <PrimaryServiceIcon id={service.id} className="h-7 w-7 sm:h-8 sm:w-8" />
                  </div>
                  <span
                    dir="ltr"
                    className="rounded-full border border-white/15 bg-black/75 sm:backdrop-blur-sm px-3 py-1 text-xs font-extrabold tracking-widest text-white tabular-nums"
                  >
                    {service.code}
                  </span>
                </div>

                {/* Bottom Editorial Overlay Content */}
                <div className="relative z-10 p-4 sm:p-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A65]">
                    {copy.badge}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
                    {copy.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 line-clamp-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {copy.summary}
                  </p>

                  <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInspectedService(service);
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-black/65 sm:bg-white/15 sm:backdrop-blur-sm border border-white/25 px-3 sm:px-4 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#07080A] cursor-pointer"
                    >
                      <span className="truncate">{t.services.inspectCta}</span>
                      <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleService(service.id, false);
                      }}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 sm:px-4 text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#E11D2A] text-white shadow-[0_0_16px_rgba(225,29,42,0.55)]'
                          : 'border border-white/20 bg-black/55 text-slate-100 hover:border-[#E11D2A] hover:text-white'
                      }`}
                    >
                      {isSelected && <CheckIcon className="h-3.5 w-3.5 shrink-0" />}
                      <span className="truncate">
                        {isSelected
                          ? t.services.selectedServiceCta
                          : t.services.selectServiceCta}
                      </span>
                    </button>
                  </div>

                  {(() => {
                    const serviceRoute = getServiceRouteByServiceId(service.id);
                    if (!serviceRoute) return null;
                    return (
                      <div className="mt-2.5">
                        <Link
                          to={localizePath(serviceRoute.path)}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-[#E11D2A]"
                        >
                          <span>{t.seoPages.viewServicePageCta}</span>
                          <ArrowIcon className="h-3 w-3 shrink-0" />
                        </Link>
                      </div>
                    );
                  })()}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 9 Specialized Technical Stations Grid */}
        <div className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#F8F9FA] dark:border-white/10 dark:bg-[#11141C] p-4 sm:p-8 shadow-sm dark:shadow-none">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 dark:border-white/10 pb-5">
            <div className="text-start">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
                {t.services.secondaryEyebrow}
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0B0C0E] dark:text-white">
                {t.services.secondaryHeading}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t.services.secondarySubheading}
              </p>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E11D2A] dark:text-[#FF4A56] hover:underline shrink-0"
            >
              <span>{t.nav.bookService}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSecondary.map((cap) => {
              const copy = t.services.secondaryItems[cap.id];
              const isSelected = selectedServices.includes(cap.id);

              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => onToggleService(cap.id, false)}
                  aria-pressed={isSelected}
                  className={`group flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#E11D2A] bg-[#E11D2A]/[0.06] dark:bg-[#E11D2A]/12 ring-1 ring-[#E11D2A]/35'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.025] dark:hover:border-white/20 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#E11D2A] bg-[#E11D2A] text-white'
                          : 'border-slate-200 bg-[#F8F9FA] text-[#0B0C0E] dark:border-white/10 dark:bg-black/45 dark:text-white group-hover:border-[#E11D2A]/60'
                      }`}
                    >
                      <SecondaryCapabilityIcon id={cap.id} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0B0C0E] dark:text-white">
                        {copy.title}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {copy.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[#E11D2A] bg-[#E11D2A] text-white'
                        : 'border-slate-300 dark:border-white/20 bg-transparent text-transparent group-hover:border-[#E11D2A]'
                    }`}
                    title={t.services.addCapabilityHint}
                  >
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Glassmorphic Service Inspection Modal (Bottom Sheet on mobile, centered modal on sm+) */}
      <AnimatePresence>
        {inspectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setInspectedService(null)}
            className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.services.primaryItems[inspectedService.id].title}
              initial={{ opacity: 0, scale: 0.96, y: 36 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200 bg-white text-[#0B0C0E] dark:border-white/15 dark:bg-[#0E1118] dark:text-white text-start shadow-[0_32px_90px_rgba(0,0,0,0.5)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Mobile Sheet Grab Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 z-30 h-1.5 w-11 rounded-full bg-white/55 sm:hidden"
              />

              {/* Modal Image Header (Fixed at top of sheet) */}
              <div className="relative h-44 sm:h-60 w-full shrink-0 overflow-hidden">
                <img
                  src={inspectedService.image}
                  alt={t.services.primaryItems[inspectedService.id].title}
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-[#0B0C0E]/20 via-45% to-black/25 dark:from-[#0E1118]/90 dark:via-[#0E1118]/20 dark:to-black/25" />

                <button
                  type="button"
                  onClick={() => setInspectedService(null)}
                  aria-label={t.services.modal.closeLabel}
                  className="absolute top-3.5 end-3.5 sm:top-4 sm:end-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/65 backdrop-blur-md text-white transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>

                <div className="absolute bottom-3.5 start-4 end-4 sm:bottom-4 sm:start-6 sm:end-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF5A65]">
                      {t.services.modal.eyebrow} • {inspectedService.code}
                    </p>
                    <h3 className="mt-0.5 sm:mt-1 text-xl sm:text-3xl font-extrabold text-white">
                      {t.services.primaryItems[inspectedService.id].title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Scrollable Modal Body */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7">
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.services.primaryItems[inspectedService.id].summary}
                </p>

                <h4 className="mt-5 sm:mt-6 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.services.modal.deliverablesHeading}
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:gap-2.5 sm:grid-cols-2">
                  {t.services.primaryItems[inspectedService.id].highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8F9FA] text-slate-800 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-200 p-2.5 sm:p-3 text-xs sm:text-sm"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/15 dark:bg-[#E11D2A]/20 text-[#E11D2A]">
                        <CheckIcon className="h-2.5 w-2.5" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sticky Bottom Action Bar with Safe-Area Support */}
              <div className="shrink-0 border-t border-slate-200 bg-white/95 dark:border-white/10 dark:bg-[#0E1118]/95 backdrop-blur-md px-4 pt-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-7 sm:py-5">
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(inspectedService.id)}
                    className="inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
                  >
                    <span>{t.services.modal.bookThisServiceCta}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>

                  <a
                    href={`${CONTACT_CONSTANTS.whatsappBaseUrl}?text=${encodeURIComponent(
                      `Hello SyamZ Garage, I would like an estimate for ${t.services.primaryItems[inspectedService.id].title}.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      trackEvent('click_whatsapp', {
                        location: 'service_modal',
                        service_id: inspectedService.id,
                      })
                    }
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.05] dark:text-white px-5 text-sm font-bold transition-colors hover:bg-slate-100 dark:hover:bg-white/12"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#16A34A] dark:text-[#25D366]" />
                    <span>{t.services.modal.whatsappInquiryCta}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
