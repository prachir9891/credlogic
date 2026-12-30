import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Code2,
  MapPin,
  Store,
  Building2,
  Landmark,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, SERVICES } from '../data/credlogicData';
import { CATALOG_SERVICES } from '../data/catalogData';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const SERVICE_ICONS = [Layers, Code2, MapPin, Store];

const ROLE_SOLUTIONS = [
  {
    id: 'distributors',
    label: 'For Distributors',
    icon: Building2,
    tag: 'Distribution Networks',
    headline: 'Coordinate Digital Key Inventory Across Every Retail Counter',
    summary:
      'Replace manual spreadsheets and voucher tallies with instant electronic key transfers, sub-dealer zones, and live store replenishment alerts.',
    points: [
      'Bulk digital activation key wallet with instant batch transfers to stores',
      'Sub-dealer & territory hierarchy grouped by city, zone, or field rep',
      'Live low-balance alerts before high-volume retail counters run dry',
      'Network-wide activation visibility without accessing private borrower files',
    ],
    previewTitle: 'Distributor Key Console',
    previewMetricA: { label: 'Available Keys', val: '450 Keys' },
    previewMetricB: { label: 'Active Stores', val: '48 Counters' },
    previewStatus: 'Transfer #KY-902 → Metro Mobile (+50 Keys)',
  },
  {
    id: 'retailers',
    label: 'For Mobile Retailers',
    icon: Store,
    tag: 'Mobile Showrooms',
    headline: 'Enroll Financed Smartphones in 2 Minutes at the Sales Counter',
    summary:
      'Eliminate paper EMI registers and awkward follow-up calls with guided QR enrollment, automated reminders, and instant payment unlocks.',
    points: [
      'Guided Android device enrollment with IMEI binding & customer consent',
      'Customizable monthly, bi-weekly, or weekly EMI installment calendars',
      'Automated pre-due & due-day alerts delivered respectfully to buyers',
      'One-tap verified payment unlock from your counter phone or desktop',
    ],
    previewTitle: 'Retailer EMI Counter',
    previewMetricA: { label: 'Active Plans', val: '128 Devices' },
    previewMetricB: { label: 'Due This Week', val: '19 EMIs' },
    previewStatus: 'Plan #CS-4091 • Paid via UPI → Access Restored',
  },
  {
    id: 'nbfcs',
    label: 'For NBFCs & Lenders',
    icon: Landmark,
    tag: 'Lending Institutions',
    headline: 'Portfolio-Wide Visibility & Automated LMS Policy Sync',
    summary:
      'Standardize borrower communication, grace windows, and auditable lock/release policies across multi-city retail origination networks.',
    points: [
      'Configurable grace periods and reminder cadences aligned with credit policy',
      'Immutable timestamped audit logs for every enrollment and lock/unlock action',
      'Mandatory emergency SOS dialer guardrail preserved on every managed unit',
      'REST APIs and webhook listeners for automated LMS settlement unlocks',
    ],
    previewTitle: 'NBFC Portfolio Monitor',
    previewMetricA: { label: 'Enrolled Fleet', val: '3,420 Units' },
    previewMetricB: { label: 'Audit Coverage', val: '100% Logged' },
    previewStatus: 'Webhook Sync Enabled • Tier-A Policy Active',
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Scope & Brand Assets',
    desc: 'Share your logo, color palette, domain preference, and partner hierarchy requirements.',
  },
  {
    step: '02',
    title: 'Sandbox & API Setup',
    desc: 'We configure your custom Android APK, branded admin console, and optional LMS webhooks.',
  },
  {
    step: '03',
    title: 'Network & Store Rollout',
    desc: 'Onboard distributor zones and equip mobile retail counters with QR enrollment kits.',
  },
  {
    step: '04',
    title: 'Ongoing IST Support',
    desc: 'Dedicated technical onboarding and support Monday–Saturday, 9:30 AM – 6:30 PM IST.',
  },
];

