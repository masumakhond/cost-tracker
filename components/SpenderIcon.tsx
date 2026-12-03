import React from 'react';
import { SpenderType } from '@/lib/types';

interface SpenderIconProps {
  spender: SpenderType | string;
  size?: number;
  className?: string;
}

/**
 * Renders cute, warm, full-color illustrated icons for each family spender:
 * - Shared: Cute family trio (father, mother, and child)
 * - Masum: Cute man avatar
 * - Toyeeba: Cute woman avatar
 * - Nida: Cute child / little girl avatar with twin puffs
 * - Parents: Cute father & mother couple with a small heart
 */
export function SpenderIcon({ spender, size = 18, className = '' }: SpenderIconProps) {
  const svgProps = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    className: `shrink-0 ${className}`.trim(),
    'aria-hidden': true as const,
  };

  switch (spender) {
    case 'Shared':
      return (
        <svg {...svgProps}>
          {/* Father (left) */}
          <path d="M2.5 27c0-4 2.8-6.5 6.5-6.5s6.5 2.5 6.5 6.5H2.5z" fill="#0D9488" />
          <circle cx="9" cy="12" r="5" fill="#FDE2C8" />
          <path d="M4.2 11.2c.3-3 2.4-4.8 4.9-4.8 2.6 0 4.6 1.7 4.8 4.4-.9-.9-2.2-1.3-3.6-1.1-1.9.3-3.5.9-6.1 1.5z" fill="#1E293B" />
          <circle cx="7.3" cy="12.5" r="0.7" fill="#1E293B" />
          <circle cx="10.7" cy="12.5" r="0.7" fill="#1E293B" />
          <circle cx="6.2" cy="13.8" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <circle cx="11.8" cy="13.8" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <path d="M7.8 14.5c.7.7 1.7.7 2.4 0" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />

          {/* Mother (right) */}
          <path d="M17.5 11.5c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5v5.8c0 .8-.5 1.4-1.2 1.4h-8.6c-.7 0-1.2-.6-1.2-1.4v-5.8z" fill="#334155" />
          <path d="M16.5 27c0-4 2.8-6.5 6.5-6.5s6.5 2.5 6.5 6.5h-13z" fill="#EC4899" />
          <circle cx="23" cy="12" r="4.8" fill="#FFE6D4" />
          <path d="M18.3 11.2c.6-2.4 2.4-3.8 4.7-3.8s4.1 1.4 4.7 3.8c-1.4-.6-2.8-1-4.7-1s-3.3.4-4.7 1z" fill="#334155" />
          <circle cx="21.3" cy="12.5" r="0.7" fill="#1E293B" />
          <circle cx="24.7" cy="12.5" r="0.7" fill="#1E293B" />
          <circle cx="20.2" cy="13.8" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <circle cx="25.8" cy="13.8" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <path d="M21.8 14.5c.7.7 1.7.7 2.4 0" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />

          {/* Child (center front) */}
          <path d="M10.2 29.5c0-3.2 2.5-5.3 5.8-5.3s5.8 2.1 5.8 5.3H10.2z" fill="#8B5CF6" />
          <circle cx="16" cy="19.5" r="4.3" fill="#FFECD9" />
          <path d="M11.8 18.8c.4-2.3 2.1-3.8 4.2-3.8s3.8 1.5 4.2 3.8c-1.2-.7-2.6-1-4.2-1s-3 .3-4.2 1z" fill="#1E293B" />
          <circle cx="16" cy="14.3" r="1.3" fill="#F472B6" />
          <circle cx="14.4" cy="19.8" r="0.65" fill="#1E293B" />
          <circle cx="17.6" cy="19.8" r="0.65" fill="#1E293B" />
          <circle cx="13.3" cy="21" r="0.85" fill="#FDA4AF" opacity="0.85" />
          <circle cx="18.7" cy="21" r="0.85" fill="#FDA4AF" opacity="0.85" />
          <path d="M14.9 21.6c.6.6 1.6.6 2.2 0" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'Masum':
      return (
        <svg {...svgProps}>
          {/* Shirt & cute white collar */}
          <path d="M5 29c0-5.2 4.6-8.5 11-8.5s11 3.3 11 8.5H5z" fill="#0D9488" />
          <path d="M12.5 20.8L16 25l3.5-4.2" fill="#FFFFFF" />
          {/* Ears */}
          <circle cx="8.5" cy="14" r="1.8" fill="#FCD5B5" />
          <circle cx="23.5" cy="14" r="1.8" fill="#FCD5B5" />
          {/* Face */}
          <circle cx="16" cy="13.5" r="7.4" fill="#FDE2C8" />
          {/* Cute fluffy dark hair */}
          <path
            d="M8.5 12.6c0-4.6 3.3-8.1 7.6-8.1 4.4 0 7.4 3.4 7.4 7.8-.7-1.6-2-2.6-3.8-2.9-2.2-.3-4.3.7-6.4.8-1.9.1-3.4.9-4.8 2.4z"
            fill="#1E293B"
          />
          {/* Sparkling eyes */}
          <circle cx="13.2" cy="13.8" r="1.05" fill="#1E293B" />
          <circle cx="18.8" cy="13.8" r="1.05" fill="#1E293B" />
          <circle cx="13.5" cy="13.4" r="0.35" fill="#FFFFFF" />
          <circle cx="19.1" cy="13.4" r="0.35" fill="#FFFFFF" />
          {/* Rosy cheeks & happy smile */}
          <circle cx="11.2" cy="15.8" r="1.3" fill="#FDA4AF" opacity="0.8" />
          <circle cx="20.8" cy="15.8" r="1.3" fill="#FDA4AF" opacity="0.8" />
          <path d="M13.8 16.8c1.2 1.2 3.2 1.2 4.4 0" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'Toyeeba':
      return (
        <svg {...svgProps}>
          {/* Flowing dark hair back */}
          <path
            d="M7.2 14.5c0-5.4 3.8-9.5 8.8-9.5s8.8 4.1 8.8 9.5v7.5c0 1.4-1 2.4-2.3 2.4H9.5c-1.3 0-2.3-1-2.3-2.4v-7.5z"
            fill="#1E293B"
          />
          {/* Cute pink outfit */}
          <path d="M5.5 29c0-4.8 4.4-8 10.5-8s10.5 3.2 10.5 8H5.5z" fill="#EC4899" />
          <path d="M13 21.2c1.2 1.8 4.8 1.8 6 0" stroke="#FBCFE8" strokeWidth="1.6" strokeLinecap="round" />
          {/* Face */}
          <circle cx="16" cy="13.8" r="6.8" fill="#FFE6D4" />
          {/* Cute parted bangs */}
          <path
            d="M9.2 12.8c.7-3.4 3.4-5.4 6.8-5.4s6.1 2 6.8 5.4c-2.2-.8-4.3-1.8-6.8-3.1-2.5 1.3-4.6 2.3-6.8 3.1z"
            fill="#1E293B"
          />
          {/* Cute little pink hairbow / flower */}
          <circle cx="21.8" cy="9.2" r="2" fill="#F472B6" />
          <circle cx="21.8" cy="9.2" r="0.7" fill="#FEF08A" />
          {/* Cute eyes with sparkle */}
          <circle cx="13.4" cy="14.2" r="1.05" fill="#1E293B" />
          <circle cx="18.6" cy="14.2" r="1.05" fill="#1E293B" />
          <circle cx="13.7" cy="13.8" r="0.35" fill="#FFFFFF" />
          <circle cx="18.9" cy="13.8" r="0.35" fill="#FFFFFF" />
          {/* Rosy cheeks & sweet smile */}
          <circle cx="11.4" cy="16" r="1.25" fill="#FDA4AF" opacity="0.85" />
          <circle cx="20.6" cy="16" r="1.25" fill="#FDA4AF" opacity="0.85" />
          <path d="M14 16.9c1.1 1.1 2.9 1.1 4 0" stroke="#9A3412" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );

    case 'Nida':
      return (
        <svg {...svgProps}>
          {/* Cute twin hair puffs */}
          <circle cx="8" cy="10.2" r="3.2" fill="#1E293B" />
          <circle cx="24" cy="10.2" r="3.2" fill="#1E293B" />
          {/* Cute purple/pink ribbons */}
          <circle cx="9.8" cy="11.2" r="1.3" fill="#F472B6" />
          <circle cx="22.2" cy="11.2" r="1.3" fill="#F472B6" />
          {/* Cute lavender outfit with round collar */}
          <path d="M7 29c0-4.2 3.8-7 9-7s9 2.8 9 7H7z" fill="#8B5CF6" />
          <path d="M12.2 22.4c1.2 1.6 6.4 1.6 7.6 0" fill="#FFFFFF" />
          {/* Big chubby cute face */}
          <circle cx="16" cy="15" r="7.4" fill="#FFECD9" />
          {/* Cute baby bangs */}
          <path
            d="M8.9 13.4c.8-3.6 3.5-5.7 7.1-5.7s6.3 2.1 7.1 5.7c-1.8-.9-3.6-1.3-7.1-1.3s-5.3.4-7.1 1.3z"
            fill="#1E293B"
          />
          {/* Big sparkling kawaii eyes */}
          <circle cx="13.2" cy="15.4" r="1.2" fill="#1E293B" />
          <circle cx="18.8" cy="15.4" r="1.2" fill="#1E293B" />
          <circle cx="13.6" cy="14.9" r="0.45" fill="#FFFFFF" />
          <circle cx="19.2" cy="14.9" r="0.45" fill="#FFFFFF" />
          {/* Rosy cheeks & joyful toddler smile */}
          <circle cx="11" cy="17.2" r="1.45" fill="#FDA4AF" opacity="0.9" />
          <circle cx="21" cy="17.2" r="1.45" fill="#FDA4AF" opacity="0.9" />
          <path d="M13.8 18c1.2 1.3 3.2 1.3 4.4 0" stroke="#9A3412" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'Parents':
      return (
        <svg {...svgProps}>
          {/* Cute small heart above them */}
          <path
            d="M16 8.6c-.8-1-2.4-.9-2.9.3-.4 1 .3 2.1 2.9 3.6 2.6-1.5 3.3-2.6 2.9-3.6-.5-1.2-2.1-1.3-2.9-.3z"
            fill="#F43F5E"
          />
          {/* Father (left) */}
          <path d="M2.5 28c0-4 2.8-6.5 6.8-6.5s6.8 2.5 6.8 6.5H2.5z" fill="#D97706" />
          <circle cx="9.3" cy="15.2" r="5" fill="#FDE2C8" />
          <path d="M4.5 14.5c.3-2.8 2.2-4.6 4.8-4.6s4.5 1.8 4.8 4.6c-1.3-.9-2.8-1.3-4.8-1.3s-3.5.4-4.8 1.3z" fill="#94A3B8" />
          {/* Cute round glasses */}
          <circle cx="7.4" cy="15.5" r="1.45" stroke="#475569" strokeWidth="0.95" fill="#FFFFFF" fillOpacity="0.35" />
          <circle cx="11.2" cy="15.5" r="1.45" stroke="#475569" strokeWidth="0.95" fill="#FFFFFF" fillOpacity="0.35" />
          <path d="M8.85 15.5h.9" stroke="#475569" strokeWidth="0.95" />
          <circle cx="7.4" cy="15.5" r="0.55" fill="#1E293B" />
          <circle cx="11.2" cy="15.5" r="0.55" fill="#1E293B" />
          <circle cx="6.2" cy="17.2" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <circle cx="12.4" cy="17.2" r="0.9" fill="#FDA4AF" opacity="0.8" />
          <path d="M8.1 17.8c.7.7 1.7.7 2.4 0" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />

          {/* Mother (right) */}
          <circle cx="22.7" cy="9.4" r="2.3" fill="#94A3B8" />
          <path d="M15.9 28c0-4 2.8-6.5 6.8-6.5s6.8 2.5 6.8 6.5H15.9z" fill="#F59E0B" />
          <circle cx="22.7" cy="15.2" r="5" fill="#FFE6D4" />
          <path d="M17.9 14.5c.3-2.8 2.2-4.6 4.8-4.6s4.5 1.8 4.8 4.6c-1.4-.7-2.9-1.2-4.8-1.8-1.9.6-3.4 1.1-4.8 1.8z" fill="#94A3B8" />
          <circle cx="20.9" cy="15.5" r="0.7" fill="#1E293B" />
          <circle cx="24.5" cy="15.5" r="0.7" fill="#1E293B" />
          <circle cx="19.6" cy="17" r="0.95" fill="#FDA4AF" opacity="0.85" />
          <circle cx="25.8" cy="17" r="0.95" fill="#FDA4AF" opacity="0.85" />
          <path d="M21.5 17.6c.7.7 1.7.7 2.4 0" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <path d="M6 28c0-4.5 4.2-7.5 10-7.5s10 3 10 7.5H6z" fill="#6366F1" />
          <circle cx="16" cy="13" r="6.5" fill="#FDE2C8" />
          <circle cx="13.6" cy="13.2" r="0.9" fill="#1E293B" />
          <circle cx="18.4" cy="13.2" r="0.9" fill="#1E293B" />
          <path d="M14.2 15.6c1 1 2.6 1 3.6 0" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
  }
}
