import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type TouchEvent } from 'react';
import {
  CONTACT_CONSTANTS,
  HERO_CAROUSEL_SLIDES,
} from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { trackEvent } from '../utils/analytics';
import {
  ArrowIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from './ServiceIcons';

interface ParallaxHeroProps {
  introDone: boolean;
}

const SLIDE_DURATION_MS = 5500;

export function ParallaxHero({ introDone }: ParallaxHeroProps) {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [enableParallax, setEnableParallax] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const sync = () => setEnableParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const slideCount = HERO_CAROUSEL_SLIDES.length;
  const currentSlide = HERO_CAROUSEL_SLIDES[activeSlide];
  const currentSlideCopy = t.hero.carousel.slides[currentSlide.id];

  // Avoid eager preloading of slides 2–4 so hero slide 1 gets full LCP bandwidth.

  // Auto-advance carousel once shutter preloader finishes
  useEffect(() => {
    if (!introDone || prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [introDone, prefersReducedMotion, isPaused, slideCount, activeSlide]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slideCount);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX.current;
    const dy = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    // Only treat as horizontal swipe if clearly horizontal (> 48px and dominates vertical movement)
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    const swipedForward = isRTL ? dx > 0 : dx < 0;
    if (swipedForward) {
      handleNextSlide();
    } else {
      handlePrevSlide();
    }
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.95], [1, 0.72]);
  const topLineX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', isRTL ? '2.5%' : '-2.5%'],
  );
  const bottomLineX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', isRTL ? '-2.5%' : '2.5%'],
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t.hero.carousel.regionLabel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F8F9FA] dark:bg-[#07080A] pt-[calc(64px+env(safe-area-inset-top))] sm:pt-[84px] text-[#0B0C0E] dark:text-white transition-colors duration-300"
    >
      {/* Full-Viewport 4-Slide Workshop Photography Carousel with Ken Burns & Parallax */}
      <motion.div
        style={
          enableParallax && !prefersReducedMotion
            ? { y: bgY, opacity: bgOpacity }
            : undefined
        }
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlideCopy.alt}
            width={1600}
            height={1067}
            fetchPriority={activeSlide === 0 ? 'high' : 'auto'}
            loading="eager"
            decoding={activeSlide === 0 ? 'sync' : 'async'}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.03 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: introDone ? 1.0 : 1.04 }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.85, ease: 'easeInOut' },
              scale: { duration: 6.2, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Light Mode: Tight localized alabaster scrim behind text only — stronger on mobile portrait for readability */}
        <div className="dark:hidden absolute inset-0 bg-gradient-to-b from-[#F8F9FA]/65 via-[#F8F9FA]/30 to-[#F8F9FA]/85 sm:from-[#F8F9FA]/40 sm:via-transparent sm:via-28% sm:to-[#F8F9FA]/72" />
        <div className="dark:hidden absolute inset-0 bg-gradient-to-r from-[#F8F9FA]/88 via-[#F8F9FA]/52 via-38% to-transparent rtl:bg-gradient-to-l" />

        {/* Dark Mode: Lightened obsidian edge scrim — slightly deeper on mobile portrait to protect white typography */}
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#07080A]/60 via-[#07080A]/25 to-[#07080A]/86 sm:from-[#07080A]/40 sm:via-transparent sm:via-40% sm:to-[#07080A]/78" />
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#07080A]/80 via-[#07080A]/36 via-44% to-transparent rtl:bg-gradient-to-l" />
      </motion.div>

      {/* Subtle diagonal crimson motorsport architectural slash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rtl:-scale-x-100"
      >
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <polygon points="0,0 130,0 0,130" fill="#E11D2A" fillOpacity="0.16" />
          <polygon points="150,0 168,0 0,168 0,150" fill="#E11D2A" fillOpacity="0.35" />
          <polygon points="1440,900 1240,900 1440,700" fill="#E11D2A" fillOpacity="0.12" />
        </svg>
      </div>

      {/* Main Kinetic Hero Content */}
      <motion.div
        style={
          enableParallax && !prefersReducedMotion
            ? { opacity: contentOpacity }
            : undefined
        }
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="max-w-4xl text-start">
          {/* Eyebrow telemetry pill */}
          <motion.div
            initial={introDone ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 12 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-300/90 bg-white/90 text-slate-800 dark:border-white/15 dark:bg-black/60 dark:text-slate-200 sm:backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.16em] shadow-xs dark:shadow-none"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E11D2A] shadow-[0_0_10px_#E11D2A]" />
            <span className="truncate">{t.hero.eyebrow}</span>
          </motion.div>

          {/* Oversized Kinetic Split Headline */}
          <h1 className="mt-4 sm:mt-6 font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
            <motion.span
              style={
                enableParallax && !prefersReducedMotion
                  ? { x: topLineX }
                  : undefined
              }
              initial={introDone ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 18 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[1.85rem] min-[375px]:text-[2.25rem] sm:text-6xl lg:text-[74px] leading-[1.08] rtl:leading-[1.22] drop-shadow-[0_1px_14px_rgba(248,249,250,0.9)] dark:drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
            >
              {t.hero.headlineTop}
            </motion.span>
            <motion.span
              style={
                enableParallax && !prefersReducedMotion
                  ? { x: bottomLineX }
                  : undefined
              }
              initial={introDone ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 sm:mt-2 block text-[1.85rem] min-[375px]:text-[2.25rem] sm:text-6xl lg:text-[74px] leading-[1.08] rtl:leading-[1.22] text-[#E11D2A] drop-shadow-[0_1px_12px_rgba(248,249,250,0.85)] dark:drop-shadow-none dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FF3B47] dark:via-[#E11D2A] dark:to-white dark:rtl:bg-gradient-to-l"
            >
              {t.hero.headlineBottom}
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            initial={introDone ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 14 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-3.5 sm:mt-6 max-w-2xl text-sm min-[375px]:text-[15px] sm:text-lg leading-relaxed text-slate-800 drop-shadow-[0_1px_10px_rgba(248,249,250,0.9)] dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] dark:text-slate-100/95 font-semibold dark:font-normal"
          >
            {t.hero.description}
          </motion.p>

          {/* Glowing Crimson Primary CTA + High-Contrast Secondary Actions */}
          <motion.div
            initial={introDone ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 14 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5"
          >
            <a
              href="#booking"
              className="group inline-flex min-h-[50px] sm:min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#E11D2A] px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-extrabold text-white crimson-glow transition-all duration-200 hover:bg-[#DC2626] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              <a
                href={CONTACT_CONSTANTS.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('click_whatsapp', { location: 'hero' })}
                className="inline-flex min-h-[48px] sm:min-h-[54px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/95 text-[#0B0C0E] shadow-sm dark:border-white/20 dark:bg-black/45 dark:text-white backdrop-blur-md px-3 sm:px-6 py-2.5 sm:py-3.5 text-xs min-[375px]:text-sm sm:text-base font-bold transition-all duration-200 hover:border-slate-400 hover:bg-white dark:hover:border-white/40 dark:hover:bg-white/10"
              >
                <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 text-[#16A34A] dark:text-[#25D366] shrink-0" />
                <span dir="ltr" className="tabular-nums truncate">
                  {t.brand.phoneDisplayIntl}
                </span>
              </a>

              <a
                href={CONTACT_CONSTANTS.phoneHref}
                onClick={() => trackEvent('click_call', { location: 'hero' })}
                className="inline-flex min-h-[48px] sm:min-h-[54px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/85 text-slate-800 dark:border-white/15 dark:bg-black/35 dark:text-slate-100 backdrop-blur-md px-3 sm:px-5 py-2.5 sm:py-3.5 text-xs min-[375px]:text-sm font-bold transition-colors hover:border-[#E11D2A] hover:text-[#0B0C0E] dark:hover:border-[#E11D2A]/60 dark:hover:text-white"
              >
                <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
                <span dir="ltr" className="tabular-nums truncate">
                  {t.brand.phoneDisplayLocal}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Carousel Telemetry Controls + Quick-Stats Pill + Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8">
        {/* Interactive Workshop Slide Indicator & Prev/Next Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 16 }}
          transition={{ duration: 0.65, delay: 0.46 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mb-3 sm:mb-4 flex items-center justify-between gap-2 sm:gap-3"
        >
          <div className="inline-flex min-w-0 items-center gap-2 sm:gap-3 rounded-full border border-slate-200/90 bg-white/92 px-3 py-1.5 sm:px-3.5 text-[11px] sm:text-xs font-semibold text-slate-800 shadow-sm sm:backdrop-blur-md dark:border-white/15 dark:bg-[#0D1016]/85 dark:text-slate-100 dark:shadow-lg">
            <span
              dir="ltr"
              className="shrink-0 tabular-nums font-extrabold text-[#E11D2A]"
            >
              0{activeSlide + 1}
              <span className="text-slate-400 dark:text-slate-500">
                /0{slideCount}
              </span>
            </span>
            <span className="h-3.5 w-px shrink-0 bg-slate-300 dark:bg-white/15" />
            <span className="truncate">{currentSlideCopy.label}</span>
          </div>

          <div className="inline-flex shrink-0 items-center gap-0.5 sm:gap-1.5 rounded-full border border-slate-200/90 bg-white/92 p-0.5 sm:p-1 shadow-sm sm:backdrop-blur-md dark:border-white/15 dark:bg-[#0D1016]/85 dark:shadow-lg">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label={t.hero.carousel.prevSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/80 hover:text-[#0B0C0E] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 rtl:-scale-x-100"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-1 px-1" role="tablist" aria-label={t.hero.carousel.regionLabel}>
              {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                const slideCopy = t.hero.carousel.slides[slide.id];
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${t.hero.carousel.goToSlidePrefix} ${idx + 1}: ${slideCopy.label}`}
                    onClick={() => setActiveSlide(idx)}
                    className="group inline-flex min-h-[44px] items-center justify-center px-1"
                  >
                    <span
                      className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-7 bg-slate-300 dark:bg-white/25'
                          : 'w-2 bg-slate-400/70 group-hover:bg-slate-600 dark:bg-white/30 dark:group-hover:bg-white/60'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          key={`${slide.id}-${isPaused ? 'paused' : 'running'}`}
                          initial={{ scaleX: 0 }}
                          animate={{
                            scaleX: prefersReducedMotion || isPaused ? 1 : 1,
                          }}
                          transition={{
                            duration:
                              prefersReducedMotion || isPaused
                                ? 0.2
                                : SLIDE_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                          className="absolute inset-0 origin-left rtl:origin-right rounded-full bg-[#E11D2A]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label={t.hero.carousel.nextSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/80 hover:text-[#0B0C0E] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 rtl:-scale-x-100"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:inline-flex sm:flex-wrap sm:items-center sm:gap-5 rounded-2xl sm:rounded-full border border-slate-200/90 bg-white/95 text-slate-800 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:border-white/15 dark:bg-[#0D1016]/88 dark:text-slate-100 dark:shadow-2xl sm:backdrop-blur-md px-3.5 py-2.5 sm:px-6 sm:py-3"
          >
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold min-w-0">
              <MapPinIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#E11D2A] shrink-0" />
              <span className="truncate">{t.hero.statsPill.location}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold min-w-0">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
              <span className="truncate">{t.hero.statsPill.facility}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold min-w-0">
              <ShieldCheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#E11D2A] shrink-0" />
              <span dir="ltr" className="tabular-nums truncate">
                {t.hero.statsPill.trn}
              </span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
              <ClockIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#E11D2A] shrink-0" />
              <span className="truncate">{t.hero.statsPill.schedule}</span>
            </div>
          </motion.div>

          {/* Animated Scroll-Down Telemetry Cue */}
          <a
            href="#the-standard"
            className="hidden lg:inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-slate-600 dark:text-slate-400 transition-colors hover:text-[#0B0C0E] dark:hover:text-white"
          >
            <span>{t.hero.scrollCue}</span>
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-slate-400 dark:border-white/25 p-1">
              <motion.span
                animate={{ y: [0, 11, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-1 rounded-full bg-[#E11D2A]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
