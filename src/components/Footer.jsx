import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND } from '../data/credlogicData';
import { CATALOG_PRODUCTS, CATALOG_SERVICES } from '../data/catalogData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="text-[#C9D8FA] relative overflow-hidden"
      style={{
        background: 'linear-gradient(#0B2270, #061649 60%, #04103A)',
        boxShadow: 'inset 0 1px rgba(120, 175, 255, 0.28)',
      }}
    >
      {/* Compact Medium-Height Split Footer Row */}
      <div className="flex flex-col lg:flex-row items-stretch">
        {/* Left White Curved Brand Panel */}
        <div className="relative bg-white lg:w-[31%] px-6 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-4 py-8 lg:py-10 flex flex-col items-center justify-center text-center shrink-0">
          <Link
            to="/"
            className="inline-flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57E3] rounded-2xl p-1.5 transition-transform hover:scale-[1.02]"
          >
            <BrandMark showTagline size="xl" />
          </Link>

          <div className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#04103A] bg-[#EDF3FF] border border-[#BFD0F2] rounded-full px-3 py-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0B57E3]" />
            <span>Emergency SOS Calling Preserved</span>
          </div>

          {/* Sweeping Inverted Orange & Blue Curved Divider Edge (Desktop) */}
          <svg
            viewBox="0 0 112 92"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-0 left-[calc(100%-1px)] h-full w-24 xl:w-28 -scale-y-100"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ft-sweep-blue" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#3CCBFF" />
                <stop offset="0.55" stopColor="#0B57E3" />
                <stop offset="1" stopColor="#0A38A8" />
              </linearGradient>
              <linearGradient id="ft-sweep-amber" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#E85D0C" />
                <stop offset="0.5" stopColor="#F5821F" />
                <stop offset="1" stopColor="#FFC04D" />
              </linearGradient>
            </defs>
            <path fill="url(#ft-sweep-amber)" d="M0 0H110C94 48 54 84 0 92Z" />
            <path fill="url(#ft-sweep-blue)" d="M0 0H92C78 44 46 78 0 92Z" />
            <path fill="#FFFFFF" d="M0 0H78C66 42 38 74 0 92Z" />
          </svg>
        </div>

        {/* Right Deep-Navy Panel: CTA Headline + 3 Balanced Columns */}
        <div className="flex-1 px-6 sm:px-8 lg:pl-28 xl:pl-36 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] py-8 lg:py-10 space-y-6">
          {/* Top Hook + Keyhole Contact CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
            <h2 className="font-heading font-extrabold text-xl sm:text-3xl text-white tracking-tight">
              See it lock a phone, live.
            </h2>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-sm h-11 px-5 shrink-0 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Contact Us</span>
            </Link>
          </div>

          {/* 3 Balanced Columns: Products, Service, Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {/* Column 1: Products */}
            <div className="space-y-2.5">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                Products
              </h3>
              <ul className="space-y-1.5 text-[13px] sm:text-sm">
                {CATALOG_PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      to={
                        product.slug === 'android-keys'
                          ? '/android-keys'
                          : product.slug === 'iphone-keys'
                          ? '/iphone-keys'
                          : product.slug === 'android-tv-locker'
                          ? '/android-tv-locker'
                          : `/products/${product.slug}`
                      }
                      className="text-[#C9D8FA] hover:text-[#FFB02E] transition-colors"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Service */}
            <div className="space-y-2.5">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                Service
              </h3>
              <ul className="space-y-1.5 text-[13px] sm:text-sm">
                {CATALOG_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={service.path}
                      className="text-[#C9D8FA] hover:text-[#FFB02E] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/blog"
                    className="text-[#C9D8FA] hover:text-[#FFB02E] transition-colors"
                  >
                    EMI Locker Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="space-y-2.5">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                Contact
              </h3>
              <ul className="space-y-1.5 text-[13px] sm:text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#FFB02E] shrink-0" />
                  <a
                    href={BRAND.phoneHref}
                    className="text-white font-semibold hover:text-[#FFB02E] transition-colors"
                  >
                    +91 88826 53043
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#FFB02E] shrink-0" />
                  <a
                    href="mailto:info@adityacrm.com"
                    className="text-[#C9D8FA] hover:text-[#FFB02E] transition-colors break-all"
                  >
                    info@adityacrm.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#FFB02E] shrink-0 mt-0.5" />
                  <span className="text-xs leading-snug">{BRAND.location}</span>
                </li>
              </ul>

              {/* Compact Quick-Action Pills */}
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp CredLogic"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-[#FFB02E] hover:text-[#1C0D00] px-2.5 py-1 text-xs font-semibold text-white transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  aria-label="Call 8882653043"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-[#FFB02E] hover:text-[#1C0D00] px-2.5 py-1 text-xs font-semibold text-white transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call</span>
                </a>
                <a
                  href="mailto:info@adityacrm.com"
                  aria-label="Email info@adityacrm.com"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-[#FFB02E] hover:text-[#1C0D00] px-2.5 py-1 text-xs font-semibold text-white transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  <span>Mail</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#04103A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A9BCE8]">
          <p>
            © {year} {BRAND.name}. All rights reserved. {BRAND.tagline}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/services" className="hover:text-[#FFB02E] transition-colors">
              Services
            </Link>
            <Link to="/about" className="hover:text-[#FFB02E] transition-colors">
              About
            </Link>
            <Link to="/disclaimer" className="hover:text-[#FFB02E] transition-colors">
              Disclaimer
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#FFB02E] transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
