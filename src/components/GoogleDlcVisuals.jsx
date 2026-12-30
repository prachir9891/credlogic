import React from 'react';

export function DlcStepRegisterArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #0D5BE8 0%, #04103A 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Background subtle circles */}
        <circle cx="200" cy="125" r="95" stroke="#3CCBFF" strokeOpacity="0.16" strokeWidth="2" strokeDasharray="6 6" fill="none" />

        {/* Left: Smartphone Box w/ Barcode IMEI */}
        <rect x="34" y="48" width="136" height="154" rx="18" fill="#FFFFFF" />
        <rect x="52" y="66" width="100" height="36" rx="8" fill="#EDF3FF" stroke="#BFD0F2" strokeWidth="2" />
        {/* Barcode bars */}
        <g fill="#04103A">
          <rect x="64" y="74" width="4" height="20" />
          <rect x="72" y="74" width="2" height="20" />
          <rect x="78" y="74" width="6" height="20" />
          <rect x="88" y="74" width="3" height="20" />
          <rect x="95" y="74" width="5" height="20" />
          <rect x="104" y="74" width="2" height="20" />
          <rect x="110" y="74" width="6" height="20" />
          <rect x="120" y="74" width="3" height="20" />
          <rect x="127" y="74" width="4" height="20" />
          <rect x="135" y="74" width="5" height="20" />
        </g>
        <rect x="52" y="114" width="76" height="9" rx="4.5" fill="#04103A" />
        <rect x="52" y="130" width="54" height="7" rx="3.5" fill="#64748B" />
        {/* Register Button pill */}
        <rect x="52" y="154" width="100" height="28" rx="14" fill="#FF9E00" />
        <rect x="72" y="165" width="60" height="6" rx="3" fill="#04103A" />

        {/* Center Sync Arrow */}
        <path d="M182 125h34" stroke="#FFB02E" strokeWidth="5" strokeLinecap="round" />
        <path d="M206 114l12 11-12 11" stroke="#FFB02E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Right: Cloud IMEI Console Card */}
        <rect x="230" y="54" width="136" height="142" rx="20" fill="#0A1F63" stroke="#3CCBFF" strokeWidth="2.5" />
        <circle cx="298" cy="106" r="28" fill="#0B57E3" />
        <path d="M276 114h44a12 12 0 0 0 2-23.8A17 17 0 0 0 286 85a14 14 0 0 0-10 29Z" fill="#3CCBFF" />
        <circle cx="298" cy="158" r="14" fill="#10B981" />
        <path d="M291 158l5 5 9-9" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  );
}

export function DlcStepAutoSetupArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #38BDF8 0%, #0B57E3 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Cloud Sending Auto-Config at Top Left */}
        <rect x="34" y="42" width="118" height="72" rx="18" fill="#04103A" />
        <path d="M62 84h58a14 14 0 0 0 2-27.8A19 19 0 0 0 78 51a15 15 0 0 0-16 33Z" fill="#3CCBFF" />
        <circle cx="91" cy="70" r="8" fill="#FFB02E" />

        {/* Dashed Auto-Download Path */}
        <path d="M158 78 C 194 78, 200 108, 224 114" stroke="#FFFFFF" strokeWidth="4.5" strokeDasharray="8 6" strokeLinecap="round" fill="none" />
        <path d="M214 104l12 11-12 10" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Center-Right Phone Powering On & Auto-Installing Shield */}
        <rect x="232" y="26" width="122" height="198" rx="26" fill="#04103A" />
        <rect x="240" y="34" width="106" height="182" rx="20" fill="#FFFFFF" />
        <circle cx="293" cy="43" r="3.5" fill="#04103A" />

        {/* Wi-Fi Arcs */}
        <path d="M279 66c8-8 20-8 28 0" stroke="#0B57E3" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M285 73c5-5 11-5 16 0" stroke="#0B57E3" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <circle cx="293" cy="80" r="3" fill="#FF9E00" />

        {/* Shield Badge Auto Installed */}
        <path d="M293 94l26 10v16c0 14-11 25-26 30-15-5-26-16-26-30v-16l26-10Z" fill="#FFB02E" />
        <path d="M283 118l7 7 14-14" stroke="#04103A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Progress Bar Complete */}
        <rect x="256" y="164" width="74" height="10" rx="5" fill="#E2E8F0" />
        <rect x="256" y="164" width="74" height="10" rx="5" fill="#10B981" />
        <rect x="264" y="184" width="58" height="14" rx="7" fill="#04103A" />

        {/* Zero Manual Setup Pill */}
        <rect x="34" y="142" width="150" height="58" rx="16" fill="#FFFFFF" />
        <circle cx="62" cy="171" r="14" fill="#10B981" />
        <path d="M56 171l4 4 8-8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="86" y="161" width="78" height="8" rx="4" fill="#04103A" />
        <rect x="86" y="175" width="58" height="6" rx="3" fill="#64748B" />
      </svg>
    </div>
  );
}

