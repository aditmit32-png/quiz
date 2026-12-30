import type { GridCountry } from '../data/specialModes';
import type { TeamId } from '../data/teamThemes';

interface CountryFlagProps {
  country: GridCountry | string;
  className?: string;
}

/**
 * Crisp inline SVG flags (3:2 ratio) with a subtle border so light stripes remain visible.
 */
export function CountryFlag({ country, className = 'w-6 h-4' }: CountryFlagProps) {
  const base = `${className} rounded-[2px] border border-black/15 shrink-0 block overflow-hidden`;

  switch (country) {
    case 'India':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" y="0" fill="#FF9933" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#138808" />
          <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
        </svg>
      );

    case 'Australia':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#00247D" />
          {/* Simplified Union Jack canton */}
          <rect width="18" height="12" fill="#00247D" />
          <path d="M0,0 L18,12 M18,0 L0,12" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0,0 L18,12 M18,0 L0,12" stroke="#CF142B" strokeWidth="1.2" />
          <path d="M9,0 V12 M0,6 H18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M9,0 V12 M0,6 H18" stroke="#CF142B" strokeWidth="2" />
          {/* Commonwealth Star & Southern Cross */}
          <circle cx="9" cy="18" r="2.1" fill="#FFFFFF" />
          <circle cx="27" cy="6" r="1.1" fill="#FFFFFF" />
          <circle cx="31.5" cy="10.5" r="1.1" fill="#FFFFFF" />
          <circle cx="27" cy="17.5" r="1.2" fill="#FFFFFF" />
          <circle cx="23" cy="11.5" r="1" fill="#FFFFFF" />
          <circle cx="29" cy="13.5" r="0.7" fill="#FFFFFF" />
        </svg>
      );

    case 'England':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect x="15" y="0" width="6" height="24" fill="#CE1124" />
          <rect x="0" y="9" width="36" height="6" fill="#CE1124" />
        </svg>
      );

    case 'South Africa':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="12" y="0" fill="#E03C31" />
          <rect width="36" height="12" y="12" fill="#001489" />
          <path d="M0,0 L16,12 L0,24" fill="none" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M15,12 H36" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0,0 L16,12 L0,24" fill="none" stroke="#007749" strokeWidth="4.6" />
          <path d="M15,12 H36" stroke="#007749" strokeWidth="4.6" />
          <polygon points="0,3 11,12 0,21" fill="#000000" />
          <path d="M0,3 L11,12 L0,21" fill="none" stroke="#FFB81C" strokeWidth="1.6" />
        </svg>
      );

    case 'New Zealand':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#00247D" />
          <rect width="18" height="12" fill="#00247D" />
          <path d="M0,0 L18,12 M18,0 L0,12" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0,0 L18,12 M18,0 L0,12" stroke="#CF142B" strokeWidth="1.2" />
          <path d="M9,0 V12 M0,6 H18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M9,0 V12 M0,6 H18" stroke="#CF142B" strokeWidth="2" />
          {/* 4 Red stars bordered in white */}
          <circle cx="27" cy="5.5" r="1.6" fill="#FFFFFF" />
          <circle cx="27" cy="5.5" r="1.05" fill="#CC142B" />
          <circle cx="31.5" cy="10.5" r="1.5" fill="#FFFFFF" />
          <circle cx="31.5" cy="10.5" r="0.95" fill="#CC142B" />
          <circle cx="27" cy="18.5" r="1.7" fill="#FFFFFF" />
          <circle cx="27" cy="18.5" r="1.1" fill="#CC142B" />
          <circle cx="22.8" cy="11.2" r="1.4" fill="#FFFFFF" />
          <circle cx="22.8" cy="11.2" r="0.9" fill="#CC142B" />
        </svg>
      );

    case 'West Indies':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#7B0D2B" />
          <ellipse cx="18" cy="15.5" rx="9" ry="4" fill="#1F8A4C" />
          <rect x="17" y="7" width="2" height="8" fill="#F2C14E" />
          <path d="M18,7 Q13,4 11,8 M18,7 Q23,4 25,8 M18,7 Q15,2 14,5 M18,7 Q21,2 22,5" stroke="#F2C14E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="18" cy="15" r="2.2" fill="#F2C14E" />
          <rect x="0" y="20" width="36" height="4" fill="#2A6FB0" />
        </svg>
      );

    case 'Sri Lanka':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFBE29" />
          <rect x="2" y="2" width="5.5" height="20" fill="#00534E" />
          <rect x="7.5" y="2" width="5.5" height="20" fill="#EB7400" />
          <rect x="14.5" y="2" width="19.5" height="20" fill="#8D153A" />
          {/* Stylized golden emblem */}
          <path d="M21,15 L23,9 L27.5,9 L28.5,12 L25,13 L26,16 H21 Z" fill="#FFBE29" />
          <line x1="20" y1="16" x2="20" y2="8.5" stroke="#FFBE29" strokeWidth="1.2" />
        </svg>
      );

    default:
      return (
        <span
          className={`${base} bg-light-surface-container inline-flex items-center justify-center font-mono text-[9px] text-light-on-surface-variant`}
          aria-hidden="true"
        >
          {country.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

interface TeamLogoProps {
  teamId: TeamId | string;
  className?: string;
}

/**
 * Distinct, scalable vector franchise crests for all 10 IPL teams.
 */
export function TeamLogo({ teamId, className = 'w-8 h-8' }: TeamLogoProps) {
  const cls = `${className} shrink-0 block`;

  switch (teamId) {
    case 'CSK':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L35 8V21C35 29.2 28.6 34.8 20 37.5C11.4 34.8 5 29.2 5 21V8L20 3Z"
            fill="#F9C80E"
            stroke="#0A3D7A"
            strokeWidth="2.4"
          />
          <path d="M11 23L14 14L20 19L26 14L29 23H11Z" fill="#0A3D7A" />
          <rect x="11" y="24.5" width="18" height="2.6" rx="1.2" fill="#0A3D7A" />
        </svg>
      );

    case 'MI':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#004BA0" stroke="#D4A017" strokeWidth="2.4" />
          {/* Stylized gold chakra burst */}
          <path
            d="M20 7L22.6 15L30.5 11.5L25.6 18.6L33.5 20L25.6 21.4L30.5 28.5L22.6 25L20 33L17.4 25L9.5 28.5L14.4 21.4L6.5 20L14.4 18.6L9.5 11.5L17.4 15L20 7Z"
            fill="#F2C14E"
          />
          <circle cx="20" cy="20" r="4.2" fill="#004BA0" stroke="#F2C14E" strokeWidth="1.5" />
        </svg>
      );

    case 'RCB':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L34 8V20.5C34 28.6 28 34.4 20 37.5C12 34.4 6 28.6 6 20.5V8L20 3Z"
            fill="#B5121B"
            stroke="#1C1917"
            strokeWidth="2.4"
          />
          <path
            d="M12 18L15 11L20 15.5L25 11L28 18L26.5 25.5L20 29L13.5 25.5L12 18Z"
            fill="#D4AF37"
          />
          <circle cx="20" cy="20.5" r="2.6" fill="#B5121B" />
        </svg>
      );

    case 'KKR':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L34.5 7.5V21C34.5 29.4 28.2 34.9 20 37.5C11.8 34.9 5.5 29.4 5.5 21V7.5L20 3Z"
            fill="#3A225D"
            stroke="#D1AB3E"
            strokeWidth="2.4"
          />
          {/* Stylized knight helm */}
          <path
            d="M12 24L15 12L20 15.5L25 12L28 24L20 29L12 24Z"
            fill="#D1AB3E"
          />
          <path d="M16 19.5H24M20 15.5V26" stroke="#3A225D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'SRH':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#E85D04" stroke="#1F1F1F" strokeWidth="2.4" />
          {/* Rising sun & wings */}
          <path
            d="M9 24H31M11 19L15 21M29 19L25 21M14 14L17 17.5M26 14L23 17.5M20 10V15"
            stroke="#FFF3C4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M13 24A7 7 0 0 1 27 24H13Z" fill="#FFF3C4" />
          <path d="M10 27.5C15 25.5 25 25.5 30 27.5" stroke="#1F1F1F" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'RR':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L35 8V21C35 29.2 28.6 34.8 20 37.5C11.4 34.8 5 29.2 5 21V8L20 3Z"
            fill="#C2185B"
            stroke="#1B2A6B"
            strokeWidth="2.4"
          />
          <path d="M11.5 23L14 13.5L20 18.5L26 13.5L28.5 23H11.5Z" fill="#FDE68A" />
          <circle cx="14" cy="12" r="1.6" fill="#FDE68A" />
          <circle cx="20" cy="11" r="1.8" fill="#FDE68A" />
          <circle cx="26" cy="12" r="1.6" fill="#FDE68A" />
          <rect x="11.5" y="25" width="17" height="2.4" rx="1" fill="#1B2A6B" />
        </svg>
      );

    case 'DC':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L34.5 8V20.5C34.5 28.8 28.2 34.6 20 37.5C11.8 34.6 5.5 28.8 5.5 20.5V8L20 3Z"
            fill="#004C93"
            stroke="#D32F2F"
            strokeWidth="2.4"
          />
          <path d="M11 26L20 11L29 26H24L20 18.8L16 26H11Z" fill="#FFFFFF" />
          <path d="M15.5 26L20 19L24.5 26H15.5Z" fill="#D32F2F" />
        </svg>
      );

    case 'PBKS':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L35 8V20.5C35 28.8 28.6 34.6 20 37.5C11.4 34.6 5 28.8 5 20.5V8L20 3Z"
            fill="#B91C1C"
            stroke="#D4AF37"
            strokeWidth="2.4"
          />
          {/* Gold royal lion crest mark */}
          <path
            d="M20 10L23 16.5L30 17L24.8 21.6L26.5 28.5L20 24.8L13.5 28.5L15.2 21.6L10 17L17 16.5L20 10Z"
            fill="#F3D27A"
          />
          <circle cx="20" cy="20" r="2.2" fill="#B91C1C" />
        </svg>
      );

    case 'GT':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <path
            d="M20 3L34.5 8.5L31.5 27.5L20 37.5L8.5 27.5L5.5 8.5L20 3Z"
            fill="#1C2E4A"
            stroke="#C9A227"
            strokeWidth="2.4"
          />
          {/* Titan lightning kite */}
          <path d="M22.5 9L13 21.5H19.5L17.5 31L27 18.5H20.5L22.5 9Z" fill="#E6C35C" />
        </svg>
      );

    case 'LSG':
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#0369A1" stroke="#E0531F" strokeWidth="2.4" />
          {/* Winged ball emblem */}
          <path d="M7.5 18L16 14.5L15.5 21L7.5 18Z" fill="#FDE68A" />
          <path d="M32.5 18L24 14.5L24.5 21L32.5 18Z" fill="#FDE68A" />
          <circle cx="20" cy="20" r="6" fill="#E0531F" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M16.5 20H23.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#334155" stroke="#CBD5E1" strokeWidth="2" />
          <text
            x="20"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            {teamId.slice(0, 3)}
          </text>
        </svg>
      );
  }
}
