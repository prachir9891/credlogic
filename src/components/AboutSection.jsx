import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, Smartphone, Wrench } from 'lucide-react';

const TRUST_HIGHLIGHTS = [
  { icon: Wrench, label: 'Custom development' },
  { icon: Layers, label: 'Unlimited keys' },
  { icon: Smartphone, label: 'Multi-device support' },
  { icon: ShieldCheck, label: 'Secure and scalable' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="abt-h"
      className="bg-[#04103A] text-white py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Copy & Trust Highlights */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FFB02E] border border-white/15">
            About CredLogic
          </span>

          <h2
            id="abt-h"
            className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-[1.03] tracking-tight"
          >
            We help shops, distributors and finance companies sell on EMI with less risk.
          </h2>

          <p className="text-base sm:text-lg text-[#C9D8FA] leading-relaxed">
            When you sell on EMI, you give the product today and wait months for the full payment. CredLogic helps you remind the customer, lock the device if an EMI is missed, and unlock it after payment across phones, TVs and electric scooters.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-1">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#0A1F63] border border-white/15 px-4 py-3.5 flex items-center gap-3"
                >
                  <Icon className="w-5 h-5 text-[#FFB02E] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base h-13 px-6 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Contact Us</span>
            </Link>

            <Link
              to="/about"
              className="text-base font-semibold text-white border-b-2 border-[#3CCBFF] hover:border-[#FFB02E] hover:text-[#FFB02E] pb-1 transition-colors"
            >
              Read more about us
            </Link>
          </div>
        </div>

        {/* Right Retail Ecosystem Visual Card */}
        <div className="lg:col-span-6">
          <div className="relative max-w-[520px] mx-auto rounded-3xl overflow-hidden border border-white/15 bg-[#0A1F63] shadow-2xl">
            <img
              src="/images/about/about-retail-hub.jpg"
              alt="Phones, TVs and scooters financed safely with CredLogic retail hub"
              loading="lazy"
              className="w-full aspect-[16/9] max-h-[300px] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04103A] via-[#04103A]/75 to-transparent p-5 sm:p-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-heading font-bold text-base sm:text-lg text-white">
                  Phones, TVs and scooters on EMI
                </p>
                <p className="text-xs text-[#C9D8FA]">
                  One dashboard for shops, distributors, and NBFCs
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shrink-0">
                Open
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
