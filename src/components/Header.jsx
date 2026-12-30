import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageCircle,
  Smartphone,
  Tv,
  Gauge,
  KeyRound,
  Layers,
  HelpCircle,
  Info,
  Workflow,
  BookOpen,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BRAND } from '../data/credlogicData';

const MEGA_PRODUCTS = [
  {
    name: 'Android Keys',
    tag: 'PHONE EMI',
    to: '/android-keys',
    icon: Smartphone,
  },
  {
    name: 'iPhone Keys',
    tag: 'SUPERVISED MDM',
    to: '/iphone-keys',
    icon: Smartphone,
  },
  {
    name: 'Android TV Locker',
    tag: 'SMART TV',
    to: '/android-tv-locker',
    icon: Tv,
  },
  {
    name: 'EV Scooter Locker',
    tag: '2-WHEELER',
    to: '/products/ev-and-electric-scooter-locker',
    icon: Gauge,
  },
  {
    name: 'Google DLC Keys',
    tag: 'OEM LOCK',
    to: '/products/google-dlc-keys',
    icon: KeyRound,
  },
];

const MEGA_SERVICES = [
  {
    name: 'EMI Locker App Development',
    tag: 'WHITE-LABEL',
    to: '/emi-locker-app-development',
    icon: Layers,
  },
  {
    name: 'Android EMI App',
    tag: 'CUSTOM APK',
    to: '/android-emi-locker-app-development',
    icon: Smartphone,
  },
  {
    name: 'iPhone EMI App',
    tag: 'MDM SUITE',
    to: '/iphone-emi-locker-app-development',
    icon: Smartphone,
  },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMega, setOpenMega] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMega(null);
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenMega(null);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMega(null)}
        className={`sticky top-0 z-40 text-white transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_14px_34px_-14px_rgba(0,4,30,0.85)]' : ''
        }`}
        style={{
          background: 'linear-gradient(#0B2270, #061649)',
          boxShadow: scrolled
            ? 'inset 0 -1px rgba(120,175,255,0.28), 0 14px 34px -14px rgba(0,4,30,0.85)'
            : 'inset 0 -1px rgba(120,175,255,0.28)',
        }}
      >
        <div className="relative h-[76px] sm:h-[84px] flex items-stretch justify-between">
          {/* Left: White Curved Plate + Dual Orange/Blue Swoosh Edge (SmartKeyLocker style) */}
          <div className="relative flex items-center bg-white pl-4 sm:pl-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-3 sm:pr-4 shrink-0">
            <Link
              to="/"
              aria-label="CredLogic Home"
              className="relative z-10 inline-flex items-center py-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57E3]"
            >
              <BrandMark size="md" showTagline />
            </Link>

            {/* Curved Orange & Blue Swoosh transitioning White Plate into Deep Navy */}
            <svg
              viewBox="0 0 112 92"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 left-[calc(100%-1px)] h-full w-16 sm:w-24 lg:w-28"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hdr-sweep-blue" x1="0" y1="1" x2="1" y2="0">
                  <stop stopColor="#3CCBFF" />
                  <stop offset="0.55" stopColor="#0B57E3" />
                  <stop offset="1" stopColor="#0A38A8" />
                </linearGradient>
                <linearGradient id="hdr-sweep-amber" x1="0" y1="1" x2="1" y2="0">
                  <stop stopColor="#E85D0C" />
                  <stop offset="0.5" stopColor="#F5821F" />
                  <stop offset="1" stopColor="#FFC04D" />
                </linearGradient>
              </defs>
              <path fill="url(#hdr-sweep-amber)" d="M0 0H110C94 48 54 84 0 92Z" />
              <path fill="url(#hdr-sweep-blue)" d="M0 0H92C78 44 46 78 0 92Z" />
              <path fill="#FFFFFF" d="M0 0H78C66 42 38 74 0 92Z" />
            </svg>
          </div>

          {/* Right-aligned Desktop Links + Contact Us Button */}
          <div className="relative z-10 flex items-center justify-end gap-4 sm:gap-6 pr-4 sm:pr-6 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] pl-12 sm:pl-20">
            <div className="hidden lg:flex items-center gap-6">
              <nav className="flex items-center gap-1" aria-label="Primary Navigation">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMega('products')}
                  onClick={() =>
                    setOpenMega(openMega === 'products' ? null : 'products')
                  }
                  aria-expanded={openMega === 'products'}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[15px] font-semibold transition-colors ${
                    openMega === 'products'
                      ? 'text-[#FFB02E]'
                      : 'text-white/95 hover:text-[#FFB02E]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      openMega === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onMouseEnter={() => setOpenMega('service')}
                  onClick={() =>
                    setOpenMega(openMega === 'service' ? null : 'service')
                  }
                  aria-expanded={openMega === 'service'}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[15px] font-semibold transition-colors ${
                    openMega === 'service'
                      ? 'text-[#FFB02E]'
                      : 'text-white/95 hover:text-[#FFB02E]'
                  }`}
                >
                  <span>Service</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      openMega === 'service' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <Link
                  to="/about"
                  onMouseEnter={() => setOpenMega(null)}
                  className="px-3 py-2 rounded-lg text-[15px] font-semibold text-white/95 hover:text-[#FFB02E] transition-colors"
                >
                  About us
                </Link>

                <Link
                  to="/#how-it-works"
                  onMouseEnter={() => setOpenMega(null)}
                  className="px-3 py-2 rounded-lg text-[15px] font-semibold text-white/95 hover:text-[#FFB02E] transition-colors"
                >
                  How it works
                </Link>

                <Link
                  to="/#faq"
                  onMouseEnter={() => setOpenMega(null)}
                  className="px-3 py-2 rounded-lg text-[15px] font-semibold text-white/95 hover:text-[#FFB02E] transition-colors"
                >
                  FAQ
                </Link>

                <Link
                  to="/blog"
                  onMouseEnter={() => setOpenMega(null)}
                  className="px-3 py-2 rounded-lg text-[15px] font-semibold text-white/95 hover:text-[#FFB02E] transition-colors"
                >
                  Blog
                </Link>
              </nav>

              {/* High-Contrast Glossy Amber Keyhole Contact Us Button */}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-[15px] h-11 px-5 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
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
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-[8px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00] font-bold text-xs px-3 py-2 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#1C0D00]" />
                <span>Contact</span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 bg-white/10 text-white"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Dark Horizontal Mega-Menu Bar (Products / Service) */}
        {openMega && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-[#04103A] border-t border-b border-white/15 shadow-2xl z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {openMega === 'products' && (
                <div className="grid grid-cols-5 gap-4">
                  {MEGA_PRODUCTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.to}
                        onClick={() => setOpenMega(null)}
                        className="group rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#FF9E00] transition-all duration-200 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="w-9 h-9 rounded-lg bg-[#0A4DA2] text-white group-hover:bg-[#FF9E00] group-hover:text-[#030D2E] flex items-center justify-center transition-colors">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#FF9E00] text-[10px] font-extrabold tracking-wider uppercase">
                            {item.tag}
                          </span>
                        </div>
                        <p className="font-heading font-bold text-sm text-white group-hover:text-[#FF9E00] transition-colors">
                          {item.name}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}

              {openMega === 'service' && (
                <div className="grid grid-cols-3 gap-5">
                  {MEGA_SERVICES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.to}
                        onClick={() => setOpenMega(null)}
                        className="group rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#FF9E00] transition-all duration-200 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="w-9 h-9 rounded-lg bg-[#0A4DA2] text-white group-hover:bg-[#FF9E00] group-hover:text-[#030D2E] flex items-center justify-center transition-colors">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#FF9E00] text-[10px] font-extrabold tracking-wider uppercase">
                            {item.tag}
                          </span>
                        </div>
                        <p className="font-heading font-bold text-base text-white group-hover:text-[#FF9E00] transition-colors">
                          {item.name}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Dark Mobile Slide-over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#030D2E] text-white border-l border-white/15 shadow-2xl flex flex-col transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between">
            <Link to="/" onClick={() => setDrawerOpen(false)}>
              <BrandMark inverted size="sm" showTagline />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-7" aria-label="Drawer Navigation">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF9E00] mb-3">
                Products
              </p>
              <ul className="space-y-1.5">
                {MEGA_PRODUCTS.map((product) => {
                  const Icon = product.icon;
                  return (
                    <li key={product.name}>
                      <Link
                        to={product.to}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10 hover:text-[#FF9E00]"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#0A4DA2]/40 text-[#FF9E00] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="flex-1">{product.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF9E00]">
                  Service
                </p>
                <Link to="/services" className="text-[11px] font-bold text-[#CBD5E1] hover:text-white underline">
                  View All
                </Link>
              </div>
              <ul className="space-y-1.5">
                {MEGA_SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <li key={service.name}>
                      <Link
                        to={service.to}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10 hover:text-[#FF9E00]"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#FF9E00]/15 text-[#FF9E00] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="flex-1">{service.name}</span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF9E00] mb-3">
                Quick Links
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/#how-it-works"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:border-[#FF9E00]"
                >
                  <Workflow className="w-4 h-4 text-[#FF9E00]" />
                  <span>How it works</span>
                </Link>
                <Link
                  to="/#faq"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:border-[#FF9E00]"
                >
                  <HelpCircle className="w-4 h-4 text-[#FF9E00]" />
                  <span>FAQ</span>
                </Link>
                <Link
                  to="/about"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:border-[#FF9E00]"
                >
                  <Info className="w-4 h-4 text-[#FF9E00]" />
                  <span>About us</span>
                </Link>
                <Link
                  to="/blog"
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-white hover:border-[#FF9E00]"
                >
                  <BookOpen className="w-4 h-4 text-[#FF9E00]" />
                  <span>Blog</span>
                </Link>
              </div>
            </div>
          </nav>

          <div className="p-6 border-t border-white/15 bg-[#04103A] space-y-3">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF9E00] text-[#0A0F1C] font-bold text-sm px-5 py-3.5 shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-xs py-2.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF9E00]" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-xs py-2.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
