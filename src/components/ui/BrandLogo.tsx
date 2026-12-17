import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'icon' | 'full' | 'horizontal';
  surface?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  isArabic?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'horizontal',
  surface = 'dark',
  size = 'md',
  isArabic = false,
  className = '',
}: BrandLogoProps) {
  const gradId = useId();
  const primaryColor = surface === 'dark' ? '#FFFFFF' : '#0F1626';
  const secondaryColor = surface === 'dark' ? '#94A3B8' : '#64748B';
  const accentColor = 'var(--accent, #3B82F6)';

  const symbolSizes = {
    sm: 'h-7 w-7',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
  };

  const wordmarkHeights = {
    sm: 'h-[15px]',
    md: 'h-[17px]',
    lg: 'h-[21px]',
  };

  const symbol = (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={`${symbolSizes[size]} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      {/* Left ascending chamfered structural beam */}
      <path d="M6 38V11.5L12.5 6V38H6Z" fill={primaryColor} />
      {/* Central interlocking multi-color kinetic bridge */}
      <path d="M14 7.8L30 28V36.2L14 16V7.8Z" fill={`url(#${gradId})`} />
      {/* Forward-vector upper right directional facet */}
      <path d="M23.5 6H30V14.2L23.5 6Z" fill={accentColor} />
      {/* Right descending chamfered structural beam */}
      <path d="M31.5 6H38V32.5L31.5 38V6Z" fill={primaryColor} />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        {symbol}
      </span>
    );
  }

  // Custom geometric SVG wordmark for NERAVEM
  const englishWordmark = (
    <svg
      viewBox="0 0 156 22"
      fill="none"
      className={`${wordmarkHeights[size]} w-auto shrink-0`}
      aria-label="NERAVEM"
      role="img"
    >
      {/* N */}
      <path d="M1 21V1H4.8L14.2 14.5V1H17.6V21H14L4.4 7.3V21H1Z" fill={primaryColor} />
      {/* E */}
      <path d="M25.5 21V1H39V4.3H29.1V9.3H37.8V12.5H29.1V17.7H39.2V21H25.5Z" fill={primaryColor} />
      {/* R */}
      <path
        d="M46.5 21V1H55.5C59.4 1 61.9 3.2 61.9 6.9C61.9 9.8 60.2 11.7 57.5 12.4L62.5 21H58.3L53.7 13H50.1V21H46.5ZM50.1 9.9H55.1C57.2 9.9 58.3 8.8 58.3 7C58.3 5.2 57.2 4.2 55.1 4.2H50.1V9.9Z"
        fill={primaryColor}
      />
      {/* A (with vibrant accent crossbar) */}
      <path d="M68 21L75.4 1H79.6L87 21H83.1L81.4 16H73.6L71.9 21H68ZM74.6 12.9H80.4L77.5 4.4L74.6 12.9Z" fill={primaryColor} />
      <rect x="74.9" y="13.2" width="5.2" height="2.2" fill={accentColor} />
      {/* V */}
      <path d="M97.4 21L90.2 1H94.2L99.4 16.5L104.6 1H108.5L101.3 21H97.4Z" fill={primaryColor} />
      {/* E */}
      <path d="M114.5 21V1H128V4.3H118.1V9.3H126.8V12.5H118.1V17.7H128.2V21H114.5Z" fill={primaryColor} />
      {/* M */}
      <path d="M135.5 21V1H140.2L145.6 13.7L151 1H155.5V21H152V7.2L147 18.8H144.2L139.1 7.2V21H135.5Z" fill={primaryColor} />
    </svg>
  );

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      {symbol}
      {isArabic ? (
        <span className="inline-flex items-baseline gap-2.5">
          <span
            className="font-bold tracking-tight"
            style={{
              color: primaryColor,
              fontSize: size === 'lg' ? '1.35rem' : size === 'sm' ? '1.05rem' : '1.18rem',
            }}
          >
            نيرافيم
          </span>
          <span
            className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.14em]"
            style={{ color: secondaryColor }}
          >
            NERAVEM
          </span>
        </span>
      ) : (
        englishWordmark
      )}
    </span>
  );
}
