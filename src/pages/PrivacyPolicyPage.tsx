import { Link } from 'react-router-dom';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

export function PrivacyPolicyPage() {
  const { localizePath, t } = useLanguage();

  return (
    <article className="pt-[88px] sm:pt-[112px] pb-16 sm:pb-24 bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-start">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <li>
              <Link
                to={localizePath('/')}
                className="font-semibold hover:text-[#E11D2A] dark:hover:text-white transition-colors"
              >
                {t.seoPages.homeLabel}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              /
            </li>
            <li
              aria-current="page"
              className="font-bold text-[#0B0C0E] dark:text-white"
            >
              {t.footer.privacyNoticeLink}
            </li>
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
          <span className="h-[2px] w-6 bg-[#E11D2A]" />
          <span>{t.privacyModal.eyebrow}</span>
        </div>

        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
          {t.privacyModal.heading}
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11141C] p-6 sm:p-8">
          {t.privacyModal.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B0C0E] dark:text-white">
                {section.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}

          <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
            <span dir="ltr" className="tabular-nums">
              {t.brand.legalName} · TRN: {CONTACT_CONSTANTS.trn}
            </span>
            <Link
              to={localizePath('/')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#E11D2A] px-5 text-xs font-extrabold text-white hover:bg-[#DC2626] transition-colors"
            >
              {t.seoPages.backToHomeCta}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
