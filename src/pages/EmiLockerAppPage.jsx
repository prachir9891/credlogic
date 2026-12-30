import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  LockKeyhole,
  Unlock,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Smartphone,
  LayoutDashboard,
  Users,
  Palette,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { AnimatedFaqAccordion } from '../components/AnimatedFaqAccordion';
import { WhatsAppQuoteForm } from '../components/WhatsAppQuoteForm';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const APP_CHOICES = [
  {
    title: 'Android EMI Locker App Development',
    desc: 'For shops, distributors and NBFCs that sell Android phones on EMI. Your team adds the phone before the sale, sends reminders, and locks or unlocks it from the panel.',
    points: [
      'EMI reminders',
      'Online and offline lock',
      'App and camera control',
      'Factory reset block',
      'SIM change alert',
    ],
    image: '/images/android/qr-enrollment.jpg',
    alt: '3D Android smartphone QR enrollment and verification visual',
    to: '/android-emi-locker-app-development',
    cta: 'See the Android app',
  },
  {
    title: 'iPhone EMI Locker App Development',
    desc: 'Uses Apple’s own device management system for business, so no jailbreak is needed. We help you set up your Apple business account and enroll each iPhone.',
    points: [
      'EMI reminders',
      'Lock and unlock',
      'App control',
      'Factory reset block',
      'Alerts and reports',
    ],
    image: '/images/blog/iphone-enrollment.jpg',
    alt: '3D supervised iPhone with security padlock visual',
    to: '/iphone-emi-locker-app-development',
    cta: 'See the iPhone app',
  },
];

const INCLUDED_ITEMS = [
  {
    icon: Smartphone,
    title: 'App for the device',
    desc: 'It shows EMI messages and carries out the lock or unlock.',
  },
  {
    icon: LayoutDashboard,
    title: 'Control panel',
    desc: 'Add devices, set EMI dates, send reminders and take action.',
  },
  {
    icon: Users,
    title: 'Panels for your network',
    desc: 'Give distributors and shops their own login, if you need it.',
  },
  {
    icon: Palette,
    title: 'Your brand',
    desc: 'Your name, logo and colours on the app, messages and panels.',
  },
  {
    icon: MessageSquare,
    title: 'Your own messages',
    desc: 'Write the reminder and the lock message that customers see.',
  },
  {
    icon: GraduationCap,
    title: 'Training for your team',
    desc: 'We show your team how to add a device and use the panel.',
  },
];

const DEVICE_NEEDS = [
  {
    device: 'Android',
    worksWith: 'Works with Android phones. Features depend on the brand and Android version.',
    beforeSale: 'Add the phone to your panel before handover.',
    sendFirst: 'Phone brands and models you sell',
  },
  {
    device: 'iPhone',
    worksWith: 'Works with Supervised iPhones.',
    beforeSale: 'Enroll the iPhone. If it is already in use, it must be erased first.',
    sendFirst: 'iPhone models and where you buy them',
  },
];

const BUILD_STEPS = [
  {
    step: '1',
    title: 'Tell us your plan',
    desc: 'Share what you sell, how your EMI works and who will use the app.',
  },
  {
    step: '2',
    title: 'Send your device models',
    desc: 'We check each brand and model, and tell you which features will work.',
  },
  {
    step: '3',
    title: 'Approve the design',
    desc: 'See the app and panel with your name, logo and colours.',
  },
  {
    step: '4',
    title: 'Test on real devices',
    desc: 'We test reminders, locking and unlocking on the models you choose.',
  },
  {
    step: '5',
    title: 'Launch with your team',
    desc: 'We set up your panel and show your team how to use it.',
  },
];

