import { Link } from 'react-router-dom';
import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';
import { trackEvent } from '../utils/analytics';

/**
 * Ergonomic thumb-zone mobile sticky bar (hidden on md+ desktop viewports)
 */
export function MobileStickyBar() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label={t.nav.bookService}
      className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-slate-200 bg-white/95 text-[#0B0C0E] shadow-[0_-8px_24px_rgba(15,23,42,0.09)] dark:border-white/15 dark:bg-[#0B0C0E]/95 dark:text-white dark:shadow-[0_-8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md ps-[max(0.75rem,env(safe-area-inset-left))] pe-[max(0.75rem,env(safe-area-inset-right))] pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-colors duration-300"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CONTACT_CONSTANTS.phoneHref}
          onClick={() => trackEvent('click_call', { location: 'mobile_dock' })}
          className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 text-[#0B0C0E] dark:border-white/15 dark:bg-white/[0.06] dark:text-white px-2 text-xs font-bold transition-transform active:scale-[0.97]"
        >
          <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
          <span className="truncate">{t.mobileDock.call}</span>
        </a>

        <a
          href={CONTACT_CONSTANTS.whatsappBaseUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent('click_whatsapp', { location: 'mobile_dock' })}
          className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-emerald-600/30 bg-emerald-500/10 text-emerald-900 dark:border-[#25D366]/35 dark:bg-[#25D366]/15 dark:text-white px-2 text-xs font-bold transition-transform active:scale-[0.97]"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#16A34A] dark:text-[#25D366] shrink-0" />
          <span className="truncate">{t.mobileDock.whatsapp}</span>
        </a>

        <Link
          to="/#booking"
          className="flex min-h-[46px] items-center justify-center rounded-xl bg-[#E11D2A] px-2.5 text-xs font-extrabold text-white shadow-sm transition-transform active:scale-[0.97]"
        >
          <span className="truncate">{t.mobileDock.book}</span>
        </Link>
      </div>
    </nav>
  );
}