export function ServicesPage() {
  const [brandPreset, setBrandPreset] = useState('customA');
  const [activeRole, setActiveRole] = useState('distributors');

  const presets = {
    customA: {
      brand: 'ApexFin EMI',
      domain: 'portal.apexfin.in',
      accentBg: 'bg-[#FF9E00]',
      accentText: 'text-[#0A0F1C]',
      shellBg: 'bg-[#030D2E]',
      mode: 'White-Label APK + Web',
    },
    customB: {
      brand: 'MetroPay Protect',
      domain: 'emi.metropay.co.in',
      accentBg: 'bg-white',
      accentText: 'text-[#030D2E]',
      shellBg: 'bg-[#0A4DA2]',
      mode: 'NBFC Webhook Stack',
    },
  };

  const currentPreset = presets[brandPreset];
  const roleData = ROLE_SOLUTIONS.find((r) => r.id === activeRole) || ROLE_SOLUTIONS[0];
  const RoleIcon = roleData.icon;

  return (
    <>
      {/* Hero Masthead */}
      <section className="relative hero-gradient text-white py-14 sm:py-20 overflow-hidden">
        <svg
          viewBox="0 0 600 280"
          fill="none"
          className="absolute -top-10 -left-16 w-[380px] sm:w-[500px] opacity-80 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-30 210C40 115 160 40 330 48"
            stroke="#FF9E00"
            strokeWidth="18"
            strokeLinecap="round"
            strokeOpacity="0.22"
          />
          <path
            d="M-40 170C35 85 150 15 300 20"
            stroke="#38BDF8"
            strokeWidth="8"
            strokeLinecap="round"
            strokeOpacity="0.26"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom &amp; White-Label Services</span>
            </span>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-[1.08]">
              Your Brand, Your Logo,{' '}
              <span className="text-[#FF9E00]">Your Features</span>
            </h1>

            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
              From white-label EMI Locker apps and NBFC LMS API integrations to distributor territory setups and counter training—we tailor CredLogic for your financing business.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3.5 shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BRAND.phone}</span>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF9E00]" />
                <span>WhatsApp Us</span>
              </a>

              <Link
                to="/contact"
                className="text-sm font-bold text-white underline underline-offset-4 hover:text-[#FF9E00] transition-colors px-2 py-2"
              >
                Request Custom Quote
              </Link>
            </div>
          </div>

          {/* Interactive White-Label Preview Configurator */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF9E00]">
                  Interactive White-Label Preview
                </span>
                <div className="inline-flex rounded-full bg-[#030D2E]/80 border border-white/15 p-1">
                  <button
                    type="button"
                    onClick={() => setBrandPreset('customA')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                      brandPreset === 'customA'
                        ? 'bg-[#FF9E00] text-[#0A0F1C]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Retail Chain Preset
                  </button>
                  <button
                    type="button"
                    onClick={() => setBrandPreset('customB')}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                      brandPreset === 'customB'
                        ? 'bg-[#FF9E00] text-[#0A0F1C]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    NBFC Enterprise Preset
                  </button>
                </div>
              </div>

              <div
                className={`rounded-2xl ${currentPreset.shellBg} border border-white/15 p-5 sm:p-6 transition-colors duration-200 space-y-5`}
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl ${currentPreset.accentBg} ${currentPreset.accentText} font-heading font-extrabold text-sm flex items-center justify-center`}
                    >
                      {currentPreset.brand.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-heading font-bold text-base text-white">
                        {currentPreset.brand}
                      </p>
                      <p className="text-xs text-[#CBD5E1]">{currentPreset.domain}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold ${currentPreset.accentBg} ${currentPreset.accentText}`}
                  >
                    {currentPreset.mode}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                      App Icon &amp; UI
                    </p>
                    <p className="text-xs font-bold text-white mt-1">100% Branded</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                      Safety Rule
                    </p>
                    <p className="text-xs font-bold text-white mt-1">SOS Preserved</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                      Control
                    </p>
                    <p className="text-xs font-bold text-white mt-1">Role Scoped</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 App Development Services Grid */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF9E00]/15 text-[#9A5B00]">
              Custom App Development
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
              EMI Locker App Development by Device
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Start with Android or iPhone EMI locker apps—or combine both in one unified panel.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATALOG_SERVICES.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group rounded-3xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-[#0A4DA2] hover:shadow-lg transition-all duration-200"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0A4DA2]/10 text-[#0A4DA2] text-xs font-bold mb-4">
                    {item.badge}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl text-[#0A0F1C] group-hover:text-[#0A4DA2] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.heroSubtitle}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0A4DA2]">
                  <span>Explore App &amp; Live Simulator</span>
                  <ArrowRight className="w-4 h-4 text-[#FF9E00] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Core Services Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0A4DA2]/10 text-[#0A4DA2]">
              Service Catalog
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
              Dedicated Services for Launch &amp; Scale
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Select any service below to inspect deliverables, deployment steps, and integration options.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Layers;
              return (
                <div
                  key={service.slug}
                  className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:border-[#0A4DA2] hover:shadow-lg transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="w-12 h-12 rounded-2xl bg-[#030D2E] text-[#FF9E00] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#0A4DA2]">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-2xl text-[#0A0F1C]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#0A0F1C]">
                          <CheckCircle2 className="w-4 h-4 text-[#FF9E00] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-200/80 flex items-center justify-between gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-5 py-2.5 transition-colors"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-4 h-4 text-[#FF9E00]" />
                    </Link>

                    <Link
                      to="/contact"
                      className="text-xs font-bold text-[#0A4DA2] hover:underline"
                    >
                      Request Quote →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Role Solutions (Distributors / Retailers / NBFCs) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF9E00]/15 text-[#9A5B00]">
                Ecosystem Solutions
              </span>
              <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
                Tailored Workflows for Every Partner Role
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {ROLE_SOLUTIONS.map((item) => {
                const TabIcon = item.icon;
                const active = activeRole === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveRole(item.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-200 ${
                      active
                        ? 'bg-[#030D2E] text-white border-[#030D2E] shadow-sm'
                        : 'bg-white text-[#0A0F1C] border-slate-200 hover:border-[#0A4DA2]'
                    }`}
                  >
                    <TabIcon className={`w-4 h-4 ${active ? 'text-[#FF9E00]' : 'text-[#0A4DA2]'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 shadow-lg p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A4DA2]">
                <RoleIcon className="w-4 h-4 text-[#FF9E00]" />
                {roleData.tag}
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0A0F1C] leading-tight">
                {roleData.headline}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {roleData.summary}
              </p>

              <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                {roleData.points.map((pt) => (
                  <li
                    key={pt}
                    className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#0A0F1C]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FF9E00] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#030D2E] text-white p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="font-heading font-bold text-sm text-white">
                    {roleData.previewTitle}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FF9E00] text-[#0A0F1C] text-[10px] font-bold">
                    Live Preview
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/10 p-3.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                      {roleData.previewMetricA.label}
                    </p>
                    <p className="font-heading font-extrabold text-xl text-white mt-1">
                      {roleData.previewMetricA.val}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FF9E00]/15 border border-[#FF9E00]/40 p-3.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#FF9E00] font-bold">
                      {roleData.previewMetricB.label}
                    </p>
                    <p className="font-heading font-extrabold text-xl text-white mt-1">
                      {roleData.previewMetricB.val}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 flex items-center gap-2.5 text-xs text-[#CBD5E1]">
                  <ShieldCheck className="w-4 h-4 text-[#FF9E00] shrink-0" />
                  <span className="truncate">{roleData.previewStatus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Delivery & Deployment Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A4DA2]">
              Deployment Process
            </span>
            <h2 className="mt-2 font-heading font-extrabold text-3xl text-[#0A0F1C]">
              From Custom Inquiry to Live Store Launch
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STEPS.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF9E00] text-[#0A0F1C] font-heading font-extrabold text-sm mb-4">
                  {st.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
