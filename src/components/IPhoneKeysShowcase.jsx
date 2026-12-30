import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BellRing,
  CalendarClock,
  LockKeyhole,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  MapPin,
  Phone,
  MessageSquare,
  Settings,
  Camera,
  ArrowRight,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';

const EMI_STAGES = [
  {
    id: 'before',
    label: '3 days before',
    dayLabel: 'Fri 2 Jan',
    time: '9:30',
    headline: 'EMI due in 3 days',
    body: 'Pay early and keep using your iPhone.',
    badge: 'Pre-due reminder',
    icon: BellRing,
  },
  {
    id: 'due',
    label: 'EMI day',
    dayLabel: 'Mon 5 Jan',
    time: '9:30',
    headline: 'EMI due today',
    body: 'Pay by tonight to avoid a lock.',
    badge: 'Due today',
    icon: CalendarClock,
  },
  {
    id: 'missed',
    label: 'EMI missed',
    dayLabel: 'Tue 6 Jan',
    time: '9:30',
    headline: 'iPhone locked',
    body: 'Pay your EMI to unlock. Need help? Call your shop.',
    badge: 'Restricted mode',
    icon: LockKeyhole,
  },
  {
    id: 'paid',
    label: 'EMI paid',
    dayLabel: 'Tue 6 Jan',
    time: '9:30',
    headline: 'EMI received',
    body: 'Your iPhone is unlocked. Thank you.',
    badge: 'Payment verified',
    icon: CheckCircle2,
  },
];

const HERO_FEATURES = [
  { icon: LockKeyhole, label: 'Lock with your own message' },
  { icon: RotateCcw, label: 'Block erase and reset' },
  { icon: ShieldAlert, label: 'Stop profile removal' },
  { icon: MapPin, label: 'Find a locked iPhone' },
];

