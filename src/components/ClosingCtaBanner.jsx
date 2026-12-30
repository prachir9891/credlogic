import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function ClosingCtaBanner() {
  return (
    <section className="band-gradient text-white py-16 sm:py-20 relative overflow-hidden">
      {/* Subtle decorative curved orange & blue ribbons */}
      <svg
        viewBox="0 0 600 240"
        fill="none"
        className="absolute -left-16 -bottom-12 w-[360px] opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M-20 40C90 120 220 190 420 175"
          stroke="#FF9E00"
          strokeWidth="22"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
          See CredLogic in action, live.
        </h2>
        <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto">
          Book a guided walkthrough tailored to your retail store counter, distribution territory, or NBFC lending portfolio.
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-base px-8 py-4 shadow-xl shadow-[#FF9E00]/20 transition-all duration-200 active:scale-[0.98]"
          >
            <span>Schedule Your Live Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
