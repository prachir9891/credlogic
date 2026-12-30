import React, { useId } from 'react';

export function BrandMark({ inverted = false, showTagline = false, size = 'md' }) {
  const uid = useId();
  const cGradId = `cl-c-grad-${uid}`;
  const circuitGradId = `cl-circuit-grad-${uid}`;

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-13 h-13',
    xl: 'w-16 h-16 sm:w-20 sm:h-20',
    '2xl': 'w-20 h-20 sm:w-24 sm:h-24',
  };
  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
    '2xl': 'text-3xl sm:text-4xl xl:text-[42px]',
  };
  const taglineSizes = {
    sm: 'mt-1 text-[10px] gap-1',
    md: 'mt-1 text-[10.5px] gap-1.5',
    lg: 'mt-1.5 text-[11px] gap-1.5',
    xl: 'mt-1.5 text-xs gap-1.5',
    '2xl': 'mt-2 text-xs sm:text-[13px] gap-2',
  };

  const isLarge = size === 'xl' || size === '2xl';

  return (
    <div className={`inline-flex items-center select-none ${isLarge ? 'gap-4' : 'gap-2.5'}`}>
      {/* Crisp vector emblem in CredLogic's Navy, Royal Blue, Cyan & Vibrant Amber palette */}
      <div className="relative shrink-0">
        {isLarge && (
          <div
            className={`absolute -inset-2 rounded-full blur-lg ${
              inverted
                ? 'bg-gradient-to-tr from-[#FF9E00]/30 via-[#0B57E3]/30 to-[#3CCBFF]/30'
                : 'bg-gradient-to-tr from-[#0B57E3]/20 via-[#3CCBFF]/20 to-[#FF9E00]/25'
            }`}
            aria-hidden="true"
          />
        )}
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative ${iconSizes[size]} shrink-0`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={cGradId} x1="8" y1="10" x2="46" y2="54" gradientUnits="userSpaceOnUse">
              <stop stopColor={inverted ? '#FFB02E' : '#0B57E3'} />
              <stop offset="0.6" stopColor={inverted ? '#F5821F' : '#0A3FBC'} />
              <stop offset="1" stopColor={inverted ? '#FF9E00' : '#04103A'} />
            </linearGradient>
            <linearGradient id={circuitGradId} x1="12" y1="15" x2="50" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFC04D" />
              <stop offset="0.55" stopColor="#FF9E00" />
              <stop offset="1" stopColor="#E85D0C" />
            </linearGradient>
          </defs>

          {/* Outer C arc */}
          <path
            d="M46 16.5C41.8 12.4 36.2 10 30 10C17.8 10 8 19.8 8 32C8 44.2 17.8 54 30 54C36.4 54 42.1 51.3 46.2 47"
            stroke={`url(#${cGradId})`}
            strokeWidth="8.5"
            strokeLinecap="round"
          />

          {/* Horizontal circuit node */}
          <line
            x1="15"
            y1="32"
            x2="26"
            y2="32"
            stroke={inverted ? '#3CCBFF' : '#04103A'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx="12.5"
            cy="32"
            r="4"
            fill={inverted ? '#04103A' : '#FFFFFF'}
            stroke={`url(#${circuitGradId})`}
            strokeWidth="2.8"
          />

          {/* Circuit L */}
          <path
            d="M27 19V42H46"
            stroke={`url(#${circuitGradId})`}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="27"
            cy="15.5"
            r="3.8"
            fill={inverted ? '#04103A' : '#FFFFFF'}
            stroke={`url(#${circuitGradId})`}
            strokeWidth="2.6"
          />
          <circle
            cx="49.5"
            cy="42"
            r="3.8"
            fill={inverted ? '#04103A' : '#FFFFFF'}
            stroke={`url(#${circuitGradId})`}
            strokeWidth="2.6"
          />

          {/* Checkmark */}
          <path
            d="M34 27.5L38.5 32L47 22.5"
            stroke={inverted ? '#FFFFFF' : '#04103A'}
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none text-left">
        <span className={`font-heading font-extrabold tracking-tight ${textSizes[size]}`}>
          <span className={inverted ? 'text-white' : 'text-[#04103A]'}>Cred</span>
          <span className={inverted ? 'text-[#FFB02E]' : 'text-[#0B57E3]'}>Logic</span>
        </span>
        {showTagline && (
          <span
            className={`${taglineSizes[size]} font-bold tracking-wider uppercase flex items-center ${
              inverted ? 'text-[#C9D8FA]' : 'text-[#33467C]'
            }`}
          >
            <span>Track</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF9E00]" />
            <span>Manage</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0B57E3]" />
            <span>Recover</span>
          </span>
        )}
      </div>
    </div>
  );
}
