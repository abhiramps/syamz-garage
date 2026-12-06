import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CONTACT_CONSTANTS, SHOWROOM_MEDIA } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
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

export function ParallaxHero({ introDone }: ParallaxHeroProps) {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const topLineX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', isRTL ? '7%' : '-7%'],
  );
  const bottomLineX = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', isRTL ? '-7%' : '7%'],
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F8F9FA] dark:bg-[#07080A] pt-[84px] text-[#0B0C0E] dark:text-white transition-colors duration-300"
    >
      {/* Full-Viewport Showroom Photography with 1.15 -> 1.0 Zoom-Out & Parallax */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <motion.img
          src={SHOWROOM_MEDIA.hero}
          alt="SyamZ Garage Motorsport Showroom — Sharjah Industrial Area 11"
          initial={{ scale: 1.15 }}
          animate={{ scale: introDone ? 1.0 : 1.15 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-center brightness-[1.08] contrast-[1.03] dark:brightness-100 dark:contrast-100"
        />

        {/* Light Mode: Crisp start-side alabaster readability scrim — leaves showroom & supercar vivid on end side */}
        <div className="dark:hidden absolute inset-0 bg-gradient-to-b from-[#F8F9FA]/55 via-transparent via-35% to-[#F8F9FA]/92" />
        <div className="dark:hidden absolute inset-0 bg-gradient-to-r from-[#F8F9FA]/96 via-[#F8F9FA]/82 via-42% to-transparent rtl:bg-gradient-to-l" />

        {/* Dark Mode: Localized Edge Scrim — keeps showroom & vehicle bright while protecting typography */}
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#07080A]/45 via-transparent to-[#07080A]/88" />
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#07080A]/80 via-[#07080A]/35 to-transparent rtl:bg-gradient-to-l" />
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
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="max-w-4xl text-start">
          {/* Eyebrow telemetry pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 18 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-slate-300/90 bg-white/85 text-slate-800 dark:border-white/15 dark:bg-black/50 dark:text-slate-200 backdrop-blur-md px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-[0.16em] shadow-xs dark:shadow-none"
          >
            <span className="h-2 w-2 rounded-full bg-[#E11D2A] shadow-[0_0_10px_#E11D2A]" />
            <span>{t.hero.eyebrow}</span>
          </motion.div>

          {/* Oversized Kinetic Split Headline */}
          <h1 className="mt-6 font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
            <motion.span
              style={{ x: topLineX }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 28 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="block text-4xl sm:text-6xl lg:text-[74px] leading-[1.06] rtl:leading-[1.2] dark:drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
            >
              {t.hero.headlineTop}
            </motion.span>
            <motion.span
              style={{ x: bottomLineX }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 32 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 sm:mt-2 block text-4xl sm:text-6xl lg:text-[74px] leading-[1.06] rtl:leading-[1.2] text-[#E11D2A] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FF3B47] dark:via-[#E11D2A] dark:to-white dark:rtl:bg-gradient-to-l"
            >
              {t.hero.headlineBottom}
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 22 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-200/90 font-medium dark:font-normal"
          >
            {t.hero.description}
          </motion.p>

          {/* Glowing Crimson Primary CTA + High-Contrast Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 22 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5"
          >
            <a
              href="#booking"
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#E11D2A] px-7 py-3.5 text-sm sm:text-base font-extrabold text-white crimson-glow transition-all duration-200 hover:bg-[#DC2626] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>

            <a
              href={CONTACT_CONSTANTS.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white/95 text-[#0B0C0E] shadow-sm dark:border-white/20 dark:bg-black/45 dark:text-white backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-bold transition-all duration-200 hover:border-slate-400 hover:bg-white dark:hover:border-white/40 dark:hover:bg-white/10"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#16A34A] dark:text-[#25D366] shrink-0" />
              <span dir="ltr" className="tabular-nums">
                {t.brand.phoneDisplayIntl}
              </span>
            </a>

            <a
              href={CONTACT_CONSTANTS.phoneHref}
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/85 text-slate-800 dark:border-white/15 dark:bg-black/35 dark:text-slate-100 backdrop-blur-md px-5 py-3.5 text-sm font-bold transition-colors hover:border-[#E11D2A] hover:text-[#0B0C0E] dark:hover:border-[#E11D2A]/60 dark:hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
              <span dir="ltr" className="tabular-nums">
                {t.brand.phoneDisplayLocal}
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Floating Glassmorphic Quick-Stats Pill + Scroll Cue */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="grid grid-cols-2 gap-2.5 sm:inline-flex sm:flex-wrap sm:items-center sm:gap-5 rounded-2xl sm:rounded-full border border-slate-200/90 bg-white/92 text-slate-800 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:border-white/15 dark:bg-[#0D1016]/75 dark:text-slate-100 dark:shadow-2xl backdrop-blur-xl px-4 py-3 sm:px-6 sm:py-3"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <MapPinIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
              <span className="truncate">{t.hero.statsPill.location}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
              <span className="truncate">{t.hero.statsPill.facility}</span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ShieldCheckIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
              <span dir="ltr" className="tabular-nums truncate">
                {t.hero.statsPill.trn}
              </span>
            </div>
            <span className="hidden sm:block h-4 w-px bg-slate-300 dark:bg-white/15" />
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <ClockIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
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
