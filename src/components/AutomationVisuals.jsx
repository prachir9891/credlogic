import React from 'react';

export function StandardAndroidAutomationArt() {
  return (
    <div className="relative w-full aspect-[16/9] max-h-[300px] bg-gradient-to-br from-[#061B4E] via-[#0A4DA2] to-[#030D2E] overflow-hidden select-none">
      {/* Subtle perspective grid */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="auto-grid-1" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#auto-grid-1)" />
      </svg>

      {/* Ambient glows */}
      <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-[#38BDF8]/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 right-6 w-48 h-48 rounded-full bg-[#FF9E00]/25 blur-3xl pointer-events-none" />

      <svg viewBox="0 0 480 300" className="relative z-10 w-full h-full p-3" aria-hidden="true">
        <defs>
          <linearGradient id="gearGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="55%" stopColor="#FF9E00" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="phoneShellA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
          <linearGradient id="screenBlueA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#030D2E" />
          </linearGradient>
          <filter id="drop3d" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#010514" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Animated Orbital Automation Ring */}
        <ellipse
          cx="240"
          cy="155"
          rx="185"
          ry="72"
          transform="rotate(-8 240 155)"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <ellipse
          cx="240"
          cy="155"
          rx="185"
          ry="72"
          transform="rotate(-8 240 155)"
          fill="none"
          stroke="#FF9E00"
          strokeWidth="3"
          strokeDasharray="14 10"
          className="animate-dash-flow"
        />

        {/* Rotating 3D Amber Gear (Left) */}
        <g filter="url(#drop3d)" transform="translate(106 136)">
          <g className="animate-spin-slow">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="-7"
                y="-40"
                width="14"
                height="14"
                rx="3"
                fill="url(#gearGold)"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="31" fill="url(#gearGold)" />
            <circle r="14" fill="#030D2E" />
            <circle r="7" fill="#38BDF8" />
          </g>
        </g>

        {/* Smaller Counter-Rotating Cyan Glass Gear (Right) */}
        <g filter="url(#drop3d)" transform="translate(366 106)">
          <g className="animate-spin-reverse">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <rect
                key={deg}
                x="-6"
                y="-31"
                width="12"
                height="12"
                rx="3"
                fill="#38BDF8"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="24" fill="#E0F2FE" />
            <circle r="10" fill="#0A4DA2" />
          </g>
        </g>

        {/* Center 3D Android Phone */}
        <g filter="url(#drop3d)">
          <rect x="182" y="28" width="116" height="236" rx="24" fill="url(#phoneShellA)" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <rect x="190" y="36" width="100" height="220" rx="18" fill="url(#screenBlueA)" />
          <circle cx="240" cy="46" r="4" fill="#020617" />

          {/* QR Code Module */}
          <rect x="210" y="66" width="60" height="60" rx="12" fill="rgba(255,255,255,0.94)" />
          <rect x="220" y="76" width="16" height="16" rx="3" fill="#030D2E" />
          <rect x="244" y="76" width="16" height="16" rx="3" fill="#030D2E" />
          <rect x="220" y="100" width="16" height="16" rx="3" fill="#030D2E" />
          <rect x="244" y="100" width="16" height="16" rx="4" fill="#FF9E00" />

          {/* Automated Timeline Progress Bars */}
          <rect x="206" y="146" width="68" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
          <rect x="206" y="146" width="48" height="10" rx="5" fill="#10B981" />

          <rect x="206" y="168" width="68" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
          <rect x="206" y="168" width="58" height="10" rx="5" fill="url(#gearGold)" />

          {/* Lock / Shield Badge */}
          <circle cx="240" cy="214" r="22" fill="url(#gearGold)" />
          <path d="M233 213v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#030D2E" strokeWidth="3" strokeLinecap="round" />
          <rect x="229" y="212" width="22" height="16" rx="4" fill="#030D2E" />
        </g>

        {/* Floating Emerald Check Node */}
        <g filter="url(#drop3d)">
          <rect x="314" y="182" width="118" height="58" rx="14" fill="rgba(255,255,255,0.95)" />
          <circle cx="342" cy="211" r="14" fill="#10B981" />
          <path d="M336 211l4 4 8-8" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="366" y="201" width="50" height="8" rx="4" fill="#030D2E" />
          <rect x="366" y="215" width="34" height="6" rx="3" fill="#64748B" />
        </g>
      </svg>
    </div>
  );
}

export function GoogleDlcAutomationArt() {
  return (
    <div className="relative w-full aspect-[16/9] max-h-[300px] bg-gradient-to-br from-[#020A24] via-[#061A4D] to-[#030D2E] overflow-hidden select-none">
      {/* Subtle perspective grid */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="auto-grid-2" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#38BDF8" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#auto-grid-2)" />
      </svg>

      {/* Ambient glows */}
      <div className="absolute top-2 left-10 w-44 h-44 rounded-full bg-[#38BDF8]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-48 h-48 rounded-full bg-[#FF9E00]/25 blur-3xl pointer-events-none" />

      <svg viewBox="0 0 480 300" className="relative z-10 w-full h-full p-3" aria-hidden="true">
        <defs>
          <linearGradient id="dlcAmber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="100%" stopColor="#FF9E00" />
          </linearGradient>
          <linearGradient id="dlcCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <filter id="dropDlc" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000412" floodOpacity="0.65" />
          </filter>
        </defs>

        {/* Animated Data Pipeline Tracks from Cloud Hub to Smartphone */}
        <path
          d="M148 112 C 215 112, 225 148, 286 148"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.25"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M148 112 C 215 112, 225 148, 286 148"
          fill="none"
          stroke="#FF9E00"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="12 12"
          className="animate-dash-flow"
        />
        <path
          d="M148 192 C 210 192, 230 176, 286 176"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 14"
          className="animate-dash-flow"
        />

        {/* Left: 3D Cloud & IMEI Microchip Hub */}
        <g filter="url(#dropDlc)">
          <rect x="34" y="54" width="128" height="104" rx="22" fill="rgba(255,255,255,0.1)" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
          <path
            d="M72 114h52a16 16 0 0 0 2-31.8A22 22 0 0 0 83 76a18 18 0 0 0-11 38Z"
            fill="url(#dlcCyan)"
          />
          <circle cx="91" cy="100" r="6" fill="#030D2E" />
          <path d="M97 100h18v4h-5v4h-4v-4h-9Z" fill="#030D2E" />
        </g>

        {/* Bottom-Left: Automated IMEI Chip Node */}
        <g filter="url(#dropDlc)">
          <rect x="44" y="176" width="110" height="72" rx="16" fill="#0B2270" stroke="rgba(255,158,0,0.5)" strokeWidth="1.5" />
          <rect x="64" y="196" width="28" height="28" rx="7" fill="url(#dlcAmber)" />
          <rect x="71" y="203" width="14" height="14" rx="3" fill="#030D2E" />
          <rect x="102" y="200" width="38" height="7" rx="3.5" fill="#FFFFFF" />
          <rect x="102" y="214" width="26" height="6" rx="3" fill="#38BDF8" />
        </g>

        {/* Right: 3D Android Phone with DLC Security Shield */}
        <g filter="url(#dropDlc)">
          <rect x="288" y="30" width="126" height="240" rx="26" fill="#1E293B" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <rect x="296" y="38" width="110" height="224" rx="20" fill="#061649" />
          <circle cx="351" cy="48" r="4" fill="#020617" />

          <circle cx="351" cy="134" r="48" fill="#FF9E00" fillOpacity="0.16" />
          <path
            d="M351 88 L387 104 V134 C387 158 370 176 351 184 C332 176 315 158 315 134 V104 Z"
            fill="url(#dlcAmber)"
          />
          <path d="M342 132v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#030D2E" strokeWidth="4" strokeLinecap="round" />
          <rect x="337" y="131" width="28" height="22" rx="5" fill="#030D2E" />
          <circle cx="351" cy="142" r="3" fill="#FF9E00" />

          <rect x="315" y="200" width="72" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
          <rect x="315" y="200" width="54" height="10" rx="5" fill="#38BDF8" />
          <rect x="323" y="222" width="56" height="18" rx="9" fill="#10B981" />
          <path d="M345 231l4 4 8-8" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Floating Key Pulse Badge */}
        <g filter="url(#dropDlc)">
          <circle cx="222" cy="128" r="22" fill="url(#dlcAmber)" />
          <circle cx="216" cy="128" r="5.5" fill="none" stroke="#030D2E" strokeWidth="2.6" />
          <path d="M221 128h12m-4 0v4" stroke="#030D2E" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
