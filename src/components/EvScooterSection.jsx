import React, { useState } from 'react';
import {
  Unlock,
  BellRing,
  MapPin,
  ShieldCheck,
  Power,
  LockKeyhole,
  Zap,
  BatteryCharging,
  Navigation,
  Gauge,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';

const EV_HIGHLIGHTS = [
  { icon: ShieldCheck, label: 'Lock only when parked' },
  { icon: Unlock, label: 'Unlock after payment' },
  { icon: BellRing, label: 'Send EMI reminders' },
  { icon: MapPin, label: 'Find scooter location' },
];

export function EvScooterSection() {
  const [emiStatus, setEmiStatus] = useState('paid');
  const [ignitionAttempt, setIgnitionAttempt] = useState('idle');

  const isOverdue = emiStatus === 'overdue';
  const isRunning = !isOverdue && ignitionAttempt === 'started';
  const isBlocked = isOverdue && ignitionAttempt === 'blocked';

  const handleStatusChange = (status) => {
    setEmiStatus(status);
    setIgnitionAttempt('idle');
  };

  const handleStartScooter = () => {
    if (isOverdue) {
      setIgnitionAttempt('blocked');
    } else {
      setIgnitionAttempt((prev) => (prev === 'started' ? 'idle' : 'started'));
    }
  };

  return (
    <section
      id="ev-and-electric-scooter-locker"
      aria-labelledby="ev-h"
      className="text-[#04103A] py-16 sm:py-24 scroll-mt-16 relative overflow-hidden"
      style={{
        background: 'linear-gradient(#FFC04D, #FFA62B 70%, #FB9420)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Description & Controls */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#04103A] text-[#FFB02E] text-xs font-bold uppercase tracking-wider shadow-xs">
              <Zap className="w-3.5 h-3.5" />
              EV Mobility Lock &amp; Telemetry
            </span>

            <h2
              id="ev-h"
              className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-[#04103A] leading-[1.02] tracking-tight"
            >
              Track EV EMIs. Control Ignition Safely.
            </h2>

            <p className="text-base sm:text-lg text-[#2A2348] leading-relaxed">
              CredLogic equips electric scooter dealers and two-wheeler NBFCs with parked-only ignition lock (<strong className="text-[#04103A]">0 km/h</strong>), live GPS visibility, and instant unlock on payment.
            </p>

            {/* Interactive Controls */}
            <div className="space-y-2.5 pt-1">
              <span className="block text-[11px] font-bold uppercase tracking-widest text-[#04103A]/80">
                Test Live Lock &amp; Ride Flow
              </span>
              <div className="flex flex-wrap items-center gap-3.5">
                <div className="inline-flex items-center p-1 rounded-full bg-[#04103A] shadow-md">
                  <button
                    type="button"
                    onClick={() => handleStatusChange('paid')}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                      !isOverdue
                        ? 'bg-[#FFC04D] text-[#04103A]'
                        : 'text-[#C9D8FA] hover:text-white'
                    }`}
                  >
                    EMI paid
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusChange('overdue')}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                      isOverdue
                        ? 'bg-[#FFC04D] text-[#04103A]'
                        : 'text-[#C9D8FA] hover:text-white'
                    }`}
                  >
                    EMI overdue
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleStartScooter}
                  className={`inline-flex items-center gap-2.5 h-12 px-6 rounded-xl font-extrabold text-sm sm:text-base shadow-[0_12px_24px_-10px_rgba(4,16,58,0.45)] transition-all active:translate-y-px ${
                    isRunning
                      ? 'bg-[#04103A] text-white hover:bg-[#0A1F63]'
                      : 'bg-white hover:bg-[#EDF3FF] text-[#04103A]'
                  }`}
                >
                  <Power
                    className={`w-4 h-4 ${
                      isOverdue
                        ? 'text-[#E85D0C]'
                        : isRunning
                          ? 'text-emerald-400'
                          : 'text-[#0B57E3]'
                    }`}
                  />
                  <span>{isRunning ? 'Stop scooter' : 'Start scooter'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: High-Craft 3D-Shaded EV Scooter Visual Stage */}
          <div className="lg:col-span-6">
            <div className="rounded-[24px] max-w-[540px] mx-auto bg-[#04103A] text-white p-4 sm:p-5 shadow-[0_32px_60px_-22px_rgba(60,25,0,0.65)] border border-[#0A1F63] space-y-3.5 relative overflow-hidden">
              {/* Top Telemetry HUD Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A1F63] border border-white/15 text-xs font-bold text-[#3CCBFF]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    GPS Active
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#C9D8FA]">
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                    88%
                  </span>
                </div>

                {/* Live Speedometer + Mode Pill */}
                <div className="flex items-center gap-2.5">
                  <div className="px-3.5 py-1 rounded-xl bg-[#0A1F63] border border-white/15 font-heading font-extrabold text-lg text-white">
                    {isRunning ? '42' : '0'}{' '}
                    <span className="text-xs font-semibold text-[#A9BCE8]">km/h</span>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                      isOverdue
                        ? 'bg-[#F5821F] text-[#1C0D00]'
                        : isRunning
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#0B57E3] text-white'
                    }`}
                  >
                    {isOverdue ? 'Parked Lock' : isRunning ? 'Riding' : 'Ready'}
                  </span>
                </div>
              </div>

              {/* Studio Scooter Stage Canvas */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#0A2166] via-[#061547] to-[#030A26] border border-white/10 pt-5 pb-2 px-3 sm:px-5 overflow-hidden">
                {/* Dynamic Radial Spotlight Behind Scooter */}
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[180px] rounded-full blur-3xl transition-colors duration-500"
                  style={{
                    background: isOverdue
                      ? 'rgba(245, 130, 31, 0.34)'
                      : isRunning
                        ? 'rgba(16, 185, 129, 0.32)'
                        : 'rgba(60, 203, 255, 0.28)',
                  }}
                  aria-hidden="true"
                />

                {/* Top-Left Circular Speed Gauge Overlay */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-xl bg-[#04103A]/85 backdrop-blur-xs border border-white/15 px-3 py-1.5">
                  <Gauge className={`w-4 h-4 ${isRunning ? 'text-emerald-400' : isOverdue ? 'text-[#FFB02E]' : 'text-[#3CCBFF]'}`} />
                  <span className="text-[11px] font-bold text-white">
                    {isOverdue ? '0 km/h Safe Check ✓' : isRunning ? 'Motor Unlocked ✓' : 'Standby • 0 km/h'}
                  </span>
                </div>

                {/* Top-Right Live GPS Pin Overlay */}
                <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#04103A]/85 border border-[#3CCBFF]/35 text-[11px] font-bold text-[#3CCBFF]">
                  <Navigation className="w-3 h-3 text-[#FFB02E]" />
                  <span>{isOverdue ? 'Pinned • Parked' : 'Tracking On'}</span>
                </div>

                {/* High-Detail 3D-Shaded Electric Scooter SVG */}
                <svg
                  viewBox="0 0 480 225"
                  className="relative z-10 w-full h-auto max-h-[195px] mx-auto select-none"
                  role="img"
                  aria-label="Interactive 3D shaded electric scooter showing EMI paid riding mode vs overdue parked motor lock"
                >
                  <defs>
                    <linearGradient id="ev-beam2" x1="0" y1="0.5" x2="1" y2="0.5">
                      <stop stopColor="#3CCBFF" stopOpacity="0.68" />
                      <stop offset="1" stopColor="#3CCBFF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ev-body2" x1="0" y1="0" x2="0.4" y2="1">
                      <stop stopColor="#FFFFFF" />
                      <stop offset="0.6" stopColor="#E2ECFF" />
                      <stop offset="1" stopColor="#B8CBF2" />
                    </linearGradient>
                    <linearGradient id="ev-accent2" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#0D5BE8" />
                      <stop offset="1" stopColor="#3CCBFF" />
                    </linearGradient>
                    <linearGradient id="ev-seat2" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#334155" />
                      <stop offset="1" stopColor="#0F172A" />
                    </linearGradient>
                  </defs>

                  {/* Dynamic Headlight Beam */}
                  <polygon
                    points="344,82 478,46 478,150 344,98"
                    fill="url(#ev-beam2)"
                    className={`transition-opacity duration-300 ${
                      isRunning ? 'opacity-95' : isOverdue ? 'opacity-10' : 'opacity-30'
                    }`}
                  />

                  {/* Asphalt Studio Floor + Animated Road Markings */}
                  <rect x="0" y="188" width="480" height="37" rx="8" fill="#071238" />
                  <ellipse
                    cx="236"
                    cy="192"
                    rx="145"
                    ry="8"
                    fill={isOverdue ? '#F5821F' : '#3CCBFF'}
                    fillOpacity="0.18"
                  />
                  <line
                    x1="8"
                    y1="205"
                    x2="472"
                    y2="205"
                    stroke={isRunning ? '#3CCBFF' : '#3B5399'}
                    strokeWidth="3.5"
                    strokeDasharray="20 14"
                    strokeLinecap="round"
                    className={isRunning ? 'animate-dash-flow' : ''}
                  />

                  {/* Scooter Assembly */}
                  <g className={isRunning ? 'animate-float-slow' : ''}>
                    {/* Rear Hub Motor Wheel */}
                    <g transform="translate(138 158)">
                      <circle r="32" fill="#0A1024" stroke="#64748B" strokeWidth="5.5" />
                      <circle r="21" fill="#172864" />
                      <g
                        className={isRunning ? 'animate-spin' : ''}
                        style={isRunning ? { animationDuration: '0.55s' } : undefined}
                      >
                        <line x1="-19" y1="0" x2="19" y2="0" stroke="#CBD5E1" strokeWidth="2.8" />
                        <line x1="0" y1="-19" x2="0" y2="19" stroke="#CBD5E1" strokeWidth="2.8" />
                        <line x1="-13.5" y1="-13.5" x2="13.5" y2="13.5" stroke="#3CCBFF" strokeWidth="2.2" />
                        <line x1="13.5" y1="-13.5" x2="-13.5" y2="13.5" stroke="#3CCBFF" strokeWidth="2.2" />
                      </g>
                      <circle r="8" fill={isOverdue ? '#F5821F' : '#3CCBFF'} />
                    </g>

                    {/* Rear Shock Spring & Swingarm */}
                    <line x1="138" y1="158" x2="195" y2="146" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
                    <line x1="150" y1="146" x2="164" y2="122" stroke="#FFB02E" strokeWidth="4.5" strokeLinecap="round" />

                    {/* Front Wheel + Disc Brake */}
                    <g transform="translate(332 158)">
                      <circle r="32" fill="#0A1024" stroke="#64748B" strokeWidth="5.5" />
                      <circle r="21" fill="#172864" />
                      <circle r="13" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
                      <g
                        className={isRunning ? 'animate-spin' : ''}
                        style={isRunning ? { animationDuration: '0.55s' } : undefined}
                      >
                        <line x1="-19" y1="0" x2="19" y2="0" stroke="#CBD5E1" strokeWidth="2.8" />
                        <line x1="0" y1="-19" x2="0" y2="19" stroke="#CBD5E1" strokeWidth="2.8" />
                        <line x1="-13.5" y1="-13.5" x2="13.5" y2="13.5" stroke="#3CCBFF" strokeWidth="2.2" />
                        <line x1="13.5" y1="-13.5" x2="-13.5" y2="13.5" stroke="#3CCBFF" strokeWidth="2.2" />
                      </g>
                      <circle r="6" fill="#FFFFFF" />
                    </g>

                    {/* Front Suspension Fork & Mudguard */}
                    <path d="M294 74 L332 158" stroke="#CBD5E1" strokeWidth="9.5" strokeLinecap="round" />
                    <path d="M306 128 C326 118, 352 122, 362 138" stroke="#0B57E3" strokeWidth="6" strokeLinecap="round" fill="none" />

                    {/* Floorboard Battery Pack Deck */}
                    <rect x="170" y="142" width="116" height="17" rx="8.5" fill="#0F1F52" stroke="#3CCBFF" strokeWidth="1.8" />
                    <line x1="186" y1="150.5" x2="268" y2="150.5" stroke="#3CCBFF" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />

                    {/* Rear Body Fairing */}
                    <path
                      d="M96 115 C114 96, 192 98, 214 126 L220 150 L146 152 C118 152, 98 138, 96 115Z"
                      fill="url(#ev-body2)"
                    />
                    <path d="M114 121 L202 125 L198 135 L118 133Z" fill="url(#ev-accent2)" />

                    {/* Padded Seat */}
                    <path
                      d="M112 96 C138 89, 184 91, 212 104 C216 108, 212 115, 202 115 L116 108 C108 107, 107 98, 112 96Z"
                      fill="url(#ev-seat2)"
                    />

                    {/* Rear LED Tail Strip */}
                    <rect x="92" y="110" width="10" height="16" rx="4" fill={isOverdue ? '#FFB02E' : '#EF4444'} />

                    {/* Front Apron Fairing & Stem */}
                    <path d="M272 58 L304 60 L330 138 L286 146 L270 116Z" fill="url(#ev-body2)" />
                    <path d="M284 74 L310 126 L295 130 L276 82Z" fill="url(#ev-accent2)" />

                    {/* Handlebar, TFT Dash & Grip */}
                    <path
                      d="M266 56 L294 54 C302 54, 306 46, 297 42 L276 40"
                      stroke="#E9F1FF"
                      strokeWidth="7.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect x="256" y="49" width="17" height="9" rx="4.5" fill="#3CCBFF" />
                    {/* Small Digital TFT Screen */}
                    <rect x="282" y="34" width="18" height="11" rx="3" fill="#04103A" stroke="#3CCBFF" strokeWidth="1.5" />

                    {/* Front LED Headlamp */}
                    <rect
                      x="312"
                      y="79"
                      width="20"
                      height="14"
                      rx="7"
                      fill={isRunning ? '#3CCBFF' : isOverdue ? '#F5821F' : '#FFFFFF'}
                    />

                    {/* Overdue Motor Ignition Shield Lock Overlay */}
                    {isOverdue && (
                      <g transform="translate(138 158)">
                        <circle
                          r="38"
                          fill="#FFB02E"
                          fillOpacity="0.22"
                          stroke="#FFB02E"
                          strokeWidth="2.5"
                          strokeDasharray="6 4"
                        />
                        <circle r="21" fill="#04103A" stroke="#FFB02E" strokeWidth="3" />
                        <path
                          d="M-5.5 -2v-3.5a5.5 5.5 0 0 1 11 0V-2"
                          stroke="#FFB02E"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <rect x="-8" y="-2" width="16" height="11" rx="3" fill="#FFB02E" />
                      </g>
                    )}

                    {/* Paid / Riding Unlock Checkmark Pill on Frame */}
                    {!isOverdue && (
                      <g transform="translate(226 112)">
                        <circle r="13" fill={isRunning ? '#10B981' : '#0B57E3'} stroke="#FFFFFF" strokeWidth="2" />
                        <path d="M-4.5 0l3 3 6-6.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </g>
                    )}
                  </g>
                </svg>
              </div>

              {/* 3-Step Visual Workflow Strip Inside Card (Shows How It Works at a Glance) */}
              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className={`rounded-xl p-3 border transition-colors ${
                    isOverdue
                      ? 'bg-[#FFB02E]/15 border-[#FFB02E]/50'
                      : 'bg-[#0A1F63]/70 border-white/10'
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFB02E]">
                    1. Safe Check
                  </p>
                  <p className="text-xs font-bold text-white mt-0.5">
                    0 km/h Parked Only
                  </p>
                </div>

                <div
                  className={`rounded-xl p-3 border transition-colors ${
                    isBlocked
                      ? 'bg-[#F5821F] text-[#1C0D00] border-[#FFB02E]'
                      : isRunning
                        ? 'bg-emerald-500/20 border-emerald-400/50'
                        : 'bg-[#0A1F63]/70 border-white/10'
                  }`}
                >
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isBlocked ? 'text-[#1C0D00]' : 'text-[#3CCBFF]'
                    }`}
                  >
                    2. Ignition Relay
                  </p>
                  <p
                    className={`text-xs font-bold mt-0.5 ${
                      isBlocked ? 'text-[#1C0D00]' : 'text-white'
                    }`}
                  >
                    {isOverdue ? 'Locked Until EMI' : isRunning ? '42 km/h Active' : 'Unlocked & Ready'}
                  </p>
                </div>

                <div className="rounded-xl bg-[#0A1F63]/70 border border-white/10 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    3. Live GPS
                  </p>
                  <p className="text-xs font-bold text-white mt-0.5">
                    Real-Time Pinpoint
                  </p>
                </div>
              </div>

              {/* Dynamic Status Feedback Banner */}
              <div
                key={`${emiStatus}-${ignitionAttempt}`}
                role="status"
                className={`animate-drop-in rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${
                  isBlocked
                    ? 'bg-[#F5821F] text-[#1C0D00]'
                    : isRunning
                      ? 'bg-emerald-500 text-white'
                      : isOverdue
                        ? 'bg-[#0A1F63] border border-[#FFB02E]/45 text-[#FFB02E]'
                        : 'bg-[#0A1F63] border border-white/15 text-[#E9F1FF]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                  {isOverdue ? (
                    <LockKeyhole className="w-4 h-4 shrink-0" />
                  ) : (
                    <Unlock className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {isBlocked
                      ? 'Parked scooter locked! Pay overdue EMI to unlock ignition.'
                      : isRunning
                        ? 'Ignition enabled — Scooter cruising safely at 42 km/h.'
                        : isOverdue
                          ? 'EMI overdue. Press Start scooter to verify parked immobilization.'
                          : 'EMI is up to date. Press Start scooter to see it ride.'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Features + CTA */}
        <div className="pt-6 border-t border-[#04103A]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 flex-1">
            {EV_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/85 backdrop-blur-xs border border-[#04103A]/15 px-3.5 py-3 flex items-center gap-2.5 shadow-xs"
                >
                  <Icon className="w-4 h-4 text-[#0B57E3] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-[#04103A] leading-tight">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <a
            href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
              'Hi, I want to know more about CredLogic EV Scooter Locker.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-[9px] bg-[#04103A] hover:bg-[#0A1F63] text-white font-bold text-base h-14 px-6 shrink-0 shadow-lg transition-all active:translate-y-px"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="#FFB02E" />
              <path
                d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                fill="#04103A"
              />
            </svg>
            <span>Get EV scooter locker</span>
          </a>
        </div>
      </div>
    </section>
  );
}
