import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '../components/ServiceIcons';
import {
  SERVICE_PAGE_ROUTES,
  getServiceRouteBySlug,
} from '../data/seoRoutes';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type { SelectableServiceId } from '../i18n/types';
import { trackEvent } from '../utils/analytics';
import { NotFoundPage } from './NotFoundPage';

interface ServiceDetailPageProps {
  onSelectServiceForBooking: (id: SelectableServiceId) => void;
}

export function ServiceDetailPage({
  onSelectServiceForBooking,
}: ServiceDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { language, localizePath, t } = useLanguage();

  const route = getServiceRouteBySlug(slug);
  if (!route) {
    return <NotFoundPage />;
  }

  const copy = route.copy[language];
  const whatsappUrl = `${CONTACT_CONSTANTS.whatsappBaseUrl}?text=${encodeURIComponent(
    copy.whatsappPrefill,
  )}`;

  const relatedRoutes = route.relatedSlugs
    .map((relSlug) => SERVICE_PAGE_ROUTES.find((item) => item.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleBookNow = () => {
    onSelectServiceForBooking(route.serviceId);
    navigate(localizePath('/#booking'));
  };

  return (
    <article className="pt-[84px] sm:pt-[108px] pb-16 sm:pb-24 bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Accessible Breadcrumb */}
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
            <li>
              <Link
                to={localizePath('/#services')}
                className="font-semibold hover:text-[#E11D2A] dark:hover:text-white transition-colors"
              >
                {t.seoPages.servicesLabel}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              /
            </li>
            <li
              aria-current="page"
              className="font-bold text-[#0B0C0E] dark:text-white"
            >
              {copy.shortTitle}
            </li>
          </ol>
        </nav>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-start">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white leading-[1.12]">
              {copy.h1}
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.intro}
            </p>

            {/* Primary Conversion CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBookNow}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] active:scale-[0.98] cursor-pointer"
              >
                {t.seoPages.bookServiceCta}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('click_whatsapp', {
                    location: `service_page_${route.slug}`,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-[#07140B] transition-opacity hover:opacity-95"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.seoPages.whatsappCta}</span>
              </a>

              <a
                href={CONTACT_CONSTANTS.phoneHref}
                onClick={() =>
                  trackEvent('click_call', {
                    location: `service_page_${route.slug}`,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white text-[#0B0C0E] hover:border-[#E11D2A] dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/12 px-5 text-sm font-bold transition-colors"
              >
                <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                <span dir="ltr" className="tabular-nums">
                  {t.brand.phoneDisplayIntl}
                </span>
              </a>
            </div>
          </div>

          {/* Service Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/12 bg-slate-900 aspect-[4/3] shadow-xl">
              <img
                src={route.image}
                alt={`${copy.h1} — ${t.brand.name}`}
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 font-semibold backdrop-blur-md">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
                  <span>{t.hero.statsPill.location}</span>
                </span>
                <span className="rounded-full bg-[#E11D2A]/90 px-3 py-1.5 font-bold">
                  {t.hero.statsPill.schedule}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* What's Included + Workshop Trust Card */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11141C] p-6 sm:p-8 text-start">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0C0E] dark:text-white">
              {t.seoPages.includedHeading}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {copy.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/12 text-[#E11D2A]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11141C] p-6 sm:p-8 text-start flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0B0C0E] dark:text-white">
                {t.seoPages.visitWorkshopHeading}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.seoPages.visitWorkshopNote}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <p className="font-bold text-[#0B0C0E] dark:text-white">
                  {t.brand.legalName}
                </p>
                <p>{t.brand.poBox}</p>
                <p dir="ltr" className="tabular-nums font-semibold text-start">
                  TRN: {CONTACT_CONSTANTS.trn}
                </p>
              </div>
            </div>

            <a
              href={CONTACT_CONSTANTS.googleMapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent('click_directions', {
                  location: `service_page_${route.slug}`,
                })
              }
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 text-[#0B0C0E] hover:border-[#E11D2A] dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/12 px-5 text-sm font-bold transition-colors"
            >
              <MapPinIcon className="h-4 w-4 text-[#E11D2A]" />
              <span>{t.location.directionsCta}</span>
            </a>
          </aside>
        </div>

        {/* Service FAQs */}
        <section className="mt-12 sm:mt-16 text-start">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0C0E] dark:text-white">
            {t.seoPages.faqHeading}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11141C] p-5 sm:p-6"
              >
                <h3 className="text-sm sm:text-base font-extrabold text-[#0B0C0E] dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Services (Internal SEO Cross-Linking) */}
        <section className="mt-12 sm:mt-16 text-start">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B0C0E] dark:text-white">
              {t.seoPages.relatedHeading}
            </h2>
            <Link
              to={localizePath('/')}
              className="text-xs sm:text-sm font-bold text-[#E11D2A] hover:underline underline-offset-4"
            >
              {t.seoPages.backToHomeCta}
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedRoutes.map((rel) => {
              const relCopy = rel.copy[language];
              return (
                <Link
                  key={rel.slug}
                  to={localizePath(rel.path)}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-[#E11D2A]/60 dark:border-white/10 dark:bg-[#11141C] dark:hover:border-[#E11D2A]/60"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E11D2A]">
                    {t.seoPages.servicesLabel}
                  </p>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#0B0C0E] dark:text-white group-hover:text-[#E11D2A] transition-colors">
                    {relCopy.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {relCopy.metaDescription}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </article>
  );
}