export function DlcStepMissLockArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #FFC857 0%, #F5821F 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Left: Locked Phone Screen */}
        <rect x="52" y="24" width="122" height="202" rx="24" fill="#04103A" />
        <rect x="60" y="32" width="106" height="186" rx="18" fill="#0A1F63" />
        <circle cx="113" cy="42" r="3.5" fill="#04103A" />

        {/* Padlock in Phone */}
        <circle cx="113" cy="96" r="30" fill="#FFB02E" fillOpacity="0.2" />
        <path d="M101 94v-8a12 12 0 0 1 24 0v8" stroke="#FFB02E" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="93" y="92" width="40" height="28" rx="6" fill="#FFB02E" />
        <circle cx="113" cy="106" r="4" fill="#04103A" />

        <rect x="74" y="136" width="78" height="8" rx="4" fill="#FFFFFF" />
        <rect x="84" y="150" width="58" height="6" rx="3" fill="#C9D8FA" />
        <rect x="74" y="172" width="78" height="26" rx="10" fill="#10B981" />
        <rect x="90" y="182" width="46" height="6" rx="3" fill="#FFFFFF" />

        {/* Right: SOS & Shop Support Card (Always Open) */}
        <rect x="200" y="54" width="160" height="142" rx="20" fill="#FFFFFF" />
        <circle cx="240" cy="96" r="20" fill="#10B981" />
        {/* Phone Call SVG */}
        <path
          d="M233 88c2 8 8 14 16 16l4-4c1-1 3-1 4 0l4 3c1 1 1 3 0 4l-3 3c-2 2-6 2-11-1-8-4-14-10-18-18-3-5-3-9-1-11l3-3c1-1 3-1 4 0l3 4c1 1 1 3 0 4l-4 4Z"
          fill="#FFFFFF"
          transform="translate(2 -2) scale(0.95)"
        />
        <rect x="272" y="84" width="68" height="10" rx="5" fill="#04103A" />
        <rect x="272" y="100" width="48" height="7" rx="3.5" fill="#10B981" />

        <rect x="220" y="134" width="120" height="42" rx="12" fill="#EDF3FF" />
        <circle cx="244" cy="155" r="10" fill="#0B57E3" />
        <rect x="262" y="148" width="64" height="7" rx="3.5" fill="#04103A" />
        <rect x="262" y="159" width="44" height="5" rx="2.5" fill="#64748B" />
      </svg>
    </div>
  );
}

export function DlcStepReleaseArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #10B981 0%, #047857 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Celebration Sparks */}
        <circle cx="88" cy="64" r="7" fill="#FFC04D" />
        <circle cx="312" cy="70" r="8" fill="#FFC04D" />
        <circle cx="70" cy="168" r="5" fill="#FFFFFF" fillOpacity="0.65" />
        <circle cx="332" cy="162" r="6" fill="#3CCBFF" />

        {/* Center Unlocked Phone Card */}
        <rect x="138" y="24" width="124" height="202" rx="24" fill="#04103A" />
        <rect x="146" y="32" width="108" height="186" rx="18" fill="#FFFFFF" />
        <circle cx="200" cy="41" r="3.5" fill="#04103A" />

        {/* Open Padlock Green Circle */}
        <circle cx="200" cy="100" r="34" fill="#D1FAE5" />
        {/* Open Shackle */}
        <path d="M188 98v-9a12 12 0 0 1 24 0" stroke="#059669" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="180" y="96" width="40" height="28" rx="6" fill="#10B981" />
        <path d="M193 110l5 5 10-10" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        <rect x="164" y="148" width="72" height="10" rx="5" fill="#04103A" />
        <rect x="172" y="164" width="56" height="7" rx="3.5" fill="#64748B" />
        <rect x="162" y="182" width="76" height="20" rx="10" fill="#10B981" />
      </svg>
    </div>
  );
}

