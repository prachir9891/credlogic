import React from 'react';

const VISUAL_STEPS = [
  {
    number: '01',
    title: 'Assign Digital Keys',
    desc: 'Transfer keys to stores in seconds.',
    image: '/images/blog/android-dlc-keys.jpg',
  },
  {
    number: '02',
    title: '2-Min QR Setup',
    desc: 'Enroll phone with customer consent.',
    image: '/images/android/qr-enrollment.jpg',
  },
  {
    number: '03',
    title: 'Auto EMI Alerts',
    desc: 'Send pre-due reminders automatically.',
    image: '/images/blog/emi-reminders.jpg',
  },
  {
    number: '04',
    title: 'Verify & Unlock',
    desc: 'Restore access right after payment.',
    image: '/images/blog/featured-platform.jpg',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-14 sm:py-20 band-gradient text-white relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-[#FF9E00] border border-white/15">
            4-Step Process
          </span>
          <h2 className="mt-3 font-heading font-extrabold text-3xl sm:text-4xl text-white">
            How CredLogic Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VISUAL_STEPS.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl bg-white/[0.08] backdrop-blur-xs border border-white/15 overflow-hidden hover:-translate-y-0.5 hover:bg-white/[0.12] hover:border-[#FF9E00]/70 hover:shadow-2xl transition-all duration-200"
            >
              <div className="relative overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-[#FF9E00] text-[#0A0F1C] font-heading font-extrabold text-sm flex items-center justify-center shadow-lg">
                  {step.number}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 text-xs text-[#CBD5E1]/75 max-w-3xl">
          Note: Device enrollment requires explicit borrower disclosure at purchase. Emergency SOS calling always remains active.
        </p>
      </div>
    </section>
  );
}
