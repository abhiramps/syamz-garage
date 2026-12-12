import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { STORY_SEQUENCE } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrimaryServiceId } from '../i18n/types';
import { ArrowIcon, CheckIcon, PrimaryServiceIcon } from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

interface StandardStorySectionProps {
  onSelectDivision: (id: PrimaryServiceId) => void;
}

function DesktopStoryTrack({ onSelectDivision }: StandardStorySectionProps) {
  const { t } = useLanguage();
  const { scrollToTarget } = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      STORY_SEQUENCE.length - 1,
      Math.max(0, Math.floor(latest * STORY_SEQUENCE.length)),
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const activeService = STORY_SEQUENCE[activeIndex];
  const activeCopy = t.services.primaryItems[activeService.id];

  const jumpToStep = (stepIndex: number) => {
    setActiveIndex(stepIndex);
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = topAbs + ((stepIndex + 0.12) / STORY_SEQUENCE.length) * scrollable;
    scrollToTarget(targetY);
  };

  return (
    <div ref={trackRef} className="relative h-[430vh]">
        <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden bg-[#F8F9FA] dark:bg-[#07080A] transition-colors duration-300">
          <div className="pointer-events-none absolute inset-0 bg-motorsport-grid opacity-55 dark:opacity-45" />

          <div className="relative z-10 mx-auto grid h-full max-h-[820px] w-full max-w-7xl grid-cols-12 items-center gap-10 px-8 pt-16 pb-8">
            {/* Start Side: Narrative, Animated Step Counter & Interactive Progress Rail */}
            <div className="col-span-5 flex flex-col justify-between h-full max-h-[620px] text-start">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[#E11D2A]">
                  <span className="h-[2px] w-6 bg-[#E11D2A]" />
                  <span>{t.story.eyebrow}</span>
                </div>
                <h2 className="mt-3 text-3xl xl:text-4xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white leading-tight">
                  {t.story.heading}
                </h2>
              </div>

              {/* Animated Active Step Content */}
              <div className="my-6 min-h-[285px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        dir="ltr"
                        className="inline-flex items-baseline gap-1 font-extrabold tabular-nums"
                      >
                        <span className="text-4xl text-[#E11D2A]">
                          0{activeIndex + 1}
                        </span>
                        <span className="text-sm text-slate-400 dark:text-slate-500">/ 05</span>
                      </span>
                      <span className="h-px flex-1 bg-slate-300 dark:bg-white/10" />
                      <span className="rounded-full border border-slate-200 bg-white text-slate-700 shadow-2xs dark:border-white/12 dark:bg-white/[0.04] dark:text-slate-300 px-3 py-1 text-[11px] font-bold">
                        {activeCopy.storyMetric}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl xl:text-3xl font-extrabold text-[#0B0C0E] dark:text-white">
                      {activeCopy.storyTitle}
                    </h3>
                    <p className="mt-3 text-sm xl:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeCopy.storySubtitle}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {activeCopy.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs xl:text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/12 dark:bg-[#E11D2A]/20 text-[#E11D2A]">
                            <CheckIcon className="h-2.5 w-2.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onSelectDivision(activeService.id)}
                        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#E11D2A] px-5 py-2.5 text-xs sm:text-sm font-bold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
                      >
                        <span>{t.story.bookBayCta}</span>
                        <ArrowIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 5-Step Clickable Telemetry Rail */}
              <div>
                <div className="grid grid-cols-5 gap-2">
                  {STORY_SEQUENCE.map((step, i) => {
                    const isCurrent = i === activeIndex;
                    const isPassed = i < activeIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => jumpToStep(i)}
                        className="group flex flex-col gap-1.5 text-start cursor-pointer py-1"
                      >
                        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isCurrent
                                ? 'w-full bg-[#E11D2A] shadow-[0_0_10px_#E11D2A]'
                                : isPassed
                                  ? 'w-full bg-slate-500 dark:bg-white/55'
                                  : 'w-0 group-hover:w-1/2 group-hover:bg-slate-400 dark:group-hover:bg-white/30'
                            }`}
                          />
                        </div>
                        <span
                          dir="ltr"
                          className={`text-[10px] font-bold tabular-nums transition-colors ${
                            isCurrent
                              ? 'text-[#0B0C0E] dark:text-white'
                              : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                          }`}
                        >
                          0{i + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] font-medium text-slate-500">
                  {t.story.scrollHint}
                </p>
              </div>
            </div>

            {/* End Side: High-Resolution Cross-Fading Photographic Stage */}
            <div className="col-span-7 relative h-[72vh] max-h-[620px] w-full overflow-hidden rounded-3xl border border-slate-300/80 dark:border-white/15 ring-1 ring-inset ring-black/5 dark:ring-white/15 bg-[#0E1015] shadow-[0_24px_60px_rgba(15,23,42,0.16)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              {STORY_SEQUENCE.map((step, i) => {
                const isCurrent = i === activeIndex;
                return (
                  <motion.div
                    key={step.id}
                    initial={false}
                    animate={{
                      opacity: isCurrent ? 1 : 0,
                      scale: isCurrent ? 1.0 : 1.07,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 will-change-transform ${
                      isCurrent ? 'pointer-events-auto z-10' : 'pointer-events-none z-0'
                    }`}
                  >
                    <img
                      src={step.image}
                      alt={t.services.primaryItems[step.id].storyTitle}
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/72 via-[#07080A]/10 via-45% to-transparent" />
                  </motion.div>
                );
              })}

              {/* Top Floating Division Tag */}
              <div className="absolute top-5 start-5 end-5 z-20 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold tracking-widest text-white">
                  <span className="h-2 w-2 rounded-full bg-[#E11D2A]" />
                  <span>
                    {t.story.stepOfLabel} 0{activeIndex + 1} / 05
                  </span>
                </span>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/65 backdrop-blur-md text-white">
                  <PrimaryServiceIcon id={activeService.id} className="h-7 w-7" />
                </div>
              </div>

              {/* Bottom Caption Bar inside Image Frame */}
              <div className="absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-4 rounded-2xl border border-white/15 bg-black/65 backdrop-blur-md px-5 py-4">
                <div className="text-start">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF4A56]">
                    {activeCopy.badge}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold text-white">
                    {activeCopy.storyTitle}
                  </p>
                </div>
                <span
                  dir="ltr"
                  className="text-3xl font-black text-white/30 tabular-nums select-none"
                >
                  0{activeIndex + 1}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export function StandardStorySection({ onSelectDivision }: StandardStorySectionProps) {
  const { t } = useLanguage();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section
      id="the-standard"
      className="relative bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      {/* Desktop Pinned 100vh Split-Screen Scroll Storytelling (mounted only on lg+) */}
      {isDesktop ? (
        <DesktopStoryTrack onSelectDivision={onSelectDivision} />
      ) : (
        /* Mobile & Tablet Smooth Scroll-Triggered Editorial Cards (< lg) */
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-start">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
              <span className="h-[2px] w-6 bg-[#E11D2A]" />
              <span>{t.story.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#0B0C0E] dark:text-white leading-tight">
              {t.story.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.story.subheading}
            </p>
          </div>

          <div className="mt-7 space-y-5 sm:space-y-6">
            {STORY_SEQUENCE.map((step, i) => {
              const copy = t.services.primaryItems[step.id];
              return (
                <motion.article
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-white/12 dark:bg-[#101319] dark:shadow-xl text-start"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={step.image}
                      alt={copy.storyTitle}
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15 dark:from-[#101319]/75 dark:via-transparent dark:to-black/15" />
                    <span
                      dir="ltr"
                      className="absolute top-3 start-3 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-xs font-extrabold text-white tabular-nums"
                    >
                      0{i + 1} / 05
                    </span>
                    <div className="absolute top-3 end-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/75 text-white">
                      <PrimaryServiceIcon id={step.id} className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="p-4 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#E11D2A]">
                      {copy.storyMetric}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-[#0B0C0E] dark:text-white">
                      {copy.storyTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {copy.storySubtitle}
                    </p>
                    <ul className="mt-3.5 space-y-1.5">
                      {copy.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E11D2A]/12 dark:bg-[#E11D2A]/20 text-[#E11D2A]">
                            <CheckIcon className="h-2.5 w-2.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => onSelectDivision(step.id)}
                      className="mt-4 inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#E11D2A] px-5 text-xs sm:text-sm font-bold text-white transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      <span>{t.story.bookBayCta}</span>
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
