import React from 'react';

const BG_THEMES = {
  podium: 'linear-gradient(135deg, #FFC857 0%, #FF9E00 55%, #EA7300 100%)',
  phoneLock: 'linear-gradient(135deg, #38BDF8 0%, #0B57E3 100%)',
  twoKeys: 'linear-gradient(135deg, #0D5BE8 0%, #06287D 100%)',
  iphone: 'linear-gradient(135deg, #4338CA 0%, #141E61 100%)',
  rulesDoc: 'linear-gradient(135deg, #0A256E 0%, #030D2E 100%)',
  whiteLabelApp: 'linear-gradient(135deg, #06B6D4 0%, #0A4DA2 100%)',
  checklist: 'linear-gradient(135deg, #1D6DF2 0%, #0A38A8 100%)',
  bellAlert: 'linear-gradient(135deg, #FFD166 0%, #F5821F 100%)',
};

const ALT_LABELS = {
  podium: 'CredLogic Track, Manage, and Recover platform stages with command bar',
  phoneLock: 'EMI due reminder leading into phone lock and instant unlock toggle',
  twoKeys: 'Comparison between Standard Android QR Key and Google DLC Cloud Key',
  iphone: 'iPhone receiving supervised EMI profile configuration card',
  rulesDoc: 'EMI consent agreement document with checkmarks, signature, and gold seal',
  whiteLabelApp: 'Custom white-label EMI locker app builder with logo badge and color swatches',
  checklist: 'Counter verification scanning IMEI barcode alongside KYC, IMEI, and QR checkmarks',
  bellAlert: 'Ringing payment reminder bell sending due alert notice to smartphone screen',
};

function TrackManageRecoverArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Subtle geometric circle rings */}
      <circle cx="180" cy="112" r="92" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      <circle cx="180" cy="112" r="62" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" fill="none" />

      {/* 3 Clear Step Cards: Track -> Manage -> Recover */}
      {/* Step 1: Track */}
      <rect x="34" y="88" width="84" height="96" rx="16" fill="#04103A" />
      <circle cx="76" cy="122" r="20" fill="#0B57E3" />
      <path d="M76 112c-4.4 0-8 3.5-8 7.9 0 5.9 8 14.1 8 14.1s8-8.2 8-14.1c0-4.4-3.6-7.9-8-7.9Z" fill="#3CCBFF" />
      <circle cx="76" cy="120" r="3" fill="#04103A" />
      <rect x="52" y="154" width="48" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
      <rect x="58" y="167" width="36" height="5" rx="2.5" fill="#A9BCE8" fillOpacity="0.7" />

      {/* Step 2: Manage (Center Elevated) */}
      <rect x="132" y="54" width="96" height="130" rx="18" fill="#030D2E" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="180" cy="96" r="24" fill="#FF9E00" />
      <path d="M173 95v-5a7 7 0 0 1 14 0v5" stroke="#030D2E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="169" y="94" width="22" height="16" rx="4" fill="#030D2E" />
      <circle cx="180" cy="102" r="2.5" fill="#FFB02E" />
      <rect x="150" y="132" width="60" height="9" rx="4.5" fill="#FFFFFF" />
      <rect x="158" y="147" width="44" height="6" rx="3" fill="#3CCBFF" />
      <rect x="154" y="161" width="52" height="10" rx="5" fill="#FF9E00" />

      {/* Step 3: Recover */}
      <rect x="242" y="88" width="84" height="96" rx="16" fill="#04103A" />
      <circle cx="284" cy="122" r="20" fill="#10B981" />
      <path d="M275 122l6 6 12-12" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="260" y="154" width="48" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
      <rect x="266" y="167" width="36" height="5" rx="2.5" fill="#A9BCE8" fillOpacity="0.7" />

      {/* Connecting Arrows */}
      <path d="M118 134h12" stroke="#030D2E" strokeWidth="4" strokeLinecap="round" />
      <path d="M230 134h12" stroke="#030D2E" strokeWidth="4" strokeLinecap="round" />

      {/* Top Badge */}
      <rect x="136" y="20" width="88" height="22" rx="11" fill="#FFFFFF" />
      <circle cx="151" cy="31" r="4.5" fill="#FF9E00" />
      <rect x="162" y="28" width="48" height="6" rx="3" fill="#04103A" />
    </svg>
  );
}

function PhoneLockCycleArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Left Phone: EMI Screen */}
      <rect x="48" y="34" width="98" height="158" rx="20" fill="#04103A" />
      <rect x="55" y="42" width="84" height="142" rx="14" fill="#FFFFFF" />
      <rect x="82" y="48" width="30" height="5" rx="2.5" fill="#04103A" />
      {/* Mini due badge inside phone */}
      <rect x="66" y="68" width="62" height="44" rx="10" fill="#EDF3FF" stroke="#BFD0F2" strokeWidth="2" />
      <circle cx="97" cy="83" r="9" fill="#FF9E00" />
      <rect x="76" y="98" width="42" height="6" rx="3" fill="#04103A" />
      <rect x="66" y="122" width="62" height="18" rx="9" fill="#0B57E3" />
      <rect x="80" y="129" width="34" height="4" rx="2" fill="#FFFFFF" />
      <rect x="72" y="150" width="50" height="7" rx="3.5" fill="#CBD5E1" />

      {/* Center Flow Arrows */}
      <path d="M158 84c14-14 30-14 44 0" stroke="#FFB02E" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M196 76l8 9-11 2" stroke="#FFB02E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      <path d="M202 142c-14 14-30 14-44 0" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M164 150l-8-9 11-2" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Right Control Cards: Lock (Orange) & Pay/Unlock (Green) */}
      <rect x="214" y="44" width="98" height="56" rx="16" fill="#04103A" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="2" />
      <circle cx="242" cy="72" r="16" fill="#FF9E00" />
      <path d="M237 71v-3.5a5 5 0 0 1 10 0V71" stroke="#04103A" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      <rect x="234" y="70" width="16" height="11" rx="3" fill="#04103A" />
      <rect x="266" y="64" width="34" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="266" y="76" width="24" height="5" rx="2.5" fill="#A9BCE8" />

      <rect x="214" y="124" width="98" height="56" rx="16" fill="#FFFFFF" />
      <circle cx="242" cy="152" r="16" fill="#10B981" />
      <path d="M235 152l5 5 9-9" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="266" y="144" width="34" height="7" rx="3.5" fill="#04103A" />
      <rect x="266" y="156" width="24" height="5" rx="2.5" fill="#64748B" />
    </svg>
  );
}

function TwoKeysCompareArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Left Card: Android Key (QR + Amber Key) */}
      <rect x="26" y="34" width="134" height="158" rx="20" fill="#FFFFFF" />
      <circle cx="93" cy="88" r="34" fill="#FFF3D6" />
      {/* QR-styled Android Key Icon */}
      <circle cx="78" cy="88" r="16" fill="#FF9E00" />
      <circle cx="78" cy="88" r="6" fill="#FFFFFF" />
      <path d="M92 84h30v8h-7v9h-8v-9h-15Z" fill="#FF9E00" />
      <rect x="52" y="138" width="82" height="10" rx="5" fill="#04103A" />
      <rect x="64" y="156" width="58" height="14" rx="7" fill="#FF9E00" />

      {/* Right Card: Google DLC Key (Cloud + Shield Key) */}
      <rect x="200" y="34" width="134" height="158" rx="20" fill="#04103A" stroke="#3CCBFF" strokeWidth="2.5" />
      <circle cx="267" cy="88" r="34" fill="#0A2F98" />
      {/* Shield + Key */}
      <path d="M267 64l22 9v14c0 12-9.5 22-22 27-12.5-5-22-15-22-27V73l22-9Z" fill="#3CCBFF" />
      <path d="M261 88l5 5 10-11" stroke="#04103A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="226" y="138" width="82" height="10" rx="5" fill="#FFFFFF" />
      <rect x="238" y="156" width="58" height="14" rx="7" fill="#0B57E3" />

      {/* Center VS Circle */}
      <circle cx="180" cy="112" r="22" fill="#FF9E00" stroke="#04103A" strokeWidth="4" />
      <path d="M172 105l4 14 4-14M188 106c-3-1-6 1-5 4 1 2 6 2 6 5s-3 4-6 3" stroke="#04103A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function IPhoneEnrollmentArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Decorative arc */}
      <circle cx="215" cy="115" r="84" fill="#FFFFFF" fillOpacity="0.08" />

      {/* Left Profile Supervision Card */}
      <rect x="38" y="54" width="136" height="118" rx="18" fill="#FFFFFF" />
      <circle cx="72" cy="88" r="18" fill="#EEF2FF" />
      <path d="M72 76l12 5v8c0 7-5 13-12 16-7-3-12-9-12-16v-8l12-5Z" fill="#0B57E3" />
      <path d="M68 88l3 3 6-6" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="98" y="80" width="58" height="8" rx="4" fill="#04103A" />
      <rect x="98" y="94" width="42" height="6" rx="3" fill="#94A3B8" />
      <rect x="54" y="122" width="104" height="8" rx="4" fill="#CBD5E1" />
      <rect x="54" y="138" width="84" height="18" rx="9" fill="#FF9E00" />

      {/* Curved Sync Arrow into iPhone */}
      <path d="M180 112h28" stroke="#3CCBFF" strokeWidth="5" strokeLinecap="round" />
      <path d="M200 103l10 9-10 9" stroke="#3CCBFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Right iPhone Mockup */}
      <rect x="218" y="26" width="104" height="174" rx="26" fill="#E2E8F0" />
      <rect x="223" y="31" width="94" height="164" rx="22" fill="#04103A" />
      {/* Dynamic Island */}
      <rect x="252" y="40" width="36" height="9" rx="4.5" fill="#000000" />
      {/* Big Amber Lock Emblem on Screen */}
      <circle cx="270" cy="108" r="28" fill="#0A1F63" stroke="#3CCBFF" strokeWidth="2" />
      <path d="M262 105v-6a8 8 0 0 1 16 0v6" stroke="#FF9E00" strokeWidth="4" strokeLinecap="round" fill="none" />
      <rect x="256" y="104" width="28" height="20" rx="5" fill="#FF9E00" />
      <circle cx="270" cy="114" r="3" fill="#04103A" />
      {/* Bottom bar */}
      <rect x="252" y="182" width="36" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.6" />
    </svg>
  );
}

function RulesAgreementArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Back sheet */}
      <rect x="114" y="28" width="142" height="172" rx="16" fill="#0B57E3" fillOpacity="0.45" />

      {/* Main White Contract Sheet */}
      <path d="M98 24h114l36 36v141a12 12 0 0 1-12 12H98a12 12 0 0 1-12-12V36a12 12 0 0 1 12-12Z" fill="#FFFFFF" />
      {/* Folded Corner */}
      <path d="M212 24v28a8 8 0 0 0 8 8h28Z" fill="#BFD0F2" />

      {/* 3 Consent Rows */}
      <circle cx="114" cy="74" r="9" fill="#10B981" />
      <path d="M110 74l3 3 5-5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="132" y="70" width="74" height="8" rx="4" fill="#04103A" />

      <circle cx="114" cy="102" r="9" fill="#10B981" />
      <path d="M110 102l3 3 5-5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="132" y="98" width="90" height="8" rx="4" fill="#33467C" />

      <circle cx="114" cy="130" r="9" fill="#10B981" />
      <path d="M110 130l3 3 5-5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="132" y="126" width="66" height="8" rx="4" fill="#33467C" />

      {/* Handwritten Signature Line */}
      <path d="M108 176c10-16 18-16 18-3s8 9 14-1 10-4 14 2c4-5 9-6 13-1" stroke="#0B57E3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="106" y="188" width="72" height="3" rx="1.5" fill="#CBD5E1" />

      {/* Gold Consent Seal Badge */}
      <circle cx="242" cy="158" r="30" fill="#FF9E00" stroke="#030D2E" strokeWidth="4" />
      <path d="M230 158l8 8 16-16" stroke="#030D2E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function WhiteLabelBuilderArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Left Brand Swatches + Logo Badge Card */}
      <rect x="34" y="42" width="132" height="142" rx="18" fill="#04103A" />
      <rect x="50" y="58" width="100" height="44" rx="12" fill="#0A2F98" stroke="#3CCBFF" strokeWidth="2" />
      {/* Star Brand Icon */}
      <path d="M74 68l3.2 6.5 7.2 1-5.2 5 1.2 7.2-6.4-3.4-6.4 3.4 1.2-7.2-5.2-5 7.2-1Z" fill="#FF9E00" />
      <rect x="92" y="74" width="46" height="6" rx="3" fill="#FFFFFF" />
      <rect x="92" y="85" width="32" height="4" rx="2" fill="#A9BCE8" />

      {/* 3 Color Pick Swatches */}
      <circle cx="66" cy="134" r="14" fill="#FF9E00" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="100" cy="134" r="14" fill="#0B57E3" />
      <circle cx="134" cy="134" r="14" fill="#10B981" />
      <rect x="52" y="160" width="96" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.25" />

      {/* Connector Line */}
      <path d="M174 112h26" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round" />

      {/* Right Branded App Mockup */}
      <rect x="208" y="30" width="114" height="166" rx="22" fill="#FFFFFF" />
      <rect x="220" y="46" width="90" height="44" rx="12" fill="#FF9E00" />
      <circle cx="242" cy="68" r="11" fill="#04103A" />
      <path d="M242 62l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6Z" fill="#FFB02E" />
      <rect x="260" y="63" width="40" height="6" rx="3" fill="#04103A" />
      <rect x="260" y="73" width="28" height="4" rx="2" fill="#04103A" fillOpacity="0.6" />

      <rect x="220" y="102" width="90" height="24" rx="8" fill="#EDF3FF" />
      <rect x="220" y="134" width="90" height="24" rx="8" fill="#EDF3FF" />
      <rect x="234" y="168" width="62" height="16" rx="8" fill="#04103A" />
    </svg>
  );
}

function CounterChecklistArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Clipboard Card */}
      <rect x="74" y="32" width="212" height="166" rx="20" fill="#FFFFFF" />
      {/* Clipboard Top Orange Clip */}
      <rect x="138" y="18" width="84" height="26" rx="10" fill="#FF9E00" />
      <circle cx="180" cy="31" r="4.5" fill="#04103A" />

      {/* 3 Counter Check Items */}
      {/* Check 1: KYC */}
      <rect x="94" y="62" width="172" height="34" rx="10" fill="#EDF3FF" />
      <circle cx="114" cy="79" r="10" fill="#10B981" />
      <path d="M109 79l3.5 3.5 6.5-6.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="134" y="75" width="76" height="8" rx="4" fill="#04103A" />
      <rect x="224" y="72" width="30" height="14" rx="7" fill="#0B57E3" />

      {/* Check 2: IMEI */}
      <rect x="94" y="106" width="172" height="34" rx="10" fill="#EDF3FF" />
      <circle cx="114" cy="123" r="10" fill="#10B981" />
      <path d="M109 123l3.5 3.5 6.5-6.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="134" y="119" width="90" height="8" rx="4" fill="#04103A" />

      {/* Check 3: QR Enroll */}
      <rect x="94" y="150" width="172" height="34" rx="10" fill="#EDF3FF" />
      <circle cx="114" cy="167" r="10" fill="#10B981" />
      <path d="M109 167l3.5 3.5 6.5-6.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="134" y="163" width="66" height="8" rx="4" fill="#04103A" />
      <rect x="224" y="160" width="30" height="14" rx="7" fill="#FF9E00" />
    </svg>
  );
}

function ReminderBellAlertArt() {
  return (
    <svg viewBox="0 0 360 225" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* Center Phone */}
      <rect x="122" y="26" width="116" height="174" rx="22" fill="#04103A" />
      <rect x="130" y="34" width="100" height="158" rx="16" fill="#0B57E3" />
      <circle cx="180" cy="43" r="3.5" fill="#04103A" />

      {/* Notification Card Popping Out Wide Over Phone */}
      <rect x="46" y="72" width="268" height="78" rx="18" fill="#FFFFFF" stroke="#04103A" strokeOpacity="0.12" strokeWidth="3" />

      {/* Bell Icon in Amber Circle */}
      <circle cx="90" cy="111" r="24" fill="#FFF3D6" />
      <path d="M78 119h24l-3.5-6v-8a8.5 8.5 0 0 0-17 0v8Z" fill="#F5821F" />
      <circle cx="90" cy="123" r="3.5" fill="#F5821F" />
      {/* Bell Sound Waves */}
      <path d="M62 103c-3 5-3 11 0 16M118 103c3 5 3 11 0 16" stroke="#FF9E00" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Banner Copy Lines + Pay Button */}
      <rect x="126" y="96" width="104" height="10" rx="5" fill="#04103A" />
      <rect x="126" y="114" width="76" height="8" rx="4" fill="#64748B" />
      <rect x="242" y="96" width="56" height="30" rx="15" fill="#10B981" />
      <path d="M261 111l5 5 10-10" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const ART_COMPONENTS = {
  podium: TrackManageRecoverArt,
  phoneLock: PhoneLockCycleArt,
  twoKeys: TwoKeysCompareArt,
  iphone: IPhoneEnrollmentArt,
  rulesDoc: RulesAgreementArt,
  whiteLabelApp: WhiteLabelBuilderArt,
  checklist: CounterChecklistArt,
  bellAlert: ReminderBellAlertArt,
};

export function BlogCoverArt({ artType, featured = false }) {
  const ArtGraphic = ART_COMPONENTS[artType] || TrackManageRecoverArt;
  const bg = BG_THEMES[artType] || BG_THEMES.podium;
  const alt = ALT_LABELS[artType] || 'CredLogic EMI Locker guide illustration';
  const containerHeight = featured
    ? 'h-[240px] sm:h-[320px] lg:h-[380px] rounded-[22px]'
    : 'aspect-[16/10] w-full rounded-2xl';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative ${containerHeight} w-full overflow-hidden border border-slate-200/60 select-none shadow-sm`}
      style={{ background: bg }}
    >
      <ArtGraphic />
      {/* Subtle glossy inner edge highlight */}
      <div
        className="absolute inset-0 ring-1 ring-inset ring-white/20 pointer-events-none rounded-[inherit]"
        aria-hidden="true"
      />
    </div>
  );
}
