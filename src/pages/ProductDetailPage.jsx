import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalogData';
import { PRODUCTS } from '../data/credlogicData';
import {
  AndroidKeysSimulator,
  IPhoneKeysSimulator,
  AndroidTvSimulator,
  EvScooterSimulator,
  GoogleDlcCard,
} from '../components/CatalogSimulators';
import {
  RemoteControlSimulator,
  TimelineReminderSimulator,
  KeyWalletSimulator,
  RoleWorkspaceSimulator,
} from '../components/ProductSimulators';
import { ClosingCtaBanner } from '../components/ClosingCtaBanner';

const SIMULATOR_MAP = {
  'android-keys': AndroidKeysSimulator,
  'iphone-keys': IPhoneKeysSimulator,
  'android-tv': AndroidTvSimulator,
  'ev-scooter': EvScooterSimulator,
  'google-dlc': GoogleDlcCard,
  'remote-control': RemoteControlSimulator,
  'timeline-selector': TimelineReminderSimulator,
  'key-allocator': KeyWalletSimulator,
  'role-switcher': RoleWorkspaceSimulator,
};

export function ProductDetailPage() {
  const { slug } = useParams();
  const product =
    CATALOG_PRODUCTS.find((p) => p.slug === slug) ||
    PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const Simulator = SIMULATOR_MAP[product.simulatorType] || AndroidKeysSimulator;

  return (
    <>
      <section className="hero-gradient text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to={`/#${product.id}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF9E00] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Products</span>
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
                {product.eyebrow}
              </span>
              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
                {product.name}
              </h1>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                {product.overview}
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF9E00] hover:bg-[#E68E00] text-[#0A0F1C] font-bold text-sm px-6 py-3.5 transition-colors"
                >
                  <span>Request Live Product Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Simulator />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0A0F1C]">
              Key Capabilities
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {product.bullets.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF9E00] mb-3" />
                  <h3 className="font-heading font-bold text-base text-[#0A0F1C]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#030D2E] text-white p-6 sm:p-8 space-y-4">
              <h2 className="font-heading font-extrabold text-xl text-white">
                Operational Specifications
              </h2>
              <div className="divide-y divide-white/10">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="py-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#FF9E00] font-bold">
                      {spec.label}
                    </p>
                    <p className="text-sm font-semibold text-white mt-1">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner />
    </>
  );
}
