import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  KeyRound,
  Cpu,
  PhoneCall,
  Unlock,
  CloudCog,
  ArrowRight,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { CATALOG_PRODUCTS } from '../data/catalogData';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { GoogleDlcAutomationArt } from '../components/AutomationVisuals';
import {
  DlcStepRegisterArt,
  DlcStepAutoSetupArt,
  DlcStepMissLockArt,
  DlcStepReleaseArt,
  DlcCloudBatchArt,
  DlcSosClearArt,
} from '../components/GoogleDlcVisuals';

const DLC_VISUAL_STEPS = [
  {
    num: '01',
    short: 'Register IMEI',
    title: '1. Pre-Register IMEI Before Sale',
    desc: 'Add the financed phone’s IMEI into your CredLogic console before handover—no manual APK setup needed at the counter.',
    badge: 'Before Handover',
    Visual: DlcStepRegisterArt,
  },
  {
    num: '02',
    short: 'Auto Setup',
    title: '2. Automatic Finance Setup',
    desc: 'When connected to internet, the phone detects its finance plan from Google’s Device Lock Controller and configures protection automatically.',
    badge: 'Zero Manual APK',
    Visual: DlcStepAutoSetupArt,
  },
  {
    num: '03',
    short: 'Miss-EMI Lock',
    title: '3. Lock Safely if EMI Is Missed',
    desc: 'Overdue access limits apply transparently with your store notice, while incoming calls and emergency SOS stay open.',
    badge: 'SOS Calls Open',
    Visual: DlcStepMissLockArt,
  },
  {
    num: '04',
    short: 'Final Release',
    title: '4. Clean Release After Last EMI',
    desc: 'Once the final installment is settled, CredLogic triggers Google DLC release so all device restrictions vanish permanently.',
    badge: '100% Unlocked',
    Visual: DlcStepReleaseArt,
  },
];

const DLC_VISUAL_CARDS = [
  {
    tag: 'Auto Provisioning',
    title: 'IMEI Pulls Policy Straight From Cloud',
    desc: 'Retail teams simply upload IMEIs before sale—no counter-side troubleshooting.',
    Visual: DlcCloudBatchArt,
  },
  {
    tag: 'Borrower Clarity',
    title: 'Clear Due Notice & Counter Verification',
    desc: 'Supports emergency SOS calling and clean full release when the final EMI clears.',
    Visual: DlcSosClearArt,
  },
];

const DLC_FAQS = [
  {
    q: 'What does Google DLC mean?',
    a: 'DLC stands for Google Device Lock Controller—Google’s official native framework built into supported Android smartphones to manage financed device policies.',
  },
  {
    q: 'Which Android smartphones support Google DLC Keys?',
    a: 'Google DLC works strictly on supported Android phone models approved for Device Lock Controller. Share your selling model list with our team and we verify support before you order.',
  },
  {
    q: 'How is Google DLC different from standard Android Keys?',
    a: 'Standard CredLogic Android Keys install via a quick 2-minute QR at the retail counter across everyday Android 11–15 phones, whereas Google DLC keys pre-register IMEIs cleanly through Google’s native system.',
  },
  {
    q: 'Can customers still dial emergency numbers when locked via DLC?',
    a: 'Yes. Emergency SOS calling and verified shop support contact options always remain reachable even when restricted.',
  },
];