export function DlcCloudBatchArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #06B6D4 0%, #0A4DA2 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Top Cloud Console */}
        <rect x="120" y="24" width="160" height="68" rx="18" fill="#04103A" />
        <path d="M150 64h42a10 10 0 0 0 1-19.8A13 13 0 0 0 162 40a11 11 0 0 0-12 24Z" fill="#3CCBFF" />
        <rect x="204" y="45" width="56" height="8" rx="4" fill="#FFFFFF" />
        <rect x="204" y="59" width="40" height="6" rx="3" fill="#FFB02E" />

        {/* 3 Connector Beams */}
        <path d="M165 92 L92 128 M200 92 L200 128 M235 92 L308 128" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="6 5" strokeLinecap="round" />

        {/* 3 Synchronized Phones Below */}
        {[52, 160, 268].map((x) => (
          <g key={x}>
            <rect x={x} y="130" width="80" height="100" rx="16" fill="#FFFFFF" />
            <circle cx={x + 40} cy="166" r="16" fill="#EDF3FF" />
            <path
              d={`M${x + 40} 154l12 5v8c0 7-5 12-12 15-7-3-12-8-12-15v-8l12-5Z`}
              fill="#0B57E3"
            />
            <rect x={x + 18} y="194" width="44" height="8" rx="4" fill="#04103A" />
            <rect x={x + 24} y="208" width="32" height="10" rx="5" fill="#10B981" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function DlcSosClearArt() {
  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #0A256E 0%, #030D2E 100%)' }}
    >
      <svg viewBox="0 0 400 250" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Left: Restricted Apps (Dimmed) */}
        <rect x="34" y="42" width="150" height="166" rx="18" fill="#0A1F63" stroke="#FFFFFF" strokeOpacity="0.15" strokeWidth="2" />
        <rect x="52" y="58" width="76" height="8" rx="4" fill="#FFB02E" />
        <g opacity="0.35">
          <rect x="52" y="84" width="48" height="48" rx="12" fill="#FFFFFF" />
          <rect x="114" y="84" width="48" height="48" rx="12" fill="#FFFFFF" />
          <rect x="52" y="144" width="48" height="48" rx="12" fill="#FFFFFF" />
          <rect x="114" y="144" width="48" height="48" rx="12" fill="#FFFFFF" />
        </g>

        {/* Right: Always-Open SOS & Store Support */}
        <rect x="208" y="42" width="158" height="166" rx="18" fill="#FFFFFF" />
        <rect x="226" y="60" width="122" height="58" rx="14" fill="#D1FAE5" />
        <circle cx="256" cy="89" r="16" fill="#10B981" />
        <path d="M250 89l4 4 8-8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="282" y="79" width="52" height="8" rx="4" fill="#04103A" />
        <rect x="282" y="93" width="38" height="6" rx="3" fill="#059669" />

        <rect x="226" y="132" width="122" height="58" rx="14" fill="#EDF3FF" />
        <circle cx="256" cy="161" r="16" fill="#0B57E3" />
        <path d="M256 151l10 4v6c0 6-4 10-10 12-6-2-10-6-10-12v-6l10-4Z" fill="#FFB02E" />
        <rect x="282" y="151" width="52" height="8" rx="4" fill="#04103A" />
        <rect x="282" y="165" width="42" height="6" rx="3" fill="#33467C" />
      </svg>
    </div>
  );
}
