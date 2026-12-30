import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, Layers, Smartphone } from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { CATALOG_SERVICES } from '../data/catalogData';

const SERVICE_ICONS = [Layers, Smartphone, Smartphone];

export function WhiteLabelSection() {
  return (
    <section
      id="services"
      aria-labelledby="svc-h"
      className="py-16 sm:py-24 bg-[#EDF3FF] text-[#04103A] border-b border-[#C5D5F5] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Short Copy + Direct Actions */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DCEAFF] text-[#0B57E3] border border-[#BFD0F2]">
              White-Label App Development
            </span>

            <h2
              id="svc-h"
              className="font-heading font-extrabold text-3xl sm:text-5xl text-[#04103A] leading-[1.03] tracking-tight"
            >
              EMI locker app development service
            </h2>

            <p className="font-heading font-semibold text-lg sm:text-xl text-[#04103A] leading-snug">
              Want your own EMI locker app? We build it with your name, your logo and the features your business needs.
            </p>

            <p className="text-base text-[#33467C] leading-relaxed">
              Our EMI locker app development service is made for mobile shops, distributors, NBFCs and finance companies. We build the customer device app and the control panel for your team—add devices, send reminders, and lock or unlock from one place.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3FBC] hover:bg-[#0D5BE8] text-white font-bold text-sm sm:text-base px-6 py-3.5 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call us</span>
              </a>

              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base px-6 py-3.5 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </div>

          {/* 3D White-Label Product Visual */}
          <div className="lg:col-span-6">
            <div className="max-w-[520px] mx-auto rounded-3xl overflow-hidden border border-[#BFD0F2] shadow-[0_24px_45px_-20px_rgba(8,30,100,0.4)] bg-[#04103A]">
              <img
                src="/images/blog/white-label-app.jpg"
                alt="3D white-label EMI locker web dashboard and custom mobile app branding"
                loading="lazy"
                className="w-full aspect-[16/9] max-h-[300px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Clickable Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATALOG_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx] || Layers;
            return (
              <Link
                key={service.slug}
                to={service.path}
                className="group rounded-2xl bg-white border border-[#BFD0F2] p-6 shadow-xs hover:-translate-y-0.5 hover:shadow-lg hover:border-[#0B57E3] transition-all duration-200 flex flex-col justify-between"
              >
                <div className="flex items-start gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#DCEAFF] text-[#0B57E3] group-hover:bg-[#FFB02E] group-hover:text-[#1C0D00] flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#04103A] group-hover:text-[#0B57E3] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#33467C]">{service.badge}</p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EDF3FF] flex items-center justify-between text-xs font-bold text-[#0B57E3]">
                  <span>View Service</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
