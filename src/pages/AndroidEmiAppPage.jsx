import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  BellRing,
  LockKeyhole,
  Unlock,
  ShieldAlert,
  CheckCircle2,
  LayoutDashboard,
  Building2,
  Store,
  Smartphone,
  SlidersHorizontal,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { WhatsAppQuoteForm } from '../components/WhatsAppQuoteForm';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const PANEL_CHAIN = [
  {
    icon: LayoutDashboard,
    role: 'Admin panel',
    desc: 'See every distributor, shop and device.',
  },
  {
    icon: Building2,
    role: 'Distributor panel',
    desc: 'Give keys to shops and track them.',
  },
  {
    icon: Store,
    role: 'Shop panel',
    desc: 'Add phones, set EMI dates and take action.',
  },
  {
    icon: Smartphone,
    role: 'Customer app',
    desc: 'Shows EMI messages on the phone.',
  },
];

const FEATURE_GROUPS = [
  {
    group: 'Payment',
    image: '/images/blog/emi-reminders.jpg',
    alt: '3D smartphone EMI reminder visual',
    items: [
      'EMI reminders',
      'Message on wallpaper',
      'Temporary unlock',
      'Release after last EMI',
    ],
  },
  {
    group: 'Control',
    image: '/images/android/qr-enrollment.jpg',
    alt: '3D Android QR enrollment and control visual',
    items: [
      'Lock and unlock',
      'Online and offline lock',
      'App block',
      'Camera, Wi-Fi and hotspot control',
    ],
  },
  {
    group: 'Protection',
    image: '/images/android/tamper-shield.jpg',
    alt: '3D Android tamper and factory reset protection visual',
    items: [
      'Factory reset block',
      'FRP lock',
      'App removal block',
      'SIM change alert',
    ],
  },
];

const RBI_STEPS = [
  {
    stage: 'Before 30 days',
    title: 'Reminders only',
    desc: 'The phone works fully.',
    barHeight: '28%',
  },
  {
    stage: '30 to 60 days',
    title: 'Limits step by step',
    desc: 'Pause some apps after notice. All calls and SMS stay on.',
    barHeight: '60%',
  },
  {
    stage: 'After 60 days',
    title: 'Full limits',
    desc: 'Incoming calls, SMS and emergency SOS still work.',
    barHeight: '92%',
  },
  {
    stage: 'After payment',
    title: 'Unlock within one hour',
    desc: 'Remove the limits as soon as the dues are received.',
    barHeight: '18%',
  },
];

const BUILD_STEPS = [
  {
    step: '1',
    title: 'Tell us your plan',
    desc: 'Share how you sell on EMI, who will use the app and which phones you sell.',
  },
  {
    step: '2',
    title: 'Approve the design',
    desc: 'See the app and panels with your name, logo and colours.',
  },
  {
    step: '3',
    title: 'Test on real phones',
    desc: 'We test locking, reminders and unlocking on the phone models you choose.',
  },
  {
    step: '4',
    title: 'Launch with your team',
    desc: 'We set up your panels and show your team how to use them.',
  },
];

const ANDROID_APP_FAQS = [
  {
    q: 'Which Android phones will the app work on?',
    a: 'It depends on the brand and the Android version. Send us the models you sell, and we will check them before we start.',
  },
  {
    q: 'Can the app have my own name and logo?',
    a: 'Yes. The customer app and all panels can carry your name, logo and colours.',
  },
  {
    q: 'Can a customer call for help when the phone is locked?',
    a: 'Yes. The lock screen keeps emergency calls open. For banks and NBFCs, RBI rules also say that incoming calls and SMS must always work.',
  },
  {
    q: 'Can I choose only the features I need?',
    a: 'Yes. Pick the features and panels you want. You can add more later.',
  },
  {
    q: 'How much does it cost?',
    a: 'The price depends on the features, panels and phone models. Send us your needs on WhatsApp, and we will share a quote.',
  },
];

