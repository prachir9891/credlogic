import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  LockKeyhole,
  Unlock,
  BellRing,
  RotateCcw,
  Trash2,
  Power,
  ArrowRight,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';

export function AndroidTvShowcase({
  embedded = false,
  headingAs = 'h2',
  bgClassName = 'bg-[#04103A]',
  bgStyle,
}) {
  const [tvState, setTvState] = useState('remind');

  const isLocked = tvState === 'lock';
  const isRemind = tvState === 'remind';
  const isUnlocked = tvState === 'on';

  const glowColor = isUnlocked
    ? 'rgba(43, 168, 255, 0.5)'
    : isRemind
      ? 'rgba(255, 176, 46, 0.45)'
      : 'rgba(245, 130, 31, 0.45)';

  const HeadingTag = headingAs === 'h1' ? 'h1' : 'h2';

  return (
    <section
      id="android-tv-locker"
      aria-labelledby="tv-h"
      className={`${bgClassName} text-white py-14 sm:py-20 relative overflow-hidden`}
      style={bgStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FFB02E] border border-white/15">
              <Tv className="w-3.5 h-3.5" />
              Android TV &amp; Google TV Locker
            </span>
            <HeadingTag
              id="tv-h"
              className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-white leading-[1.03] tracking-tight max-w-xl"
            >
              Android TV locker: no EMI, no show
            </HeadingTag>
          </div>
          <p className="text-base sm:text-xl text-[#E9F1FF] max-w-md leading-relaxed">
            Sell smart TVs on EMI and control them from your shop. Press a button on the remote to see what happens.
          </p>
        </div>

        {/* Interactive Smart TV + Handheld Remote */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Widescreen Smart TV Mockup */}
          <div className="lg:col-span-8 relative flex flex-col items-center">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full blur-3xl transition-colors duration-500"
              style={{ background: glowColor }}
              aria-hidden="true"
            />

            {/* Bezel */}
            <div className="relative z-10 w-full max-w-[580px] aspect-[16/9] rounded-2xl p-2 sm:p-3 bg-gradient-to-b from-[#3C4A73] via-[#0A0F22] to-[#56658F] shadow-[0_28px_55px_-20px_rgba(0,2,18,0.85)]">
              {/* Screen */}
              <div
                className="relative h-full w-full rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8 transition-all duration-300"
                style={{
                  background: isLocked
                    ? 'linear-gradient(180deg, #07143F 0%, #030A28 100%)'
                    : 'linear-gradient(180deg, #0C2E8C 0%, #1C74D8 45%, #FFB760 72%, #F5821F 100%)',
                }}
              >
                {/* Top TV Status Pill */}
                <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] sm:text-xs text-white/85">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLocked ? 'bg-[#F5821F]' : isRemind ? 'bg-[#FFB02E]' : 'bg-emerald-400'
                      }`}
                    />
                    4K Smart Android TV • CredLogic Active
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/35 border border-white/15 font-bold">
                    {isLocked ? 'TV Locked' : isRemind ? 'EMI Reminder' : 'Unlocked'}
                  </span>
                </div>

                {/* Center TV Screen State Card */}
                {isUnlocked && (
                  <div className="text-center space-y-2 animate-drop-in max-w-md">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-300/40 text-emerald-300 flex items-center justify-center mx-auto">
                      <Unlock className="w-7 h-7" />
                    </div>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
                      TV unlocked &amp; playing
                    </h3>
                    <p className="text-xs sm:text-base text-[#E9F1FF]">
                      All streaming apps, HDMI inputs, and Live TV channels work normally. Next EMI scheduled for the 5th.
                    </p>
                  </div>
                )}

                {isRemind && (
                  <div className="bg-white text-[#04103A] rounded-2xl p-5 sm:p-7 shadow-2xl max-w-md w-full text-center space-y-2 animate-drop-in">
                    <BellRing className="w-9 h-9 text-[#F5821F] mx-auto" />
                    <h3 className="font-heading font-extrabold text-xl sm:text-3xl text-[#04103A]">
                      EMI due in 2 days
                    </h3>
                    <p className="text-xs sm:text-base text-[#33467C]">
                      Pay on time to keep watching.
                    </p>
                    <span className="inline-block mt-1 px-4 py-1.5 rounded-lg bg-[#E1EAFC] text-xs sm:text-sm font-bold text-[#04103A]">
                      Scan UPI or Pay at Shop
                    </span>
                  </div>
                )}

                {isLocked && (
                  <div className="text-center space-y-3 animate-drop-in max-w-md">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFB02E]/15 border border-[#FFB02E]/40 text-[#FFB02E] flex items-center justify-center mx-auto">
                      <LockKeyhole className="w-9 h-9 sm:w-11 sm:h-11" />
                    </div>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-white">
                      TV locked
                    </h3>
                    <p className="text-xs sm:text-base text-[#C9D8FA]">
                      Pay your EMI to keep watching.
                    </p>
                    <span className="inline-block rounded-xl bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] font-bold text-xs sm:text-sm px-5 py-2.5">
                      Call your shop: +91 {BRAND.phone}
                    </span>
                  </div>
                )}

                {/* Bottom Homescreen App Tiles */}
                {!isLocked && (
                  <div className="absolute bottom-3 left-4 right-4 grid grid-cols-5 gap-2 sm:gap-3">
                    {['Live TV', 'Cinema', 'Music', 'Apps', 'Settings'].map((tile) => (
                      <div
                        key={tile}
                        className="rounded-lg bg-[#04103A]/55 backdrop-blur-xs border border-white/20 py-1.5 sm:py-2 text-center text-[10px] sm:text-xs font-bold text-white/90"
                      >
                        {tile}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Minimalist TV Stand Legs */}
            <div className="relative z-10 w-[64%] flex justify-between px-4" aria-hidden="true">
              <div className="w-2.5 h-5 sm:h-7 bg-gradient-to-b from-[#6C7CA8] to-[#3C4A73] -skew-x-12 rounded-b-sm" />
              <div className="w-2.5 h-5 sm:h-7 bg-gradient-to-b from-[#6C7CA8] to-[#3C4A73] skew-x-12 rounded-b-sm" />
            </div>
          </div>

          {/* Interactive TV Remote Control */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[230px] rounded-[30px] bg-gradient-to-b from-[#172864] to-[#0A1433] border border-[#82AAFF]/30 p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#A9BCE8]">
                  TV Remote
                </span>
                <span className="w-6 h-6 rounded-full bg-[#F5821F]/20 text-[#FFB02E] flex items-center justify-center">
                  <Power className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="w-20 h-20 rounded-full bg-[#04103A] border border-white/15 mx-auto flex items-center justify-center shadow-inner">
                <div className="w-8 h-8 rounded-full bg-[#0B57E3] text-white text-[10px] font-extrabold flex items-center justify-center">
                  OK
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {[
                  { id: 'on', label: 'Unlock TV', icon: Unlock },
                  { id: 'remind', label: 'Send reminder', icon: BellRing },
                  { id: 'lock', label: 'Lock TV', icon: LockKeyhole },
                ].map((btn) => {
                  const Icon = btn.icon;
                  const active = tvState === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setTvState(btn.id)}
                      className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-bold border transition-all ${
                        active
                          ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] border-[#FFB02E] shadow-md'
                          : 'bg-[#04103A] text-white border-white/15 hover:border-[#FFB02E]/60'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#1C0D00]' : 'text-[#3CCBFF]'}`} />
                      <span>{btn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core TV Features + Keyhole CTA / Detail Link */}
        <div className="pt-4 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
            {[
              { icon: LockKeyhole, label: 'Lock the full screen' },
              { icon: BellRing, label: 'Show EMI reminders' },
              { icon: RotateCcw, label: 'Block factory reset' },
              { icon: Trash2, label: 'Stop app removal' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#04103A]/55 border border-white/15 px-3.5 py-3 flex items-center gap-2.5"
                >
                  <Icon className="w-4 h-4 text-[#FFB02E] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white leading-tight">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {embedded && (
              <Link
                to="/android-tv-locker"
                className="inline-flex items-center gap-2 rounded-[9px] bg-[#04103A] hover:bg-[#0A1F63] text-white border border-white/25 font-bold text-sm sm:text-base h-14 px-5 transition-colors"
              >
                <span>Open Android TV Locker</span>
                <ArrowRight className="w-4 h-4 text-[#FFB02E]" />
              </Link>
            )}

            <a
              href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
                'Hi, I want to know more about CredLogic Android TV Locker.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base h-14 px-6 shrink-0 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Get Android TV locker</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
