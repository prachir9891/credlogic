import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Building2,
  Landmark,
  ShieldCheck,
  BellRing,
  PhoneCall,
  Unlock,
  KeyRound,
  TabletSmartphone,
  Layers,
  Code2,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const HERO_BADGES = [
  { icon: Smartphone, label: 'Mobile shops' },
  { icon: Building2, label: 'Distributor networks' },
  { icon: Landmark, label: 'NBFC & finance teams' },
];

const SELLER_RULES = [
  {
    icon: ShieldCheck,
    title: 'Take consent before the sale',
    desc: 'Explain the EMI device locker clearly to the customer and record written consent in the financing agreement before activation.',
  },
  {
    icon: BellRing,
    title: 'Remind before you restrict',
    desc: 'Send scheduled pre-due banners and payment notices first. Apply temporary restrictions only when your agreement and applicable law allow.',
  },
  {
    icon: PhoneCall,
    title: 'Keep emergency calls working',
    desc: 'Even when a financed handset is in restricted mode, emergency SOS dialing and your shop helpline remain open.',
  },
  {
    icon: Unlock,
    title: 'Release after the last EMI',
    desc: 'Once the final installment is settled, remove the management lock automatically so the customer owns the phone with zero limits.',
  },
];

const WHAT_WE_MAKE = [
  { label: 'Android Keys', to: '/android-keys', icon: Smartphone },
  { label: 'iPhone Keys', to: '/iphone-keys', icon: TabletSmartphone },
  { label: 'Google DLC Keys', to: '/products/google-dlc-keys', icon: KeyRound },
  {
    label: 'EMI Locker App Development',
    to: '/emi-locker-app-development',
    icon: Layers,
  },
  {
    label: 'Android EMI App Development',
    to: '/android-emi-locker-app-development',
    icon: Code2,
  },
  {
    label: 'iPhone EMI App Development',
    to: '/iphone-emi-locker-app-development',
    icon: ShieldCheck,
  },
];

const PARTNER_TYPES = [
  'Mobile and smartphone retail shops',
  'Regional distributors and retailer networks',
  'NBFCs and consumer finance companies',
  'Multi-counter electronics dealers',
  'Device rental and corporate leasing businesses',
];

