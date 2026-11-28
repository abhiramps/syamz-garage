import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ArrowIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './ServiceIcons';

export function LocationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="location"
      className="relative bg-[#F8F9FA] py-16 sm:py-22 lg:py-26 text-[#0B0C0E] border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl text-start">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#E11D2A]">
            <span className="h-[2px] w-6 bg-[#E11D2A]" />
            <span>{t.location.eyebrow}</span>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B0C0E]">
            {t.location.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.location.subheading}
          </p>
        </div>

        {/* Split Card + Interactive Embedded Location Map */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Structured Address & Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm text-start">
            <div className="space-y-5">
              {/* Address & Landmark */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E11D2A]/10 text-[#E11D2A]">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-[#0B0C0E]">
                    {t.brand.addressLine1}
                  </p>
                  <p className="mt-1 inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                    {t.brand.landmark}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {t.brand.poBox}
                  </p>
                </div>
              </div>

              {/* Operating Schedule */}
              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B0C0E]">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.location.scheduleLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold text-[#0B0C0E]">
                    {t.brand.scheduleSummary}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {t.brand.scheduleDetail}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B0C0E]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.location.phoneLabel}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={CONTACT_CONSTANTS.phoneHref}
                      dir="ltr"
                      className="text-base font-extrabold text-[#0B0C0E] hover:text-[#E11D2A] tabular-nums"
                    >
                      {t.brand.phoneDisplayLocal}
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={CONTACT_CONSTANTS.whatsappBaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      dir="ltr"
                      className="text-sm font-bold text-slate-600 hover:text-[#E11D2A] tabular-nums"
                    >
                      {t.brand.phoneDisplayIntl}
                    </a>
                  </div>
                </div>
              </div>

              {/* Official Email */}
              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0B0C0E]">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {t.location.emailLabel}
                  </p>
                  <a
                    href={CONTACT_CONSTANTS.emailHref}
                    dir="ltr"
                    className="mt-0.5 block truncate text-sm sm:text-base font-bold text-[#0B0C0E] hover:text-[#E11D2A]"
                  >
                    {t.brand.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Directions & WhatsApp Location CTAs */}
            <div className="mt-7 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <a
                href={CONTACT_CONSTANTS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B0C0E] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-[#E11D2A]"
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
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B0C0E] transition-colors hover:bg-slate-100"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
                <span>{t.location.whatsappLocationCta}</span>
              </a>
            </div>
          </div>

          {/* Interactive Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 bg-[#0B0C0E] p-2 sm:p-2.5 shadow-sm overflow-hidden min-h-[360px] sm:min-h-[430px]">
            {/* Map Top Landmark Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-xs text-white">
              <div className="inline-flex items-center gap-2 font-bold">
                <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
                <span>{t.location.mapOverlayBadge}</span>
              </div>
              <span className="text-slate-300 font-medium">
                {t.location.mapLandmarkHint}
              </span>
            </div>

            <div className="relative flex-1 w-full overflow-hidden rounded-xl bg-[#11151E] min-h-[310px] sm:min-h-[375px]">
              {/* Instant vector architectural map backdrop (visible while live tiles stream in or offline) */}
              <svg
                viewBox="0 0 800 500"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
              >
                <rect width="800" height="500" fill="#10141D" />
                <g stroke="#1D2433" strokeWidth="1.5">
                  <path d="M0 90H800M0 190H800M0 290H800M0 390H800" />
                  <path d="M120 0V500M260 0V500M420 0V500M580 0V500M710 0V500" />
                </g>
                {/* Arterial corridor roads */}
                <path d="M-40 360L840 150" stroke="#283144" strokeWidth="22" />
                <path d="M-40 360L840 150" stroke="#3B4760" strokeWidth="2" strokeDasharray="10 10" />
                <path d="M310 -20L455 520" stroke="#232B3C" strokeWidth="16" />
                {/* Landmark block: Industrial Area Police Station */}
                <rect x="430" y="245" width="160" height="64" rx="10" fill="#182030" stroke="#334155" strokeWidth="1.5" />
                <text x="510" y="274" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  INDUSTRIAL AREA
                </text>
                <text x="510" y="291" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  POLICE STATION
                </text>
                {/* SyamZ Garage Pin opposite Police Station */}
                <circle cx="365" cy="215" r="34" fill="#E11D2A" fillOpacity="0.18" />
                <circle cx="365" cy="215" r="10" fill="#E11D2A" stroke="#FFFFFF" strokeWidth="3" />
                <rect x="235" y="146" width="170" height="44" rx="9" fill="#0B0C0E" stroke="#E11D2A" strokeWidth="1.8" />
                <text x="320" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
                  SyamZ Garage®
                </text>
                <text x="320" y="181" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">
                  Industrial Area 11, Sharjah
                </text>
              </svg>

              <iframe
                title={t.location.mapTitle}
                src={CONTACT_CONSTANTS.googleMapsEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full w-full min-h-[310px] sm:min-h-[375px] border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
