interface BrandLogoProps {
  theme?: 'dark' | 'light';
  variant?: 'horizontal' | 'bilingual' | 'mark';
  showArabicBadge?: boolean;
  className?: string;
}

export function BrandLogo({
  theme = 'dark',
  variant = 'horizontal',
  showArabicBadge = false,
  className = '',
}: BrandLogoProps) {
  const isDark = theme === 'dark';
  const markSrc = isDark ? '/brand/logo-mark.svg' : '/brand/logo-mark-light.svg';

  if (variant === 'mark') {
    return (
      <img
        src={markSrc}
        alt="SyamZ Garage Emblem"
        className={`select-none object-contain ${className}`}
        draggable={false}
      />
    );
  }

  if (variant === 'bilingual') {
    const biSrc = isDark
      ? '/brand/logo-bilingual-dark.png'
      : '/brand/logo-bilingual-light.png';
    return (
      <img
        src={biSrc}
        alt="SyamZ Garage® — سيامز مرآب"
        className={`select-none object-contain ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div
      dir="ltr"
      className={`inline-flex items-center gap-1.5 min-[375px]:gap-2 sm:gap-3 select-none ${className}`}
    >
      <img
        src={markSrc}
        alt=""
        aria-hidden="true"
        className="h-[22px] min-[360px]:h-6 min-[375px]:h-7 sm:h-10 w-auto shrink-0 object-contain"
        draggable={false}
      />
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-start">
          <span
            className={`font-extrabold italic tracking-tight text-[13px] min-[360px]:text-[15px] min-[400px]:text-[17px] sm:text-xl lg:text-[22px] whitespace-nowrap ${
              isDark ? 'text-white' : 'text-[#0B0C0E]'
            }`}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            Syam<span className="text-[#E11D2A]">Z</span> Garage
          </span>
          <span
            className={`text-[8px] sm:text-[10px] font-bold ms-0.5 -mt-0.5 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            ®
          </span>
        </div>
        <div className="mt-1 hidden min-[390px]:flex items-center gap-1.5 sm:gap-2">
          <span className="h-[1.5px] w-5 sm:w-9 bg-gradient-to-r from-[#E11D2A] to-transparent rounded-full" />
          {showArabicBadge ? (
            <span
              dir="rtl"
              className={`text-[9.5px] sm:text-[11px] font-bold leading-none ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
              style={{ fontFamily: '"IBM Plex Sans Arabic", "Cairo", sans-serif' }}
            >
              سيامز مرآب
            </span>
          ) : (
            <span
              className={`text-[7.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] whitespace-nowrap ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              Complete Auto Care
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
