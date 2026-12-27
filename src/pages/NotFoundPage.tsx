import { Link } from 'react-router-dom';
import { PhoneIcon, WhatsAppIcon } from '../components/ServiceIcons';
import { SERVICE_PAGE_ROUTES } from '../data/seoRoutes';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

export function NotFoundPage() {
  const { language, localizePath, t } = useLanguage();

  return (
    <section className="pt-[104px] sm:pt-[132px] pb-20 sm:pb-28 bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E11D2A]/35 bg-[#E11D2A]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
          {t.seoPages.notFoundBadge}
        </span>

        <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
          {t.seoPages.notFoundHeading}
        </h1>

        <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.seoPages.notFoundBody}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={localizePath('/')}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow hover:bg-[#DC2626] transition-colors"
          >
            {t.seoPages.notFoundHomeCta}
          </Link>
          <a
            href={CONTACT_CONSTANTS.whatsappBaseUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#07140B] hover:opacity-95 transition-opacity"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t.nav.whatsappUs}</span>
          </a>
          <a
            href={CONTACT_CONSTANTS.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-bold text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
          >
            <PhoneIcon className="h-4 w-4 text-[#E11D2A]" />
            <span dir="ltr" className="tabular-nums">
              {t.brand.phoneDisplayIntl}
            </span>
          </a>
        </div>

        {/* Helpful Service Links */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-start">
          {SERVICE_PAGE_ROUTES.map((route) => (
            <Link
              key={route.slug}
              to={localizePath(route.path)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-xs sm:text-sm font-bold text-[#0B0C0E] hover:border-[#E11D2A] hover:text-[#E11D2A] dark:border-white/10 dark:bg-[#11141C] dark:text-slate-100 dark:hover:border-[#E11D2A] transition-colors"
            >
              {route.copy[language].shortTitle}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
