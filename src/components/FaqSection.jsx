import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/credlogicData';
import { AnimatedFaqAccordion } from './AnimatedFaqAccordion';

const HOME_FAQS = [
  {
    q: 'What is an EMI locker app?',
    a: 'It is an app that helps you control a device sold on EMI. It can send payment reminders, lock the device if payment stops, and unlock it after payment.',
  },
  {
    q: 'Which devices does CredLogic support?',
    a: 'Android phones, iPhones, Android TVs and electric scooters. We also offer Google DLC keys for supported Android phones.',
  },
  {
    q: 'What happens if a customer misses an EMI?',
    a: 'First, you send a reminder. If the payment still does not come, you can lock the device as your EMI agreement and the law allow. The customer sees a message about the payment.',
  },
  {
    q: 'How is the device unlocked after payment?',
    a: 'You unlock it as soon as you receive the payment. After the last EMI, you release the device fully.',
  },
  {
    q: 'Is it legal to lock a phone for a missed EMI in India?',
    a: 'For banks and NBFCs, applicable RBI guidelines require clear loan-agreement disclosure, borrower notice, preservation of incoming calls, SMS and emergency SOS, and strict overdue stages. Take legal advice before enforcement if you are not a bank or NBFC.',
  },
  {
    q: 'Do I need the customer’s permission?',
    a: 'Yes. Explain the lock before the sale and take written consent in the EMI agreement.',
  },
  {
    q: 'Can I get the app with my own name and logo?',
    a: 'Yes. We build custom EMI locker apps with your name, your logo and the features your business needs.',
  },
  {
    q: 'What is the difference between Android keys and Google DLC keys?',
    a: 'Android keys work through our own Android app. Google DLC keys work through Google’s Device Lock Controller, and only on phones that support it.',
  },
  {
    q: 'How do I start?',
    a: 'Contact us and tell us which devices you sell. We will show you the right keys for your business.',
  },
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="bg-[#04103A] text-white py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <h2 id="faq-h" className="font-heading font-extrabold text-3xl sm:text-5xl text-white leading-tight">
            EMI locker FAQs
          </h2>
          <p className="text-base sm:text-lg text-[#C9D8FA] max-w-sm">
            Simple answers before you buy keys or build your own app.
          </p>

          <div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-[9px] bg-gradient-to-b from-[#FFC04D] to-[#F98A1C] hover:from-[#FFCB69] hover:to-[#FF962B] text-[#1C0D00] font-bold text-base h-12 px-6 shadow-[inset_0_1px_#FFE3AE,inset_0_-1px_#B9540A,0_8px_22px_-8px_rgba(249,138,28,0.75)] transition-all active:translate-y-px"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#1C0D00" />
                <path
                  d="M12 5.5a3.2 3.2 0 0 1 1.7 5.9l1 6.1H9.3l1-6.1A3.2 3.2 0 0 1 12 5.5Z"
                  fill="#FFB02E"
                />
              </svg>
              <span>Contact Us</span>
            </Link>
          </div>

          <div className="pt-1 flex flex-wrap gap-3">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A1F63] hover:bg-[#0D5BE8] border border-white/15 text-white font-bold text-sm px-5 py-2.5 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FFB02E]" />
              <span>Call us</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#168A4B] hover:bg-[#199E56] text-white font-bold text-sm px-5 py-2.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp us</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatedFaqAccordion items={HOME_FAQS} dark defaultOpenIndex={0} />
        </div>
      </div>
    </section>
  );
}
