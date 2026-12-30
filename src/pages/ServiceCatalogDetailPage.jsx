import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Cpu,
} from 'lucide-react';
import { CATALOG_SERVICES } from '../data/catalogData';
import { BRAND } from '../data/credlogicData';
import {
  MultiDeviceLockSimulator,
  AndroidCustomerSimulator,
  IPhoneAppsSimulator,
} from '../components/CatalogSimulators';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { WhatsAppQuoteForm } from '../components/WhatsAppQuoteForm';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const HERO_SIMULATORS = {
  'multi-device-lock': MultiDeviceLockSimulator,
  'android-customer-panel': AndroidCustomerSimulator,
  'iphone-apps-panel': IPhoneAppsSimulator,
};

export function ServiceCatalogDetailPage({ forcedSlug }) {
  const { slug: routeSlug } = useParams();
  const slug = forcedSlug || routeSlug;
  const service = CATALOG_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Simulator = HERO_SIMULATORS[service.simulatorType] || MultiDeviceLockSimulator;
  const otherServices = CATALOG_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero Band */}
      <section className="hero-gradient text-white py-14 sm:py-20 relative overflow-hidden">
        <svg
          viewBox="0 0 600 280"
          fill="none"
          className="absolute -top-10 -left-16 w-[380px] sm:w-[480px] opacity-80 pointer-events-none"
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
            strokeOpacity="0.25"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
              {service.badge}
            </span>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-[1.08]">
              {service.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
              {service.heroSubtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3.5 shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call us</span>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm px-6 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF9E00]" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Simulator />
          </div>
        </div>
      </section>

      {/* Apps Grid (EMI Locker App Development hub) */}
      {service.appsGrid && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
                Choose the app your business needs
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Start with one device type or build for all four. You can add more later.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {service.appsGrid.map((app) => (
                <div
                  key={app.title}
                  className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-7 flex flex-col justify-between hover:border-[#0A4DA2] transition-colors"
                >
                  <div>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0A0F1C]">
                      {app.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {app.desc}
                    </p>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                      {app.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm text-[#0A0F1C]">
                          <CheckCircle2 className="w-4 h-4 text-[#FF9E00] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <Link
                      to={app.to}
                      className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-5 py-2.5 transition-colors"
                    >
                      <span>{app.cta}</span>
                      <ArrowRight className="w-4 h-4 text-[#FF9E00]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What you get / Panel hierarchy */}
      {service.includedItems && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-8">
              What you get with your app
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.includedItems.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                  <CheckCircle2 className="w-5 h-5 text-[#FF9E00] mb-3" />
                  <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.panelHierarchy && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C]">
                One app for each person in your business
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Keys move from your office to the shop, and then to the customer’s phone. Each person sees only what they need.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.panelHierarchy.map((p, idx) => (
                <div key={p.role} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#030D2E] text-[#FF9E00] font-heading font-extrabold text-xs mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">{p.role}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* iPhone Enrollment Comparison */}
      {service.enrollmentComparison && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C]">
                First, enroll the iPhone
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Apple allows strong controls only on a supervised iPhone—enrolled before customer handover.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {service.enrollmentComparison.map((c) => (
                <div key={c.title} className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0A4DA2]/10 text-[#0A4DA2] text-xs font-bold">
                    {c.title}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl text-[#0A0F1C]">{c.method}</h3>
                  <p className="text-sm text-slate-600"><strong>How:</strong> {c.how}</p>
                  <p className="text-sm text-slate-600"><strong>First 30 days:</strong> {c.first30}</p>
                  <p className="text-sm text-[#0A4DA2] font-semibold"><strong>Best for:</strong> {c.bestFor}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TV Use Cases & Compatibility */}
      {service.useCases && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-8">
                Who can use TV EMI Locker
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {service.useCases.map((u) => (
                  <div key={u.title} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
                    <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">{u.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{u.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {service.tvCompatibility && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6">
                  <h3 className="font-heading font-bold text-lg text-emerald-900 mb-3">Made for</h3>
                  <ul className="space-y-2 text-sm text-emerald-900">
                    {service.tvCompatibility.madeFor.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6">
                  <h3 className="font-heading font-bold text-lg text-amber-950 mb-3">Not supported</h3>
                  <ul className="space-y-2 text-sm text-amber-950">
                    {service.tvCompatibility.notFor.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-amber-700" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* EV Safety Pillars & Hardware Flow */}
      {service.safetyPillars && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div>
              <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-3">
                A lock must never stop a moving scooter
              </h2>
              <p className="text-base text-slate-600 mb-8 max-w-2xl">
                Safety comes first before any other feature—locks engage strictly at 0 km/h while brakes, lights, and horn always stay active.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {service.safetyPillars.map((sp) => (
                  <div key={sp.title} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
                    <CheckCircle2 className="w-5 h-5 text-[#FF9E00] mb-3" />
                    <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">{sp.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{sp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {service.architectureFlow && (
              <div className="rounded-3xl bg-[#030D2E] text-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF9E00] mb-5">
                  <Cpu className="w-4 h-4" />
                  <span>How a lock reaches the scooter</span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {service.architectureFlow.map((af, idx) => (
                    <div key={af.step} className="rounded-2xl bg-white/10 border border-white/10 p-4">
                      <span className="text-xs font-bold text-[#FF9E00]">0{idx + 1}. {af.step}</span>
                      <p className="text-sm text-[#CBD5E1] mt-1.5">{af.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Feature Matrix */}
      {service.featureGroups && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-8">
              Features you can add
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {service.featureGroups.map((fg) => (
                <div key={fg.group} className="rounded-2xl bg-white border border-slate-200 p-6">
                  <h3 className="font-heading font-extrabold text-lg text-[#0A4DA2] mb-4">
                    {fg.group}
                  </h3>
                  <ul className="space-y-2.5">
                    {fg.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-sm text-[#0A0F1C]">
                        <CheckCircle2 className="w-4 h-4 text-[#FF9E00] shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Device Compatibility Matrix (Main EMI Locker App Development page) */}
      {service.deviceMatrix && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-8">
              What each device needs
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.deviceMatrix.map((row) => (
                <div key={row.device} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#030D2E] text-[#FF9E00] text-xs font-bold">
                    {row.device}
                  </span>
                  <p className="text-xs text-slate-600"><strong>Works with:</strong> {row.worksWith}</p>
                  <p className="text-xs text-slate-600"><strong>Before sale:</strong> {row.beforeSale}</p>
                  <p className="text-xs text-[#0A4DA2] font-semibold"><strong>Send us first:</strong> {row.sendFirst}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RBI 2027 Phased Limits */}
      {service.rbiTimeline && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C]">
                Lock step by step, not all at once
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                For banks and NBFCs in India (RBI rules effective 1 January 2027), CredLogic supports phased enforcement while keeping incoming calls, SMS and SOS open.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.rbiTimeline.map((item) => (
                <div key={item.stage} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0A4DA2]">
                    {item.stage}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0A0F1C] mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How We Build Steps */}
      <section className="py-16 sm:py-20 band-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-extrabold text-3xl text-white mb-10">
            How we build your app
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {service.buildSteps.map((bs) => (
              <div key={bs.step} className="rounded-2xl bg-white/10 border border-white/15 p-5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FF9E00] text-[#0A0F1C] font-heading font-extrabold text-sm mb-3">
                  {bs.step}
                </span>
                <h3 className="font-heading font-bold text-base text-white">{bs.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#CBD5E1]">{bs.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Navy Animated Padlock FAQs */}
      <section className="bg-[#04103A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Frequently Asked Questions
            </h2>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D3B9E] hover:bg-[#274CC4] text-white font-bold text-sm px-5 py-3 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call us</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#168A4B] hover:bg-[#199E56] text-white font-bold text-sm px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatedFaqAccordion items={service.faqs} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* WhatsApp Quote Builder */}
      <section className="py-16 sm:py-20 bg-[#EDF3FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <WhatsAppQuoteForm defaultMessage={service.whatsappSeed} />

          <div className="pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Explore other EMI locker app services
            </p>
            <div className="flex flex-wrap gap-2.5">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#0A4DA2] text-xs font-bold text-[#0A0F1C] hover:text-[#0A4DA2] transition-colors"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
