import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ShieldCheckIcon } from './ServiceIcons';
import { useSmoothScroll } from './SmoothScrollProvider';

interface PrivacyNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyNoticeModal({ open, onClose }: PrivacyNoticeModalProps) {
  const { t } = useLanguage();
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    if (!open) {
      setLocked(false);
      return;
    }
    setLocked(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setLocked(false);
    };
  }, [open, onClose, setLocked]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="privacy-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-[#0B0C0E] shadow-2xl dark:border-white/15 dark:bg-[#0E1118] dark:text-white max-h-[88dvh]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 p-5 sm:p-6 text-start">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E11D2A]">
                  <ShieldCheckIcon className="h-4 w-4" />
                  <span>{t.privacyModal.eyebrow}</span>
                </div>
                <h2
                  id="privacy-modal-title"
                  className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#0B0C0E] dark:text-white"
                >
                  {t.privacyModal.heading}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.privacyModal.closeLabel}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#E11D2A] hover:bg-[#E11D2A] hover:text-white dark:border-white/15 dark:bg-white/[0.06] dark:text-white cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-5 text-start">
              {t.privacyModal.sections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0B0C0E] dark:text-white">
                    {section.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