export function GoogleDlcKeysPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = DLC_VISUAL_STEPS[activeStepIdx] || DLC_VISUAL_STEPS[0];
  const CurrentVisual = currentStep.Visual;
  const dlcProduct =
    CATALOG_PRODUCTS.find((p) => p.slug === 'google-dlc-keys') || CATALOG_PRODUCTS[4];

  return (
    <>
      {/* 1. Deep Navy Hero w/ 3D Google DLC Visual Diagram */}
      <section
        className="text-white py-14 sm:py-20 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(60% 80% at 78% 50%, #1048C4 0%, rgba(12, 50, 150, 0.55) 45%, transparent 78%), #04103A',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FFB02E] border border-white/15">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Google Device Lock Controller</span>
            </span>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-white leading-[1.03] tracking-tight">
              Google DLC keys: lock and release with Google’s own system
            </h1>

            <p className="text-base sm:text-xl text-[#C9D8FA] leading-relaxed">
              Pre-register financed IMEIs before handover, auto-sync EMI rules via Google’s cloud controller, and release cleanly after the last EMI.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-5">
              <a
                href={`https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(
                  'Hi, I want to know more about CredLogic Google DLC Keys.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base h-14 px-6 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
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

              <Link
                to="/contact"
                className="text-sm sm:text-base font-semibold text-white border-b-2 border-[#3CCBFF] hover:border-[#FFB02E] hover:text-[#FFB02E] pb-1 transition-colors"
              >
                Check supported models
              </Link>
            </div>
          </div>

          {/* Right Live Animated 3D Google DLC Flow Diagram */}
          <div className="lg:col-span-6">
            <div className="max-w-[520px] mx-auto rounded-3xl bg-[#04103A] border border-[#3CCBFF]/30 overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,4,30,0.8)]">
              <div className="relative">
                <GoogleDlcAutomationArt />
                <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B57E3] text-white text-xs font-bold shadow-md">
                  <CloudCog className="w-3.5 h-3.5 text-[#FFB02E]" />
                  Official Cloud DLC Flow
                </span>
              </div>
              <div className="px-6 py-4 bg-[#0A1F63]/75 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E9F1FF]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Cpu className="w-4 h-4 text-[#3CCBFF]" />
                  IMEI Pre-Registered
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <PhoneCall className="w-4 h-4 text-[#FFB02E]" />
                  SOS Always Open
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Unlock className="w-4 h-4 text-emerald-400" />
                  Auto Final Release
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Easy-to-Understand Visual Walkthrough ("How Google DLC Works") */}
      <section className="py-16 sm:py-24 bg-[#DCEAFF] text-[#04103A] border-b border-[#B9CFF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#0B57E3] border border-[#B9CFF5]">
              Step-by-Step Visual Flow
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#04103A]">
              Click Any Step to See How Google DLC Works
            </h2>
          </div>

          {/* Interactive Step Switcher + Crystal-Clear Visual Card */}
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {DLC_VISUAL_STEPS.map((step, idx) => {
                const active = idx === activeStepIdx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all flex items-start gap-4 ${
                      active
                        ? 'bg-[#04103A] text-white border-[#04103A] shadow-xl'
                        : 'bg-white text-[#04103A] border-[#B9CFF5] hover:border-[#0B57E3]'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl font-heading font-extrabold text-sm flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00]'
                          : 'bg-[#EDF3FF] text-[#0B57E3]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <p className="font-heading font-bold text-base sm:text-lg">
                        {step.title}
                      </p>
                      <p
                        className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                          active ? 'text-[#C9D8FA]' : 'text-[#33467C]'
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Large Clear Visual Diagram */}
            <div className="lg:col-span-7">
              <div className="max-w-[560px] mx-auto rounded-3xl bg-[#04103A] p-3 sm:p-4 shadow-2xl border border-[#0A1F63] space-y-3.5">
                <div className="relative overflow-hidden rounded-2xl max-h-[300px]">
                  <CurrentVisual />
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] text-xs font-extrabold shadow-md">
                    Step {currentStep.num} • {currentStep.badge}
                  </span>
                </div>
                <div className="px-2 pb-1 text-white">
                  <p className="font-heading font-extrabold text-lg sm:text-xl">
                    {currentStep.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#C9D8FA] mt-0.5">
                    {currentStep.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Card Easy-to-Scan Visual Summary Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {DLC_VISUAL_STEPS.map((card, idx) => {
              const CardVisual = card.Visual;
              return (
                <button
                  key={card.num}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`group text-left rounded-2xl overflow-hidden border transition-all bg-white ${
                    activeStepIdx === idx
                      ? 'border-[#0B57E3] ring-2 ring-[#0B57E3]/30 shadow-lg'
                      : 'border-[#B9CFF5] hover:border-[#0B57E3]'
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <CardVisual />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#04103A]/90 text-[#FFB02E] text-[11px] font-extrabold">
                      {card.num} • {card.short}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-heading font-bold text-sm text-[#04103A]">
                      {card.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Visual Architecture Benefits + Specifications (#EDF3FF Ice Blue Band) */}
      <section className="py-16 sm:py-20 bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {DLC_VISUAL_CARDS.map((card) => {
              const CardVisual = card.Visual;
              return (
                <div
                  key={card.title}
                  className="rounded-3xl bg-white border border-[#C5D5F5] overflow-hidden shadow-xs hover:border-[#0B57E3] transition-all"
                >
                  <div className="relative">
                    <CardVisual />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#04103A]/90 text-[#FFB02E] text-[11px] font-bold uppercase tracking-wider">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-heading font-extrabold text-lg text-[#04103A]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#33467C] leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#04103A] text-white p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-extrabold text-xl text-white">
                Operational Specifications
              </h2>
              <div className="divide-y divide-white/10">
                {dlcProduct.specs.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#FFB02E] font-bold">
                      {spec.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#E9F1FF]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] font-bold text-sm py-3.5 shadow-md"
                >
                  <span>Verify Your Model List</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Deep Navy FAQs */}
      <section className="py-16 sm:py-20 bg-[#04103A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Questions about Google DLC Keys
            </h2>
            <p className="text-sm sm:text-base text-[#C9D8FA] leading-relaxed">
              Need standard QR Android keys instead? Compare options on our{' '}
              <Link to="/android-keys" className="text-[#FFB02E] font-bold underline underline-offset-4">
                Android Keys
              </Link>{' '}
              page.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AnimatedFaqAccordion items={DLC_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>
    </>
  );
}
