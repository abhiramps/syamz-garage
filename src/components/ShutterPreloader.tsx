import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { BrandLogo } from './BrandLogo';
import { useSmoothScroll } from './SmoothScrollProvider';

interface ShutterPreloaderProps {
  active: boolean;
  onComplete: () => void;
}

const GUIDE_RAIL_BOLTS = [10, 26, 42, 58, 74, 90] as const;
const BOTTOM_BAR_RIVETS = [6, 18, 30, 70, 82, 94] as const;

export function ShutterPreloader({ active, onComplete }: ShutterPreloaderProps) {
  const { isRTL, t } = useLanguage();
  const { isDark } = useTheme();
  const { setLocked } = useSmoothScroll();
  const [progress, setProgress] = useState(0);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    if (!active) {
      setLocked(false);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    setLocked(true);

    let rafId = 0;
    let finishTimer: number | undefined;
    let initialized = false;
    const durationMs = 1080;
    const start = performance.now();

    const tick = (now: number) => {
      if (!initialized) {
        initialized = true;
        setSkipped(false);
      }
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        // Brief pause after lock unlatches before motor engages upward roll
        finishTimer = window.setTimeout(() => {
          onComplete();
        }, 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (finishTimer !== undefined) window.clearTimeout(finishTimer);
      setLocked(false);
    };
  }, [active, onComplete, setLocked]);

  const handleSkip = () => {
    setSkipped(true);
    setProgress(100);
    setLocked(false);
    onComplete();
  };

  const isUnlocked = progress >= 94;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="syamz-shutter-preloader"
          role="dialog"
          aria-modal="true"
          aria-label={t.preloader.telemetryLabel}
          exit={{
            pointerEvents: 'none',
            transition: { duration: skipped ? 0.26 : 0.98 },
          }}
          className="fixed inset-0 z-[100] overflow-hidden select-none"
        >
          {/* Ambient interior shadow that clears as showroom light spills under the rising shutter */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.55 }}
            exit={{
              opacity: 0,
              transition: {
                duration: skipped ? 0.2 : 0.78,
                ease: 'easeOut',
              },
            }}
            className="pointer-events-none absolute inset-0 z-0 bg-black"
          />

          {/* =====================================================================
              OVERHEAD STEEL ROLLER DRUM HOUSING (PELMET BOX) — Stationary at z-30
              Swallows the interlocking slats into its bottom slot, then retracts
             ===================================================================== */}
          <motion.div
            initial={{ y: '0%' }}
            exit={
              skipped
                ? { y: '-120%', transition: { duration: 0.24, ease: [0.4, 0, 1, 1] } }
                : {
                    y: ['0%', '0%', '-120%'],
                    transition: {
                      duration: 0.96,
                      times: [0, 0.8, 1],
                      ease: [0.4, 0, 1, 1],
                    },
                  }
            }
            className={`relative z-30 flex min-h-14 sm:min-h-16 w-full items-center justify-between border-b pt-[env(safe-area-inset-top)] ps-[max(0.75rem,env(safe-area-inset-left))] pe-[max(0.75rem,env(safe-area-inset-right))] sm:px-6 ${
              isDark
                ? 'border-black bg-gradient-to-b from-[#252C38] via-[#151922] to-[#0A0C11] text-white shadow-[0_10px_28px_rgba(0,0,0,0.85)]'
                : 'border-slate-500 bg-gradient-to-b from-[#F8FAFC] via-[#DCE4EE] to-[#B8C4D4] text-[#0B0C0E] shadow-[0_10px_24px_rgba(15,23,42,0.28)]'
            }`}
          >
            {/* Left & Right Drum End-Plate Gusset Rivets */}
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex items-center gap-1.5 me-3 opacity-60"
            >
              <span className="h-2 w-2 rounded-full border border-black/40 bg-slate-400 dark:bg-slate-600 shadow-inner" />
              <span className="h-2 w-2 rounded-full border border-black/40 bg-slate-400 dark:bg-slate-600 shadow-inner" />
            </span>

            {/* Motor Drive Indicator Beacon + Location Stencil */}
            <div className="inline-flex min-w-0 flex-1 items-center gap-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-300">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-200 ${
                  isUnlocked
                    ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.9)]'
                    : 'bg-[#E11D2A] shadow-[0_0_10px_rgba(225,29,42,0.85)] animate-pulse'
                }`}
              />
              <span className="truncate">{t.preloader.bayTag}</span>
            </div>

            {/* Skip Button (>= 44px touch target per ergonomics rules) */}
            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[44px] shrink-0 rounded-full border border-slate-400/80 bg-white/90 text-[#0B0C0E] dark:border-white/20 dark:bg-black/55 dark:text-slate-100 px-4 text-xs font-bold uppercase tracking-wider shadow-sm transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] hover:text-white cursor-pointer"
            >
              {t.preloader.skipButton}
            </button>

            {/* Dark Recessed Drum Intake Throat Shadow where slats roll inside */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-3.5 h-3.5 bg-gradient-to-b from-black/75 via-black/35 to-transparent"
            />
          </motion.div>

          {/* =====================================================================
              LEFT & RIGHT VERTICAL STEEL U-CHANNEL GUIDE RAILS — Stationary z-20
             ===================================================================== */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{
              opacity: [1, 1, 0],
              transition: {
                duration: skipped ? 0.24 : 0.96,
                times: [0, 0.8, 1],
              },
            }}
            className="pointer-events-none absolute inset-x-0 top-14 sm:top-16 bottom-0 z-20 flex justify-between"
          >
            {/* Start-Side Steel Guide Channel */}
            <div
              className={`relative h-full w-3 sm:w-5 border-e ${
                isDark
                  ? 'border-black/90 bg-gradient-to-r from-[#232A36] via-[#141820] to-[#080A0E] shadow-[6px_0_16px_rgba(0,0,0,0.7)]'
                  : 'border-slate-500/80 bg-gradient-to-r from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] shadow-[6px_0_14px_rgba(15,23,42,0.22)]'
              }`}
            >
              {GUIDE_RAIL_BOLTS.map((topPct) => (
                <span
                  key={topPct}
                  style={{ top: `${topPct}%` }}
                  className="absolute left-1/2 -translate-x-1/2 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full border border-black/45 bg-slate-300 dark:bg-slate-600 shadow-inner"
                />
              ))}
            </div>

            {/* End-Side Steel Guide Channel */}
            <div
              className={`relative h-full w-3 sm:w-5 border-s ${
                isDark
                  ? 'border-black/90 bg-gradient-to-l from-[#232A36] via-[#141820] to-[#080A0E] shadow-[-6px_0_16px_rgba(0,0,0,0.7)]'
                  : 'border-slate-500/80 bg-gradient-to-l from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] shadow-[-6px_0_14px_rgba(15,23,42,0.22)]'
              }`}
            >
              {GUIDE_RAIL_BOLTS.map((topPct) => (
                <span
                  key={topPct}
                  style={{ top: `${topPct}%` }}
                  className="absolute left-1/2 -translate-x-1/2 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full border border-black/45 bg-slate-300 dark:bg-slate-600 shadow-inner"
                />
              ))}
            </div>
          </motion.div>

          {/* =====================================================================
              INTERLOCKING CORRUGATED METAL SHUTTER CURTAIN — Rolls Up at z-10
              Includes mechanical chain slack jolt -> smooth motorized roll-up
             ===================================================================== */}
          <motion.div
            initial={{ y: '0%' }}
            exit={
              skipped
                ? {
                    y: '-105%',
                    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
                  }
                : {
                    y: ['0%', '-2.4%', '-1.4%', '-104%'],
                    transition: {
                      duration: 0.92,
                      times: [0, 0.13, 0.21, 1],
                      ease: [0.62, 0, 0.32, 1],
                    },
                  }
            }
            className={`absolute inset-x-0 top-14 sm:top-16 bottom-0 z-10 flex flex-col justify-between ${
              isDark
                ? 'shutter-ribbed text-white shadow-[0_28px_56px_rgba(0,0,0,0.92)]'
                : 'shutter-ribbed-light text-[#0B0C0E] shadow-[0_26px_48px_rgba(15,23,42,0.42)]'
            }`}
          >
            {/* Upper Micro-Perforated Vision Slat Strip (authentic commercial shop shutter detail) */}
            <div
              aria-hidden="true"
              className="mx-3 sm:mx-5 mt-3 sm:mt-[44px] h-10 sm:h-[88px] border-y border-black/40 dark:border-black/70 relative overflow-hidden opacity-75"
            >
              <div
                className={`absolute inset-0 ${
                  isDark ? 'shutter-vision-holes' : 'shutter-vision-holes-light'
                }`}
              />
              {/* Subtle warm showroom light glimmering behind the perforated security holes */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E11D2A]/12 to-transparent" />
            </div>

            {/* Center Bolted Workshop Sign Plate mounted onto the metal slats */}
            <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-5 sm:px-6 my-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`relative w-full rounded-2xl border px-4 py-5 sm:px-9 sm:py-7 ${
                  isDark
                    ? 'border-white/15 bg-[#0B0E14]/92 shadow-[0_18px_40px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]'
                    : 'border-slate-400/90 bg-white/94 shadow-[0_16px_36px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.9)]'
                }`}
              >
                {/* 4 Corner Mounting Hex Rivets bolting the sign plate to the shutter */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 start-3 h-2 w-2 rounded-full border border-black/40 bg-slate-300 dark:bg-slate-600"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 end-3 h-2 w-2 rounded-full border border-black/40 bg-slate-300 dark:bg-slate-600"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 start-3 h-2 w-2 rounded-full border border-black/40 bg-slate-300 dark:bg-slate-600"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 end-3 h-2 w-2 rounded-full border border-black/40 bg-slate-300 dark:bg-slate-600"
                />

                <div className="flex flex-col items-center">
                  <BrandLogo
                    theme={isDark ? 'dark' : 'light'}
                    variant="bilingual"
                    className="w-[180px] min-[375px]:w-[215px] sm:w-[280px] h-auto"
                  />
                  {isRTL && (
                    <p className="mt-2 text-xs font-bold tracking-wide text-slate-600 dark:text-slate-300">
                      {t.brand.name} • {t.brand.tagline}
                    </p>
                  )}
                </div>

                {/* Shutter Motor Drive & Unlatch Progress Bar */}
                <div className="mt-6 w-full">
                  <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold tracking-widest text-slate-600 dark:text-slate-400">
                    <span>
                      {isUnlocked
                        ? t.preloader.openingStatus
                        : t.preloader.telemetryLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="font-extrabold text-[#0B0C0E] dark:text-white tabular-nums text-xs"
                    >
                      {String(progress).padStart(3, '0')}%
                    </span>
                  </div>

                  {/* Speed Track */}
                  <div className="relative h-2.5 w-full rounded-full border border-slate-300 bg-slate-200/90 dark:border-white/10 dark:bg-black/75 overflow-visible">
                    <div
                      style={{ width: `${progress}%` }}
                      className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-[#E11D2A]/35 via-[#E11D2A] to-[#FF5B66] rtl:bg-gradient-to-l shadow-[0_0_18px_rgba(225,29,42,0.6)]"
                    />

                    {/* Speeding Car Silhouette Marker */}
                    <div
                      style={
                        isRTL
                          ? { right: `calc(${progress}% - 22px)` }
                          : { left: `calc(${progress}% - 22px)` }
                      }
                      className="absolute -top-5 pointer-events-none"
                    >
                      <svg
                        viewBox="0 0 64 24"
                        fill="none"
                        className="h-6 w-12 rtl:-scale-x-100 drop-shadow-[0_0_8px_rgba(225,29,42,0.75)]"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="14"
                          x2="16"
                          y2="14"
                          stroke="#E11D2A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                        <line
                          x1="4"
                          y1="18"
                          x2="14"
                          y2="18"
                          stroke="#FF5B66"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          opacity="0.65"
                        />
                        <path
                          d="M16 17L22 10.5C24.5 8 28.5 7 33 7H42C45 7 47.5 8.5 50 11L58 13.5C60 14 61 15.2 61 17H16Z"
                          fill={isDark ? '#FFFFFF' : '#0B0C0E'}
                        />
                        <path
                          d="M27 10.5H41L45.5 13H24.5L27 10.5Z"
                          fill={isDark ? '#090A0D' : '#F8FAFC'}
                        />
                        <rect
                          x="15.5"
                          y="13.5"
                          width="4"
                          height="2"
                          rx="1"
                          fill="#E11D2A"
                        />
                        <circle
                          cx="26"
                          cy="18"
                          r="3"
                          fill={isDark ? '#090A0D' : '#FFFFFF'}
                          stroke="#E11D2A"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx="50"
                          cy="18"
                          r="3"
                          fill={isDark ? '#090A0D' : '#FFFFFF'}
                          stroke="#E11D2A"
                          strokeWidth="1.4"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* =================================================================
                AUTHENTIC SHOP SHUTTER BOTTOM LOCK ASSEMBLY, T-BAR & RUBBER SEAL
               ================================================================= */}
            <div aria-hidden="true" className="relative z-10 w-full">
              {/* Horizontal Dual Steel Shoot-Bolt Lock Assembly (retracts inward on unlock!) */}
              <div className="relative mx-3 sm:mx-5 mb-2 flex items-center justify-center">
                {/* Left Locking Rod */}
                <motion.div
                  animate={{
                    scaleX: isUnlocked ? 0.72 : 1,
                    x: isUnlocked ? '12%' : '0%',
                  }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className={`h-2 flex-1 origin-right rounded-s-sm border-y ${
                    isDark
                      ? 'border-black/80 bg-gradient-to-b from-[#3A4354] via-[#202632] to-[#0F131A]'
                      : 'border-slate-500/80 bg-gradient-to-b from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8]'
                  }`}
                />

                {/* Center Brass/Steel Cylinder Lock Housing */}
                <div
                  className={`relative z-10 mx-1 flex h-8 w-20 sm:w-24 items-center justify-center gap-2 rounded-md border shadow-md ${
                    isDark
                      ? 'border-white/20 bg-gradient-to-b from-[#2E3646] to-[#131720]'
                      : 'border-slate-500 bg-gradient-to-b from-[#FFFFFF] to-[#CBD5E1]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                  {/* Rotating Key Cylinder */}
                  <motion.div
                    animate={{ rotate: isUnlocked ? 90 : 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      isUnlocked
                        ? 'border-emerald-500/80 bg-emerald-500/15'
                        : 'border-[#E11D2A]/80 bg-black/30 dark:bg-black/60'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-[2px] rounded-full ${
                        isUnlocked ? 'bg-emerald-400' : 'bg-[#E11D2A]'
                      }`}
                    />
                  </motion.div>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
                </div>

                {/* Right Locking Rod */}
                <motion.div
                  animate={{
                    scaleX: isUnlocked ? 0.72 : 1,
                    x: isUnlocked ? '-12%' : '0%',
                  }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className={`h-2 flex-1 origin-left rounded-e-sm border-y ${
                    isDark
                      ? 'border-black/80 bg-gradient-to-b from-[#3A4354] via-[#202632] to-[#0F131A]'
                      : 'border-slate-500/80 bg-gradient-to-b from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8]'
                  }`}
                />
              </div>

              {/* Heavy Extruded Steel Bottom T-Bar with Recessed Lift Handle & Rivets */}
              <div
                className={`relative flex h-11 sm:h-12 w-full items-center justify-center border-t-2 ${
                  isDark
                    ? 'border-[#3B4456] bg-gradient-to-b from-[#2A313F] via-[#181D27] to-[#0D1017]'
                    : 'border-white bg-gradient-to-b from-[#E2E8F0] via-[#C2CEDD] to-[#94A3B8]'
                }`}
              >
                {/* Carriage Bolt Heads along the heavy bottom bar */}
                {BOTTOM_BAR_RIVETS.map((leftPct) => (
                  <span
                    key={leftPct}
                    style={{ left: `${leftPct}%` }}
                    className="absolute top-1/2 -translate-y-1/2 h-2 w-2 rounded-full border border-black/45 bg-slate-300 dark:bg-slate-500 shadow-inner"
                  />
                ))}

                {/* Center Recessed Manual Pull-Handle Pocket */}
                <div
                  className={`flex h-6 w-28 sm:w-36 items-center justify-center rounded-full border px-3 shadow-inner ${
                    isDark
                      ? 'border-white/15 bg-[#07090D]'
                      : 'border-slate-500/80 bg-slate-700/85'
                  }`}
                >
                  <div className="h-1.5 w-16 sm:w-20 rounded-full bg-gradient-to-b from-slate-300 to-slate-500 dark:from-slate-500 dark:to-slate-700" />
                </div>

                {/* Crimson Workshop Safety Trim Line */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#E11D2A] via-[#FF3B47] to-[#E11D2A]" />
              </div>

              {/* Bottom Black EPDM Rubber Floor Weatherstrip Gasket */}
              <div className="min-h-[0.625rem] pb-[env(safe-area-inset-bottom)] w-full bg-gradient-to-b from-[#0A0B0E] to-[#020304] border-t border-black" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
