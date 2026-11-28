import { useState } from 'react';
import {
  PRIMARY_SERVICES,
  SECONDARY_CAPABILITIES,
  SERVICE_CATEGORIES,
} from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type { SelectableServiceId, ServiceCategory } from '../i18n/types';
import {
  ArrowIcon,
  CheckIcon,
  PrimaryServiceIcon,
  SecondaryCapabilityIcon,
} from './ServiceIcons';

interface ServicesSectionProps {
  selectedServices: SelectableServiceId[];
  onToggleService: (id: SelectableServiceId, scrollToBooking?: boolean) => void;
}

export function ServicesSection({
  selectedServices,
  onToggleService,
}: ServicesSectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredPrimary =
    activeCategory === 'all'
      ? PRIMARY_SERVICES
      : PRIMARY_SERVICES.filter((item) => item.category === activeCategory);

  const filteredSecondary =
    activeCategory === 'all'
      ? SECONDARY_CAPABILITIES
      : SECONDARY_CAPABILITIES.filter((item) => item.parentCategory === activeCategory);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F8F9FA] py-16 sm:py-22 lg:py-26 text-[#0B0C0E]"
    >
      {/* Subtle letterhead-inspired background watermark */}
      <img
        src="/brand/logo-mark-light.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 -end-24 w-[520px] max-w-none opacity-[0.03] hidden md:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.services.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B0C0E]">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.services.subheading}
          </p>
        </div>

        {/* Smooth Horizontal Scroll-Snap Category Filter Bar */}
        <div className="mt-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label={t.services.eyebrow}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 snap-x"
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
                  className={`snap-start shrink-0 min-h-[42px] rounded-full px-4 sm:px-5 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#0B0C0E] text-white shadow-sm ring-1 ring-[#0B0C0E]'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-[#0B0C0E]'
                  }`}
                >
                  {t.services.filters[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Primary Service Pillar Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrimary.map((service) => {
            const copy = t.services.primaryItems[service.id];
            const isSelected = selectedServices.includes(service.id);

            return (
              <article
                key={service.id}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-white p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(11,12,14,0.07)] ${
                  isSelected
                    ? 'border-[#E11D2A] ring-1 ring-[#E11D2A]/30'
                    : 'border-slate-200/90 hover:border-slate-300'
                } ${
                  service.featured && activeCategory === 'all'
                    ? 'md:col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                {/* Top subtle crimson accent bar on hover / selected */}
                <div
                  className={`absolute inset-x-6 top-0 h-[3px] rounded-b-full transition-opacity duration-200 ${
                    isSelected
                      ? 'bg-[#E11D2A] opacity-100'
                      : 'bg-[#E11D2A] opacity-0 group-hover:opacity-100'
                  }`}
                />

                <div>
                  {/* Icon + Pillar Number */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/80 text-[#0B0C0E] transition-colors group-hover:border-[#E11D2A]/30 group-hover:bg-[#E11D2A]/[0.04]">
                      <PrimaryServiceIcon id={service.id} className="h-10 w-10" />
                    </div>
                    <span
                      dir="ltr"
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-extrabold tracking-wider text-slate-500 tabular-nums"
                    >
                      {service.code}
                    </span>
                  </div>

                  {/* Badge & Title */}
                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#E11D2A]">
                    {copy.badge}
                  </p>
                  <h3 className="mt-1.5 text-xl font-extrabold text-[#0B0C0E]">
                    {copy.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {copy.summary}
                  </p>

                  {/* 4 Capability Highlights */}
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {copy.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/10 text-[#E11D2A]">
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button: Pre-loads into Booking Form */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onToggleService(service.id, !isSelected)}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E11D2A] text-white shadow-sm'
                        : 'bg-[#0B0C0E] text-white hover:bg-[#E11D2A]'
                    }`}
                  >
                    <span>
                      {isSelected
                        ? t.services.selectedServiceCta
                        : t.services.selectServiceCta}
                    </span>
                    {isSelected ? (
                      <CheckIcon className="h-4 w-4" />
                    ) : (
                      <ArrowIcon className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Secondary Specialized Workshop Capabilities Strip (inspired by letterhead.jpeg) */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-slate-100 pb-5">
            <div className="text-start">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#E11D2A]">
                {t.services.secondaryEyebrow}
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0B0C0E]">
                {t.services.secondaryHeading}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {t.services.secondarySubheading}
              </p>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E11D2A] hover:underline shrink-0"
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
                  className={`group flex min-h-[68px] items-center justify-between gap-3 rounded-xl border p-3.5 text-start transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#E11D2A] bg-[#E11D2A]/[0.04] ring-1 ring-[#E11D2A]/30'
                      : 'border-slate-200/80 bg-[#F8F9FA] hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSelected
                          ? 'border-[#E11D2A] bg-[#E11D2A] text-white'
                          : 'border-slate-200 bg-white text-[#0B0C0E] group-hover:border-[#E11D2A]/40'
                      }`}
                    >
                      <SecondaryCapabilityIcon id={cap.id} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0B0C0E]">
                        {copy.title}
                      </p>
                      <p className="truncate text-xs text-slate-500 mt-0.5">
                        {copy.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${
                      isSelected
                        ? 'border-[#E11D2A] bg-[#E11D2A] text-white'
                        : 'border-slate-300 bg-white text-transparent group-hover:border-[#E11D2A]'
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
    </section>
  );
}
