import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/credlogicData';

export function LegalPage({ type }) {
  const isDisclaimer = type === 'disclaimer';

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A4DA2] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A0F1C]">
          {isDisclaimer ? 'Platform Disclaimer' : 'Privacy Policy'}
        </h1>

        {isDisclaimer ? (
          <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              <strong>Illustrative Product Simulations:</strong> All interactive device screens, EMI balances, key inventories, and fleet metrics displayed across the {BRAND.name} website represent illustrative demonstration workflows and sample states—not live customer accounts.
            </p>
            <p>
              <strong>Borrower Consent &amp; Guardrails:</strong> Smartphone enrollment requires explicit borrower acknowledgement and point-of-sale disclosure under an agreed financing contract. Emergency SOS dialer access and verified partner support information remain accessible even when a device enters authorized restriction mode.
            </p>
            <p>
              <strong>No Recovery Guarantee:</strong> {BRAND.name} provides operational MDM, reminder, and key management software. Software tools complement prudent underwriting, clear borrower terms, and compliant lending operations, and do not guarantee 100% loan recovery.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              <strong>Operational Scope Only:</strong> {BRAND.name} processes operational enrollment metadata—such as device IMEI reference, policy restriction state, digital activation key usage, and installment payment schedules—solely to support authorized financing workflows.
            </p>
            <p>
              <strong>No Personal Media Access:</strong> The {BRAND.name} platform does not access, collect, or store unrelated personal photos, private messages, call recordings, or personal consumer media from enrolled smartphones.
            </p>
            <p>
              <strong>Role-Based Accountability:</strong> Partner actions including key transfers, payment verifications, and lock/release commands are authenticated and logged with operator IDs and timestamps. For privacy inquiries, contact {BRAND.supportEmail}.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
