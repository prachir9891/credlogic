import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { BRAND } from '../data/credlogicData';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    role: 'Mobile Retailer',
    phone: '',
    monthlyVolume: '50 – 250 devices / month',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="hero-gradient text-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
            Get in Touch
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white">
            Schedule a Product Demo or Business Inquiry
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Speak with the CredLogic team about deploying EMI Management Software across your mobile stores, distribution territory, or lending operations.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-5">
              <h2 className="font-heading font-extrabold text-xl text-[#0A0F1C]">
                Direct Channels
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#FF9E00]/20 text-[#9A5B00] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-bold text-[#0A0F1C]">Phone</p>
                    <a
                      href={BRAND.phoneHref}
                      className="text-slate-700 font-semibold hover:text-[#0A4DA2]"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#0A4DA2]/10 text-[#0A4DA2] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-bold text-[#0A0F1C]">Email</p>
                    <a href={`mailto:${BRAND.email}`} className="text-slate-700 break-all hover:text-[#0A4DA2]">
                      {BRAND.email}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">Support: {BRAND.supportEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#0A4DA2]/10 text-[#0A4DA2] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-bold text-[#0A0F1C]">Business Hours</p>
                    <p className="text-slate-600">{BRAND.businessHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#0A4DA2]/10 text-[#0A4DA2] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-bold text-[#0A0F1C]">Coverage</p>
                    <p className="text-slate-600">{BRAND.location}</p>
                  </div>
                </div>
              </div>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF9E00]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Demo Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-white border border-slate-200 shadow-lg p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <span className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </span>
                  <h2 className="font-heading font-extrabold text-2xl text-[#0A0F1C]">
                    Demo Request Received
                  </h2>
                  <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                    Thank you, <strong>{form.name}</strong>. Our onboarding desk will contact{' '}
                    <strong>{form.phone}</strong> during IST business hours to schedule your live CredLogic walkthrough.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] text-[#0A0F1C] font-bold text-sm px-6 py-3"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-heading font-extrabold text-2xl text-[#0A0F1C]">
                      Send Your Requirements
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Share your role and estimated monthly device count so we can tailor your demo.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A4DA2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A4DA2]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Business / Store Name
                      </label>
                      <input
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="e.g. Metro Mobile Hub"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A4DA2]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Partner Role
                      </label>
                      <select
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0A4DA2]"
                      >
                        <option>Mobile Retailer</option>
                        <option>Distributor / Sub-Dealer</option>
                        <option>NBFC / Lending Partner</option>
                        <option>White-Label / Enterprise Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Estimated Monthly Device Volume
                    </label>
                    <select
                      value={form.monthlyVolume}
                      onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0A4DA2]"
                    >
                      <option>Under 50 devices / month</option>
                      <option>50 – 250 devices / month</option>
                      <option>250 – 1,000 devices / month</option>
                      <option>1,000+ devices / month</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Notes or Custom Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your stores, territories, or white-label / API requirements..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-[#0A4DA2]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-7 py-3.5 shadow-sm transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
