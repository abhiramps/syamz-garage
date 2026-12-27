import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PRIVACY_POLICY_PATH, SERVICE_PAGE_ROUTES } from '../data/seoRoutes';
import { CONTACT_CONSTANTS } from '../data/services';
import { getActiveSocialLinks, type SocialPlatformId } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { trackEvent } from '../utils/analytics';
import { useTheme } from '../theme/ThemeContext';
import { BrandLogo } from './BrandLogo';
import {
  ArrowIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './ServiceIcons';

interface CinematicLocationFooterProps {
  onReplayIntro: () => void;
}

function SocialPlatformIcon({ id }: { id: SocialPlatformId }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-4 w-4">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M16.6 5.8A4.2 4.2 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.2 7.2 0 0 0 4.2 1.3V7.3a4.2 4.2 0 0 1-3.1-1.5z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29.4 29.4 0 0 0 2 12a29.4 29.4 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29.4 29.4 0 0 0 22 12a29.4 29.4 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
        </svg>
      );
  }
}

export function CinematicLocationFooter({
  onReplayIntro,
}: CinematicLocationFooterProps) {
  const { language, localizePath, t, isRTL } = useLanguage();
  const { isDark } = useTheme();
  const socialLinks = getActiveSocialLinks();
  const currentYear = 2026;

  return (
    <div className="bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white border-t border-slate-200 dark:border-white/10 transition-colors duration-300">
      {/* 4-Pillar Strip ("Why SyamZ Garage®") */}
      <section className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-18 sm:pb-10 lg:px-8">
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.whyChoose.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B0C0E] dark:text-white">
            {t.whyChoose.heading}
          </h2>
          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {t.whyChoose.subheading}
          </p>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-3.5 sm:gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {t.whyChoose.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-white/10 dark:bg-[#0E1117] dark:shadow-none p-4 sm:p-5 text-start transition-colors hover:border-[#E11D2A]/55"
            >
              <span
                dir="ltr"
                className="inline-flex h-8 w-10 items-center justify-center rounded-lg border border-[#E11D2A]/30 bg-[#E11D2A]/10 dark:bg-[#E11D2A]/12 text-xs font-extrabold text-[#E11D2A] dark:text-[#FF4A56] tabular-nums"
              >
                {pillar.number}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#0B0C0E] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Architectural Location & Interactive Map Section */}
      <section
        id="location"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.location.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl font-extrabold text-[#0B0C0E] dark:text-white">
            {t.location.heading}
          </h2>
          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {t.location.subheading}
          </p>
        </div>

        <div className="mt-7 sm:mt-9 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 items-stretch">
          {/* Contact & Landmark Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/12 dark:bg-[#0F1219] dark:shadow-none p-4 sm:p-8 text-start">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E11D2A]/12 dark:bg-[#E11D2A]/15 text-[#E11D2A]">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-[#0B0C0E] dark:text-white">
                    {t.brand.addressLine1}
                  </p>
                  <p className="mt-1.5 inline-flex rounded-md border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 px-2.5 py-1 text-xs font-bold">
                    {t.brand.landmark}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {t.brand.poBox}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 dark:border-white/10 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] text-[#E11D2A]">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.location.scheduleLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-[#0B0C0E] dark:text-white">
                    {t.brand.scheduleSummary}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {t.brand.scheduleDetail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 dark:border-white/10 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] text-[#E11D2A]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.location.phoneLabel}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={CONTACT_CONSTANTS.phoneHref}
                      dir="ltr"
                      onClick={() => trackEvent('click_call', { location: 'location_card' })}
                      className="text-base font-extrabold text-[#0B0C0E] dark:text-white hover:text-[#E11D2A] tabular-nums"
                    >
                      {t.brand.phoneDisplayIntl}
                    </a>
                    <span className="text-slate-300 dark:text-slate-600">|</span>
                    <a
                      href={CONTACT_CONSTANTS.whatsappBaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackEvent('click_whatsapp', { location: 'location_card' })}
                      className="text-sm font-bold text-[#16A34A] dark:text-[#25D366] hover:underline"
                    >
                      {t.nav.whatsappUs}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 dark:border-white/10 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-white/[0.06] text-[#E11D2A]">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.location.emailLabel}
                  </p>
                  <a
                    href={CONTACT_CONSTANTS.emailHref}
                    dir="ltr"
                    onClick={() => trackEvent('click_email', { location: 'location_card' })}
                    className="mt-0.5 block truncate text-sm sm:text-base font-bold text-[#0B0C0E] dark:text-white hover:text-[#E11D2A]"
                  >
                    {t.brand.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={CONTACT_CONSTANTS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('click_directions', { location: 'location_card' })}
                className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#E11D2A] px-4 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#DC2626]"
              >
                <span>{t.location.directionsCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>

              <a
                href={`${CONTACT_CONSTANTS.whatsappBaseUrl}?text=${encodeURIComponent(
                  'Hello SyamZ Garage, please share your exact location pin in Industrial Area 11, Sharjah.',
                )}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'location_pin' })}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 text-[#0B0C0E] hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/12 px-4 text-xs sm:text-sm font-bold transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#16A34A] dark:text-[#25D366]" />
                <span>{t.location.whatsappLocationCta}</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Card */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/12 dark:bg-[#0F1219] dark:shadow-none p-2 sm:p-2.5 overflow-hidden min-h-[300px] sm:min-h-[430px]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-2 font-bold text-[#0B0C0E] dark:text-white">
                <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
                {t.location.mapOverlayBadge}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {t.location.mapLandmarkHint}
              </span>
            </div>

            <div className="relative flex-1 w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-[#10141D] min-h-[260px] sm:min-h-[375px]">
              <svg
                viewBox="0 0 800 500"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
              >
                <rect width="800" height="500" fill={isDark ? '#10141D' : '#EEF2F6'} />
                <g stroke={isDark ? '#1D2433' : '#CBD5E1'} strokeWidth="1.5">
                  <path d="M0 90H800M0 190H800M0 290H800M0 390H800" />
                  <path d="M120 0V500M260 0V500M420 0V500M580 0V500M710 0V500" />
                </g>
                <path d="M-40 360L840 150" stroke={isDark ? '#283144' : '#CBD5E1'} strokeWidth="22" />
                <rect
                  x="430"
                  y="245"
                  width="160"
                  height="64"
                  rx="10"
                  fill={isDark ? '#182030' : '#FFFFFF'}
                  stroke={isDark ? '#334155' : '#94A3B8'}
                  strokeWidth="1.5"
                />
                <text
                  x="510"
                  y="274"
                  textAnchor="middle"
                  fill={isDark ? '#94A3B8' : '#475569'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  INDUSTRIAL AREA
                </text>
                <text
                  x="510"
                  y="291"
                  textAnchor="middle"
                  fill={isDark ? '#CBD5E1' : '#0F172A'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  POLICE STATION
                </text>
                <circle cx="365" cy="215" r="34" fill="#E11D2A" fillOpacity="0.2" />
                <circle cx="365" cy="215" r="10" fill="#E11D2A" stroke="#FFFFFF" strokeWidth="3" />
              </svg>

              <iframe
                title={t.location.mapTitle}
                src={CONTACT_CONSTANTS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full w-full min-h-[260px] sm:min-h-[375px] border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Footer with Dual Legal Credentials & Replay Intro Trigger */}
      <footer className="mt-8 sm:mt-10 border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#050608] pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-10 transition-colors duration-300">
        <div className="h-[2px] w-full bg-gradient-to-r from-[#E11D2A] via-[#E11D2A]/40 to-transparent rtl:bg-gradient-to-l" />

        <div className="mx-auto max-w-7xl px-4 pt-10 sm:pt-14 pb-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand + Exact Dual Legal Entity + TRN Box */}
            <div className="lg:col-span-5 text-start">
              <BrandLogo
                theme={isDark ? 'dark' : 'light'}
                variant="horizontal"
                showArabicBadge={isRTL}
              />
              <p className="mt-4 max-w-md text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.footer.description}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8F9FA] dark:border-white/10 dark:bg-[#0E1118] p-4 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.footer.legalEntityLabel}
                </p>
                <p
                  dir="ltr"
                  className="text-xs sm:text-sm font-bold text-[#0B0C0E] dark:text-white text-start"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  {t.brand.legalNameDual.en}
                </p>
                <p
                  dir="rtl"
                  className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 text-start"
                  style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
                >
                  {t.brand.legalNameDual.ar}
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <ShieldCheckIcon className="h-4 w-4 text-[#E11D2A]" />
                    {t.footer.taxRegistrationLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="rounded bg-[#E11D2A]/12 border border-[#E11D2A]/30 px-2.5 py-0.5 text-xs font-extrabold tracking-wider text-[#B91C1C] dark:bg-[#E11D2A]/15 dark:border-[#E11D2A]/35 dark:text-white tabular-nums"
                  >
                    TRN: {CONTACT_CONSTANTS.trn}
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation & Workshop Divisions — 2-column compact row on mobile, individual columns on md+ */}
            <div className="grid grid-cols-2 gap-6 md:contents">
              {/* Navigation */}
              <div className="lg:col-span-2 text-start">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0B0C0E] dark:text-white">
                  {t.footer.quickLinksHeading}
                </h3>
                <ul className="mt-3 sm:mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  <li>
                    <Link to={localizePath('/#the-standard')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.standard}
                    </Link>
                  </li>
                  <li>
                    <Link to={localizePath('/#services')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.services}
                    </Link>
                  </li>
                  <li>
                    <Link to={localizePath('/#transformations')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.transformations}
                    </Link>
                  </li>
                  <li>
                    <Link to={localizePath('/#booking')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.bookService}
                    </Link>
                  </li>
                  <li>
                    <Link to={localizePath('/#faq')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.faq}
                    </Link>
                  </li>
                  <li>
                    <Link to={localizePath('/#location')} className="inline-flex min-h-[36px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors">
                      {t.nav.location}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Workshop Divisions — All Indexable Sharjah Service Pages */}
              <div className="lg:col-span-2 text-start">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0B0C0E] dark:text-white">
                  {t.footer.coreServicesHeading}
                </h3>
                <ul className="mt-3 sm:mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                  {SERVICE_PAGE_ROUTES.map((svcRoute) => (
                    <li key={svcRoute.slug}>
                      <Link
                        to={localizePath(svcRoute.path)}
                        className="inline-flex min-h-[34px] items-center hover:text-[#0B0C0E] dark:hover:text-white transition-colors"
                      >
                        {svcRoute.copy[language].shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact + Replay Shutter Intro Trigger */}
            <div className="lg:col-span-3 text-start">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0B0C0E] dark:text-white">
                {t.nav.location}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2A]" />
                  <div>
                    <p className="text-[#0B0C0E] dark:text-slate-200 font-medium">
                      {t.brand.addressLine1}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.brand.landmark}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.brand.poBox}
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-[#E11D2A]" />
                  <a
                    href={CONTACT_CONSTANTS.phoneHref}
                    dir="ltr"
                    onClick={() => trackEvent('click_call', { location: 'footer' })}
                    className="font-semibold text-[#0B0C0E] dark:text-slate-200 hover:text-[#E11D2A] dark:hover:text-white tabular-nums"
                  >
                    {t.brand.phoneDisplayIntl}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MailIcon className="h-4 w-4 shrink-0 text-[#E11D2A]" />
                  <a
                    href={CONTACT_CONSTANTS.emailHref}
                    dir="ltr"
                    onClick={() => trackEvent('click_email', { location: 'footer' })}
                    className="truncate font-medium text-[#0B0C0E] dark:text-slate-200 hover:text-[#E11D2A] dark:hover:text-white"
                  >
                    {t.brand.email}
                  </a>
                </li>
              </ul>

              {/* Official Social Media Links */}
              {socialLinks.length > 0 && (
                <div className="mt-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.footer.followUsHeading}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.brand.name} — ${social.label}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] hover:text-white dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#E11D2A] dark:hover:bg-[#E11D2A] dark:hover:text-white"
                      >
                        <SocialPlatformIcon id={social.id} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Subtle Replay Preloader Intro Trigger */}
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 bg-slate-50 text-slate-700 hover:border-[#E11D2A] hover:text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-[#E11D2A] dark:hover:text-white px-4 text-xs font-bold transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-3.5 w-3.5 text-[#E11D2A]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5" />
                </svg>
                <span>{t.preloader.replayButton}</span>
              </button>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {currentYear} {t.brand.name} — {t.brand.legalName}. {t.footer.rightsReserved}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link
                to={localizePath(PRIVACY_POLICY_PATH)}
                className="inline-flex min-h-[36px] items-center font-semibold text-slate-700 underline underline-offset-4 hover:text-[#E11D2A] dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                {t.footer.privacyNoticeLink}
              </Link>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                •
              </span>
              <p dir="ltr" className="tabular-nums text-slate-600 dark:text-slate-400">
                {t.brand.poBox} • TRN: {CONTACT_CONSTANTS.trn}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
