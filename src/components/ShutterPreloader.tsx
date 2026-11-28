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

export function ShutterPreloader({ active, onComplete }: ShutterPreloaderProps) {
  const { isRTL, t } = useLanguage();
  const { isDark } = useTheme();
  const { setLocked } = useSmoothScroll();
  const [progress, setProgress] = useState(0);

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
    const durationMs = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 3.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          onComplete();
        }, 180);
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
    setProgress(100);
    setLocked(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="syamz-shutter-preloader"
          role="dialog"
          aria-modal="true"
          aria-label={t.preloader.telemetryLabel}
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.72,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden select-none ${
            isDark
              ? 'shutter-ribbed text-white'
              : 'shutter-ribbed-light text-[#0B0C0E]'
          }`}
        >
          {/* Top metallic header & immediate Skip trigger */}
          <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-[#E11D2A] animate-pulse" />
              <span className="truncate max-w-[230px] sm:max-w-none">{t.preloader.bayTag}</span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="min-h-[38px] rounded-full border border-slate-300 bg-white/80 text-slate-800 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200 px-4 text-xs font-bold uppercase tracking-wider transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] hover:text-white cursor-pointer"
            >
              {t.preloader.skipButton}
            </button>
          </div>

          {/* Centerpiece: Brand Emblem + Speeding Car Telemetry Track */}
          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center"
            >
              <BrandLogo
                theme={isDark ? 'dark' : 'light'}
                variant="bilingual"
                className="w-[240px] sm:w-[300px] h-auto"
              />
              {isRTL && (
                <p className="mt-2 text-xs font-bold tracking-wide text-slate-600 dark:text-slate-300">
                  {t.brand.name} • {t.brand.tagline}
                </p>
              )}
            </motion.div>

            {/* Telemetry Bar Container */}
            <div className="mt-8 w-full">
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-bold tracking-widest text-slate-500 dark:text-slate-400">
                <span>
                  {progress >= 98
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
              <div className="relative h-2.5 w-full rounded-full border border-slate-300 bg-slate-200/90 dark:border-white/10 dark:bg-black/70 overflow-visible">
                {/* Crimson Light Trail */}
                <div
                  style={{ width: `${progress}%` }}
                  className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-[#E11D2A]/30 via-[#E11D2A] to-[#FF5B66] rtl:bg-gradient-to-l shadow-[0_0_20px_rgba(225,29,42,0.65)]"
                />

                {/* Speeding Car Silhouette Marker gliding 0% -> 100% */}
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
                    <rect x="15.5" y="13.5" width="4" height="2" rx="1" fill="#E11D2A" />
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
          </div>

          {/* Bottom Industrial Shutter Handle & Crimson Seal Bar */}
          <div className="relative z-10 w-full">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3 opacity-65">
              <span className="h-[2px] w-10 rounded-full bg-slate-400 dark:bg-slate-600" />
              <div className="h-2.5 w-24 rounded-full border border-slate-300 bg-gradient-to-b from-slate-200 to-slate-300 dark:border-white/15 dark:from-slate-700 dark:to-slate-900 shadow-inner" />
              <span className="h-[2px] w-10 rounded-full bg-slate-400 dark:bg-slate-600" />
            </div>
            <div className="h-1.5 w-full bg-gradient-to-r from-[#E11D2A] via-[#FF3B47] to-[#E11D2A] shadow-[0_0_24px_rgba(225,29,42,0.65)]" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
