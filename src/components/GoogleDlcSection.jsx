import React from 'react';
import { BRAND } from '../data/credlogicData';

const DLC_STEPS = [
  {
    num: '1',
    title: '1. Register',
    desc: 'Add the phone’s IMEI before you sell it.',
  },
  {
    num: '2',
    title: '2. Set up',
    desc: 'The phone finds its EMI plan and installs the lock app.',
  },
  {
    num: '3',
    title: '3. Lock if an EMI is missed',
    desc: 'The phone is limited. Emergency calls still work.',
  },
  {
    num: '4',
    title: '4. Release',
    desc: 'After the last EMI, all limits are removed.',
  },
];

export function GoogleDlcSection() {
  return (
    <section
      id="google-dlc-keys"
      aria-labelledby="dlc-h"
      className="bg-[#DCEAFF] text-[#04103A] border-b border-[#B9CFF5] py-16 sm:py-24 scroll-mt-16"
    >
      <div
        id="how-it-works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 scroll-mt-20"
      >
        {/* Header Split */}
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#0B57E3] border border-[#B9CFF5]">
              Google Device Lock Controller • 4 Steps
            </span>
            <h2
              id="dlc-h"
              className="mt-3 font-heading font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-[#04103A] leading-[1.03] tracking-tight"
            >
              Google DLC keys: lock and release with Google’s own system
            </h2>
          </div>

          <p className="lg:col-span-5 text-base sm:text-xl text-[#2B3E75] leading-relaxed">
            DLC means Device Lock Controller. It is Google’s system for Android phones sold on finance. One key follows one phone, from sale to the last EMI.
          </p>
        </div>

        {/* 4 Numbered Linear Progression Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DLC_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-3xl bg-white border border-[#B9CFF5] p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#0B57E3] hover:shadow-lg transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] font-heading font-extrabold text-lg flex items-center justify-center shadow-sm">
                {step.num}
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-xl text-[#04103A] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#2B3E75] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA & Compatibility Disclaimer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
          <a
            href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
              'Hi, I want to know more about CredLogic Google DLC Keys.'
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
            <span>Get Google DLC keys</span>
          </a>

          <p className="text-xs sm:text-sm text-[#33467C] max-w-xl leading-relaxed">
            Works only on phones that support Google’s device lock. Send us your models and we will check them. Google and Android are trademarks of Google LLC.
          </p>
        </div>
      </div>
    </section>
  );
}
