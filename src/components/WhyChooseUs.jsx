import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Crosshair,
  Award,
  Handshake,
  Factory,
  Truck,
} from 'lucide-react';

const pillars = [
  {
    code: '01',
    title: 'Quality-Focused Manufacturing',
    description:
      'Disciplined production practices prioritizing material integrity, clean surface finish, and dependable performance across every batch.',
    icon: ShieldCheck,
    featured: true,
  },
  {
    code: '02',
    title: 'Precision Engineering',
    description:
      'Consistent dimensional control across outer diameters, wall gauges, flatness, and section profiles for exact industrial fit.',
    icon: Crosshair,
    featured: false,
  },
  {
    code: '03',
    title: 'Reliable Product Standards',
    description:
      'Structured quality procedures aligned with our ISO 9001:2015 certified commitment to traceable, dependable copper output.',
    icon: Award,
    featured: false,
  },
  {
    code: '04',
    title: 'Customer-Centric Approach',
    description:
      'Responsive order coordination, clear specification communication, and tailored fulfillment support centered on buyer timelines.',
    icon: Handshake,
    featured: false,
  },
  {
    code: '05',
    title: 'Industrial Applications',
    description:
      'Versatile copper forms suited for electrical distribution, HVAC thermal exchange, mechanical fabrication, and heavy industry.',
    icon: Factory,
    featured: true,
  },
  {
    code: '06',
    title: 'Reliable Supply Support',
    description:
      'Protected industrial packaging and organized dispatch scheduling from our Ahmedabad unit to keep project supply chains steady.',
    icon: Truck,
    featured: false,
  },
];

export default function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
              Manufacturing Advantage
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-black uppercase tracking-[-0.025em] text-[#123D70] leading-[1.05]">
            Why Choose Shailesh Copper Industries?
          </h2>
        </div>

        {/* Balanced Architectural 6-Card Grid with Alternating Visual Emphasis */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            const isNavy = item.featured;

            return (
              <motion.div
                key={item.code}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group p-7 sm:p-8 rounded-sm border transition-colors duration-300 flex flex-col justify-between ${
                  isNavy
                    ? 'bg-[#123D70] border-[#123D70] text-white'
                    : 'bg-[#F5F6F8] border-[#DCE2EB] hover:border-[#123D70] text-[#172536]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className={`w-11 h-11 rounded-sm flex items-center justify-center border ${
                        isNavy
                          ? 'bg-[#0B284D] border-white/20 text-[#D51F2A]'
                          : 'bg-white border-[#DCE2EB] text-[#D51F2A] group-hover:border-[#D51F2A] transition-colors'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold tracking-widest ${
                        isNavy ? 'text-[#D51F2A]' : 'text-[#123D70]'
                      }`}
                    >
                      {item.code}
                    </span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-bold tracking-tight ${
                      isNavy ? 'text-white' : 'text-[#123D70]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${
                      isNavy ? 'text-[#DCE5F0]' : 'text-[#4A5B70]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-6 h-[2px] w-10 transition-all duration-300 group-hover:w-16 ${
                    isNavy ? 'bg-[#D51F2A]' : 'bg-[#123D70] group-hover:bg-[#D51F2A]'
                  }`}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
