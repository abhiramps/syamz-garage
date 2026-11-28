import { CONTACT_CONSTANTS, PRIMARY_SERVICES } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { MailIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from './ServiceIcons';

export function Footer() {
  const { t, isRTL } = useLanguage();
  const currentYear = 2026;

  return (
    <footer className="relative overflow-hidden bg-[#0B0C0E] text-slate-300 border-t border-white/10 pb-24 md:pb-10">
      {/* Top letterhead-style crimson & charcoal precision bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#E11D2A] via-[#E11D2A]/40 to-[#1E2330] rtl:bg-gradient-to-l" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Bilingual Legal Identity */}
          <div className="lg:col-span-5 text-start">
            <BrandLogo theme="dark" variant="horizontal" showArabicBadge={isRTL} />

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t.footer.description}
            </p>

            {/* Exact Dual-Language Corporate & TRN Registration Box (modeled on SyamZ_Header.pdf) */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#12151D] p-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t.footer.legalEntityLabel}
              </p>
              <p
                dir="ltr"
                className="text-xs sm:text-sm font-bold text-white text-start"
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              >
                {t.brand.legalNameDual.en}
              </p>
              <p
                dir="rtl"
                className="text-xs sm:text-sm font-bold text-slate-200 text-start"
                style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
              >
                {t.brand.legalNameDual.ar}
              </p>
              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                  <ShieldCheckIcon className="h-4 w-4 text-[#E11D2A]" />
                  {t.footer.taxRegistrationLabel}
                </span>
                <span
                  dir="ltr"
                  className="rounded bg-[#E11D2A]/15 border border-[#E11D2A]/30 px-2.5 py-0.5 text-xs font-extrabold tracking-wider text-white tabular-nums"
                >
                  TRN: {CONTACT_CONSTANTS.trn}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 text-start">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white">
              {t.footer.quickLinksHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#why-syamz" className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.whySyamz}
                </a>
              </li>
              <li>
                <a href="#booking" className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.bookService}
                </a>
              </li>
              <li>
                <a href="#location" className="text-slate-400 hover:text-white transition-colors">
                  {t.nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: 5 Core Pillars */}
          <div className="lg:col-span-2 text-start">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white">
              {t.footer.coreServicesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRIMARY_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {t.services.primaryItems[svc.id].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Postal Info */}
          <div className="lg:col-span-3 text-start">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-white">
              {t.nav.location}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2A]" />
                <div>
                  <p className="text-slate-200 font-medium">{t.brand.addressLine1}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.brand.landmark}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.brand.poBox}</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#E11D2A]" />
                <a
                  href={CONTACT_CONSTANTS.phoneHref}
                  dir="ltr"
                  className="font-semibold text-slate-200 hover:text-white tabular-nums"
                >
                  {t.brand.phoneDisplayIntl}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-[#E11D2A]" />
                <a
                  href={CONTACT_CONSTANTS.emailHref}
                  dir="ltr"
                  className="truncate font-medium text-slate-200 hover:text-white"
                >
                  {t.brand.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {currentYear} {t.brand.name} — {t.brand.legalName}. {t.footer.rightsReserved}
          </p>
          <p dir="ltr" className="tabular-nums text-slate-400">
            {t.brand.poBox} • TRN: {CONTACT_CONSTANTS.trn}
          </p>
        </div>
      </div>
    </footer>
  );
}
