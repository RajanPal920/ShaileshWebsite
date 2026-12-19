import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { industries } from '../data/industries';

export default function IndustriesSection({ onSelectIndustry }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="industries"
      className="py-20 lg:py-28 bg-[#F5F6F8] border-t border-[#DCE2EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DCE2EB]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                Sectors & Applications
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-black uppercase tracking-[-0.025em] text-[#123D70] leading-[1.05]">
              Powering Industries with <span className="text-[#D51F2A]">Quality Copper Solutions</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-[15px] text-[#4A5B70] leading-relaxed">
            Precision copper materials engineered to perform reliably across heavy process, energy, mobility, and infrastructure sectors.
          </p>
        </div>

        {/* 6 Industry Photographic Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {industries.map((industry, idx) => (
            <motion.article
              key={industry.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white border border-[#DCE2EB] hover:border-[#123D70] rounded-2xl overflow-hidden flex flex-col transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              {/* Industry Photography */}
              <div className="relative aspect-[16/10] bg-[#0B284D] overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#123D70] text-white font-mono text-xs font-semibold px-2.5 py-1 tracking-wider rounded-md">
                  {industry.code}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#123D70] tracking-tight">
                    {industry.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5B70] leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE2EB] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectIndustry(industry)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#123D70] group-hover:text-[#D51F2A] transition-colors"
                  >
                    <span>Discuss Requirements</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#D51F2A] transition-transform duration-300 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}