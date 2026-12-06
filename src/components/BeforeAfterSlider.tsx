import { motion } from 'framer-motion';
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { SHOWROOM_MEDIA } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { ArrowIcon, CheckIcon } from './ServiceIcons';

interface BeforeAfterSliderProps {
  onBookDetailing: () => void;
}

export function BeforeAfterSlider({ onBookDetailing }: BeforeAfterSliderProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPct));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    }
  };

  return (
    <section
      id="transformations"
      className="relative overflow-hidden bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white py-18 sm:py-24 border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-24 start-1/2 -translate-x-1/2 h-[340px] w-[620px] rounded-full bg-[#E11D2A]/8 dark:bg-[#E11D2A]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Narrative & Presets Column */}
          <div className="lg:col-span-5 text-start">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{t.comparison.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
              {t.comparison.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.comparison.subheading}
            </p>

            {/* Key Detailing Highlights */}
            <ul className="mt-6 space-y-3">
              {t.comparison.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/12 dark:bg-[#E11D2A]/20 text-[#E11D2A]">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Quick Split Preset Buttons */}
            <div className="mt-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPosition(86)}
                className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition-all cursor-pointer ${
                  position > 70
                    ? 'bg-[#0B0C0E] text-white dark:bg-white dark:text-[#07080A]'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.comparison.presets.before}
              </button>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition-all cursor-pointer ${
                  position >= 30 && position <= 70
                    ? 'bg-[#0B0C0E] text-white dark:bg-white dark:text-[#07080A]'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.comparison.presets.split}
              </button>
              <button
                type="button"
                onClick={() => setPosition(14)}
                className={`min-h-[40px] rounded-full px-4 text-xs font-bold transition-all cursor-pointer ${
                  position < 30
                    ? 'bg-[#0B0C0E] text-white dark:bg-white dark:text-[#07080A]'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.comparison.presets.after}
              </button>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={onBookDetailing}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
              >
                <span>{t.comparison.bookDetailingCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Draggable Comparison Viewport */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] dark:border-white/12 dark:bg-[#0F1218] dark:shadow-[0_28px_80px_rgba(0,0,0,0.8)] p-2.5 sm:p-3">
              <div
                ref={containerRef}
                dir="ltr"
                role="slider"
                tabIndex={0}
                aria-label={t.comparison.heading}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black select-none touch-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
              >
                {/* Base Layer: AFTER (Mirror Ceramic Gloss) */}
                <img
                  src={SHOWROOM_MEDIA.compareAfter}
                  alt={`${t.comparison.afterLabel} — ${t.comparison.afterSublabel}`}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[1.28] contrast-[1.05]"
                />

                {/* Top Clipped Layer: BEFORE (Swirls & Oxidation) */}
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src={SHOWROOM_MEDIA.compareBefore}
                    alt={`${t.comparison.beforeLabel} — ${t.comparison.beforeSublabel}`}
                    draggable={false}
                    className="h-full w-full object-cover brightness-[1.16] contrast-[1.08]"
                  />
                </div>

                {/* Top Corner Labels */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-xl border border-white/15 bg-black/75 backdrop-blur-md px-3 py-1.5 text-left">
                  <p className="text-[10px] font-extrabold tracking-[0.18em] text-slate-300">
                    {t.comparison.beforeLabel}
                  </p>
                  <p className="text-[11px] font-semibold text-white">
                    {t.comparison.beforeSublabel}
                  </p>
                </div>

                <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-xl border border-[#E11D2A]/45 bg-black/75 backdrop-blur-md px-3 py-1.5 text-right">
                  <p className="text-[10px] font-extrabold tracking-[0.18em] text-[#FF5A65]">
                    {t.comparison.afterLabel}
                  </p>
                  <p className="text-[11px] font-semibold text-white">
                    {t.comparison.afterSublabel}
                  </p>
                </div>

                {/* Vertical Crimson Divider Rail & Tactile Handle */}
                <div
                  style={{ left: `${position}%` }}
                  className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
                >
                  <div className="h-full w-[2.5px] bg-[#E11D2A] shadow-[0_0_16px_rgba(225,29,42,0.95)]" />
                  <div
                    className={`absolute flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#0B0C0E]/90 text-white shadow-[0_0_24px_rgba(225,29,42,0.85)] transition-transform ${
                      dragging ? 'scale-110 bg-[#E11D2A]' : ''
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-5 w-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between px-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>{t.comparison.dragHint}</span>
                <span dir="ltr" className="tabular-nums text-slate-700 dark:text-slate-300">
                  {Math.round(position)}% / {Math.round(100 - position)}%
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
