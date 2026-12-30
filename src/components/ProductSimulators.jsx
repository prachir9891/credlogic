import React, { useState } from 'react';
import {
  LockKeyhole,
  Unlock,
  BellRing,
  ShieldCheck,
  Phone,
  CheckCircle2,
  KeyRound,
  Send,
  Smartphone,
  Clock,
  Building2,
  Store,
  Landmark,
} from 'lucide-react';

/* 1. Remote-Control Button Panel Simulator (EMI Locker & MDM Guard) */
export function RemoteControlSimulator() {
  const [command, setCommand] = useState('restrict');

  const states = {
    notice: {
      title: 'Pre-Due Reminder Pushed',
      tone: 'blue',
      deviceBadge: 'Standard Access',
      headline: 'EMI #4 Due Tomorrow',
      body: 'Installment of ₹2,450 scheduled for 05th. Tap below to pay via UPI.',
      lockIcon: BellRing,
      audit: 'Cmd: PUSH_NOTICE • Store #104',
    },
    restrict: {
      title: 'Authorized Restriction Active',
      tone: 'amber',
      deviceBadge: 'Restricted Mode',
      headline: 'Device Locked — Payment Overdue',
      body: 'Grace window ended. Non-essential apps paused; SOS dialer & payment desk stay open.',
      lockIcon: LockKeyhole,
      audit: 'Cmd: POLICY_LOCK • Role Verified',
    },
    unlock: {
      title: 'Payment Verified • Unlocked',
      tone: 'emerald',
      deviceBadge: 'Access Restored',
      headline: 'Thank You! Payment Confirmed',
      body: 'Receipt #UTR-8914 synced. Full smartphone functionality is restored.',
      lockIcon: Unlock,
      audit: 'Cmd: POLICY_RELEASE • Instant Sync',
    },
    release: {
      title: 'Final EMI Settled • Unenrolled',
      tone: 'emerald',
      deviceBadge: 'Ownership Complete',
      headline: 'Loan Closed Successfully',
      body: 'All 9/9 EMIs verified. CredLogic MDM profile permanently removed.',
      lockIcon: ShieldCheck,
      audit: 'Cmd: FINAL_UNENROLL • Closed',
    },
  };

  const current = states[command];
  const Icon = current.lockIcon;

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-5 sm:p-6 shadow-xl border border-[#0A4DA2]/40">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#FF9E00]">
          MDM Remote Control Panel
        </span>
        <span className="text-[11px] text-[#CBD5E1] font-mono">{current.audit}</span>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-2 my-4">
        {[
          { id: 'notice', label: 'Send Reminder' },
          { id: 'restrict', label: 'Restrict Device' },
          { id: 'unlock', label: 'Verify & Unlock' },
          { id: 'release', label: 'Final Loan Release' },
        ].map((btn) => {
          const active = command === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setCommand(btn.id)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border text-left flex items-center justify-between ${
                active
                  ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
                  : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
              }`}
            >
              <span>{btn.label}</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  active ? 'bg-[#0A0F1C]' : 'bg-white/30'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Live Device Mockup */}
      <div className="rounded-2xl bg-white text-[#0A0F1C] p-4 sm:p-5 transition-all duration-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                current.tone === 'amber'
                  ? 'bg-[#FF9E00]/20 text-[#9A5B00]'
                  : current.tone === 'blue'
                  ? 'bg-[#0A4DA2]/15 text-[#0A4DA2]'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Galaxy A35 5G • IMEI ..4821
              </p>
              <p className="text-xs font-bold text-[#0A0F1C]">{current.title}</p>
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
              current.tone === 'amber'
                ? 'bg-[#FF9E00] text-[#0A0F1C]'
                : current.tone === 'blue'
                ? 'bg-[#0A4DA2] text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {current.deviceBadge}
          </span>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
          <p className="font-heading font-bold text-sm text-[#0A0F1C]">{current.headline}</p>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{current.body}</p>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1 text-[#0A4DA2]">
            <Phone className="w-3.5 h-3.5" />
            Emergency SOS Dialer Enabled
          </span>
          <span>Audit Logged</span>
        </div>
      </div>
    </div>
  );
}

/* 2. Multi-Stage Timeline Selector Simulator (Automated EMI Reminder Engine) */
export function TimelineReminderSimulator() {
  const [stageIdx, setStageIdx] = useState(0);

  const stages = [
    {
      step: '-3 Days',
      tag: 'Pre-Due Alert',
      title: 'Friendly Advance Reminder Sent',
      message:
        'Hi Aarav, your EMI #5 of ₹2,450 for Redmi Note 13 is due on the 05th. Pay early via UPI to keep your schedule on track.',
      channel: 'In-App Banner + SMS',
      response: 'Device Unrestricted',
    },
    {
      step: 'Due Day',
      tag: 'Due Today',
      title: 'Due-Day Summary Displayed',
      message:
        'Installment ₹2,450 is due today (05th). Verified store UPI & payment link ready on your home prompt.',
      channel: 'On-Screen Card + Push',
      response: 'Grace Timer Ready',
    },
    {
      step: '+4 Days',
      tag: 'Grace Elapsed',
      title: 'Overdue Notice & Policy Prompt',
      message:
        'Your installment is 4 days past the agreed date. Non-essential apps are paused until payment #CS-4091 is settled.',
      channel: 'Lock-Screen Notice',
      response: 'SOS & Pay Active',
    },
    {
      step: 'Settled',
      tag: 'Verified Paid',
      title: 'Digital Receipt & Auto-Restore',
      message:
        'Payment of ₹2,450 verified by City Telecom Point. Full access restored and next cycle updated to 05th next month.',
      channel: 'Receipt #RC-7821',
      response: 'Full Access Active',
    },
  ];

  const active = stages[stageIdx];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0A4DA2]">
          Interactive Reminder Timeline
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
          <Clock className="w-3.5 h-3.5 text-[#FF9E00]" />
          Automated Cadence
        </span>
      </div>

      {/* Stage Selector */}
      <div className="grid grid-cols-4 gap-1.5 bg-[#F8FAFC] p-1.5 rounded-2xl border border-slate-200 mb-5">
        {stages.map((st, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`py-2 px-2 rounded-xl text-center transition-all duration-200 ${
                isCurrent
                  ? 'bg-[#030D2E] text-white shadow-sm'
                  : 'text-[#0A0F1C] hover:bg-white'
              }`}
            >
              <span
                className={`block text-[10px] font-bold uppercase ${
                  isCurrent ? 'text-[#FF9E00]' : 'text-slate-500'
                }`}
              >
                {st.step}
              </span>
              <span className="block text-[11px] font-semibold truncate mt-0.5">
                {st.tag.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Preview Notification */}
      <div className="rounded-2xl band-gradient text-white p-5 space-y-3 transition-all duration-200">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF9E00] text-[#0A0F1C] text-[10px] font-bold">
            {active.tag}
          </span>
          <span className="text-[11px] text-[#CBD5E1]">{active.channel}</span>
        </div>
        <h4 className="font-heading font-bold text-base text-white">{active.title}</h4>
        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed bg-white/10 rounded-xl p-3 border border-white/10">
          {active.message}
        </p>
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-[#CBD5E1]">Borrower Status:</span>
          <span className="font-bold text-white inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9E00]" />
            {active.response}
          </span>
        </div>
      </div>
    </div>
  );
}

/* 3. Clickable Radio Action Simulator (Digital Activation Keys Wallet) */
export function KeyWalletSimulator() {
  const [selectedAction, setSelectedAction] = useState('metro');

  const actions = {
    metro: {
      label: 'Transfer +50 Keys → Metro Mobile Hub',
      walletBalance: '400 Keys',
      delta: '+50 Credited',
      storeName: 'Metro Mobile Hub • North Zone',
      storeBalance: '88 Keys Available',
      logRef: 'Transfer #KY-902 • Completed',
    },
    city: {
      label: 'Transfer +25 Keys → City Telecom Point',
      walletBalance: '425 Keys',
      delta: '+25 Credited',
      storeName: 'City Telecom Point • Central',
      storeBalance: '39 Keys (Low Alert Cleared)',
      logRef: 'Transfer #KY-903 • Completed',
    },
    consume: {
      label: 'Bind -1 Key → Checkout IMEI ..4821',
      walletBalance: '449 Keys',
      delta: '-1 Key Activated',
      storeName: 'Apex Phone Store • West Zone',
      storeBalance: '61 Keys Remaining',
      logRef: 'Activation #CS-4108 • Bound to IMEI',
    },
  };

  const current = actions[selectedAction];

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-5 sm:p-6 shadow-xl border border-[#0A4DA2]/40">
      <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-[#FF9E00]" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            Digital Key Wallet Simulator
          </span>
        </div>
        <span className="text-[11px] text-[#CBD5E1]">Base Stock: 450 Keys</span>
      </div>

      {/* Radio Controls */}
      <div className="space-y-2 my-4" role="radiogroup" aria-label="Simulate key allocation action">
        {Object.entries(actions).map(([key, item]) => {
          const checked = selectedAction === key;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => setSelectedAction(key)}
              className={`w-full rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold border transition-all duration-200 flex items-center gap-3 ${
                checked
                  ? 'bg-white text-[#0A0F1C] border-[#FF9E00]'
                  : 'bg-white/5 text-[#CBD5E1] border-white/15 hover:bg-white/10'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  checked ? 'border-[#FF9E00]' : 'border-white/40'
                }`}
              >
                {checked && <span className="w-2 h-2 rounded-full bg-[#FF9E00]" />}
              </span>
              <span className="flex-1 truncate">{item.label}</span>
              <Send className={`w-3.5 h-3.5 shrink-0 ${checked ? 'text-[#0A4DA2]' : 'opacity-40'}`} />
            </button>
          );
        })}
      </div>

      {/* Live Wallet Readout */}
      <div className="rounded-2xl bg-white text-[#0A0F1C] p-4 space-y-3 transition-all duration-200">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3">
            <p className="text-[10px] font-bold uppercase text-slate-500">Distributor Balance</p>
            <p className="font-heading font-extrabold text-xl text-[#030D2E] mt-0.5">
              {current.walletBalance}
            </p>
          </div>
          <div className="rounded-xl bg-[#FF9E00]/15 border border-[#FF9E00]/40 p-3">
            <p className="text-[10px] font-bold uppercase text-[#9A5B00]">Action Delta</p>
            <p className="font-heading font-extrabold text-base text-[#0A0F1C] mt-1">
              {current.delta}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#0A0F1C] truncate">{current.storeName}</p>
            <p className="text-[11px] text-slate-500">{current.storeBalance}</p>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-[#0A4DA2] text-white text-[10px] font-bold">
            Synced
          </span>
        </div>

        <p className="text-[11px] font-mono text-slate-500 text-right">{current.logRef}</p>
      </div>
    </div>
  );
}

/* 4. Live Role & Portfolio Switcher Simulator (Partner & NBFC Hub) */
export function RoleWorkspaceSimulator() {
  const [role, setRole] = useState('retailer');

  const views = {
    retailer: {
      label: 'Retailer Counter',
      icon: Store,
      metric1Label: 'Active Plans',
      metric1Val: '128',
      metric2Label: 'Due This Week',
      metric2Val: '19 EMIs',
      rows: [
        { name: 'Redmi Note 13 • #CS-4108', meta: 'Due Tomorrow • ₹2,450', status: 'Reminder Sent' },
        { name: 'Galaxy A35 5G • #CS-4091', meta: 'Paid via UPI • ₹2,100', status: 'Unlocked' },
      ],
    },
    distributor: {
      label: 'Distributor Hub',
      icon: Building2,
      metric1Label: 'Available Keys',
      metric1Val: '450',
      metric2Label: 'Linked Retailers',
      metric2Val: '48 Stores',
      rows: [
        { name: 'Metro Mobile Hub • North', meta: 'Balance: 88 Keys', status: 'Active' },
        { name: 'City Telecom Point • Central', meta: 'Balance: 14 Keys', status: 'Low Alert' },
      ],
    },
    nbfc: {
      label: 'NBFC Portfolio',
      icon: Landmark,
      metric1Label: 'Enrolled Fleet',
      metric1Val: '3,420',
      metric2Label: 'Verified Rate',
      metric2Val: '86%',
      rows: [
        { name: 'Policy: NBFC Tier-A Grace', meta: '14 Origination Stores', status: 'Audit Ready' },
        { name: 'Webhook Sync • LMS Queue', meta: 'Real-Time Settlement', status: 'Enabled' },
      ],
    },
  };

  const current = views[role];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xl">
      {/* Role Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-[#F8FAFC] p-1.5 rounded-2xl border border-slate-200 mb-5">
        {Object.entries(views).map(([key, item]) => {
          const TabIcon = item.icon;
          const active = role === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setRole(key)}
              className={`flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                active
                  ? 'bg-[#0A4DA2] text-white shadow-sm'
                  : 'text-[#0A0F1C] hover:bg-white'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-2xl bg-[#030D2E] text-white p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#CBD5E1]">
            {current.metric1Label}
          </p>
          <p className="font-heading font-extrabold text-2xl text-white mt-1">
            {current.metric1Val}
          </p>
        </div>
        <div className="rounded-2xl bg-[#FF9E00]/15 border border-[#FF9E00]/40 p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#9A5B00] font-bold">
            {current.metric2Label}
          </p>
          <p className="font-heading font-extrabold text-2xl text-[#0A0F1C] mt-1">
            {current.metric2Val}
          </p>
        </div>
      </div>

      {/* Live Queue Rows */}
      <div className="space-y-2">
        {current.rows.map((row) => (
          <div
            key={row.name}
            className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-3 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Smartphone className="w-4 h-4 text-[#0A4DA2] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0A0F1C] truncate">{row.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{row.meta}</p>
              </div>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-[#030D2E]">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
