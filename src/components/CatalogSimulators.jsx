import React, { useState } from 'react';
import {
  BellRing,
  LockKeyhole,
  Unlock,
  ShieldAlert,
  RotateCcw,
  Smartphone,
  MapPin,
  Tv,
  Gauge,
  CheckCircle2,
  KeyRound,
  AlertTriangle,
  Camera,
  Image,
  Music,
  Map,
  Video,
  Gamepad2,
  ShoppingBag,
  Mail,
  StickyNote,
  Phone,
  MessageSquare,
  Settings,
} from 'lucide-react';

/* =========================================================
 * PRODUCT SIMULATORS (5 Products)
 * ========================================================= */

/* 1. Android Keys Simulator */
export function AndroidKeysSimulator() {
  const [action, setAction] = useState('reminder');

  const actions = {
    reminder: {
      label: 'Send EMI reminder',
      badge: '11:12 • Scheduled',
      tone: 'blue',
      headline: 'EMI due tomorrow',
      body: 'Please pay on time to keep using your phone.',
      btn: 'Pay now',
      icon: BellRing,
    },
    lock: {
      label: 'Lock or unlock phone',
      badge: 'Policy Enforced',
      tone: 'amber',
      headline: 'Phone locked',
      body: 'Pay your EMI to unlock this phone.',
      btn: 'Call your shop',
      icon: LockKeyhole,
    },
    app: {
      label: 'Stop app removal',
      badge: 'Tamper Shield',
      tone: 'blue',
      headline: 'App can’t be removed',
      body: 'Your shop manages this app until all EMIs are paid.',
      btn: 'OK',
      icon: ShieldAlert,
    },
    reset: {
      label: 'Block factory reset',
      badge: 'FRP Protected',
      tone: 'amber',
      headline: 'Factory reset is blocked',
      body: 'Pay all EMIs to reset this phone.',
      btn: 'OK',
      icon: RotateCcw,
    },
    sim: {
      label: 'Get SIM change alert',
      badge: 'SIM Monitor',
      tone: 'amber',
      headline: 'New SIM found',
      body: 'Your shop has been told about this change.',
      btn: 'OK',
      icon: Smartphone,
    },
    location: {
      label: 'Find phone location',
      badge: 'Consent GPS',
      tone: 'emerald',
      headline: 'Location is on',
      body: 'Your shop can see where this phone is.',
      btn: 'OK',
      icon: MapPin,
    },
  };

  const cur = actions[action];
  const Icon = cur.icon;

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-5 sm:p-6 shadow-xl border border-[#0A4DA2]/40">
      <p className="text-xs font-bold uppercase tracking-wider text-[#FF9E00] mb-3">
        Choose an action to see it on the customer’s phone
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
        {Object.entries(actions).map(([key, item]) => {
          const active = action === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setAction(key)}
              className={`px-3 py-2 rounded-xl text-xs font-bold text-left border transition-all duration-150 ${
                active
                  ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
                  : 'bg-white/5 text-[#CBD5E1] border-white/15 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Customer Phone Screen */}
      <div className="max-w-[280px] mx-auto rounded-[28px] bg-white text-[#0A0F1C] p-5 shadow-2xl border-4 border-slate-700">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 mb-4">
          <span>11:12</span>
          <span className="px-2 py-0.5 rounded-full bg-[#0A4DA2]/10 text-[#0A4DA2]">
            {cur.badge}
          </span>
        </div>

        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 text-center space-y-2.5">
          <span
            className={`w-11 h-11 rounded-2xl mx-auto flex items-center justify-center ${
              cur.tone === 'amber'
                ? 'bg-[#FF9E00] text-[#0A0F1C]'
                : cur.tone === 'emerald'
                ? 'bg-emerald-600 text-white'
                : 'bg-[#0A4DA2] text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
          </span>
          <h4 className="font-heading font-extrabold text-base text-[#0A0F1C]">{cur.headline}</h4>
          <p className="text-xs text-slate-600 leading-relaxed">{cur.body}</p>
          <div className="pt-1">
            <span className="inline-block w-full rounded-xl bg-[#030D2E] text-white text-xs font-bold py-2">
              {cur.btn}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. iPhone Keys Simulator */
export function IPhoneKeysSimulator() {
  const [day, setDay] = useState('before');

  const days = {
    before: {
      tab: '3 days before',
      date: 'Fri 2 Jan • 9:30 AM',
      title: 'EMI due in 3 days',
      msg: 'Pay early and keep using your iPhone.',
      tone: 'blue',
    },
    due: {
      tab: 'EMI day',
      date: 'Mon 5 Jan • 9:30 AM',
      title: 'EMI due today',
      msg: 'Pay by tonight to avoid a lock.',
      tone: 'amber',
    },
    missed: {
      tab: 'EMI missed',
      date: 'Tue 6 Jan • 9:30 AM',
      title: 'iPhone locked',
      msg: 'Pay your EMI to unlock. Need help? Call your shop.',
      tone: 'red',
    },
    paid: {
      tab: 'EMI paid',
      date: 'Tue 6 Jan • 9:35 AM',
      title: 'EMI received',
      msg: 'Your iPhone is unlocked. Thank you.',
      tone: 'emerald',
    },
  };

  const cur = days[day];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl">
      <p className="text-xs font-bold uppercase tracking-wider text-[#0A4DA2] mb-3">
        Choose a day in the EMI cycle
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-[#F8FAFC] p-1.5 rounded-2xl border border-slate-200 mb-5">
        {Object.entries(days).map(([key, item]) => {
          const active = day === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setDay(key)}
              className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-[#030D2E] text-white shadow-xs'
                  : 'text-[#0A0F1C] hover:bg-white'
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {/* iPhone Lock Screen Card */}
      <div className="max-w-[280px] mx-auto rounded-[32px] bg-[#030D2E] text-white p-5 border-4 border-slate-300 shadow-2xl space-y-5">
        <div className="w-20 h-3.5 rounded-full bg-black mx-auto" />
        <div className="text-center">
          <p className="text-xs text-[#CBD5E1] font-medium">{cur.date}</p>
          <p className="font-heading font-extrabold text-3xl mt-1">9:30</p>
        </div>

        <div
          className={`rounded-2xl p-4 border transition-colors ${
            cur.tone === 'red'
              ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
              : cur.tone === 'emerald'
              ? 'bg-emerald-500/20 text-white border-emerald-400/50'
              : 'bg-white/10 text-white border-white/20'
          }`}
        >
          <p className="font-heading font-extrabold text-sm">{cur.title}</p>
          <p
            className={`text-xs mt-1 leading-relaxed ${
              cur.tone === 'red' ? 'text-[#0A0F1C]' : 'text-[#CBD5E1]'
            }`}
          >
            {cur.msg}
          </p>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#CBD5E1]">
          <Phone className="w-3.5 h-3.5 text-[#FF9E00]" />
          <span>Emergency &amp; Shop Support Active</span>
        </div>
      </div>
    </div>
  );
}

/* 3. Android TV Locker Simulator */
export function AndroidTvSimulator() {
  const [tvState, setTvState] = useState('locked');

  const tvScreens = {
    unlock: {
      badge: 'EMI Paid • Unlocked',
      headline: 'TV Unlocked & Ready',
      sub: 'All apps and channels are open. Next EMI scheduled for 05th next month.',
      tone: 'emerald',
    },
    reminder: {
      badge: 'Reminder Banner',
      headline: 'EMI due in 2 days',
      sub: 'Pay on time to keep watching without interruption.',
      tone: 'amber',
    },
    locked: {
      badge: 'Full Screen Lock',
      headline: 'TV locked',
      sub: 'Pay your EMI to keep watching. Contact your dealer counter for quick unlock.',
      tone: 'navy',
    },
  };

  const cur = tvScreens[tvState];

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-5 sm:p-6 shadow-xl border border-[#0A4DA2]/40 space-y-5">
      {/* Smart TV Screen */}
      <div className="rounded-2xl bg-slate-900 border-4 border-slate-700 p-4 sm:p-6 text-center space-y-3">
        <div className="flex items-center justify-between text-[11px] text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <Tv className="w-3.5 h-3.5 text-[#FF9E00]" />
            Living Room 4K Android TV
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 font-bold text-white">
            {cur.badge}
          </span>
        </div>

        <div
          className={`rounded-xl p-5 transition-colors ${
            cur.tone === 'emerald'
              ? 'bg-emerald-600/25 border border-emerald-400/40'
              : cur.tone === 'amber'
              ? 'bg-[#FF9E00] text-[#0A0F1C]'
              : 'bg-[#0A4DA2]/40 border border-white/15'
          }`}
        >
          <p className="font-heading font-extrabold text-xl">{cur.headline}</p>
          <p
            className={`text-xs sm:text-sm mt-1.5 ${
              cur.tone === 'amber' ? 'text-[#0A0F1C]/85' : 'text-[#CBD5E1]'
            }`}
          >
            {cur.sub}
          </p>
        </div>
      </div>

      {/* TV Remote Control Buttons */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#FF9E00] mb-2.5">
          TV remote control
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'unlock', label: 'Unlock TV' },
            { id: 'reminder', label: 'Send reminder' },
            { id: 'locked', label: 'Lock TV' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setTvState(btn.id)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                tvState === btn.id
                  ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
                  : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4. EV & Electric Scooter Locker Simulator */
export function EvScooterSimulator() {
  const [emiStatus, setEmiStatus] = useState('paid');
  const [started, setStarted] = useState(false);

  const isOverdue = emiStatus === 'overdue';

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0A4DA2]">
          EMI status
        </span>
        <div className="inline-flex rounded-full bg-[#F8FAFC] border border-slate-200 p-1">
          <button
            type="button"
            onClick={() => {
              setEmiStatus('paid');
              setStarted(false);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              !isOverdue ? 'bg-[#030D2E] text-white' : 'text-slate-600'
            }`}
          >
            EMI paid
          </button>
          <button
            type="button"
            onClick={() => {
              setEmiStatus('overdue');
              setStarted(false);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              isOverdue ? 'bg-[#FF9E00] text-[#0A0F1C]' : 'text-slate-600'
            }`}
          >
            EMI overdue
          </button>
        </div>
      </div>

      {/* Scooter Cluster */}
      <div className="rounded-2xl bg-[#030D2E] text-white p-6 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold">
          <Gauge className="w-4 h-4 text-[#FF9E00]" />
          <span>{started && !isOverdue ? '28 km/h • Riding' : '0 km/h • Parked'}</span>
        </div>

        <h4 className="font-heading font-extrabold text-2xl">
          {isOverdue
            ? started
              ? 'Ignition Locked — EMI Overdue'
              : 'Parked Scooter Locked'
            : started
            ? 'Motor Running — Safe Ride'
            : 'Ready to ride'}
        </h4>

        <p className="text-xs sm:text-sm text-[#CBD5E1]">
          {isOverdue
            ? 'Scooter is safely parked at 0 km/h and will not start until the overdue EMI is paid.'
            : started
            ? 'Payments are up to date. Lights, horn and motor operating normally.'
            : 'Press start to test ignition when EMI is paid vs overdue.'}
        </p>

        <button
          type="button"
          onClick={() => setStarted((s) => !s)}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-2.5 transition-colors"
        >
          {isOverdue ? 'Try Start Scooter' : started ? 'Park Scooter' : 'Start scooter'}
        </button>
      </div>
    </div>
  );
}

/* 5. Google DLC Keys 4-Step Flow Card */
export function GoogleDlcCard() {
  const steps = [
    { num: '1', title: 'Register', desc: 'Add the phone’s IMEI before you sell it.' },
    { num: '2', title: 'Set up', desc: 'The phone finds its EMI plan and installs the lock app.' },
    { num: '3', title: 'Lock if an EMI is missed', desc: 'The phone is limited. Emergency calls still work.' },
    { num: '4', title: 'Release', desc: 'After the last EMI, all limits are removed.' },
  ];

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-6 shadow-xl border border-[#0A4DA2]/40 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF9E00]">
          <KeyRound className="w-4 h-4" />
          Google Device Lock Controller Flow
        </span>
        <span className="text-[11px] text-[#CBD5E1]">Official Android DLC</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {steps.map((s) => (
          <div key={s.num} className="rounded-2xl bg-white/10 border border-white/10 p-4">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#FF9E00] text-[#0A0F1C] font-heading font-extrabold text-xs mb-2">
              {s.num}
            </span>
            <p className="font-heading font-bold text-sm text-white">{s.title}</p>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-[#CBD5E1]/80 pt-1">
        Works only on phones that support Google’s Device Lock Controller. Send us your models and we will check compatibility.
      </p>
    </div>
  );
}

/* =========================================================
 * SERVICE HERO SIMULATORS (5 App Development Pages)
 * ========================================================= */

/* 1. Multi-Device Lock All Simulator (EMI Locker App Development) */
export function MultiDeviceLockSimulator() {
  const [devices, setDevices] = useState({
    android: true,
    iphone: false,
    dlc: false,
    retailer: true,
  });

  const allLocked = Object.values(devices).every(Boolean);
  const toggleAll = () => {
    const next = !allLocked;
    setDevices({ android: next, iphone: next, dlc: next, retailer: next });
  };
  const toggleOne = (k) => setDevices((d) => ({ ...d, [k]: !d[k] }));

  const items = [
    { key: 'android', label: 'Android phone', lockedSub: 'EMI overdue, locked', openSub: 'EMI paid, open' },
    { key: 'iphone', label: 'iPhone', lockedSub: 'EMI overdue, locked', openSub: 'EMI paid, open' },
    { key: 'dlc', label: 'Android DLC unit', lockedSub: 'EMI overdue, limited', openSub: 'EMI paid, open' },
    { key: 'retailer', label: 'Counter demo unit', lockedSub: 'EMI overdue, locked', openSub: 'EMI paid, open' },
  ];

  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-2xl space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#FF9E00]">
          Try it. Press a device to lock or unlock it.
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3.5 py-1.5 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] text-xs font-bold transition-colors"
        >
          {allLocked ? 'Unlock all' : 'Lock all'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => {
          const locked = devices[item.key];
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => toggleOne(item.key)}
              className={`rounded-2xl p-4 text-left border transition-all duration-150 ${
                locked
                  ? 'bg-[#030D2E] border-[#FF9E00] text-white'
                  : 'bg-white text-[#0A0F1C] border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    locked ? 'bg-[#FF9E00] text-[#0A0F1C]' : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {locked ? <LockKeyhole className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                </span>
                <span className="text-[10px] font-bold uppercase">
                  {locked ? 'Locked' : 'Open'}
                </span>
              </div>
              <p className="font-heading font-bold text-sm">{item.label}</p>
              <p className={`text-[11px] mt-0.5 ${locked ? 'text-[#CBD5E1]' : 'text-slate-500'}`}>
                {locked ? item.lockedSub : item.openSub}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 2. Android EMI Locker App Simulator (Customer + Action) */
export function AndroidCustomerSimulator() {
  const [customer, setCustomer] = useState('c1');
  const [action, setAction] = useState('reminder');

  const screens = {
    reminder: {
      title: 'EMI reminder',
      msg: 'Please pay your EMI to keep using your phone.',
      btn: 'Pay now',
      tone: 'blue',
    },
    pause: {
      title: 'Some apps are paused',
      msg: 'Calls and SMS still work. Pay your EMI to open all apps.',
      btn: 'Pay now',
      tone: 'amber',
    },
    lock: {
      title: 'Phone locked',
      msg: 'Pay your EMI to unlock. You can still receive calls and SMS.',
      btn: 'Emergency call',
      tone: 'amber',
    },
    paid: {
      title: 'EMI received',
      msg: 'Your phone is unlocked. Thank you.',
      btn: 'Done',
      tone: 'emerald',
    },
  };

  const cur = screens[action];

  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-2xl space-y-4">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: 'c1', label: 'Customer 1', sub: 'Due in 3d', act: 'reminder' },
          { id: 'c2', label: 'Customer 2', sub: '35d overdue', act: 'pause' },
          { id: 'c3', label: 'Customer 3', sub: '65d overdue', act: 'lock' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCustomer(c.id);
              setAction(c.act);
            }}
            className={`rounded-xl p-2 text-left border text-xs transition-all ${
              customer === c.id
                ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00] font-bold'
                : 'bg-white/5 text-white border-white/15'
            }`}
          >
            <span className="block">{c.label}</span>
            <span className="block text-[10px] opacity-80">{c.sub}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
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
            className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-all ${
              action === b.id
                ? 'bg-white text-[#0A0F1C] border-white'
                : 'bg-[#030D2E]/70 text-[#CBD5E1] border-white/15'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white text-[#0A0F1C] p-5 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
          <span>11:12 • Calls &amp; SMS stay on</span>
          <span className="text-[#0A4DA2]">Your Brand App</span>
        </div>
        <h4 className="font-heading font-extrabold text-lg">{cur.title}</h4>
        <p className="text-xs sm:text-sm text-slate-600">{cur.msg}</p>
        <div className="pt-1">
          <span className="inline-block rounded-xl bg-[#030D2E] text-white text-xs font-bold px-4 py-2">
            {cur.btn}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 3. iPhone EMI Apps Hiding Simulator */
export function IPhoneAppsSimulator() {
  const [step, setStep] = useState('before');

  const apps = [
    { name: 'Camera', icon: Camera, tier: 'basic' },
    { name: 'Photos', icon: Image, tier: 'mid' },
    { name: 'Music', icon: Music, tier: 'extra' },
    { name: 'Maps', icon: Map, tier: 'mid' },
    { name: 'Videos', icon: Video, tier: 'extra' },
    { name: 'Games', icon: Gamepad2, tier: 'extra' },
    { name: 'Shopping', icon: ShoppingBag, tier: 'extra' },
    { name: 'Mail', icon: Mail, tier: 'mid' },
    { name: 'Notes', icon: StickyNote, tier: 'mid' },
    { name: 'Phone', icon: Phone, tier: 'basic' },
    { name: 'Messages', icon: MessageSquare, tier: 'basic' },
    { name: 'Settings', icon: Settings, tier: 'basic' },
  ];

  const copy = {
    before: { label: 'Before 30 days', desc: 'EMI due in 3 days — every app is open.' },
    mid: { label: '30 to 60 days', desc: 'Some apps are hidden — calls and messages stay open.' },
    full: { label: 'After 60 days', desc: 'Only basic apps are open — calls, SMS & SOS stay active.' },
    paid: { label: 'After payment', desc: 'EMI received — every app is open again.' },
  };

  const isVisible = (tier) => {
    if (step === 'before' || step === 'paid') return true;
    if (step === 'mid') return tier !== 'extra';
    return tier === 'basic';
  };

  return (
    <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 shadow-2xl space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {Object.entries(copy).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => setStep(k)}
            className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-all ${
              step === k
                ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
                : 'bg-white/5 text-white border-white/15'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[#030D2E] p-4 border border-white/15 space-y-4">
        <p className="text-xs font-semibold text-[#FF9E00]">{copy[step].desc}</p>
        <div className="grid grid-cols-4 gap-2.5">
          {apps.map((app) => {
            const Icon = app.icon;
            const visible = isVisible(app.tier);
            return (
              <div
                key={app.name}
                className={`rounded-xl p-2 text-center border transition-all duration-200 ${
                  visible
                    ? 'bg-white/10 border-white/20 opacity-100 scale-100'
                    : 'bg-white/5 border-white/5 opacity-25 scale-95'
                }`}
              >
                <Icon className="w-4 h-4 mx-auto text-white" />
                <span className="block text-[10px] text-[#CBD5E1] mt-1 truncate">{app.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
