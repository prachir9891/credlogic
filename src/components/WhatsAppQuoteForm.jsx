import React, { useState } from 'react';
import { MessageCircle, Send, CheckCircle2, Lock, Unlock } from 'lucide-react';
import { BRAND } from '../data/credlogicData';

const BUSINESS_TYPES = [
  'Mobile or electronics shop',
  'Distributor',
  'NBFC or finance company',
  'Rental or leasing business',
  'Other',
];

const BUDGET_RANGES = [
  '₹5 to 10 lakh',
  '₹10 to 20 lakh',
  '₹20 to 50 lakh',
  '₹50 lakh to 1 crore',
];

export function WhatsAppQuoteForm({ defaultMessage = 'Hi, I want an EMI locker app.' }) {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    businessType: '',
    businessName: '',
    budget: '',
    message: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState('');

  const requiredFields = [
    form.fullName,
    form.mobile,
    form.email,
    form.city,
    form.businessType,
    form.businessName,
    form.budget,
  ];
  const filledCount = requiredFields.filter((v) => v.trim().length > 0).length;
  const remainingCount = 7 - filledCount;
  const isComplete = remainingCount === 0;

  const buildWhatsAppUrl = () => {
    const lines = [
      defaultMessage,
      `Name: ${form.fullName}`,
      `Mobile: ${form.mobile}`,
      `Email: ${form.email}`,
      `City: ${form.city}`,
      `Business Type: ${form.businessType}`,
      `Business Name: ${form.businessName}`,
      `Budget: ${form.budget}`,
    ];
    if (form.message.trim()) {
      lines.push(`Notes: ${form.message.trim()}`);
    }
    return `https://wa.me/91${BRAND.phone}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isComplete) return;
    const url = buildWhatsAppUrl();
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-3xl bg-[#030D2E] text-white p-6 sm:p-10 shadow-2xl border border-[#0A4DA2]/40">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
        <div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
            Tell us about your app
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] mt-1">
            Fill in your details to open the lock. We will reply with the right features and a quote.
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-colors ${
            isComplete
              ? 'bg-emerald-500 text-white'
              : 'bg-[#FF9E00]/20 text-[#FF9E00] border border-[#FF9E00]/40'
          }`}
        >
          {isComplete ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          <span>{isComplete ? 'Ready to Send!' : `${remainingCount} details left`}</span>
        </div>
      </div>

      {submittedUrl ? (
        <div className="py-10 text-center space-y-4">
          <span className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </span>
          <h3 className="font-heading font-extrabold text-2xl text-white">
            Your message is ready in WhatsApp
          </h3>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-md mx-auto">
            Press send in WhatsApp to share your project brief with us. If WhatsApp did not open automatically, use the button below.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedUrl('')}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3 transition-colors"
            >
              Edit details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                Full name *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                Mobile number *
              </label>
              <input
                type="tel"
                required
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="10-digit WhatsApp number"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                Email *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                City *
              </label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="e.g. New Delhi"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                Business type *
              </label>
              <select
                required
                value={form.businessType}
                onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                className="w-full rounded-xl bg-[#061A4D] border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF9E00]"
              >
                <option value="">Select business type</option>
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
                Business name *
              </label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="Your company or store name"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-2">
              Your budget *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BUDGET_RANGES.map((b) => {
                const active = form.budget === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setForm({ ...form, budget: b })}
                    className={`rounded-xl px-3 py-2.5 text-xs font-bold border transition-all ${
                      active
                        ? 'bg-[#FF9E00] text-[#0A0F1C] border-[#FF9E00]'
                        : 'bg-white/5 text-white border-white/20 hover:bg-white/10'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
              Message (optional)
            </label>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share device models, monthly volume, or custom features..."
              className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FF9E00]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#CBD5E1]/80">
              Submit opens WhatsApp with these details. Press send there to share them with us.
            </p>
            <button
              type="submit"
              disabled={!isComplete}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] disabled:opacity-50 disabled:cursor-not-allowed text-[#0A0F1C] font-bold text-sm px-7 py-3.5 shadow-lg transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Submit</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
