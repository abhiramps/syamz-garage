import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_CONSTANTS } from '../data/services';
import { trackEvent } from '../utils/analytics';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { BrandLogo } from './BrandLogo';
import { MoonIcon, PhoneIcon, SunIcon, WhatsAppIcon } from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

export function CinematicHeader() {
  const { language, setLanguage, localizePath, isRTL, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { setLocked } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 28,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrolled = window.scrollY > 28;
    const onScroll = () => {
      const next = window.scrollY > 28;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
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
    { href: localizePath('/#the-standard'), label: t.nav.standard },
    { href: localizePath('/#services'), label: t.nav.services },
    { href: localizePath('/#transformations'), label: t.nav.transformations },
    { href: localizePath('/#location'), label: t.nav.location },
  ];

  const themeToggleLabel = isDark
    ? t.meta.themeSwitchToLight
    : t.meta.themeSwitchToDark;

  const headerSurfaceClass =
    scrolled || mobileOpen
      ? isDark
        ? 'bg-[#07080A]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.55)]'
        : 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_28px_rgba(15,23,42,0.08)]'
      : isDark
        ? 'bg-gradient-to-b from-[#07080A]/85 via-[#07080A]/45 to-transparent border-b border-transparent'
        : 'bg-gradient-to-b from-white/90 via-white/55 to-transparent border-b border-transparent';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-200 ${headerSurfaceClass}`}
    >
      <div className="mx-auto flex h-[64px] sm:h-[78px] max-w-7xl items-center justify-between gap-2 sm:gap-4 ps-[max(0.75rem,env(safe-area-inset-left))] pe-[max(0.75rem,env(safe-area-inset-right))] sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to={localizePath('/')}
          onClick={() => setMobileOpen(false)}
          className="min-w-0 shrink-0 rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
          aria-label={t.brand.name}
        >
          <BrandLogo
            theme={isDark ? 'dark' : 'light'}
            variant="horizontal"
            showArabicBadge={isRTL}
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="relative py-2 text-xs xl:text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300 transition-colors duration-200 hover:text-[#0B0C0E] dark:hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:scale-x-0 after:bg-[#E11D2A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Controls: Theme Toggle + Language Toggle + Phone + CTA + Hamburger */}
        <div className="flex items-center gap-1 min-[360px]:gap-1.5 sm:gap-2.5 shrink-0">
          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex h-10 w-10 min-[360px]:h-11 min-[360px]:w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100/90 text-slate-800 dark:border-white/15 dark:bg-black/55 dark:text-amber-300 backdrop-blur-md transition-all duration-200 hover:border-[#E11D2A] hover:text-[#E11D2A] dark:hover:border-[#E11D2A] dark:hover:text-white active:scale-95 cursor-pointer"
          >
            {isDark ? (
              <SunIcon className="h-[18px] w-[18px]" />
            ) : (
              <MoonIcon className="h-[18px] w-[18px]" />
            )}
          </button>

          {/* Compact 1-Tap Mobile Language Toggle (< sm) — preserves room on 320px-430px screens with >= 44px hit target */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            aria-label={t.meta.langSwitchLabel}
            className="inline-flex sm:hidden min-h-[40px] min-[360px]:min-h-[44px] min-w-[40px] min-[360px]:min-w-[44px] shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100/90 px-2.5 min-[360px]:px-3 text-[11px] min-[360px]:text-xs font-bold text-[#0B0C0E] dark:border-white/15 dark:bg-black/55 dark:text-white backdrop-blur-md transition-all duration-200 hover:border-[#E11D2A] active:scale-95 cursor-pointer"
            style={{
              fontFamily:
                language === 'en'
                  ? '"IBM Plex Sans Arabic", "Cairo", sans-serif'
                  : '"Plus Jakarta Sans", sans-serif',
            }}
          >
            {language === 'en' ? 'العربية' : 'EN'}
          </button>

          {/* Segmented Language Switcher (sm+) */}
          <div
            role="group"
            aria-label={t.meta.langSwitchLabel}
            className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-slate-100/90 dark:border-white/15 dark:bg-black/55 backdrop-blur-md p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] px-3 rounded-full text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#E11D2A] text-white shadow-[0_0_12px_rgba(225,29,42,0.45)]'
                  : 'text-slate-700 hover:text-[#0B0C0E] dark:text-slate-300 dark:hover:text-white'
              }`}
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              aria-pressed={language === 'ar'}
              className={`min-h-[36px] px-3 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                language === 'ar'
                  ? 'bg-[#E11D2A] text-white shadow-[0_0_12px_rgba(225,29,42,0.45)]'
                  : 'text-slate-700 hover:text-[#0B0C0E] dark:text-slate-300 dark:hover:text-white'
              }`}
              style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
            >
              العربية
            </button>
          </div>

          <a
            href={CONTACT_CONSTANTS.phoneHref}
            dir="ltr"
            onClick={() => trackEvent('click_call', { location: 'header' })}
            className="hidden xl:inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 text-slate-800 dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-200 px-3.5 text-xs font-semibold tabular-nums transition-colors hover:border-slate-300 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
            <span>{t.brand.phoneDisplayLocal}</span>
          </a>

          <Link
            to={localizePath('/#booking')}
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#E11D2A] px-5 text-xs sm:text-sm font-bold text-white crimson-glow transition-all duration-200 hover:bg-[#DC2626] active:scale-[0.98]"
          >
            {t.nav.bookService}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex lg:hidden h-10 w-10 min-[360px]:h-11 min-[360px]:w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100/90 text-slate-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 transition-colors hover:bg-slate-200 dark:hover:bg-white/15 active:scale-95 cursor-pointer"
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
          <>
            {/* Tap-outside backdrop scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-[calc(64px+env(safe-area-inset-top))] sm:top-[calc(78px+env(safe-area-inset-top))] bottom-0 z-40 lg:hidden bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              className="relative z-50 lg:hidden max-h-[calc(100dvh-64px-env(safe-area-inset-top))] sm:max-h-[calc(100dvh-78px-env(safe-area-inset-top))] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white/98 dark:border-white/10 dark:bg-[#090A0E]/98 backdrop-blur-xl shadow-2xl"
            >
              <div className="mx-auto max-w-7xl space-y-2 px-4 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-bold text-[#0B0C0E] dark:text-slate-100 transition-colors hover:bg-slate-100 dark:hover:bg-white/[0.06] active:bg-slate-200/80 dark:active:bg-white/10"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2A]" />
                  </Link>
                ))}

                {/* Labeled Theme Switch Row inside Mobile Drawer */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-100 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {isDark ? (
                      <SunIcon className="h-4 w-4 text-amber-400" />
                    ) : (
                      <MoonIcon className="h-4 w-4 text-[#E11D2A]" />
                    )}
                    <span>{themeToggleLabel}</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {isDark ? t.meta.darkModeLabel : t.meta.lightModeLabel}
                  </span>
                </button>

                <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-slate-200 dark:border-white/10">
                  <Link
                    to={localizePath('/#booking')}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#E11D2A] px-4 text-sm font-bold text-white crimson-glow"
                  >
                    {t.nav.bookService}
                  </Link>
                  <a
                    href={CONTACT_CONSTANTS.whatsappBaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => {
                      trackEvent('click_whatsapp', { location: 'header_drawer' });
                      setMobileOpen(false);
                    }}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.05] dark:text-white px-4 text-sm font-semibold"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#16A34A] dark:text-[#25D366]" />
                    <span>{t.nav.whatsappUs}</span>
                  </a>
                  <a
                    href={CONTACT_CONSTANTS.phoneHref}
                    dir="ltr"
                    onClick={() => {
                      trackEvent('click_call', { location: 'header_drawer' });
                      setMobileOpen(false);
                    }}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 px-4 text-sm font-semibold tabular-nums"
                  >
                    <PhoneIcon className="h-4 w-4 text-[#E11D2A]" />
                    <span>{t.brand.phoneDisplayIntl}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
