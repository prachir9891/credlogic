import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalogData';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { AndroidTvShowcase } from '../components/AndroidTvShowcase';

const TV_FAQS = [
  {
    q: 'Which Smart TVs work with CredLogic Android TV Locker?',
    a: 'All Android TV, Google TV, and Android TV Box devices (such as Sony, TCL, Xiaomi, OnePlus TV, Vu, and Mi Box) are supported. Non-Android OS TVs like Samsung Tizen or LG webOS are not supported.',
  },
  {
    q: 'What does the customer see on screen when an EMI is overdue?',
    a: 'When locked, the full TV screen pauses playback and shows a clean notice with the EMI status and your shop or dealer helpline number so the customer can settle and unlock immediately.',
  },
  {
    q: 'Can the customer remove the EMI locker or factory reset the TV?',
    a: 'No. Factory reset and unauthorized app uninstallation remain blocked until all agreed installments are completed and released from your CredLogic panel.',
  },
  {
    q: 'Can we manage multiple TVs for hotels, PGs, or showroom rentals?',
    a: 'Yes. Group TVs by floor, showroom, or dealer branch and trigger bulk reminders, Wi-Fi policies, or locks in one click.',
  },
];

export function AndroidTvLockerPage() {
  const tvProduct =
    CATALOG_PRODUCTS.find((p) => p.slug === 'android-tv-locker') || CATALOG_PRODUCTS[2];

  return (
    <>
      {/* 1. Exact SmartKeyLocker #android-tv-locker (.tvs) Hero Section */}
      <AndroidTvShowcase headingAs="h1" />

      {/* 2. Key Capabilities & Specifications (SmartKeyLocker #EDF3FF Ice Blue Band) */}
      <section className="py-16 sm:py-20 bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DCEAFF] text-[#0B57E3]">
              Smart TV EMI Protection
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[#04103A]">
              Built for Retailers, Hostels &amp; TV Rentals
            </h2>
            <p className="text-sm sm:text-base text-[#33467C] leading-relaxed">
              {tvProduct.overview}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {tvProduct.bullets.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-white border border-[#C5D5F5] p-5 shadow-xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0B57E3] mb-3" />
                  <h3 className="font-heading font-bold text-base text-[#04103A]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#33467C] leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#04103A] text-white p-6 sm:p-8 space-y-4 shadow-xl">
              <h2 className="font-heading font-extrabold text-xl text-white">
                Operational Specifications
              </h2>
              <div className="divide-y divide-white/10">
                {tvProduct.specs.map((spec) => (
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
                  <span>Schedule TV Locker Demo</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Smart TV FAQs */}
      <section className="py-16 sm:py-20 bg-[#04103A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Questions about Android TV Locker
            </h2>
          </div>
          <div className="lg:col-span-7">
            <AnimatedFaqAccordion items={TV_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>
    </>
  );
}
