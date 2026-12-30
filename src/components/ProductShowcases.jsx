import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AndroidKeysSection } from './AndroidKeysSection';

const VISUAL_PRODUCTS = [
  {
    id: 'iphone-keys',
    slug: 'iphone-keys',
    to: '/iphone-keys',
    eyebrow: 'iPhone Keys',
    headline: 'Supervised iPhone Control, Zero Jailbreak',
    summary: 'Enroll via Apple Business Manager, hide apps step by step, and restore on payment.',
    tags: ['Apple MDM', 'Hide Apps', 'SOS Open'],
    cta: 'Explore iPhone Keys',
    tabs: [
      { label: 'iOS Guard', image: '/images/blog/iphone-enrollment.jpg', caption: 'Official Apple MDM lock' },
      { label: 'EMI Cycle', image: '/images/blog/emi-locker-basics.jpg', caption: 'Step-by-step app limits' },
    ],
  },
  {
    id: 'google-dlc-keys',
    slug: 'google-dlc-keys',
    to: '/products/google-dlc-keys',
    eyebrow: 'Google DLC Keys',
    headline: 'Native Google Device Lock Controller',
    summary: 'Pre-register IMEIs before handover for automatic DLC setup and clean final release.',
    tags: ['IMEI Binding', 'Auto Setup', 'Clean Release'],
    cta: 'Explore Google DLC',
    tabs: [
      { label: 'DLC Keys', image: '/images/blog/android-dlc-keys.jpg', caption: 'Official Google DLC flow' },
      { label: 'Live Panel', image: '/images/blog/featured-platform.jpg', caption: 'Track fleet in real time' },
    ],
  },
];

function VisualProductRow({ item, index }) {
  const [tabIdx, setTabIdx] = useState(0);
  const currentTab = item.tabs[tabIdx] || item.tabs[0];
  const isEven = index % 2 === 0;

  return (
    <div id={item.id} className={`${isEven ? 'bg-white' : 'bg-[#F8FAFC]'} py-14 sm:py-20 scroll-mt-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Short, Scannable Copy */}
          <div className={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0A4DA2]/10 text-[#0A4DA2]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF9E00]" />
              {item.eyebrow}
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C] leading-tight">
              {item.headline}
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">{item.summary}</p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0A0F1C]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9E00]" />
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to={item.to}
                className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-6 py-3 transition-colors"
              >
                <span>{item.cta}</span>
                <ArrowRight className="w-4 h-4 text-[#FF9E00]" />
              </Link>
            </div>
          </div>

          {/* 3D Image Showcase with Interactive Visual Switcher */}
          <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="rounded-3xl bg-[#030D2E] p-2.5 sm:p-3.5 shadow-[0_24px_50px_-20px_rgba(3,13,46,0.35)] border border-[#0A4DA2]/15 space-y-3">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={currentTab.image}
                  alt={currentTab.caption}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover transition-all duration-300"
                />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#030D2E]/85 backdrop-blur-xs border border-white/15 text-xs font-bold text-white">
                  {currentTab.caption}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 px-1">
                {item.tabs.map((tab, idx) => (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setTabIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                      tabIdx === idx
                        ? 'bg-[#FF9E00] text-[#0A0F1C]'
                        : 'bg-white/10 text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcases() {
  return (
    <section id="products" className="divide-y divide-slate-200/80">
      <AndroidKeysSection />
      {VISUAL_PRODUCTS.map((item, idx) => (
        <VisualProductRow key={item.id} item={item} index={idx} />
      ))}
    </section>
  );
}
