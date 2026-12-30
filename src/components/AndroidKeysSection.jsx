import React, { useState } from 'react';
import {
  BellRing,
  LockKeyhole,
  Trash2,
  RotateCcw,
  Smartphone,
  MapPin,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';

const ACTIONS = [
  {
    id: 'remind',
    label: 'Send EMI reminder',
    icon: BellRing,
    headline: 'EMI due tomorrow',
    body: 'Please pay on time to keep using your phone.',
    cta: 'Pay now',
  },
  {
    id: 'lock',
    label: 'Lock or unlock phone',
    icon: LockKeyhole,
    headline: 'Phone locked',
    body: 'Pay your EMI to unlock this phone.',
    cta: 'Call your shop',
  },
  {
    id: 'remove',
    label: 'Stop app removal',
    icon: Trash2,
    headline: 'App can’t be removed',
    body: 'Your shop manages this app until all EMIs are paid.',
    cta: 'OK',
  },
  {
    id: 'reset',
    label: 'Block factory reset',
    icon: RotateCcw,
    headline: 'Factory reset is blocked',
    body: 'Pay all EMIs to reset this phone.',
    cta: 'OK',
  },
  {
    id: 'sim',
    label: 'Get SIM change alert',
    icon: Smartphone,
    headline: 'New SIM found',
    body: 'Your shop has been told about this change.',
    cta: 'OK',
  },
  {
    id: 'find',
    label: 'Find phone location',
    icon: MapPin,
    headline: 'Location is on',
    body: 'Your shop can see where this phone is.',
    cta: 'OK',
  },
];

export function AndroidKeysSection({ dark = false }) {
  const [selected, setSelected] = useState('remind');
  const current = ACTIONS.find((a) => a.id === selected) || ACTIONS[0];
  const ScreenIcon = current.icon;
  const isLockScreen = current.id === 'lock';
  const isLocationScreen = current.id === 'find';

  return (
    <section
      id="android-keys"
      aria-labelledby="android-keys-heading"
      className={`${
        dark
          ? 'relative overflow-hidden text-white border-b border-white/15'
          : 'bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5]'
      } py-16 sm:py-24 scroll-mt-16`}
      style={
        dark
          ? {
              background:
                'radial-gradient(62% 85% at 78% 50%, #1048C4 0%, rgba(12, 50, 150, 0.55) 45%, transparent 78%), #04103A',
            }
          : undefined
      }
    >
      {dark && (
        <>
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0B57E3]/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#FFB02E]/15 blur-3xl"
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Title + 2-Column Action Radio List + Keyhole CTA */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2
              id="android-keys-heading"
              className={`font-heading font-extrabold text-3xl sm:text-5xl lg:text-[62px] leading-[1.02] tracking-tight max-w-xl ${
                dark ? 'text-white' : 'text-[#04103A]'
              }`}
            >
              Android EMI locker for phones you sell on EMI
            </h2>
            <p
              className={`text-base sm:text-xl leading-relaxed max-w-xl ${
                dark ? 'text-[#C9D8FA]' : 'text-[#33467C]'
              }`}
            >
              Control each phone from your panel until the last EMI is paid. Choose an action to see it on the customer’s phone.
            </p>
          </div>

          <fieldset>
            <legend className="sr-only">Choose an action</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7">
              {ACTIONS.map((item, idx) => {
                const Icon = item.icon;
                const active = selected === item.id;
                const isTopRow = idx < 2;
                return (
                  <label
                    key={item.id}
                    className={`cursor-pointer border-b ${
                      dark ? 'border-white/15' : 'border-[#BFD0F2]'
                    } ${isTopRow ? 'sm:border-t' : ''} ${idx === 0 ? 'border-t' : ''}`}
                  >
                    <input
                      type="radio"
                      name="android-key-action"
                      value={item.id}
                      checked={active}
                      onChange={() => setSelected(item.id)}
                      className="sr-only"
                    />
                    <span
                      className={`my-1.5 px-3.5 py-3 min-h-[70px] rounded-[10px] flex items-center gap-3.5 text-base sm:text-[19px] font-medium transition-all duration-150 ${
                        dark
                          ? active
                            ? 'bg-gradient-to-r from-[#0D5BE8] to-[#0A3FBC] ring-1 ring-[#FFB02E] text-white shadow-[0_12px_28px_-10px_rgba(13,91,232,0.75)]'
                            : 'text-[#E9F1FF] hover:bg-white/10'
                          : active
                            ? 'bg-[#0A1F63] text-white'
                            : 'text-[#04103A] hover:bg-[#DCE7FD]'
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 shrink-0 ${
                          active
                            ? 'text-[#FFB02E]'
                            : dark
                              ? 'text-[#3CCBFF]'
                              : 'text-[#0B57E3]'
                        }`}
                        strokeWidth={2}
                      />
                      <span className="leading-snug">{item.label}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <a
              href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
                'Hi, I want to know more about CredLogic Android Keys.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base sm:text-lg h-14 px-6 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Get Android keys</span>
            </a>
          </div>
        </div>

        {/* Right Column: Realistic Android Phone Mockup (.droid + .dscr) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[304px] aspect-[1/2.06] rounded-[32px] p-[9px] bg-gradient-to-r from-[#43547F] via-[#0A1433] to-[#5A6C99] shadow-[0_44px_60px_-28px_rgba(8,30,100,0.6)]">
            {/* Side power button */}
            <div
              className="absolute top-[25%] -right-[3px] w-[3px] h-[58px] bg-[#26355F] rounded-r-[3px]"
              aria-hidden="true"
            />

            {/* Screen */}
            <div
              className={`relative h-full rounded-[24px] px-4 pb-7 flex flex-col items-center overflow-hidden text-white transition-all duration-300 ${
                isLockScreen ? 'justify-center pt-7' : isLocationScreen ? 'justify-between pt-11' : 'pt-14'
              }`}
              style={{
                background: isLockScreen
                  ? 'linear-gradient(#0A1E60, #030A28)'
                  : isLocationScreen
                    ? 'radial-gradient(circle at 50% 38%, #0D5BE8 0%, #071952 60%, #04103A 100%)'
                    : 'radial-gradient(90% 46% at 100% 100%, #F5821F, transparent), radial-gradient(110% 60% at 0% 0%, #3CCBFF, transparent), #0B3FB4',
              }}
            >
              {/* Punch-hole camera */}
              <div
                className="absolute top-[13px] left-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-[#020614] z-20"
                aria-hidden="true"
              />

              {/* Live Animated GPS Map & Location Radar when 'Find phone location' is selected */}
              {isLocationScreen ? (
                <>
                  {/* Stylized Digital City Map Grid SVG */}
                  <svg
                    viewBox="0 0 280 540"
                    fill="none"
                    className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
                    aria-hidden="true"
                  >
                    {/* Grid streets */}
                    <path
                      d="M0 90H280M0 165H280M0 245H280M0 325H280M65 0V540M140 0V540M215 0V540"
                      stroke="#3CCBFF"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                    />
                    {/* Main highway curve */}
                    <path
                      d="M-10 310C65 250 115 215 160 155C200 100 240 65 290 45"
                      stroke="#0B57E3"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-10 310C65 250 115 215 160 155C200 100 240 65 290 45"
                      stroke="#3CCBFF"
                      strokeOpacity="0.5"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                    {/* Route path to pinned device */}
                    <path
                      d="M65 325L140 245L140 165"
                      stroke="#FFB02E"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-dash-flow"
                      strokeDasharray="8 6"
                    />
                  </svg>

                  {/* Top Live GPS Status Pill */}
                  <div className="relative z-10 w-full flex items-center justify-between px-3 py-1.5 rounded-full bg-[#04103A]/85 border border-white/20 backdrop-blur-xs text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      GPS Live
                    </span>
                    <span className="text-[#C9D8FA]">±6m accuracy</span>
                  </div>

                  {/* Center Pulsing Location Radar Marker */}
                  <div className="relative z-10 flex items-center justify-center my-auto">
                    <span
                      className="absolute w-36 h-36 rounded-full border border-[#3CCBFF]/30 bg-[#3CCBFF]/10 animate-ping"
                      style={{ animationDuration: '2.4s' }}
                    />
                    <span
                      className="absolute w-24 h-24 rounded-full border border-[#FFB02E]/45 bg-[#FFB02E]/15 animate-pulse"
                    />
                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] border-[3px] border-white shadow-[0_0_28px_rgba(255,176,46,0.9)] flex items-center justify-center animate-float-slow">
                      <MapPin className="w-7 h-7 text-[#1C0D00]" strokeWidth={2.4} />
                    </div>
                  </div>

                  {/* Bottom Location Info Card */}
                  <div
                    key={current.id}
                    role="status"
                    className="relative z-10 w-full mb-3 animate-drop-in bg-white text-[#04103A] rounded-[20px] p-4 shadow-2xl"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B57E3]">
                        <MapPin className="w-3.5 h-3.5 text-[#F5821F]" />
                        Device Pinpoint
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                        Active Now
                      </span>
                    </div>
                    <b className="block mt-1.5 font-heading font-bold text-[20px] leading-[1.15]">
                      {current.headline}
                    </b>
                    <p className="mt-1 text-[13px] leading-snug text-[#33467C]">
                      28.6139° N, 77.2090° E • {current.body}
                    </p>
                    <i className="not-italic block text-center rounded-[10px] mt-3 py-2 px-3 text-[15px] font-semibold bg-[#E1EAFC] text-[#04103A]">
                      {current.cta}
                    </i>
                  </div>
                </>
              ) : (
                <>
                  {/* Clock (hidden during full lock state) */}
                  {!isLockScreen && (
                    <div className="font-heading font-medium text-[58px] leading-none tracking-tight select-none">
                      11:12
                    </div>
                  )}

                  {/* Animated Message Card */}
                  <div
                    key={current.id}
                    role="status"
                    className={`w-full animate-drop-in ${
                      isLockScreen
                        ? 'text-center text-white bg-transparent p-2'
                        : 'bg-white text-[#04103A] rounded-[20px] mt-8 p-5 shadow-xl'
                    }`}
                  >
                    <ScreenIcon
                      className={
                        isLockScreen
                          ? 'w-[84px] h-[84px] mx-auto text-[#FFB02E]'
                          : 'w-8 h-8 text-[#0B57E3]'
                      }
                      strokeWidth={isLockScreen ? 1.7 : 2}
                    />
                    <b className="block mt-3 font-heading font-bold text-[23px] leading-[1.1]">
                      {current.headline}
                    </b>
                    <p
                      className={`mt-2 text-[17px] leading-[1.35] ${
                        isLockScreen ? 'text-[#C9D8FA]' : 'text-[#33467C]'
                      }`}
                    >
                      {current.body}
                    </p>
                    <i
                      className={`not-italic block text-center rounded-[10px] mt-4 py-2.5 px-3 text-[17px] font-semibold leading-snug ${
                        isLockScreen
                          ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00]'
                          : 'bg-[#E1EAFC] text-[#04103A]'
                      }`}
                    >
                      {current.cta}
                    </i>
                  </div>
                </>
              )}

              {/* Bottom Gesture Bar */}
              <div
                className="absolute bottom-[9px] left-1/2 -translate-x-1/2 z-20 w-24 h-1 rounded-[3px] bg-white/75"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
