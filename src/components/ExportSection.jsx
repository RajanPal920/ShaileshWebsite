import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  exportCountries,
  exportRegions,
} from '../data/exportCountries';
import CountryFlag from './CountryFlag';
import exportBgImg from '../assets/images/export-bg.jpg';

export default function ExportSection({ onOpenQuote }) {
  const [selectedRegion, setSelectedRegion] = useState('All Markets');
  const prefersReducedMotion = useReducedMotion();

  const visibleCountries =
    selectedRegion === 'All Markets'
      ? exportCountries
      : exportCountries.filter((c) => c.region === selectedRegion);

  const getRegionCount = (region) =>
    region === 'All Markets'
      ? exportCountries.length
      : exportCountries.filter((c) => c.region === region).length;

  return (
    <section
      id="export"
      className="py-20 lg:py-28 bg-[#123D70] text-white relative overflow-hidden"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 620"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          {[124, 248, 372, 496].map((y) => (
            <line
              key={`h-${y}`}
              x1="0"
              y1={y}
              x2="1200"
              y2={y}
              stroke="#2C629F"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}
          {[150, 300, 450, 600, 750, 900, 1050].map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="620"
              stroke="#2C629F"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}
        </svg>
      </div>

      {/* Background Logistics Image */}
      <img
        src={exportBgImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/15">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DCE5F0] font-semibold">
                International Reach • {exportCountries.length} Global Markets
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-black uppercase tracking-[-0.025em] text-white leading-[1.05]">
              Connecting Copper Solutions to <span className="text-[#D51F2A]">Global Markets</span>
            </h2>
            <p className="mt-3 text-base text-[#C7D4E5] max-w-2xl leading-relaxed">
              Structured export showcase spanning 5 continents from our manufacturing facility in Ahmedabad, India.
            </p>
          </div>
        </div>

        {/* Regional Filter Bar */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-4"
          role="tablist"
          aria-label="Filter export markets by region"
        >
          <div className="flex flex-wrap items-center gap-2">
            {exportRegions.map((region) => {
              const isSelected = selectedRegion === region;
              const count = getRegionCount(region);
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRegion(region)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors ${isSelected
                    ? 'bg-[#D51F2A] border-[#D51F2A] text-white'
                    : 'bg-[#0B284D] border-[#23548E] text-[#DCE5F0] hover:border-white hover:text-white'
                    }`}
                >
                  <span>{region}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[#123D70] text-[#B6C7DC]'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#C7D4E5]">
            Showing {visibleCountries.length} of {exportCountries.length} markets
          </span>
        </div>

        {/* Country Cards Grid */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {visibleCountries.map((market, idx) => (
            <motion.div
              key={market.id}
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: prefersReducedMotion ? 0.08 : 0.3,
                delay: prefersReducedMotion ? 0 : Math.min(idx * 0.02, 0.35),
                ease: [0.22, 1, 0.36, 1],
              }}
              title={market.country}
              className="group bg-[#0B284D] border border-[#23548E] hover:border-[#D51F2A] hover:bg-[#0E315E] px-4 py-4 rounded-2xl transition-colors duration-200 flex items-center gap-4 shadow-sm hover:shadow-md"
            >
              {/* Bada Flag */}
              <div className="shrink-0 scale-125 origin-left">
                <CountryFlag code={market.code} country={market.country} />
              </div>

              {/* Sirf Country Name — Bold */}
              <h3 className="text-base sm:text-lg font-bold text-white truncate group-hover:text-[#FFD6D9] transition-colors">
                {market.country}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Bottom Export Inquiry Prompt */}
        <div className="mt-10 pt-8 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-[#DCE5F0]">
            <MapPin
              className="w-4 h-4 text-[#D51F2A] shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <span>
              Origin Dispatch:{' '}
              <strong className="text-white">
                Rakhial, Ahmedabad — Gujarat, India
              </strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote({ source: 'Global Export Inquiry' })}
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-[#D51F2A] hover:bg-[#B51822] px-5 py-2.5 rounded-lg transition-colors self-start md:self-auto"
          >
            <span>Request Export Quote</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}