export function AboutPage() {
  return (
    <>
      {/* 1. Hero Band (.ah -> linear-gradient(#04103A, #0A1F63)) */}
      <section
        className="text-white pt-14 sm:pt-20 overflow-hidden"
        style={{ background: 'linear-gradient(#04103A, #0A1F63)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FFB02E] border border-white/15">
                About CredLogic
              </span>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[62px] text-white leading-[1.02] tracking-tight max-w-2xl">
                The platform behind safer EMI sales
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base sm:text-xl text-[#C9D8FA] leading-relaxed">
                CredLogic builds EMI locker keys and white-label management apps for businesses that finance smartphones across India.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {HERO_BADGES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#04103A]/70 border border-white/15 text-xs font-bold text-[#E9F1FF]"
                    >
                      <Icon className="w-4 h-4 text-[#3CCBFF]" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Wide 3D Retail Hub Panorama (SmartKeyLocker .street counterpart) */}
          <div className="mt-10 sm:mt-12 relative rounded-t-3xl overflow-hidden border-t border-x border-white/15 shadow-[0_-20px_60px_-20px_rgba(11,87,227,0.45)]">
            <img
              src="/images/about/about-retail-hub.jpg"
              alt="3D smartphone and electronics retail showroom secured by CredLogic EMI protection"
              className="w-full h-[210px] sm:h-[290px] lg:h-[330px] object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#04103A]/85 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* 2. Why Section (.why -> #EDF3FF) */}
      <section className="bg-[#EDF3FF] text-[#04103A] py-16 sm:py-24 border-b border-[#C5D5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-[#04103A] leading-[1.03] tracking-tight">
              EMI brings more customers. It also brings risk.
            </h2>

            <div className="max-w-[500px] rounded-3xl overflow-hidden bg-[#04103A] border border-[#C5D5F5] shadow-[0_24px_40px_-22px_rgba(8,30,100,0.45)]">
              <img
                src="/images/about/about-partners-3d.jpg"
                alt="3D CredLogic distributor, mobile shopkeeper, and NBFC network connected with digital EMI keys"
                loading="lazy"
                className="w-full aspect-[16/9] max-h-[260px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="font-heading font-semibold text-xl sm:text-2xl text-[#04103A] leading-snug">
              Most buyers cannot pay the full price of a smartphone upfront. EMI helps them upgrade—and helps your store close more sales.
            </p>
            <p className="text-base sm:text-lg text-[#33467C] leading-relaxed">
              Waiting months for collections often means manual registers, missed follow-up calls, and store visits that drain staff hours and working capital.
            </p>
            <p className="text-base sm:text-lg text-[#33467C] leading-relaxed">
              CredLogic gives every counter one clean panel: send automated reminders on time, lock the handset when your agreement and law permit, and release it automatically upon final settlement.
            </p>
          </div>
        </div>
      </section>

      {/* 3. What We Tell Every Seller (.tell -> linear-gradient(160deg, #0D5BE8, #0A3FBC 60%, #0A2F98)) */}
      <section
        className="text-white py-16 sm:py-24"
        style={{ background: 'linear-gradient(160deg, #0D5BE8, #0A3FBC 60%, #0A2F98)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-white leading-[1.03] tracking-tight">
                What we tell every seller
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#DCE8FF] leading-relaxed">
                Responsible recovery protects both retail margins and customer trust at every stage of the loan cycle.
              </p>
            </div>
          </div>

          <ul className="border-t border-white/30">
            {SELLER_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <li
                  key={rule.title}
                  className="border-b border-white/30 py-6 sm:py-7 grid md:grid-cols-12 gap-4 md:gap-12 items-start"
                >
                  <div className="md:col-span-5 flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#04103A]/45 border border-white/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#FFB02E]" />
                    </span>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white leading-snug">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="md:col-span-7 text-base sm:text-lg text-[#DCE8FF] leading-relaxed">
                    {rule.desc}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. What We Make (.make -> #04103A) */}
      <section className="bg-[#04103A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-white leading-[1.03] tracking-tight">
              What we make
            </h2>
            <p className="text-base sm:text-xl text-[#C9D8FA] leading-relaxed max-w-xl">
              Activation keys and locker software for financed Android and iPhone devices—plus custom white-label EMI apps built with your brand name and logo.
            </p>

            <div>
              <Link
                to="/services"
                className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base sm:text-lg h-14 px-6 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                  <path
                    d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                    fill="#FFB02E"
                  />
                </svg>
                <span>See app development</span>
              </Link>
            </div>

            <div className="max-w-[500px] rounded-3xl overflow-hidden border border-white/15 bg-[#0A1F63] shadow-2xl">
              <img
                src="/images/blog/white-label-app.jpg"
                alt="Custom branded CredLogic white-label EMI locker application and distributor panel"
                loading="lazy"
                className="w-full aspect-[16/9] max-h-[250px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ul className="border-t border-[#82AAFF]/30">
              {WHAT_WE_MAKE.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.to} className="border-b border-[#82AAFF]/30">
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between gap-4 py-4 sm:py-5 px-2 transition-colors hover:text-[#FFB02E]"
                    >
                      <span className="flex items-center gap-4">
                        <Icon
                          className="w-8 h-8 shrink-0 text-[#3CCBFF] group-hover:text-[#FFB02E] transition-colors"
                          strokeWidth={1.75}
                        />
                        <span className="font-heading font-semibold text-xl sm:text-2xl text-white group-hover:text-[#FFB02E] transition-colors">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-[#A9BCE8] group-hover:text-[#FFB02E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Who We Work With + Talk To Us Box (.who -> #EDF3FF + white .box) */}
      <section className="bg-[#EDF3FF] text-[#04103A] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[54px] text-[#04103A] leading-[1.03] tracking-tight">
              Who we work with
            </h2>
            <ul className="mt-7">
              {PARTNER_TYPES.map((partner) => (
                <li
                  key={partner}
                  className="border-b border-[#BFD0F2] py-3.5 text-lg sm:text-xl font-semibold text-[#04103A]"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[22px] bg-white p-6 sm:p-10 shadow-[0_34px_50px_-30px_rgba(8,30,100,0.45)] space-y-5">
              <div className="rounded-2xl overflow-hidden bg-[#04103A] border border-[#C5D5F5]">
                <img
                  src="/images/blog/counter-checklist.jpg"
                  alt="Retail counter EMI enrollment and verification checklist"
                  loading="lazy"
                  className="w-full aspect-[16/9] max-h-[220px] object-cover"
                />
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-[#04103A] leading-tight">
                  Talk to our team
                </h3>
                <p className="mt-2.5 text-base sm:text-lg text-[#33467C] leading-relaxed">
                  Tell us which devices you finance and how many retail counters you manage. We will suggest the right keys or white-label setup.
                </p>
              </div>

              <a
                href={BRAND.phoneHref}
                className="inline-block font-heading font-bold text-2xl sm:text-3xl text-[#0A3FBC] hover:text-[#0B57E3] transition-colors"
              >
                +91 88826 53043
              </a>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0A3FBC] hover:bg-[#0D5BE8] text-white font-bold text-sm sm:text-base px-6 py-3.5 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call us</span>
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base px-6 py-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
