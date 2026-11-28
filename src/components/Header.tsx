import { useEffect, useState } from 'react';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';

export function Header() {
  const { language, setLanguage, isRTL, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#why-syamz', label: t.nav.whySyamz },
    { href: '#location', label: t.nav.location },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0C0E]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)] border-b border-white/10'
          : 'bg-[#0B0C0E] border-b border-white/[0.07]'
      }`}
    >
      {/* Top 2px signature crimson motorsport accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#E11D2A] via-[#E11D2A]/75 to-transparent rtl:bg-gradient-to-l" />

      <div className="mx-auto flex h-[72px] sm:h-[80px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="group shrink-0 rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
          aria-label={t.brand.name}
        >
          <BrandLogo theme="dark" variant="horizontal" showArabicBadge={isRTL} />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm font-semibold text-slate-300 transition-colors duration-200 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:scale-x-0 after:bg-[#E11D2A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language Switcher + Phone + Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Segmented EN | العربية Switcher — always accessible on mobile & desktop */}
          <div
            role="group"
            aria-label={t.meta.langSwitchLabel}
            className="inline-flex items-center rounded-full border border-white/15 bg-[#151821] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[32px] sm:min-h-[36px] px-2 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#E11D2A] text-white shadow-sm'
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
                  ? 'bg-[#E11D2A] text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
              style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
            >
              العربية
            </button>
          </div>

          {/* Quick Phone Chip (XL screens) */}
          <a
            href={CONTACT_CONSTANTS.phoneHref}
            dir="ltr"
            className="hidden xl:inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 text-xs font-semibold text-slate-200 tabular-nums transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[#E11D2A]" />
            <span>{t.brand.phoneDisplayLocal}</span>
          </a>

          {/* Primary Book Service CTA (Tablet & Desktop) */}
          <a
            href="#booking"
            className="hidden md:inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#E11D2A] px-4 lg:px-5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#DC2626] active:scale-[0.98]"
          >
            {t.nav.bookService}
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex lg:hidden h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/10 cursor-pointer"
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

      {/* Smooth Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[460px] opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'
        } bg-[#0E1015]`}
      >
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <span>{item.label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2A]" />
            </a>
          ))}

          <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-white/10">
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#E11D2A] px-4 text-sm font-bold text-white transition-colors hover:bg-[#DC2626]"
            >
              {t.nav.bookService}
            </a>
            <a
              href={CONTACT_CONSTANTS.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{t.nav.whatsappUs}</span>
            </a>
            <a
              href={CONTACT_CONSTANTS.phoneHref}
              dir="ltr"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 tabular-nums transition-colors hover:bg-white/10"
            >
              <PhoneIcon className="h-4 w-4 text-[#E11D2A]" />
              <span>{t.brand.phoneDisplayIntl}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
