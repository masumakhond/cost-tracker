import React from 'react';
import { SpenderType } from '@/lib/types';

interface SpenderIconProps {
  spender: SpenderType | string;
  size?: number;
  className?: string;
}

/**
 * Renders a distinct, crisp icon for each household spender category:
 * - Shared: Family (father, mother, and child)
 * - Masum: Man
 * - Toyeeba: Woman
 * - Nida: Child
 * - Parents: Father & Mother pair
 */
export function SpenderIcon({ spender, size = 16, className = '' }: SpenderIconProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `shrink-0 ${className}`.trim(),
    'aria-hidden': true as const,
  };

  switch (spender) {
    case 'Shared':
      // Family: Father (left), Mother (right), and Child (center-front)
      return (
        <svg {...commonProps}>
          {/* Father */}
          <circle cx="5.5" cy="6.5" r="2.2" />
          <path d="M2 18.5c0-2.6 1.6-4.5 3.5-4.5 1.1 0 2 .5 2.7 1.3" />
          {/* Mother */}
          <circle cx="18.5" cy="6.5" r="2.2" />
          <path d="M15.8 15.3c.7-.8 1.6-1.3 2.7-1.3 1.9 0 3.5 1.9 3.5 4.5" />
          {/* Child in center */}
          <circle cx="12" cy="11.2" r="1.9" />
          <path d="M8.5 20c0-2.3 1.6-4 3.5-4s3.5 1.7 3.5 4" />
        </svg>
      );

    case 'Masum':
      // Man icon
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7.5" r="3.4" />
          <path d="M8.8 6.4c.7-1.7 2-2.4 3.4-2.4 1.5 0 2.7.7 3.2 2.2" />
          <path d="M5 20.5c0-3.6 3.1-6 7-6s7 2.4 7 6" />
          <path d="M10.2 14.8L12 17.5l1.8-2.7" />
        </svg>
      );

    case 'Toyeeba':
      // Woman icon
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7.8" r="3.1" />
          <path d="M7.6 12.6c-.7-1.5-.8-3.4-.3-5.1C8 4.8 9.8 3.5 12 3.5s4 1.3 4.7 4c.5 1.7.4 3.6-.3 5.1" />
          <path d="M5.5 20.5c.4-3.3 3.1-5.5 6.5-5.5s6.1 2.2 6.5 5.5" />
        </svg>
      );

    case 'Nida':
      // Child icon
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="9.5" r="4.3" />
          <path d="M11.6 5.2c.2-1.4 1.5-2.2 2.6-1.7" />
          <circle cx="10.4" cy="9.2" r="0.5" fill="currentColor" stroke="none" />
          <circle cx="13.6" cy="9.2" r="0.5" fill="currentColor" stroke="none" />
          <path d="M10.4 11.2c.5.6 1.1.9 1.6.9s1.1-.3 1.6-.9" />
          <path d="M7.2 20.5c.5-2.7 2.4-4.3 4.8-4.3s4.3 1.6 4.8 4.3" />
        </svg>
      );

    case 'Parents':
      // Parents (Father & Mother side by side)
      return (
        <svg {...commonProps}>
          {/* Father (left) */}
          <circle cx="7.5" cy="7.2" r="2.6" />
          <path d="M2.5 19.5c0-3 2.1-5.1 5-5.1 1.4 0 2.7.6 3.6 1.5" />
          {/* Mother (right) */}
          <circle cx="16.5" cy="7.2" r="2.6" />
          <path d="M13.6 7.5c.2-2.2 1.4-3.4 2.9-3.4s2.7 1.2 2.9 3.4" />
          <path d="M12.9 15.9c.9-.9 2.2-1.5 3.6-1.5 2.9 0 5 2.1 5 5.1" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5.5 20.5c.4-3.3 3.1-5.5 6.5-5.5s6.1 2.2 6.5 5.5" />
        </svg>
      );
  }
}
