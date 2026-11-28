import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

export function CinematicHeader() {
  const { language, setLanguage, isRTL, t } = useLanguage();
  const { setLocked } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      setLocked(false);
      return;
    }
    setLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setLocked(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen, setLocked]);

  const navLinks = [
    { href: '#the-standard', label: t.nav.standard },
    { href: '#services', label: t.nav.services },
    { href: '#transformations', label: t.nav.transformations },
    { href: '#location', label: t.nav.location },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#07080A]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
          : 'bg-gradient-to-b from-[#07080A]/85 via-[#07080A]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] sm:h-[82px] max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
          aria-label={t.brand.name}
        >
          <BrandLogo theme="dark" variant="horizontal" showArabicBadge={isRTL} />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-xs xl:text-sm font-semibold tracking-wide text-slate-300 transition-colors duration-200 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:scale-x-0 after:bg-[#E11D2A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls: Language Toggle + Phone + Glowing Crimson CTA + Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.meta.langSwitchLabel}
            className="inline-flex items-center rounded-full border border-white/15 bg-black/55 backdrop-blur-md p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[32px] sm:min-h-[36px] px-2 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#E11D2A] text-white shadow-[0_0_12px_rgba(225,29,42,0.55)]'
                  : 'text-slate-300 hover:text-white'
              }`}
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              aria-pressed={language === 'ar'}
              className={`min-h-[32px] sm:min-h-[36px] px-2 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer ${
                language === 'ar'
                  ? 'bg-[#E11D2A] text-white shadow-[0_0_12px_rgba(225,29,42,0.55)]'
                  : 'text-slate-300 hover:text-white'
              }`}
              style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
            >
              العربية
            </button>
          </div>

          <a
            href={CONTACT_CONSTANTS.phoneHref}
            dir="ltr"
            className="hidden xl:inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 text-xs font-semibold text-slate-200 tabular-nums transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
            <span>{t.brand.phoneDisplayLocal}</span>
          </a>

          <a
            href="#booking"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#E11D2A] px-5 text-xs sm:text-sm font-bold text-white crimson-glow transition-all duration-200 hover:bg-[#DC2626] active:scale-[0.98]"
          >
            {t.nav.bookService}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-100 transition-colors hover:bg-white/15 cursor-pointer"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h11" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#090A0E]/98 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-bold text-slate-100 transition-colors hover:bg-white/[0.06]"
                >
                  <span>{item.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2A]" />
                </a>
              ))}

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-white/10">
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#E11D2A] px-4 text-sm font-bold text-white crimson-glow"
                >
                  {t.nav.bookService}
                </a>
                <a
                  href={CONTACT_CONSTANTS.whatsappBaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 text-sm font-semibold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>{t.nav.whatsappUs}</span>
                </a>
                <a
                  href={CONTACT_CONSTANTS.phoneHref}
                  dir="ltr"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 text-sm font-semibold text-slate-200 tabular-nums"
                >
                  <PhoneIcon className="h-4 w-4 text-[#E11D2A]" />
                  <span>{t.brand.phoneDisplayIntl}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
