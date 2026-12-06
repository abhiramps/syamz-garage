import type { PrimaryServiceId, SecondaryCapabilityId } from '../i18n/types';

interface IconProps {
  className?: string;
}

/**
 * Bespoke 2-tone primary workshop icons modeled after sources/services.jpeg
 */
export function PrimaryServiceIcon({
  id,
  className = 'w-11 h-11',
}: {
  id: PrimaryServiceId;
  className?: string;
}) {
  switch (id) {
    case 'mechanical':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Car silhouette front */}
          <path
            d="M12 36L16.5 21C17.4 18.2 20 16.5 23 16.5H41C44 16.5 46.6 18.2 47.5 21L52 36"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M8 36H56V47C56 49.2 54.2 51 52 51H50C48.3 51 47 49.7 47 48V46H17V48C17 49.7 15.7 51 14 51H12C9.8 51 8 49.2 8 47V36Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="41.5" r="2.2" fill="currentColor" />
          <circle cx="49" cy="41.5" r="2.2" fill="currentColor" />
          {/* Crimson Check-Engine Block inside hood */}
          <rect
            x="23"
            y="24"
            width="18"
            height="11"
            rx="2.5"
            fill="#E11D2A"
            fillOpacity="0.14"
            stroke="#E11D2A"
            strokeWidth="2.4"
          />
          <path
            d="M28 21.5H36M32 21.5V24M20 29.5H23M41 29.5H44M30.5 27.5L33.5 29.5L30.5 31.5"
            stroke="#E11D2A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'car-wash':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Water & Steam droplets above */}
          <path
            d="M32 9C32 9 28 14.2 28 16.8C28 19 29.8 20.8 32 20.8C34.2 20.8 36 19 36 16.8C36 14.2 32 9 32 9Z"
            fill="#E11D2A"
          />
          <circle cx="20" cy="18" r="3" stroke="#E11D2A" strokeWidth="2.2" />
          <circle cx="44" cy="18" r="3" stroke="#E11D2A" strokeWidth="2.2" />
          <circle cx="13" cy="26" r="2" fill="#E11D2A" />
          <circle cx="51" cy="26" r="2" fill="#E11D2A" />
          {/* Clean coupe front */}
          <path
            d="M14 38L18.5 27.5C19.5 25.3 21.7 24 24.2 24H39.8C42.3 24 44.5 25.3 45.5 27.5L50 38"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M10 38H54V48C54 50.2 52.2 52 50 52H48C46.3 52 45 50.7 45 49V47H19V49C19 50.7 17.7 52 16 52H14C11.8 52 10 50.2 10 48V38Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M23 42.5H41"
            stroke="#E11D2A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="42.5" r="2" fill="currentColor" />
          <circle cx="47.5" cy="42.5" r="2" fill="currentColor" />
        </svg>
      );

    case 'auto-painting':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* HVLP Spray Gun */}
          <path
            d="M14 14H25L23 23H16L14 14Z"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M15 23H28V29H22L19 45H13L16 29H15V23Z"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M24 29L26 35"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Crimson atomized paint cone */}
          <path
            d="M31 24.5L43 19M31 26.5H44M31 28.5L43 34"
            stroke="#E11D2A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Aerodynamic car body curve being painted */}
          <path
            d="M35 49C40 42 47.5 38 56 37"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M39 53C44 47.5 49.8 44.5 56 43.5"
            stroke="#E11D2A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'detailing':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* 4-point polish sparkles */}
          <path
            d="M32 9L34.2 14.8L40 17L34.2 19.2L32 25L29.8 19.2L24 17L29.8 14.8L32 9Z"
            fill="#E11D2A"
          />
          <path
            d="M17 16L18.3 19.7L22 21L18.3 22.3L17 26L15.7 22.3L12 21L15.7 19.7L17 16Z"
            fill="#E11D2A"
          />
          <path
            d="M47 16L48.3 19.7L52 21L48.3 22.3L47 26L45.7 22.3L42 21L45.7 19.7L47 16Z"
            fill="#E11D2A"
          />
          {/* Sleek sports coupe front */}
          <path
            d="M14 39L19 29C20.1 26.9 22.3 25.5 24.7 25.5H39.3C41.7 25.5 43.9 26.9 45 29L50 39"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M10 39H54V48.5C54 50.4 52.4 52 50.5 52H48C46.3 52 45 50.7 45 49V47.5H19V49C19 50.7 17.7 52 16 52H13.5C11.6 52 10 50.4 10 48.5V39Z"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M17 34.5C25 32.5 39 32.5 47 34.5"
            stroke="#E11D2A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'maintenance':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Car half silhouette on left */}
          <path
            d="M8 36L12 24.5C12.9 22.3 15 21 17.4 21H31"
            stroke="currentColor"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
          <path
            d="M6 36H31V46H15V48.5C15 50.4 13.4 52 11.5 52H9.5C7.6 52 6 50.4 6 48.5V36Z"
            stroke="currentColor"
            strokeWidth="2.7"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="41" r="2" fill="currentColor" />
          {/* Inspection Clipboard with Crimson Checkmarks on right */}
          <rect
            x="35"
            y="16"
            width="23"
            height="36"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="2.7"
          />
          <path
            d="M42 16V13.5C42 12.7 42.7 12 43.5 12H49.5C50.3 12 51 12.7 51 13.5V16"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M39.5 25.5L42 28L45.5 23.5M39.5 34.5L42 37L45.5 32.5M39.5 43.5L42 46L45.5 41.5"
            stroke="#E11D2A"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49 26H54M49 35H54M49 44H54"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Specialized Workshop Capability Icons modeled after sources/letterhead.jpeg footer strip
 */
