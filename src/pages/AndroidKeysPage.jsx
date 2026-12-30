import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  CheckCircle2,
  Building2,
  Store,
  Cpu,
} from 'lucide-react';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { AndroidKeysSection } from '../components/AndroidKeysSection';
import { AndroidTvShowcase } from '../components/AndroidTvShowcase';
import { IPhoneKeysShowcase } from '../components/IPhoneKeysShowcase';
import {
  StandardAndroidAutomationArt,
  GoogleDlcAutomationArt,
} from '../components/AutomationVisuals';

const VISUAL_FEATURES = [
  {
    tag: 'Checkout Provisioning',
    title: '2-Minute QR Counter Enrollment',
    desc: 'Scan a guided QR at the retail desk to bind the financed phone IMEI, record customer consent, and activate its EMI calendar before handover.',
    image: '/images/android/qr-enrollment.jpg',
    alt: 'Android smartphone scanning glowing QR code card with verification checkmark',
  },
  {
    tag: 'Tamper & Reset Shield',
    title: 'Uninstall, Factory Reset & SIM Guard',
    desc: 'Block unauthorized app removal and factory resets (FRP), and trigger instant store alerts if an enrolled SIM card is swapped.',
    image: '/images/android/tamper-shield.jpg',
    alt: 'Smartphone protected by glowing amber and blue shield with SIM card and padlock icons',
  },
  {
    tag: 'Smart Collect Cadence',
    title: 'Automated Pre-Due EMI Reminders',
    desc: 'Deliver polite in-app banners and scheduled due-day notices straight to the customer screen so store teams skip manual follow-up calls.',
    image: '/images/blog/emi-reminders.jpg',
    alt: 'Smartphone receiving automated EMI reminder notification bell and calendar alert',
  },
  {
    tag: 'Flexible Key Architecture',
    title: 'CredLogic Keys & Google DLC Support',
    desc: 'Deploy our guided Device-Owner keys across everyday Android 11–15 phones or pre-register IMEIs with Google Device Lock Controller.',
    image: '/images/blog/android-dlc-keys.jpg',
    alt: 'Two glowing digital Android and enterprise activation keys over security circuit',
  },
];

const OEM_PROFILES = [
  {
    brand: 'Samsung',
    versions: 'Android 11 – 15',
    badge: 'Knox & QR Ready',
    tags: ['Android 11–15', 'QR Provisioning', 'Reset Guard'],
    image: '/images/android/android-keys-hero.jpg',
    alt: '3D Samsung Android smartphone with golden digital activation key and shield',
  },
  {
    brand: 'Xiaomi / Redmi / POCO',
    versions: 'Android 11 – 15 (MIUI / HyperOS)',
    badge: '2-Min Checkout QR',
    tags: ['MIUI & HyperOS', '2-Min QR Setup', 'EMI Banners'],
    image: '/images/android/qr-enrollment.jpg',
    alt: '3D Xiaomi Redmi smartphone scanning checkout QR enrollment card',
  },
  {
    brand: 'Vivo / iQOO',
    versions: 'Android 11 – 15 (FuntouchOS)',
    badge: 'SIM & Lock Sync',
    tags: ['FuntouchOS', 'SIM Swap Alert', 'Instant Unlock'],
    image: '/images/android/tamper-shield.jpg',
    alt: '3D Vivo smartphone protected by SIM swap and tamper shield',
  },
  {
    brand: 'OPPO / Realme',
    versions: 'Android 11 – 15 (ColorOS / Realme UI)',
    badge: 'Tamper & FRP Guard',
    tags: ['ColorOS / Realme UI', 'Uninstall Block', 'Clean Release'],
    image: '/images/android/android-two-phones-shield.jpg',
    alt: '3D OPPO and Realme smartphones linked with EMI timeline and lock shield',
  },
  {
    brand: 'OnePlus / Motorola',
    versions: 'Android 12 – 15',
    badge: 'Enterprise AOSP',
    tags: ['Android 12–15', 'Clean AOSP QR', 'Live Fleet Sync'],
    image: '/images/blog/featured-platform.jpg',
    alt: '3D OnePlus and Motorola smartphone synced with CredLogic telemetry',
  },
];

