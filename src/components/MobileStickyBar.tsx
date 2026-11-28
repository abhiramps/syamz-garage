import { CONTACT_CONSTANTS } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import { PhoneIcon, WhatsAppIcon } from './ServiceIcons';

/**
 * Ergonomic thumb-zone mobile sticky bar (hidden on md+ desktop viewports)
 */
export function MobileStickyBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-white/15 bg-[#0B0C0E]/95 backdrop-blur-md px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CONTACT_CONSTANTS.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2 text-xs font-bold text-white active:scale-[0.98]"
        >
          <PhoneIcon className="h-4 w-4 text-[#E11D2A] shrink-0" />
          <span className="truncate">{t.mobileDock.call}</span>
        </a>

        <a
          href={CONTACT_CONSTANTS.whatsappBaseUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/35 bg-[#25D366]/15 px-2 text-xs font-bold text-white active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
          <span className="truncate">{t.mobileDock.whatsapp}</span>
        </a>

        <a
          href="#booking"
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#E11D2A] px-2.5 text-xs font-extrabold text-white shadow-sm active:scale-[0.98]"
        >
          <span className="truncate">{t.mobileDock.book}</span>
        </a>
      </div>
    </div>
  );
}