export function IPhoneKeysShowcase({ embedded = false, headingAs = 'h2' }) {
  const [stageIdx, setStageIdx] = useState(0);
  const current = EMI_STAGES[stageIdx] || EMI_STAGES[0];
  const StageIcon = current.icon;
  const isMissed = current.id === 'missed';
  const isPaid = current.id === 'paid';
  const HeadingTag = headingAs === 'h1' ? 'h1' : 'h2';

  return (
    <section
      id="iphone-keys"
      aria-labelledby="ios-h"
      className="text-white py-14 sm:py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0D5BE8, #0A3FBC 60%, #0A2F98)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Realistic iPhone Screen Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[300px] aspect-[1/2.04] rounded-[40px] p-[10px] bg-gradient-to-b from-[#E9F1FF] via-[#8EA8DF] to-[#4663A8] shadow-[0_38px_65px_-22px_rgba(3,13,46,0.75)]">
            {/* Side Power Button */}
            <div
              className="absolute top-[26%] -right-[3px] w-[3px] h-[54px] bg-[#A9C6FF] rounded-r-[3px]"
              aria-hidden="true"
            />

            {/* iPhone Screen */}
            <div
              className="relative h-full w-full rounded-[31px] px-4 pt-11 pb-6 flex flex-col justify-between overflow-hidden transition-all duration-300"
              style={{
                background: isMissed
                  ? 'linear-gradient(180deg, #07143F 0%, #030A28 100%)'
                  : isPaid
                    ? 'radial-gradient(100% 55% at 100% 100%, #10B98155, transparent), radial-gradient(90% 50% at 0% 0%, #3CCBFF66, transparent), #04103A'
                    : 'radial-gradient(95% 50% at 100% 100%, #F5821F88, transparent), radial-gradient(100% 55% at 0% 0%, #3CCBFF77, transparent), #04103A',
              }}
            >
              {/* Dynamic Island */}
              <div
                className="mx-auto w-24 h-5 rounded-full bg-black flex items-center justify-end pr-2"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[#132968]" />
              </div>

              {/* Big iOS Lockscreen Date + Time */}
              <div className="text-center mt-3 select-none">
                <p className="text-xs font-semibold text-[#C9D8FA] tracking-wide">
                  {current.dayLabel}
                </p>
                <div className="font-heading font-semibold text-[54px] leading-none tracking-tight text-white mt-0.5">
                  {current.time}
                </div>
              </div>

              {/* Dynamic Notification / Lock Status Card */}
              <div
                key={current.id}
                role="status"
                className={`animate-drop-in rounded-2xl p-4 space-y-2.5 shadow-xl ${
                  isMissed
                    ? 'bg-[#0A1F63]/95 border border-[#FFB02E]/60 text-white'
                    : 'bg-white text-[#04103A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isMissed
                        ? 'bg-[#FFB02E] text-[#1C0D00]'
                        : isPaid
                          ? 'bg-emerald-500 text-white'
                          : 'bg-[#EDF3FF] text-[#0B57E3]'
                    }`}
                  >
                    <StageIcon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      isMissed
                        ? 'bg-[#FFB02E]/20 text-[#FFB02E]'
                        : isPaid
                          ? 'bg-emerald-500/15 text-emerald-700'
                          : 'bg-[#DCEAFF] text-[#0B57E3]'
                    }`}
                  >
                    {current.badge}
                  </span>
                </div>

                <div>
                  <b className="block font-heading font-extrabold text-lg leading-tight">
                    {current.headline}
                  </b>
                  <p
                    className={`mt-1 text-xs sm:text-[13px] leading-snug ${
                      isMissed ? 'text-[#C9D8FA]' : 'text-[#33467C]'
                    }`}
                  >
                    {current.body}
                  </p>
                </div>

                {isMissed && (
                  <div className="pt-1">
                    <span className="block text-center rounded-lg bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] text-xs font-bold py-2">
                      Call Shop: +91 {BRAND.phone}
                    </span>
                  </div>
                )}
              </div>

              {/* Essential Dock Strip */}
              <div className="space-y-2">
                <div className="rounded-2xl bg-white/12 backdrop-blur-xs border border-white/15 px-3 py-2 flex items-center justify-around">
                  {[
                    { icon: Phone, label: 'Calls' },
                    { icon: MessageSquare, label: 'SMS' },
                    { icon: Camera, label: 'Camera', dimmed: isMissed },
                    { icon: Settings, label: 'Apps', dimmed: isMissed },
                  ].map((app) => {
                    const Icon = app.icon;
                    return (
                      <div
                        key={app.label}
                        className={`flex flex-col items-center transition-opacity ${
                          app.dimmed ? 'opacity-30' : 'opacity-100'
                        }`}
                      >
                        <span className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-white" />
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mx-auto w-24 h-1 rounded-full bg-white/75" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Headline, 4-Day Timeline Selector, 4 Features & Keyhole CTA */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-[#FFB02E] border border-white/20">
              CredLogic iPhone Keys
            </span>
            <HeadingTag
              id="ios-h"
              className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[58px] text-white leading-[1.03] tracking-tight"
            >
              iPhone EMI locker, from first reminder to payment
            </HeadingTag>
            <p className="text-base sm:text-xl text-[#DCE8FF] leading-relaxed max-w-xl">
              Remind, lock and unlock an iPhone around each EMI date. Choose a day to see the customer’s screen.
            </p>
          </div>

          {/* 4-Step Interactive EMI Cycle Bar */}
          <fieldset>
            <legend className="text-xs font-bold uppercase tracking-widest text-[#FFB02E] mb-4">
              Choose a day in the EMI cycle
            </legend>

            <div className="relative pt-2">
              <div
                className="hidden sm:block absolute top-[21px] left-[12.5%] right-[12.5%] h-1 rounded-full bg-white/25"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute top-[21px] left-[12.5%] h-1 rounded-full bg-[#FFB02E] transition-all duration-300"
                style={{ width: `${(stageIdx / (EMI_STAGES.length - 1)) * 75}%` }}
                aria-hidden="true"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 relative z-10">
                {EMI_STAGES.map((stage, idx) => {
                  const active = idx === stageIdx;
                  const completed = idx < stageIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      aria-pressed={active}
                      className={`group flex flex-col items-center text-center rounded-2xl sm:rounded-none py-2.5 sm:py-0 px-2 transition-all ${
                        active
                          ? 'bg-white/15 sm:bg-transparent ring-1 ring-[#FFB02E] sm:ring-0'
                          : 'bg-white/5 sm:bg-transparent hover:bg-white/10 sm:hover:bg-transparent'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full border-4 flex items-center justify-center transition-all duration-200 mb-2.5 ${
                          active
                            ? 'bg-white border-[#FFB02E] scale-125 shadow-[0_0_16px_rgba(255,176,46,0.75)]'
                            : completed
                              ? 'bg-[#FFB02E] border-[#FFB02E]'
                              : 'bg-[#0B4BD0] border-[#A9C6FF] group-hover:border-white'
                        }`}
                      />
                      <span
                        className={`text-sm sm:text-base leading-tight transition-colors ${
                          active
                            ? 'font-extrabold text-white'
                            : 'font-medium text-[#DCE8FF] group-hover:text-white'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </fieldset>

          {/* 4 Key Features */}
          <ul className="border-t border-white/25 grid grid-cols-1 sm:grid-cols-2">
            {HERO_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <li
                  key={feat.label}
                  className="border-b border-white/25 py-3.5 sm:px-2 flex items-center gap-3 text-base font-medium text-white"
                >
                  <Icon className="w-5 h-5 text-[#FFB02E] shrink-0" />
                  <span>{feat.label}</span>
                </li>
              );
            })}
          </ul>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {embedded && (
              <Link
                to="/iphone-keys"
                className="inline-flex items-center gap-2 rounded-[9px] bg-[#04103A] hover:bg-[#0A1F63] text-white border border-white/25 font-bold text-sm sm:text-base h-14 px-5 transition-colors"
              >
                <span>Open iPhone Keys Page</span>
                <ArrowRight className="w-4 h-4 text-[#FFB02E]" />
              </Link>
            )}

            <a
              href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
                'Hi, I want to know more about CredLogic iPhone Keys.'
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
              <span>Get iPhone keys</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