const ANDROID_FAQS = [
  {
    q: 'How is CredLogic Android Key different from manual EMI tracking?',
    a: 'Instead of chasing payments across paper registers or WhatsApp messages, each Android Key binds the smartphone IMEI to an automated EMI calendar with on-screen reminders, policy lock controls, and instant unlock on settlement.',
  },
  {
    q: 'What happens if the customer turns off mobile data or Wi-Fi?',
    a: 'CredLogic Android Keys support both online remote commands and scheduled offline policy checks so agreed due-date rules continue operating reliably.',
  },
  {
    q: 'Can the borrower still make emergency calls if the phone is restricted?',
    a: 'Yes. Emergency SOS calling and verified shop/lender support numbers remain reachable at all times, even during restricted mode.',
  },
  {
    q: 'How quickly do distributors receive activation keys?',
    a: 'Digital activation keys are credited electronically to your CredLogic distributor wallet and can be transferred to retail counters in seconds with full audit trails.',
  },
  {
    q: 'What happens when the customer finishes paying the last EMI?',
    a: 'Once the final installment is verified, your store triggers final release—automatically removing the CredLogic management profile so the customer owns the phone without restrictions.',
  },
];

export function AndroidKeysPage() {
  const [batchSize, setBatchSize] = useState(250);
  const [selectedOem, setSelectedOem] = useState(OEM_PROFILES[0].brand);

  const oemDetail = OEM_PROFILES.find((o) => o.brand === selectedOem) || OEM_PROFILES[0];

  return (
    <>
      {/* 1. Dark & Attractive #android-keys Starting Section */}
      <AndroidKeysSection dark />

      {/* 2. 4-Card 3D Visual Feature Gallery (SmartKeyLocker .dlc Sky Blue #DCEAFF + White .box Cards) */}
      <section className="py-16 sm:py-24 bg-[#DCEAFF] text-[#04103A] border-b border-[#B9CFF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EDF3FF] text-[#0B57E3] border border-[#B9CFF5]">
              Visual Capabilities
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#04103A]">
              Built for Every Stage of Smartphone Financing
            </h2>
            <p className="mt-3 text-base text-[#33467C]">
              From checkout QR scanning and tamper protection to automated pre-due notices and enterprise DLC support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {VISUAL_FEATURES.map((card) => (
              <div
                key={card.title}
                className="group rounded-3xl bg-white border border-[#B9CFF5] overflow-hidden shadow-[0_24px_45px_-28px_rgba(8,30,100,0.45)] hover:border-[#0B57E3] transition-all duration-200 flex flex-col"
              >
                <div className="relative overflow-hidden bg-[#04103A]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full aspect-[16/9] max-h-[240px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#04103A]/90 backdrop-blur-xs border border-white/20 text-[11px] font-bold uppercase tracking-wider text-[#FFB02E]">
                    {card.tag}
                  </span>
                </div>
                <div className="p-6 sm:p-7 space-y-2.5">
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#04103A]">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#33467C] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Key Batch Planner (SmartKeyLocker Royal Blue Gradient Band) */}
      <section
        className="py-14 sm:py-20 text-white"
        style={{ background: 'linear-gradient(160deg, #0D5BE8, #0A3FBC 60%, #0A2F98)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#04103A]/45 backdrop-blur-xs border border-white/20 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-2xl">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFB02E]">
                Digital Key Allocation
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                1 Digital Key = 1 Financed Android Lifecycle
              </h2>
              <p className="text-sm sm:text-base text-[#E9F1FF] leading-relaxed">
                Keys sit securely inside your distributor wallet and transfer electronically to retail shops in seconds—with zero expiry waste until activated on an IMEI.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[50, 250, 1000].map((qty) => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setBatchSize(qty)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                      batchSize === qty
                        ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] border-[#FFB02E] shadow-xs'
                        : 'bg-[#04103A]/50 text-white border-white/25 hover:border-[#FFB02E]'
                    }`}
                  >
                    {qty} Keys Batch
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl bg-[#04103A] border border-white/15 p-4">
                <Building2 className="w-5 h-5 text-[#3CCBFF] mb-2" />
                <p className="text-[11px] uppercase font-bold text-[#A9BCE8]">Distributor Wallet</p>
                <p className="font-heading font-extrabold text-xl text-white mt-1">
                  {batchSize} Keys
                </p>
                <p className="text-xs text-[#A9BCE8] mt-1">Instant electronic stock</p>
              </div>
              <div className="rounded-2xl bg-[#04103A] border border-white/15 p-4">
                <Store className="w-5 h-5 text-[#FFB02E] mb-2" />
                <p className="text-[11px] uppercase font-bold text-[#A9BCE8]">Shop Transfers</p>
                <p className="font-heading font-extrabold text-xl text-white mt-1">
                  {Math.round(batchSize / 25)} Stores
                </p>
                <p className="text-xs text-[#A9BCE8] mt-1">~25 keys per counter</p>
              </div>
              <div className="rounded-2xl bg-[#0A1F63] border border-[#FFB02E]/45 text-white p-4">
                <Smartphone className="w-5 h-5 text-[#FFB02E] mb-2" />
                <p className="text-[11px] uppercase font-bold text-[#A9BCE8]">Audit Trail</p>
                <p className="font-heading font-extrabold text-xl text-white mt-1">100%</p>
                <p className="text-xs text-[#E9F1FF] mt-1">IMEI-bound history</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visual Key Architecture Comparison (SmartKeyLocker Deep Navy #04103A Band) */}
      <section id="android-architecture" className="py-16 sm:py-20 bg-[#04103A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFB02E]">
              Key Architecture
            </span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Standard Android Keys vs. Google DLC Keys
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* CredLogic Android Keys Visual Card */}
            <div className="group rounded-3xl bg-[#0A1F63] text-white border border-[#82AAFF]/30 overflow-hidden shadow-lg hover:border-[#FFB02E] transition-all">
              <div className="relative overflow-hidden bg-[#04103A]">
                <StandardAndroidAutomationArt />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] text-xs font-bold shadow-md">
                  3D QR Automation
                </span>
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <h3 className="font-heading font-extrabold text-2xl text-white">
                  CredLogic Android Keys
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['2-Min QR Setup', 'Android 11–15', 'Online & Offline Lock'].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#04103A] border border-white/15 text-xs font-bold text-[#E9F1FF]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FFB02E]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Google DLC Keys Visual Card */}
            <div className="group rounded-3xl bg-[#0A1F63] text-white border border-[#3CCBFF]/35 overflow-hidden shadow-lg hover:border-[#3CCBFF] transition-all">
              <div className="relative overflow-hidden bg-[#04103A]">
                <GoogleDlcAutomationArt />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#0B57E3] text-white text-xs font-bold shadow-md">
                  3D Cloud Sync
                </span>
              </div>
              <div className="p-6 sm:p-7 space-y-4">
                <h3 className="font-heading font-extrabold text-2xl text-white">
                  Google DLC Keys
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['IMEI Pre-Register', 'Auto DLC Setup', 'SOS Always Open'].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#04103A] border border-white/15 text-xs font-bold text-[#E9F1FF]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3CCBFF]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Visual OEM Brand Compatibility Showcase (SmartKeyLocker .svc Ice Blue #EDF3FF Band) */}
      <section className="py-16 sm:py-20 bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0B57E3]">
              OEM Readiness
            </span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl text-[#04103A]">
              Check Popular Android Brand Support
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {OEM_PROFILES.map((oem) => (
              <button
                key={oem.brand}
                type="button"
                onClick={() => setSelectedOem(oem.brand)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${
                  selectedOem === oem.brand
                    ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] border-[#FFB02E] shadow-xs'
                    : 'bg-white text-[#04103A] border-[#BFD0F2] hover:border-[#0B57E3] hover:bg-[#DCE7FD]'
                }`}
              >
                {oem.brand}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-[#04103A] text-white overflow-hidden shadow-2xl border border-[#0A1F63] grid md:grid-cols-12 items-center">
            <div className="md:col-span-6 bg-[#04103A] overflow-hidden">
              <img
                src={oemDetail.image}
                alt={oemDetail.alt}
                loading="lazy"
                className="w-full aspect-[16/10] max-h-[270px] object-cover transition-all duration-300"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] text-xs font-bold">
                <Cpu className="w-3.5 h-3.5" />
                {oemDetail.badge}
              </span>

              <div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  {oemDetail.brand}
                </h3>
                <p className="text-sm text-[#A9BCE8] mt-1">{oemDetail.versions}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {oemDetail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A1F63] border border-white/15 text-xs font-bold text-white"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFB02E]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Android TV Locker Interactive Showcase (Links directly to /android-tv-locker) */}
      <AndroidTvShowcase embedded bgClassName="bg-[#04103A]" />

      {/* 7. iPhone Keys Interactive Timeline Showcase (Links directly to /iphone-keys) */}
      <IPhoneKeysShowcase embedded />

      {/* 8. Deep Navy Animated Padlock FAQs (Exact SmartKeyLocker .faq #04103A) */}
      <section className="py-16 sm:py-20 bg-[#04103A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Questions about CredLogic Android Keys
            </h2>
          </div>
          <div className="lg:col-span-7">
            <AnimatedFaqAccordion items={ANDROID_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 8. SmartKeyLocker Royal-to-Navy Closing Band + Amber Keyhole CTA */}
      <section
        className="text-white py-16 sm:py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0D5BE8, #0A3FBC 55%, #04103A)' }}
      >
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            See CredLogic Android Keys in action, live.
          </h2>
          <p className="text-base sm:text-lg text-[#DCE8FF] max-w-2xl mx-auto">
            Book a guided walkthrough tailored to your retail counter, distributor wallet, or NBFC smartphone portfolio.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base sm:text-lg h-14 px-7 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Schedule Your Live Demo</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
