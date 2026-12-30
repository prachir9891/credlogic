import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BRAND, SERVICES } from '../data/credlogicData';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <section className="hero-gradient text-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF9E00] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Custom Services</span>
          </Link>

          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
            {service.badge}
          </span>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            {service.shortDesc}
          </p>

          <div className="pt-2 flex flex-wrap gap-3.5">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3.5 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BRAND.phone}</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm px-6 py-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FF9E00]" />
              <span>WhatsApp Team</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0A0F1C] mb-6">
              What Is Included
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF9E00] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-[#0A0F1C] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading font-bold text-xl text-[#0A0F1C]">
                Need a tailored deployment scope?
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Share your monthly volume and custom branding requirements with our team.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#030D2E] hover:bg-[#0A4DA2] text-white font-bold text-sm px-6 py-3 shrink-0 transition-colors"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4 text-[#FF9E00]" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
