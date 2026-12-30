import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { IPhoneKeysShowcase } from '../components/IPhoneKeysShowcase';

const VISUAL_FEATURES = [
  {
    tag: 'Apple Business Manager',
    title: 'Official Supervision, Zero Jailbreak',
    desc: 'Enroll new iPhones cleanly via Apple’s enterprise MDM before handover.',
    image: '/images/blog/iphone-enrollment.jpg',
    alt: '3D flagship iPhone protected with amber security padlock and enterprise sync rings',
  },
  {
    tag: 'Reset & Profile Shield',
    title: 'Block Erase & Profile Removal',
    desc: 'Stop factory resets and prevent unauthorized profile deletion on ABM-enrolled stock.',
    image: '/images/android/tamper-shield.jpg',
    alt: '3D smartphone protected by glowing security shield and padlock',
  },
  {
    tag: 'EMI Reminder Cadence',
    title: 'Automated Pre-Due Notices',
    desc: 'Send clear payment alerts 3 days before due dates so buyers stay informed.',
    image: '/images/blog/emi-reminders.jpg',
    alt: '3D smartphone displaying floating EMI notification bell and calendar reminder',
  },
  {
    tag: 'Instant Restore',
    title: 'One-Click Unlock & Release',
    desc: 'Open all restricted apps within moments of payment and release cleanly at loan end.',
    image: '/images/blog/featured-platform.jpg',
    alt: '3D smartphone connected to CredLogic analytics and unlock panel',
  },
];

const IPHONE_FAQS = [
  {
    q: 'Does an iPhone need a jailbreak for CredLogic?',
    a: 'No. CredLogic uses Apple’s official supervised Mobile Device Management (MDM) system for businesses.',
  },
  {
    q: 'What is a supervised iPhone?',
    a: 'An iPhone enrolled by a business via Apple Business Manager or Apple Configurator before customer use, enabling erase blocks and app limits.',
  },
  {
    q: 'Can I enroll an iPhone the customer already uses?',
    a: 'The iPhone must be erased first to enter supervision, so it is best enrolled before sale handover.',
  },
  {
    q: 'Can the customer remove the MDM profile?',
    a: 'On iPhones added via Apple Business Manager, profile removal is blocked from day one. With Apple Configurator, Apple gives a 30-day window.',
  },
  {
    q: 'Do calls and SMS work when the iPhone is locked?',
    a: 'Yes. Incoming/outgoing calls, SMS, and emergency SOS calling stay active at all times.',
  },
];

export function IPhoneKeysPage() {
  return (
    <>
      {/* 1. Exact SmartKeyLocker #iphone-keys (.ios) Royal-Blue Interactive Section */}
      <IPhoneKeysShowcase headingAs="h1" />

      {/* 2. Visual Capabilities Grid (SmartKeyLocker #EDF3FF Ice Blue Band) */}
      <section className="py-16 sm:py-20 bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DCEAFF] text-[#0B57E3]">
              Visual Capabilities
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#04103A]">
              Every iPhone Control, Simply Explained
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {VISUAL_FEATURES.map((card) => (
              <div
                key={card.title}
                className="group rounded-3xl bg-white border border-[#C5D5F5] overflow-hidden hover:border-[#0B57E3] hover:shadow-xl transition-all duration-200"
              >
                <div className="relative overflow-hidden bg-[#04103A]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full aspect-[16/9] max-h-[240px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#04103A]/90 border border-white/20 text-[11px] font-bold uppercase tracking-wider text-[#FFB02E]">
                    {card.tag}
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-heading font-extrabold text-xl text-[#04103A]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#33467C] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Two Ways to Enroll an iPhone (SmartKeyLocker #DCEAFF Sky Blue Band) */}
      <section className="py-16 sm:py-20 bg-[#DCEAFF] text-[#04103A] border-b border-[#B9CFF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0B57E3]">
              Supervision Setup
            </span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl text-[#04103A]">
              Two Ways to Enroll an iPhone
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#04103A] text-white p-7 space-y-3 shadow-lg">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFB02E] text-[#1C0D00] text-xs font-bold">
                For New Stock
              </span>
              <h3 className="font-heading font-extrabold text-2xl">
                Apple / Authorised Seller (ABM)
              </h3>
              <p className="text-sm text-[#C9D8FA] leading-relaxed">
                Seller links new iPhones straight to your Apple Business Manager account. Profile removal is blocked from day one.
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#B9CFF5] p-7 space-y-3 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EDF3FF] text-[#0B57E3] text-xs font-bold">
                For Shop Stock
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-[#04103A]">
                Apple Configurator
              </h3>
              <p className="text-sm text-[#33467C] leading-relaxed">
                Enroll iPhones in your store before sale. Best for small stock and pilot testing (30-day Apple window applies).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Deep Navy Animated Padlock FAQs */}
      <section className="py-16 sm:py-20 bg-[#04103A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              iPhone Keys FAQs
            </h2>
          </div>
          <div className="lg:col-span-7">
            <AnimatedFaqAccordion items={IPHONE_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 5. Royal-to-Navy Closing Band */}
      <section
        className="text-white py-16 sm:py-20"
        style={{ background: 'linear-gradient(160deg, #0D5BE8, #0A3FBC 55%, #04103A)' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            Ready to finance iPhones safely?
          </h2>
          <p className="text-base sm:text-lg text-[#DCE8FF] max-w-2xl mx-auto">
            Talk to our team about Apple Business Manager enrollment, iPhone keys, and shop setup.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base h-14 px-7 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <span>Schedule Your Live Demo</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