export function SecondaryCapabilityIcon({
  id,
  className = 'w-6 h-6',
}: {
  id: SecondaryCapabilityId;
  className?: string;
}) {
  switch (id) {
    case 'oil-change':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 10H14L17 13H21L18.5 17.5C17.8 18.5 16.7 19 15.5 19H5C3.9 19 3 18.1 3 17V11C3 10.4 3.4 10 4 10Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M7 10V7H11V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M21 16.5C21 16.5 19.5 18.4 19.5 19.4C19.5 20.3 20.2 21 21 21C21.8 21 22.5 20.3 22.5 19.4C22.5 18.4 21 16.5 21 16.5Z"
            fill="#E11D2A"
          />
        </svg>
      );
    case 'steam-wash':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 19L11 12M11 12L14 9L16 11L13 14L11 12Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 7.5C18 6 20 6 21 4.5M18 11C19.5 9.8 21 10 22 8.8M14 5.5C15.2 4 16.8 4 17.8 2.8"
            stroke="#E11D2A"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'denting':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 18C7 13.5 11.5 11.5 20 11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M10 4H16L15 8H11L10 4ZM13 8V14"
            stroke="#E11D2A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ac-service':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.5" fill="#E11D2A" />
        </svg>
      );
    case 'electrical':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="7"
            width="18"
            height="13"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M7 7V5H9.5V7M14.5 7V5H17V7" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12.8 10.2L10.2 13.8H13L11.2 17.2"
            stroke="#E11D2A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="13"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M8 20H16M12 17V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M6.5 10.5H9L10.6 7.5L13.2 13.5L14.8 10.5H17.5"
            stroke="#E11D2A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tyres':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke="#E11D2A" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'brakes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="11.5" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="11.5" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M16.5 5.5C19.2 7.2 20.8 10.2 20.5 13.5L17.5 13C17.7 10.8 16.7 8.8 14.8 7.7L16.5 5.5Z"
            fill="#E11D2A"
          />
        </svg>
      );
    case 'alignment':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 4.5V19.5M4.5 12H19.5"
            stroke="#E11D2A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.03 2C6.52 2 2.04 6.48 2.04 11.99c0 1.76.46 3.48 1.33 5L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.28h.01c5.51 0 9.99-4.48 9.99-9.99A9.96 9.96 0 0 0 12.03 2Zm5.82 14.12c-.24.69-1.42 1.32-1.97 1.4-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.28-5.06-4.48-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.13.07.72-.18 1.41Z" />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"
      />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21s7-5.33 7-11a7 7 0 1 0-14 0c0 5.67 7 11 7 11Z"
      />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function MailIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ArrowIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className={`rtl:-scale-x-100 ${className}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ClockIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}

export function SunIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
      />
    </svg>
  );
}

export function MoonIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
      />
    </svg>
  );
}
