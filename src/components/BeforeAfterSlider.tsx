import { AnimatePresence, motion } from 'framer-motion';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import {
  BEFORE_AFTER_PAIRS,
  COMPLETED_WORKS_GALLERY,
  type BeforeAfterPairId,
  type GalleryMediaType,
  type GalleryWorkItemConfig,
} from '../data/gallery';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrimaryServiceId } from '../i18n/types';
import { ArrowIcon, CheckIcon } from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

interface BeforeAfterSliderProps {
  onBookService: (serviceId: PrimaryServiceId) => void;
}

type GalleryFilter = 'all' | GalleryMediaType;

export function BeforeAfterSlider({ onBookService }: BeforeAfterSliderProps) {
  const { t, isRTL } = useLanguage();
  const { setLocked } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  const [activePairId, setActivePairId] = useState<BeforeAfterPairId>(
    BEFORE_AFTER_PAIRS[0].id,
  );
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const [mediaFilter, setMediaFilter] = useState<GalleryFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryWorkItemConfig | null>(null);

  const activePair =
    BEFORE_AFTER_PAIRS.find((p) => p.id === activePairId) ?? BEFORE_AFTER_PAIRS[0];
  const activePairCopy = t.comparison.pairs[activePair.id];

  const filteredWorks =
    mediaFilter === 'all'
      ? COMPLETED_WORKS_GALLERY
      : COMPLETED_WORKS_GALLERY.filter((item) => item.type === mediaFilter);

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

  const handleSelectPair = (id: BeforeAfterPairId) => {
    setActivePairId(id);
    setPosition(50);
  };

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxItem((current) => {
        if (!current) return null;
        const list =
          mediaFilter === 'all'
            ? COMPLETED_WORKS_GALLERY
            : COMPLETED_WORKS_GALLERY.filter((item) => item.type === mediaFilter);
        if (list.length === 0) return null;
        const idx = list.findIndex((item) => item.id === current.id);
        const safeIdx = idx === -1 ? 0 : idx;
        return list[(safeIdx + delta + list.length) % list.length];
      });
    },
    [mediaFilter],
  );

  // Lock page scroll while lightbox is open and support Escape / Arrow navigation
  useEffect(() => {
    if (!lightboxItem) {
      setLocked(false);
      return;
    }
    setLocked(true);

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(isRTL ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(isRTL ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [lightboxItem, isRTL, setLocked, stepLightbox]);

  const handleBookFromLightbox = (serviceId: PrimaryServiceId) => {
    setLightboxItem(null);
    setLocked(false);
    onBookService(serviceId);
  };

  const hasMultipleMediaTypes =
    new Set(COMPLETED_WORKS_GALLERY.map((item) => item.type)).size > 1;
  const filterOptions: GalleryFilter[] = ['all', 'photo', 'video'];

  return (
    <section
      id="transformations"
      className="relative overflow-hidden bg-[#F8F9FA] text-[#0B0C0E] dark:bg-[#07080A] dark:text-white py-12 sm:py-24 border-t border-slate-200 dark:border-white/10 transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,29,42,0.1)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(225,29,42,0.14)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Multi-Pair Interactive Before & After Comparison */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Narrative, Job Switcher & Presets Column */}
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

            {/* Job Pair Selector Tabs */}
            <div
              role="tablist"
              aria-label={t.comparison.eyebrow}
              className="mt-5 flex flex-wrap gap-2"
            >
              {BEFORE_AFTER_PAIRS.map((pair) => {
                const isActive = pair.id === activePair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectPair(pair.id)}
                    className={`min-h-[44px] rounded-full px-4 text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#E11D2A] text-white shadow-[0_6px_18px_rgba(225,29,42,0.32)]'
                        : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {t.comparison.pairs[pair.id].tabLabel}
                  </button>
                );
              })}
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-[#0B0C0E] dark:text-white">
              {activePairCopy.title}
            </h3>

            {/* Key Job Highlights */}
            <ul className="mt-4 space-y-2.5">
              {activePairCopy.highlights.map((item) => (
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
            <div className="mt-6 grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setPosition(86)}
                className={`min-h-[44px] rounded-full px-3 sm:px-4 text-xs font-bold transition-all cursor-pointer ${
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
                className={`min-h-[44px] rounded-full px-3 sm:px-4 text-xs font-bold transition-all cursor-pointer ${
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
                className={`min-h-[44px] rounded-full px-3 sm:px-4 text-xs font-bold transition-all cursor-pointer ${
                  position < 30
                    ? 'bg-[#0B0C0E] text-white dark:bg-white dark:text-[#07080A]'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.comparison.presets.after}
              </button>
            </div>

            <div className="mt-5 sm:mt-6">
              <button
                type="button"
                onClick={() => onBookService(activePair.serviceId)}
                className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#E11D2A] px-6 text-sm font-extrabold text-white crimson-glow transition-all hover:bg-[#DC2626] cursor-pointer"
              >
                <span>{t.comparison.bookSimilarCta}</span>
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
                aria-label={activePairCopy.title}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black select-none touch-none cursor-ew-resize dark:ring-1 dark:ring-inset dark:ring-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
              >
                {/* Base Layer: AFTER */}
                <img
                  src={activePair.afterImage}
                  alt={`${t.comparison.afterLabel} — ${activePairCopy.afterSublabel}`}
                  width={1200}
                  height={670}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />

                {/* Top Clipped Layer: BEFORE */}
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src={activePair.beforeImage}
                    alt={`${t.comparison.beforeLabel} — ${activePairCopy.beforeSublabel}`}
                    width={1200}
                    height={670}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Top Corner Labels */}
                <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-10 max-w-[44%] rounded-lg sm:rounded-xl border border-white/15 bg-black/75 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 text-left">
                  <p className="text-[10px] font-extrabold tracking-[0.14em] sm:tracking-[0.18em] text-slate-300 truncate">
                    {t.comparison.beforeLabel}
                  </p>
                  <p className="hidden min-[420px]:block text-[11px] font-semibold text-white truncate">
                    {activePairCopy.beforeSublabel}
                  </p>
                </div>

                <div className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 max-w-[44%] rounded-lg sm:rounded-xl border border-[#E11D2A]/45 bg-black/75 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 text-right">
                  <p className="text-[10px] font-extrabold tracking-[0.14em] sm:tracking-[0.18em] text-[#FF5A65] truncate">
                    {t.comparison.afterLabel}
                  </p>
                  <p className="hidden min-[420px]:block text-[11px] font-semibold text-white truncate">
                    {activePairCopy.afterSublabel}
                  </p>
                </div>

                {/* Subtle Sample Indicator */}
                {activePair.isSample && (
                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 z-10 rounded-full border border-white/20 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                    {t.comparison.sampleBadge}
                  </div>
                )}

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

        {/* Part 2: Completed Works Photo & Video Gallery */}
        <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl text-start">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E11D2A]">
                <span className="h-[2px] w-6 bg-[#E11D2A]" />
                <span>{t.gallery.eyebrow}</span>
              </div>
              <h3 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0C0E] dark:text-white">
                {t.gallery.heading}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.gallery.subheading}
              </p>
            </div>

            {/* Media Type Filter Pills (rendered when gallery includes both photos and videos) */}
            {hasMultipleMediaTypes && (
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((opt) => {
                  const active = mediaFilter === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMediaFilter(opt)}
                      className={`min-h-[44px] rounded-full px-4 text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0B0C0E] text-white dark:bg-white dark:text-[#07080A]'
                          : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {t.gallery.filters[opt]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Responsive Photo & Video Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((item) => {
              const copy = t.gallery.items[item.id];
              const serviceTitle = t.services.primaryItems[item.serviceId].title;
              const isVideo = item.type === 'video';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${copy.title} — ${isVideo ? t.gallery.playVideoHint : t.gallery.viewPhotoHint}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D2A]/60 hover:shadow-xl dark:border-white/12 dark:bg-[#0F1218] dark:hover:border-[#E11D2A]/70 cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={isVideo ? (item.poster ?? item.src) : item.src}
                      alt={copy.title}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Top-Start Media Type + Sample Badges */}
                    <div className="absolute top-3 start-3 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md ${
                          isVideo
                            ? 'bg-[#E11D2A] text-white'
                            : 'border border-white/20 bg-black/65 text-white'
                        }`}
                      >
                        {isVideo ? t.gallery.videoBadge : t.gallery.photoBadge}
                        {isVideo && item.duration ? (
                          <span dir="ltr" className="tabular-nums opacity-90">
                            · {item.duration}
                          </span>
                        ) : null}
                      </span>
                      {item.isSample && (
                        <span className="rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-slate-200">
                          {t.gallery.sampleBadge}
                        </span>
                      )}
                    </div>

                    {/* Center Play Overlay for Videos */}
                    {isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/90 bg-[#E11D2A]/90 text-white shadow-[0_0_28px_rgba(225,29,42,0.7)] transition-transform duration-300 group-hover:scale-110">
                          <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 translate-x-0.5 rtl:-translate-x-0.5">
                            <path d="M8 5.14v14l11-7-11-7z" />
                          </svg>
                        </span>
                      </div>
                    )}

                    {/* Bottom Service Pill */}
                    <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-2">
                      <span className="truncate rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white">
                        {serviceTitle}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h4 className="text-base font-extrabold text-[#0B0C0E] dark:text-white group-hover:text-[#E11D2A] transition-colors">
                        {copy.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {copy.caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Photo & Video Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.items[lightboxItem.id].title}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0E1118] text-white shadow-2xl max-h-[92dvh]"
            >
              {/* Top Controls Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="rounded-full bg-[#E11D2A] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shrink-0">
                    {t.services.primaryItems[lightboxItem.serviceId].title}
                  </span>
                  {lightboxItem.isSample && (
                    <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-slate-200 shrink-0">
                      {t.gallery.sampleBadge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label={t.gallery.prevLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5 rtl:rotate-180">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label={t.gallery.nextLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5 rtl:rotate-180">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label={t.gallery.closeLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Media Stage */}
              <div className="relative flex-1 overflow-hidden bg-black flex items-center justify-center">
                {lightboxItem.type === 'video' ? (
                  <video
                    key={lightboxItem.id}
                    src={lightboxItem.src}
                    poster={lightboxItem.poster}
                    controls
                    playsInline
                    autoPlay
                    muted
                    loop
                    preload="metadata"
                    className="max-h-[58dvh] w-full object-contain bg-black"
                  />
                ) : (
                  <img
                    src={lightboxItem.src}
                    alt={t.gallery.items[lightboxItem.id].title}
                    width={lightboxItem.width}
                    height={lightboxItem.height}
                    className="max-h-[58dvh] w-full object-contain bg-black"
                  />
                )}
              </div>

              {/* Caption + Book Similar CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 p-4 sm:px-6 sm:py-5 text-start">
                <div className="min-w-0">
                  <h4 className="text-base sm:text-lg font-extrabold text-white">
                    {t.gallery.items[lightboxItem.id].title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">
                    {t.gallery.items[lightboxItem.id].caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookFromLightbox(lightboxItem.serviceId)}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#E11D2A] px-5 text-xs sm:text-sm font-extrabold text-white crimson-glow transition-colors hover:bg-[#DC2626] cursor-pointer"
                >
                  <span>{t.gallery.bookSimilarCta}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