export function AndroidEmiAppPage() {
  const [customer, setCustomer] = useState('c1');
  const [action, setAction] = useState('reminder');

  const customers = [
    {
      id: 'c1',
      name: 'Customer 1',
      status: 'Due in 3 days',
      defaultAction: 'reminder',
      canFullLock: false,
    },
    {
      id: 'c2',
      name: 'Customer 2',
      status: '35 days overdue, some apps paused',
      defaultAction: 'pause',
      canFullLock: false,
    },
    {
      id: 'c3',
      name: 'Customer 3',
      status: '65 days overdue, locked',
      defaultAction: 'lock',
      canFullLock: true,
    },
  ];

  const screens = {
    reminder: {
      title: 'EMI reminder',
      msg: 'Please pay your EMI to keep using your phone.',
      btn: 'Pay now',
      icon: BellRing,
      tone: 'blue',
    },
    pause: {
      title: 'Some apps are paused',
      msg: 'Calls and SMS still work. Pay your EMI to open all apps.',
      btn: 'Pay now',
      icon: ShieldAlert,
      tone: 'amber',
    },
    lock: {
      title: 'Phone locked',
      msg: 'Pay your EMI to unlock. You can still receive calls and SMS.',
      btn: 'Emergency call',
      icon: LockKeyhole,
      tone: 'dark',
    },
    paid: {
      title: 'EMI received',
      msg: 'Your phone is unlocked. Thank you.',
      btn: 'Done',
      icon: Unlock,
      tone: 'emerald',
    },
  };

  const activeCustomer = customers.find((c) => c.id === customer) || customers[0];
  const curScreen = screens[action];
  const ScreenIcon = curScreen.icon;

  return (
    <>
      {/* 1. Sky-Blue Hero + White Interactive Panel & Phone (.dh + .live) */}
      <section className="bg-gradient-to-b from-[#5DD3FF] via-[#8BE0FF] to-[#C4EFFF] text-[#04103A] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Title Row */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[68px] text-[#04103A] leading-[1.03]">
                Android EMI Locker App Development
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base sm:text-xl text-[#0E2A5E] leading-relaxed font-medium">
                We build an Android EMI locker app with your name and logo. Your team gets a control panel to add phones, send EMI reminders, and lock or unlock a phone.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#04103A] hover:bg-[#0A1F63] text-white font-bold text-sm sm:text-base px-6 py-3.5 shadow-md transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF9E00]" />
                  <span>Call us</span>
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EDF3FF] text-[#04103A] font-bold text-sm sm:text-base px-6 py-3.5 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive White Panel + Floating Android Phone (.live) */}
          <div className="mt-12 lg:mt-16 grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* White Control Panel (.pan) */}
            <div className="lg:col-span-8 rounded-[22px] bg-white overflow-hidden shadow-[0_32px_54px_-22px_rgba(4,30,90,0.45)]">
              <div className="bg-[#04103A] text-white px-6 py-4 flex items-center gap-3">
                <SlidersHorizontal className="w-5 h-5 text-[#FF9E00]" />
                <span className="font-heading font-bold text-lg">Your brand, your panel</span>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <p className="text-sm sm:text-base font-medium text-[#33467C]">
                  Try it. Choose a customer, then press an action.
                </p>

                {/* Customer Radio Rows */}
                <fieldset className="border-t border-[#D4E0F7] divide-y divide-[#D4E0F7]">
                  <legend className="sr-only">Choose a customer</legend>
                  {customers.map((c) => {
                    const checked = customer === c.id;
                    return (
                      <label
                        key={c.id}
                        className={`flex items-center justify-between gap-3 py-3.5 px-2 cursor-pointer transition-colors ${
                          checked ? 'bg-[#EDF3FF]/70' : 'hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="android-customer"
                            checked={checked}
                            onChange={() => {
                              setCustomer(c.id);
                              setAction(c.defaultAction);
                            }}
                            className="w-4 h-4 accent-[#0A4DA2]"
                          />
                          <span className="font-heading font-bold text-sm sm:text-base text-[#04103A]">
                            {c.name}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-[#33467C]">
                          {c.status}
                        </span>
                      </label>
                    );
                  })}
                </fieldset>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {[
                    { id: 'reminder', label: 'Send reminder' },
                    { id: 'pause', label: 'Pause some apps' },
                    { id: 'lock', label: 'Lock phone' },
                    { id: 'paid', label: 'Mark EMI paid' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setAction(b.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                        action === b.id
                          ? 'bg-[#04103A] text-white border-[#04103A]'
                          : 'bg-[#EDF3FF] text-[#04103A] border-[#C5D5F5] hover:border-[#0A4DA2]'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>

                <p className="text-xs font-semibold text-[#0A4DA2] bg-[#EDF3FF] rounded-xl px-4 py-2.5">
                  {activeCustomer.canFullLock
                    ? 'Full lock is open for this customer. Calls and SMS stay on.'
                    : 'Calls and SMS always stay open on every step.'}
                </p>
              </div>
            </div>

            {/* Live Android Phone Mockup (.droid) */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[288px] rounded-[36px] bg-[#0A1433] p-2.5 shadow-2xl border-2 border-[#04103A]">
                <div className="rounded-[28px] bg-[#0B3FB4] text-white overflow-hidden min-h-[430px] flex flex-col justify-between relative p-5">
                  {/* Decorative wave at bottom of screen */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-tr from-[#FF9E00] to-[#FFC04D] rounded-t-[48%] opacity-90 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between text-xs font-bold text-white/90">
                    <span>11:12</span>
                    <div className="w-3 h-3 rounded-full bg-[#0A1433]" />
                    <span>5G</span>
                  </div>

                  {/* Dynamic Center Notification Card */}
                  <div className="relative z-10 rounded-2xl bg-white text-[#04103A] p-5 text-center space-y-3 shadow-xl my-auto">
                    <span
                      className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${
                        curScreen.tone === 'dark' || curScreen.tone === 'amber'
                          ? 'bg-[#FF9E00] text-[#04103A]'
                          : curScreen.tone === 'emerald'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0A4DA2] text-white'
                      }`}
                    >
                      <ScreenIcon className="w-6 h-6" />
                    </span>

                    <h3 className="font-heading font-extrabold text-lg leading-snug">
                      {curScreen.title}
                    </h3>
                    <p className="text-xs text-[#33467C] leading-relaxed">{curScreen.msg}</p>
                    <div className="pt-1">
                      <span className="inline-block w-full rounded-xl bg-[#04103A] text-white text-xs font-bold py-2.5">
                        {curScreen.btn}
                      </span>
                    </div>
                  </div>

                  <p className="relative z-10 text-center text-[11px] font-bold text-[#04103A]">
                    Emergency SOS Dialer Open
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Navy Connected Chain (.chain) */}
      <section className="bg-[#04103A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              One app for each person in your business
            </h2>
            <p className="mt-4 text-base sm:text-xl text-[#C9D8FA] leading-relaxed">
              Keys move from your office to the shop, and then to the customer’s phone. Each person sees only what they need.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {PANEL_CHAIN.map((item, idx) => {
              const Icon = item.icon;
              const isLast = idx === PANEL_CHAIN.length - 1;
              return (
                <li key={item.role} className="relative">
                  {/* Connector line on desktop */}
                  {!isLast && (
                    <div
                      className="hidden lg:block absolute top-11 left-[96px] right-[-16px] h-1 bg-gradient-to-r from-[#5DD3FF] to-[#0B57E3]"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`relative z-10 w-[88px] h-[88px] rounded-[24px] flex items-center justify-center ${
                      isLast
                        ? 'bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] text-[#1C0D00]'
                        : 'bg-[#0D2A7D] text-white'
                    }`}
                  >
                    <Icon className="w-10 h-10" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-5 font-heading font-bold text-xl sm:text-2xl text-white">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#C9D8FA] max-w-[16rem]">
                    {item.desc}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. White Features Grid with 3D Visuals (.fx) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#04103A] mb-10">
            Features you can add
          </h2>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {FEATURE_GROUPS.map((fg) => (
              <div
                key={fg.group}
                className="group rounded-3xl bg-[#EDF3FF]/60 border border-[#C5D5F5] overflow-hidden hover:border-[#0A4DA2] hover:shadow-lg transition-all"
              >
                <div className="overflow-hidden bg-[#04103A]">
                  <img
                    src={fg.image}
                    alt={fg.alt}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4">
                  <h3 className="font-heading font-extrabold text-2xl text-[#04103A]">
                    {fg.group}
                  </h3>
                  <ul className="space-y-2.5">
                    {fg.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-sm sm:text-base text-[#0E2A5E] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#0A4DA2] shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Warm Amber Rising Step-Bars for RBI Rules (.rb) */}
      <section className="bg-gradient-to-b from-[#FFC04D] to-[#FFA62B] text-[#04103A] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#04103A] leading-tight">
                Lock step by step, not all at once
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-[#2A2348] leading-relaxed font-medium">
                From 1 January 2027, RBI rules tell banks and NBFCs how to limit a phone bought on loan. We can set up your app to follow these steps.
              </p>
            </div>
          </div>

          <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RBI_STEPS.map((st) => (
              <li key={st.stage} className="flex flex-col">
                <div className="h-36 sm:h-44 border-b-4 border-[#04103A] flex items-end">
                  <div
                    className="w-full bg-[#04103A] rounded-t-xl transition-all duration-300"
                    style={{ height: st.barHeight }}
                  />
                </div>
                <small className="mt-4 text-sm font-bold text-[#04103A]">{st.stage}</small>
                <h3 className="mt-1 font-heading font-extrabold text-xl sm:text-2xl text-[#04103A]">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#2A2348] leading-relaxed">
                  {st.desc}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-sm text-[#2A2348] max-w-3xl font-medium">
            The loan agreement must allow the limits, and the customer must get notice. This is general information, not legal advice. Please check your plan with a lawyer.
          </p>
        </div>
      </section>

      {/* 5. White 2-Column "How we build your app" with 3D Android Two-Phones Image (.bd.two) */}
      <section className="bg-white text-[#04103A] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#04103A]">
              How we build your app
            </h2>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-[#04103A]">
              <img
                src="/images/android/android-two-phones-shield.jpg"
                alt="Two Android phones showing an EMI Locker app with a lock shield"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ol className="divide-y divide-[#D4E0F7] border-t border-b border-[#D4E0F7]">
              {BUILD_STEPS.map((bs) => (
                <li key={bs.step} className="py-5 sm:py-6 flex items-start gap-5">
                  <span className="w-10 h-10 rounded-xl bg-[#04103A] text-[#FF9E00] font-heading font-extrabold text-base flex items-center justify-center shrink-0">
                    {bs.step}
                  </span>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-[#04103A]">
                      {bs.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#33467C] leading-relaxed">
                      {bs.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Deep Navy Sticky 2-Column FAQ (.faq) */}
      <section className="bg-[#04103A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Questions about your Android app
            </h2>
            <p className="text-base sm:text-lg text-[#C9D8FA]">
              Need an app for another device?{' '}
              <Link
                to="/iphone-emi-locker-app-development"
                className="text-[#FF9E00] font-bold underline underline-offset-4 hover:text-white"
              >
                iPhone EMI locker app
              </Link>
            </p>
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
            <AnimatedFaqAccordion items={ANDROID_APP_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 7. WhatsApp Quote Builder (.pg.ct) */}
      <section className="bg-[#EDF3FF] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <WhatsAppQuoteForm defaultMessage="Hi, I want an Android EMI locker app." />
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
