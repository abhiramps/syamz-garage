import { CONTACT_CONSTANTS, PRIMARY_SERVICES } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrimaryServiceId } from '../i18n/types';
import { BrandLogo } from './BrandLogo';
import {
  ArrowIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './ServiceIcons';

interface HeroProps {
  onQuickSelectService: (id: PrimaryServiceId) => void;
}

export function Hero({ onQuickSelectService }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#0B0C0E] text-white">
      {/* Subtle architectural motorsport grid */}
      <div className="pointer-events-none absolute inset-0 bg-motorsport-grid opacity-80" />

      {/* Precision diagonal letterhead ribbons (mirror cleanly in RTL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rtl:-scale-x-100"
      >
        <svg
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-90"
        >
          <polygon points="0,0 165,0 0,165" fill="#E11D2A" fillOpacity="0.16" />
          <polygon points="190,0 218,0 0,218 0,190" fill="#E11D2A" fillOpacity="0.32" />
          <polygon points="1440,800 1190,800 1440,550" fill="#E11D2A" fillOpacity="0.10" />
          <polygon
            points="1155,800 1130,800 1440,490 1440,515"
            fill="#E11D2A"
            fillOpacity="0.26"
          />
        </svg>
      </div>

      {/* Subtle radial glow behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 end-0 h-[420px] w-[420px] rounded-full bg-[#E11D2A]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Start Column: Headline, Value Proposition, CTAs & Trust Strip */}
          <div className="lg:col-span-7 text-start">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            {/* High-impact executive headline */}
            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.14] rtl:leading-[1.28]">
              {t.hero.headlineMain}{' '}
              <span className="block mt-1 text-[#E11D2A]">{t.hero.headlineAccent}</span>
            </h1>

            {/* Value proposition */}
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              {t.hero.description}
            </p>

            {/* Operating Schedule & Landmark Pill */}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141720] px-3 py-1.5 font-medium">
                <ClockIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                <strong className="text-white font-semibold">{t.brand.scheduleSummary}</strong>
                <span className="hidden sm:inline text-slate-400">•</span>
                <span className="hidden sm:inline text-slate-300">{t.brand.scheduleDetail}</span>
              </span>
            </div>

            {/* Primary & Secondary Action CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#E11D2A] px-6 py-3 text-sm sm:text-base font-bold text-white shadow-[0_10px_28px_rgba(225,29,42,0.28)] transition-all duration-200 hover:bg-[#DC2626] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>

              <a
                href={CONTACT_CONSTANTS.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.10]"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366] shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  {t.brand.phoneDisplayIntl}
                </span>
              </a>

              <a
                href={CONTACT_CONSTANTS.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-transparent px-4 py-3 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:border-white/25 hover:text-white"
              >
                <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  {t.brand.phoneDisplayLocal}
                </span>
              </a>
            </div>

            {/* 3-Column Trust Highlights Bar */}
            <div className="mt-10 grid grid-cols-1 gap-3 pt-8 border-t border-white/10 sm:grid-cols-3 sm:gap-5">
              <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2A]" />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.hero.trustItems.trnTitle}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-0.5 text-xs sm:text-sm font-semibold text-white tabular-nums text-start"
                  >
                    {t.hero.trustItems.trnValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E11D2A]/15 text-xs font-extrabold text-[#E11D2A]">
                  5
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.hero.trustItems.facilityTitle}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                    {t.hero.trustItems.facilityValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2A]" />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.hero.trustItems.coverageTitle}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                    {t.hero.trustItems.coverageValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* End Column: Architectural Bilingual Brand & Multi-Bay Command Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/12 bg-gradient-to-b from-[#151821] to-[#0E1015] p-5 sm:p-7 shadow-2xl">
              {/* Top precision corner accent */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  {t.hero.showcase.panelLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t.hero.showcase.bayStatus}
                </span>
              </div>

              {/* Enhanced Bilingual Vector Logo Lockup Showcase */}
              <div className="my-5 flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#090A0D] px-5 py-6 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E11D2A] to-transparent"
                />
                <BrandLogo
                  theme="dark"
                  variant="bilingual"
                  className="w-full max-w-[290px] sm:max-w-[320px] h-auto"
                />
                <p className="mt-3 text-center text-[11px] font-medium text-slate-400">
                  {t.brand.legalNameDual.en} • {t.brand.legalNameDual.ar}
                </p>
              </div>

              {/* Interactive 5-Division Quick Select Matrix */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  {t.hero.showcase.pillarsHeading}
                </p>
                <div className="space-y-2">
                  {PRIMARY_SERVICES.map((svc) => {
                    const copy = t.services.primaryItems[svc.id];
                    return (
                      <a
                        key={svc.id}
                        href="#booking"
                        onClick={() => onQuickSelectService(svc.id)}
                        className="group flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 transition-all duration-200 hover:border-[#E11D2A]/60 hover:bg-white/[0.05]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            dir="ltr"
                            className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded bg-[#E11D2A]/15 text-[11px] font-bold text-[#E11D2A] tabular-nums"
                          >
                            {svc.code}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                            {copy.title}
                          </span>
                        </div>
                        <ArrowIcon className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:text-[#E11D2A]" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Landmark Strip */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
                  {t.hero.showcase.locationBadge}
                </span>
                <span>{t.hero.showcase.scheduleBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
