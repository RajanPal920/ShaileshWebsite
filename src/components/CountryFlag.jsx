import React from 'react';
import { Globe } from 'lucide-react';

/**
 * Crisp inline vector SVG country flags for 32 markets so every flag renders
 * accurately on Windows, macOS, and mobile browsers with zero network latency.
 */
export default function CountryFlag({ code, country }) {
  const cls =
    'w-8 h-[22px] rounded-[2px] border border-white/25 shrink-0 shadow-none overflow-hidden';

  switch (code) {
    // Middle East & Gulf
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#00732F" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#000000" />
          <rect width="9" height="24" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#006C35" />
          <path d="M9 15.5H27M11 10.5H25" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="18" cy="8.2" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#8A1538" />
          <polygon points="0,0 10,0 13,2 10,4 13,6 10,8 13,10 10,12 13,14 10,16 13,18 10,20 13,22 10,24 0,24" fill="#FFFFFF" />
        </svg>
      );
    case 'OM':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#FFFFFF" />
          <rect width="36" height="8" y="8" fill="#DB161B" />
          <rect width="36" height="8" y="16" fill="#008000" />
          <rect width="10" height="24" x="0" y="0" fill="#DB161B" />
          <circle cx="5" cy="5.5" r="2" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );
    case 'KW':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#007A3D" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#CE1126" />
          <polygon points="0,0 10,7 10,17 0,24" fill="#000000" />
        </svg>
      );
    case 'BH':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#CE1126" />
          <polygon points="0,0 10,0 13.5,2.4 10,4.8 13.5,7.2 10,9.6 13.5,12 10,14.4 13.5,16.8 10,19.2 13.5,21.6 10,24 0,24" fill="#FFFFFF" />
        </svg>
      );
    case 'IQ':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#CE1126" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#000000" />
          <path d="M12 12H24" stroke="#007A3D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    // Europe
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#000000" />
          <rect width="36" height="8" y="8" fill="#DD0000" />
          <rect width="36" height="8" y="16" fill="#FFCE00" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="12" height="24" x="0" fill="#009246" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#CE2B37" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="12" height="24" x="0" fill="#002395" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#ED2939" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="6" y="0" fill="#AA151B" />
          <rect width="36" height="12" y="6" fill="#F1BF00" />
          <rect width="36" height="6" y="18" fill="#AA151B" />
          <rect width="3.5" height="5" x="8" y="9.5" rx="1" fill="#AA151B" />
        </svg>
      );
    case 'NL':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#AE1C28" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#21468B" />
        </svg>
      );
    case 'PL':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="12" y="0" fill="#FFFFFF" />
          <rect width="36" height="12" y="12" fill="#DC143C" />
        </svg>
      );
    case 'TR':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#E30A17" />
          <circle cx="14.5" cy="12" r="5" fill="#FFFFFF" />
          <circle cx="16" cy="12" r="4" fill="#E30A17" />
          <polygon points="21,12 23.2,12.7 22,10.8 22,13.2 23.2,11.3" fill="#FFFFFF" />
        </svg>
      );

    // Asia-Pacific
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="12" y="0" fill="#EF3340" />
          <rect width="36" height="12" y="12" fill="#FFFFFF" />
          <circle cx="9.5" cy="6" r="3.6" fill="#FFFFFF" />
          <circle cx="10.8" cy="6" r="3.1" fill="#EF3340" />
          <circle cx="12.5" cy="4.2" r="0.6" fill="#FFFFFF" />
          <circle cx="14.2" cy="5.8" r="0.6" fill="#FFFFFF" />
          <circle cx="12.5" cy="7.8" r="0.6" fill="#FFFFFF" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
    case 'KR':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5.5" fill="#CD2E3A" />
          <path d="M12.5 12A5.5 5.5 0 0 0 23.5 12A2.75 2.75 0 0 0 18 12A2.75 2.75 0 0 1 12.5 12Z" fill="#0047A0" />
          <path d="M7 6L10 4M7.8 7.2L10.8 5.2M26 4L29 6M25.2 5.2L28.2 7.2M7 18L10 20M26 20L29 18" stroke="#000000" strokeWidth="1.2" />
        </svg>
      );
    case 'MY':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 3.4, 6.8, 10.2, 13.6, 17, 20.4].map((y) => (
            <rect key={y} width="36" height="1.7" y={y} fill="#CC0001" />
          ))}
          <rect width="18" height="13.6" fill="#010066" />
          <circle cx="7.5" cy="6.8" r="3.4" fill="#FFCC00" />
          <circle cx="8.8" cy="6.8" r="2.8" fill="#010066" />
          <circle cx="11.5" cy="6.8" r="1.4" fill="#FFCC00" />
        </svg>
      );
    case 'TH':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="4" y="0" fill="#A51931" />
          <rect width="36" height="4" y="4" fill="#F4F5F8" />
          <rect width="36" height="8" y="8" fill="#2D2A4A" />
          <rect width="36" height="4" y="16" fill="#F4F5F8" />
          <rect width="36" height="4" y="20" fill="#A51931" />
        </svg>
      );
    case 'VN':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#DA251D" />
          <polygon points="18,5.5 19.6,10.5 24.8,10.5 20.6,13.6 22.2,18.5 18,15.5 13.8,18.5 15.4,13.6 11.2,10.5 16.4,10.5" fill="#FFFF00" />
        </svg>
      );
    case 'ID':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="12" y="0" fill="#FF0000" />
          <rect width="36" height="12" y="12" fill="#FFFFFF" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="11" fill="#012169" />
          <path d="M0 0L16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="1.8" />
          <circle cx="8" cy="17.5" r="1.8" fill="#FFFFFF" />
          <circle cx="26" cy="6" r="1.1" fill="#FFFFFF" />
          <circle cx="23" cy="11" r="1.1" fill="#FFFFFF" />
          <circle cx="29" cy="10" r="1.1" fill="#FFFFFF" />
          <circle cx="26" cy="17" r="1.3" fill="#FFFFFF" />
        </svg>
      );

    // Americas
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} width="36" height="2" y={y} fill="#B22234" />
          ))}
          <rect width="16" height="13" fill="#3C3B6E" />
          <circle cx="4" cy="4" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="4" r="0.8" fill="#FFFFFF" />
          <circle cx="12" cy="4" r="0.8" fill="#FFFFFF" />
          <circle cx="6" cy="7" r="0.8" fill="#FFFFFF" />
          <circle cx="10" cy="7" r="0.8" fill="#FFFFFF" />
          <circle cx="4" cy="10" r="0.8" fill="#FFFFFF" />
          <circle cx="8" cy="10" r="0.8" fill="#FFFFFF" />
          <circle cx="12" cy="10" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="9" height="24" x="0" fill="#FF0000" />
          <rect width="18" height="24" x="9" fill="#FFFFFF" />
          <rect width="9" height="24" x="27" fill="#FF0000" />
          <polygon points="18,5 19.6,9 23,8 21,12 23.5,14 19,14.5 18.6,18.5 17.4,18.5 17,14.5 12.5,14 15,12 13,8 16.4,9" fill="#FF0000" />
        </svg>
      );
    case 'MX':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="12" height="24" x="0" fill="#006847" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#CE1126" />
          <circle cx="18" cy="12" r="2.6" fill="#8C6239" />
        </svg>
      );
    case 'BR':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="24" fill="#009C3B" />
          <polygon points="18,3 32,12 18,21 4,12" fill="#FFDF00" />
          <circle cx="18" cy="12" r="4.5" fill="#002776" />
          <path d="M13.6 11.5Q18 10 22.4 13" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        </svg>
      );
    case 'CL':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="12" y="0" fill="#FFFFFF" />
          <rect width="36" height="12" y="12" fill="#D52B1E" />
          <rect width="12" height="12" x="0" y="0" fill="#0039A6" />
          <polygon points="6,3 7,5.8 9.8,5.8 7.5,7.4 8.3,10 6,8.4 3.7,10 4.5,7.4 2.2,5.8 5,5.8" fill="#FFFFFF" />
        </svg>
      );

    // Africa
    case 'ZA':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="12" y="0" fill="#E03C31" />
          <rect width="36" height="12" y="12" fill="#001489" />
          <path d="M0 0L14 12L0 24" fill="#000000" />
          <path d="M0 2L13 12L0 22M13 12H36" stroke="#FFFFFF" strokeWidth="5.5" fill="none" />
          <path d="M0 2L13 12L0 22M13 12H36" stroke="#007749" strokeWidth="3.5" fill="none" />
          <path d="M0 3.2L10.5 12L0 20.8" stroke="#FFB81C" strokeWidth="1.2" fill="none" />
        </svg>
      );
    case 'EG':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="8" y="0" fill="#CE1126" />
          <rect width="36" height="8" y="8" fill="#FFFFFF" />
          <rect width="36" height="8" y="16" fill="#000000" />
          <rect width="3" height="4.5" x="16.5" y="9.8" fill="#C09300" />
        </svg>
      );
    case 'KE':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="36" height="7" y="0" fill="#000000" />
          <rect width="36" height="1.5" y="7" fill="#FFFFFF" />
          <rect width="36" height="7" y="8.5" fill="#BB0000" />
          <rect width="36" height="1.5" y="15.5" fill="#FFFFFF" />
          <rect width="36" height="7" y="17" fill="#006600" />
          <ellipse cx="18" cy="12" rx="2.8" ry="5" fill="#BB0000" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      );
    case 'NG':
      return (
        <svg viewBox="0 0 36 24" className={cls} role="img" aria-label={`${country} flag`}>
          <rect width="12" height="24" x="0" fill="#008751" />
          <rect width="12" height="24" x="12" fill="#FFFFFF" />
          <rect width="12" height="24" x="24" fill="#008751" />
        </svg>
      );

    default:
      return <Globe className="w-6 h-6 text-[#D51F2A] shrink-0" aria-hidden="true" />;
  }
}
