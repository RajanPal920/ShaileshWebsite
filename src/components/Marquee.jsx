import React from 'react';

const marqueeItems = [
  'PRECISION ENGINEERING',
  'PREMIUM COPPER PRODUCTS',
  'QUALITY ASSURANCE',
  'INDUSTRIAL EXCELLENCE',
  'GLOBAL SUPPLY',
  'ISO 9001:2015 CERTIFIED',
];

function MarqueeSequence({ ariaHidden = false, className = '' }) {
  return (
    <div
      className={`flex items-center shrink-0 marquee-sequence ${className}`}
      aria-hidden={ariaHidden || undefined}
    >
      {marqueeItems.map((label, idx) => (
        <div key={`${label}-${idx}`} className="flex items-center shrink-0">
          <span className="px-7 sm:px-10 text-sm sm:text-base font-extrabold tracking-[0.18em] text-white uppercase whitespace-nowrap">
            {label}
          </span>
          <span
            className="w-2.5 h-2.5 bg-[#D51F2A] rotate-45 shrink-0"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      aria-label="Core manufacturing pillars"
      className="w-full bg-[#123D70] border-y border-[#1E4F8A] py-5 sm:py-6 marquee-container overflow-hidden select-none"
    >
      <div className="marquee-track">
        <MarqueeSequence />
        <MarqueeSequence ariaHidden className="marquee-duplicate" />
      </div>
    </section>
  );
}