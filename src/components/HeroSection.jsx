import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LockKeyhole, ShieldCheck } from 'lucide-react';

export function HeroSection() {
  const [emiStatus, setEmiStatus] = useState('paid');
  const isOverdue = emiStatus === 'overdue';

  return (
    <section
      className="relative text-white overflow-hidden"
      style={{
        background:
          'radial-gradient(60% 80% at 78% 50%, #1048C4 0%, rgba(12, 50, 150, 0.55) 42%, transparent 75%), #04103A',
      }}
    >
      {/* Sweeping Decorative Cyan & Amber Swoosh Arc */}
      <svg
        viewBox="0 0 1000 420"
        fill="none"
        className="pointer-events-none absolute bottom-[2%] -right-[6%] w-[78%] max-w-[920px] opacity-85"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-arc-1" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#3CCBFF" stopOpacity="0" />
            <stop offset="0.55" stopColor="#3CCBFF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#0B57E3" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="hero-arc-2" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#FFB02E" stopOpacity="0" />
            <stop offset="0.6" stopColor="#F5821F" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FFC04D" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M60 390C340 310 610 185 970 50"
          stroke="url(#hero-arc-1)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M160 405C440 335 710 220 990 105"
          stroke="url(#hero-arc-2)"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-[#E9F1FF]">
            <span className="w-2 h-2 rounded-full bg-[#FFB02E]" />
            <span>CredLogic • Track • Manage • Recover</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl xl:text-[74px] leading-[0.98] tracking-tight text-white max-w-2xl">
            Track Every EMI.{' '}
            <span className="text-[#FFB02E]">Protect Every Device.</span>
          </h1>

          <p className="text-base sm:text-xl text-[#C9D8FA] leading-relaxed max-w-xl">
            CredLogic empowers mobile shops, distributors, and NBFCs with digital activation keys, automated due-date reminders, and remote EMI lock controls across smartphones, smart TVs, and EVs.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base sm:text-lg h-14 px-7 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Contact Us</span>
            </Link>

            <a
              href="#android-keys"
              className="text-base font-semibold text-white border-b-2 border-[#3CCBFF] hover:border-[#FFB02E] hover:text-[#FFB02E] pb-1.5 transition-colors"
            >
              See how it works
            </a>
          </div>
        </div>

        {/* Right Interactive Phone Demo + Pill Toggle */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6">
          {/* Metallic Smartphone Mockup */}
          <div
            className="relative w-full max-w-[285px] aspect-[1/2.02] rounded-[42px] p-[10px] shadow-[0_40px_70px_-20px_rgba(0,4,30,0.85)]"
            style={{
              background:
                'linear-gradient(135deg, #F3F8FF, #7C93BE 18%, #1B2C57 34%, #C9DAF7 58%, #40588C 78%, #E8F1FF)',
            }}
          >
            {/* Side Button */}
            <div
              className="absolute top-[25%] -right-[3px] w-[3px] h-[54px] bg-[#7C93BE] rounded-r-[3px]"
              aria-hidden="true"
            />

            {/* Screen */}
            <div
              className="relative h-full w-full rounded-[33px] px-4 pt-12 pb-6 flex flex-col justify-between overflow-hidden transition-all duration-300"
              style={{
                background: isOverdue
                  ? 'linear-gradient(180deg, #09184D 0%, #030A28 100%)'
                  : 'radial-gradient(90% 45% at 100% 100%, #F5821F88, transparent), radial-gradient(100% 55% at 0% 0%, #3CCBFF88, transparent), #0B3FB4',
              }}
            >
              {/* Notch / Punch-Hole */}
              <div
                className="mx-auto w-20 h-4 rounded-full bg-[#030A28]"
                aria-hidden="true"
              />

              {/* Clock */}
              <div className="text-center select-none mt-2">
                <div className="font-heading font-semibold text-[54px] leading-none tracking-tight text-white">
                  10:41
                </div>
                <p className="text-[11px] font-medium text-[#C9D8FA] mt-1">
                  EMI Plan • #CL-1042
                </p>
              </div>

              {/* Status Card */}
              <div
                key={emiStatus}
                role="status"
                className={`animate-drop-in rounded-2xl p-4 sm:p-5 text-center space-y-2.5 shadow-xl ${
                  isOverdue
                    ? 'bg-[#0A1F63]/95 border border-[#FFB02E]/60 text-white'
                    : 'bg-white text-[#04103A]'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${
                    isOverdue
                      ? 'bg-[#FFB02E] text-[#1C0D00]'
                      : 'bg-emerald-500 text-white'
                  }`}
                >
                  {isOverdue ? (
                    <LockKeyhole className="w-6 h-6" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6" />
                  )}
                </span>

                <b className="block font-heading font-extrabold text-lg leading-tight">
                  {isOverdue ? 'Phone locked' : 'EMI paid. Phone unlocked.'}
                </b>

                <p
                  className={`text-xs leading-snug ${
                    isOverdue ? 'text-[#C9D8FA]' : 'text-[#33467C]'
                  }`}
                >
                  {isOverdue
                    ? 'Pay your EMI to unlock this phone.'
                    : 'All apps & reminders active. Next due 05th.'}
                </p>

                <span
                  className={`block rounded-xl py-2 px-3 text-xs font-bold ${
                    isOverdue
                      ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00]'
                      : 'bg-[#EDF3FF] text-[#0B57E3]'
                  }`}
                >
                  {isOverdue ? 'Call your shop' : 'Active • Verified'}
                </span>
              </div>

              {/* Safety Badge */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-semibold text-white/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3CCBFF]" />
                <span>SOS Calls Always Open</span>
              </div>
            </div>
          </div>

          {/* Segmented Toggle Switch */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A9BCE8]">
              Try it: change the EMI status
            </span>
            <div className="inline-flex items-center p-1 rounded-full bg-[#0A1F63] border border-white/20 shadow-lg">
              <button
                type="button"
                onClick={() => setEmiStatus('paid')}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  !isOverdue
                    ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] shadow-xs'
                    : 'text-[#C9D8FA] hover:text-white'
                }`}
              >
                EMI paid
              </button>
              <button
                type="button"
                onClick={() => setEmiStatus('overdue')}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  isOverdue
                    ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] shadow-xs'
                    : 'text-[#C9D8FA] hover:text-white'
                }`}
              >
                EMI overdue
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
