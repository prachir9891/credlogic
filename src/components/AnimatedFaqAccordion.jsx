import React, { useState } from 'react';

function AnimatedPadlock({ open }) {
  return (
    <svg
      viewBox="0 0 32 36"
      className="w-[24px] h-[28px] shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M9 17v-6a7 7 0 0 1 14 0v6"
        fill="none"
        stroke={open ? '#FF9E00' : '#8FA6DC'}
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{
          transformOrigin: '23px 17px',
          transform: open ? 'translateY(-3px) rotate(24deg)' : 'translateY(0px) rotate(0deg)',
          transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), stroke 200ms ease',
        }}
      />
      <rect
        x="4"
        y="16"
        width="24"
        height="18"
        rx="5"
        fill={open ? '#FF9E00' : '#8FA6DC'}
        style={{ transition: 'fill 200ms ease' }}
      />
      <path
        d="M16 21.5a2.5 2.5 0 0 1 1.2 4.7l.8 3.8h-4l.8-3.8a2.5 2.5 0 0 1 1.2-4.7Z"
        fill="#04103A"
      />
    </svg>
  );
}

export function AnimatedFaqAccordion({ items, dark = true, defaultOpenIndex = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  return (
    <div
      className={`divide-y border-y ${
        dark ? 'divide-[#82AAFF]/30 border-[#82AAFF]/30' : 'divide-slate-200 border-slate-200'
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="group w-full py-5 px-1 text-left flex items-center justify-between gap-5 focus:outline-none"
            >
              <h3
                className={`font-heading font-semibold text-lg sm:text-[21px] leading-snug transition-colors duration-150 ${
                  isOpen
                    ? 'text-[#FF9E00]'
                    : dark
                    ? 'text-white group-hover:text-[#FF9E00]'
                    : 'text-[#04103A] group-hover:text-[#0A4DA2]'
                }`}
              >
                {item.q}
              </h3>
              <AnimatedPadlock open={isOpen} />
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-5 pr-8 pl-1 text-sm sm:text-base leading-relaxed ${
                    dark ? 'text-[#C9D8FA]' : 'text-slate-600'
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
