import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { FAQ_ITEMS, type FaqItemId } from '../data/faqs';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { trackEvent } from '../utils/analytics';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';

export function FaqSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<FaqItemId | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: FaqItemId) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white py-12 sm:py-24 border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Start Column: Heading + Direct Assistance Card */}
          <div className="lg:col-span-5 text-start">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{t.faq.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
              {t.faq.heading}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.faq.subheading}
            </p>

            {/* Quick Help Card */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white dark:border-white/12 dark:bg-[#11141C] p-5 sm:p-6 shadow-xs dark:shadow-none">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B0C0E] dark:text-white">
                {t.faq.ctaTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.faq.ctaSubtitle}
              </p>

              <div className="mt-4 flex flex-col min-[420px]:flex-row gap-2.5">
                <a
                  href={CONTACT_CONSTANTS.whatsappBaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('click_whatsapp', { location: 'faq' })}
                  className="inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-xs sm:text-sm font-extrabold text-[#07140B] transition-opacity hover:opacity-95"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.faq.ctaWhatsapp}</span>
                </a>
                <a
                  href={CONTACT_CONSTANTS.phoneHref}
                  onClick={() => trackEvent('click_call', { location: 'faq' })}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 text-[#0B0C0E] hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/12 px-4 text-xs sm:text-sm font-bold transition-colors"
                >
                  <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                  <span dir="ltr" className="tabular-nums truncate">
                    {t.brand.phoneDisplayIntl}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* End Column: Accessible Accordion */}
          <div className="lg:col-span-7 space-y-3 text-start">
            {FAQ_ITEMS.map((item) => {
              const copy = t.faq.items[item.id];
              const isOpen = openId === item.id;
              const buttonId = `faq-btn-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#E11D2A]/45 bg-white shadow-sm dark:border-[#E11D2A]/50 dark:bg-[#11141C]'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 dark:border-white/10 dark:bg-[#0E1118]/80 dark:hover:border-white/20'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0B0C0E] dark:text-white">
                        {copy.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-[#E11D2A] bg-[#E11D2A] text-white rotate-45'
                            : 'border-slate-300 bg-slate-50 text-slate-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300'
                        }`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 dark:border-white/10 px-5 pb-5 pt-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {copy.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
