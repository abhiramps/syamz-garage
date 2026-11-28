import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-syamz"
      className="relative overflow-hidden bg-[#0B0C0E] py-16 sm:py-22 text-white border-y border-white/10"
    >
      <div className="pointer-events-none absolute inset-0 bg-motorsport-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.whyChoose.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            {t.whyChoose.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            {t.whyChoose.subheading}
          </p>
        </div>

        {/* 4 Executive Pillar Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyChoose.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative rounded-2xl border border-white/10 bg-[#12151C] p-6 text-start transition-all duration-200 hover:border-[#E11D2A]/50 hover:bg-[#161A23]"
            >
              <div className="flex items-center justify-between">
                <span
                  dir="ltr"
                  className="inline-flex h-9 w-11 items-center justify-center rounded-lg border border-[#E11D2A]/30 bg-[#E11D2A]/10 text-sm font-extrabold text-[#E11D2A] tabular-nums"
                >
                  {pillar.number}
                </span>
                <span className="h-[2px] w-8 bg-white/10 transition-colors group-hover:bg-[#E11D2A]" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Direct Reception Assistance Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/12 bg-gradient-to-r from-[#151922] via-[#13161E] to-[#1A1115] p-6 sm:p-7 lg:flex-row lg:items-center">
          <div className="text-start">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {t.whyChoose.bannerTitle}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{t.whyChoose.bannerSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <a
              href={CONTACT_CONSTANTS.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 sm:flex-initial min-h-[46px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0B0C0E] transition-colors hover:bg-slate-100"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
              <span>{t.nav.whatsappUs}</span>
            </a>
            <a
              href={CONTACT_CONSTANTS.phoneHref}
              className="inline-flex flex-1 sm:flex-initial min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#E11D2A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#DC2626]"
            >
              <PhoneIcon className="h-4 w-4" />
              <span dir="ltr" className="tabular-nums">
                {t.brand.phoneDisplayLocal}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