const APP_FAQS = [
  {
    q: 'Can I start with only one device type?',
    a: 'Yes. You can start with one app, such as Android, and add iPhone later. Tell us your full plan at the start, so that we can design the panel for it.',
  },
  {
    q: 'Can the app have my own name and logo?',
    a: 'Yes. The app, lock screen messages and panels can carry your name, logo and colours.',
  },
  {
    q: 'Do all devices get the same features?',
    a: 'No. Android phones and iPhones allow different controls. See the page for each service, or send us your models and we will check them.',
  },
  {
    q: 'How long does it take to build?',
    a: 'It depends on the devices, features and panels you choose. We will share the time with your quote.',
  },
  {
    q: 'Is it legal to lock a device when EMIs stop?',
    a: 'The customer must know about the lock and agree to it in writing before the sale. RBI rules also apply to banks and NBFCs from 1 January 2027. Ask your lawyer which rules apply to you.',
  },
  {
    q: 'How much does it cost?',
    a: 'The price depends on the devices, features and panels. Send us your needs on WhatsApp, and we will share a quote.',
  },
];

export function EmiLockerAppPage() {
  const [devices, setDevices] = useState({
    android: true,
    iphone: false,
    dlc: false,
    shop: true,
  });
  const [openFaq, setOpenFaq] = useState(0);

  const allLocked = Object.values(devices).every(Boolean);
  const toggleAll = () => {
    const next = !allLocked;
    setDevices({ android: next, iphone: next, dlc: next, shop: next });
  };
  const toggleOne = (k) => setDevices((d) => ({ ...d, [k]: !d[k] }));

  const simCards = [
    {
      key: 'android',
      label: 'Android phone',
      lockedSub: 'EMI overdue, locked',
      openSub: 'EMI paid, open',
      img: '/images/android/android-keys-hero.jpg',
    },
    {
      key: 'iphone',
      label: 'iPhone',
      lockedSub: 'EMI overdue, locked',
      openSub: 'EMI paid, open',
      img: '/images/blog/iphone-enrollment.jpg',
    },
    {
      key: 'dlc',
      label: 'Google DLC phone',
      lockedSub: 'EMI overdue, limited',
      openSub: 'EMI paid, open',
      img: '/images/blog/android-dlc-keys.jpg',
    },
    {
      key: 'shop',
      label: 'Counter device',
      lockedSub: 'EMI overdue, locked',
      openSub: 'EMI paid, open',
      img: '/images/android/tamper-shield.jpg',
    },
  ];

  return (
    <>
      {/* 1. Hero + Interactive Device Stage */}
      <section className="hero-gradient text-white py-14 sm:py-20 relative overflow-hidden">
        <svg
          viewBox="0 0 600 320"
          fill="none"
          className="absolute -top-10 -left-16 w-[380px] sm:w-[500px] opacity-80 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-30 220C40 120 165 40 340 48"
            stroke="#FF9E00"
            strokeWidth="20"
            strokeLinecap="round"
            strokeOpacity="0.22"
          />
          <path
            d="M-40 175C35 85 155 15 310 20"
            stroke="#38BDF8"
            strokeWidth="8"
            strokeLinecap="round"
            strokeOpacity="0.28"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Title Row */}
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
                EMI Locker App <span className="text-[#FF9E00]">Development</span>
              </h1>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                We build EMI locker apps for Android phones and iPhones. You get the app and a control panel with your name, your logo and the features you need.
              </p>

              <div className="flex flex-wrap gap-3.5">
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
          </div>

          {/* Interactive Bar + 4-Card Device Stage */}
          <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-7 shadow-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#FF9E00]">
                Try it. Press a device to lock or unlock it.
              </p>
              <button
                type="button"
                onClick={toggleAll}
                className="px-5 py-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] text-xs font-bold transition-colors"
              >
                {allLocked ? 'Unlock all' : 'Lock all'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {simCards.map((item) => {
                const locked = devices[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleOne(item.key)}
                    aria-pressed={locked}
                    className={`group rounded-2xl overflow-hidden text-left border transition-all duration-200 ${
                      locked
                        ? 'bg-[#030D2E] border-[#FF9E00] text-white'
                        : 'bg-white text-[#0A0F1C] border-slate-200'
                    }`}
                  >
                    <div className="relative h-32 overflow-hidden bg-[#030D2E]">
                      <img
                        src={item.img}
                        alt={item.label}
                        className={`w-full h-full object-cover transition-all duration-300 ${
                          locked ? 'opacity-65 grayscale-[25%]' : 'opacity-100 group-hover:scale-105'
                        }`}
                      />
                      <span
                        className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          locked
                            ? 'bg-[#FF9E00] text-[#0A0F1C]'
                            : 'bg-emerald-500 text-white'
                        }`}
                      >
                        {locked ? <LockKeyhole className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                        {locked ? 'Locked' : 'Open'}
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="font-heading font-bold text-sm">{item.label}</p>
                      <p className={`text-xs mt-0.5 ${locked ? 'text-[#CBD5E1]' : 'text-slate-500'}`}>
                        {locked ? item.lockedSub : item.openSub}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Choose the app your business needs */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
              Choose the app your business needs
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Start with one device or build for both Android and iPhone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {APP_CHOICES.map((app) => (
              <div
                key={app.title}
                className="group rounded-3xl bg-[#F8FAFC] border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#0A4DA2] hover:shadow-xl transition-all duration-200"
              >
                <div>
                  <div className="overflow-hidden bg-[#030D2E]">
                    <img
                      src={app.image}
                      alt={app.alt}
                      loading="lazy"
                      className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-4">
                    <h3 className="font-heading font-extrabold text-2xl text-[#0A0F1C]">
                      {app.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{app.desc}</p>
                    <ul className="grid sm:grid-cols-2 gap-2 pt-1">
                      {app.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm text-[#0A0F1C]">
                          <CheckCircle2 className="w-4 h-4 text-[#FF9E00] shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-7 pt-2">
                  <Link
                    to={app.to}
                    className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-6 py-3 transition-colors"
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

      {/* 3. What you get with your app */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
                What you get with your app
              </h2>
              <p className="text-base text-slate-600">
                Everything needed to brand, launch, and run your own EMI Locker network.
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-[#030D2E]">
                <img
                  src="/images/blog/white-label-app.jpg"
                  alt="3D white-label dashboard and custom mobile app branding"
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INCLUDED_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                  <span className="w-10 h-10 rounded-xl bg-[#0A4DA2]/10 text-[#0A4DA2] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#0A0F1C]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. What each device needs (Structured Table) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-extrabold text-3xl text-[#0A0F1C] mb-8">
            What each device needs
          </h2>
          <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="hidden md:grid grid-cols-12 bg-[#F8FAFC] border-b border-slate-200 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <div className="col-span-2">Device</div>
              <div className="col-span-4">Works with</div>
              <div className="col-span-3">Before the sale</div>
              <div className="col-span-3">Send us first</div>
            </div>
            <div className="divide-y divide-slate-200">
              {DEVICE_NEEDS.map((row) => (
                <div
                  key={row.device}
                  className="grid md:grid-cols-12 gap-4 px-6 py-5 bg-white items-start text-sm"
                >
                  <div className="md:col-span-2 font-heading font-extrabold text-[#0A4DA2]">
                    {row.device}
                  </div>
                  <div className="md:col-span-4 text-slate-700">{row.worksWith}</div>
                  <div className="md:col-span-3 text-slate-600">{row.beforeSale}</div>
                  <div className="md:col-span-3 font-semibold text-[#0A0F1C]">{row.sendFirst}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. How we build your app (2-Column Split with 3D Two Phones Lock Shield Image) */}
      <section className="py-16 sm:py-24 band-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              How we build your app
            </h2>
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-[#030D2E]">
              <img
                src="/images/emi-locker-two-phones.jpg"
                alt="Two smartphones showing an EMI Locker app linked by a golden lock shield"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ol className="space-y-4">
              {BUILD_STEPS.map((bs) => (
                <li
                  key={bs.step}
                  className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 flex items-start gap-4"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#FF9E00] text-[#0A0F1C] font-heading font-extrabold text-sm flex items-center justify-center shrink-0">
                    {bs.step}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                      {bs.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1]">{bs.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Deep Navy Sticky 2-Column FAQ + WhatsApp Quote Form */}
      <section className="bg-[#04103A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Questions about EMI locker apps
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
            <AnimatedFaqAccordion items={APP_FAQS} dark defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#EDF3FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <WhatsAppQuoteForm defaultMessage="Hi, I want an EMI locker app." />
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
