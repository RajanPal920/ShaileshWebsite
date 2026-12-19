import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import ctaCopperImg from '../assets/images/cta-copper.jpg';
import { companyInfo } from '../data/company';

export default function CTASection({ onOpenQuote }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#0B284D] text-white grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#123D70] shadow-sm"
        >
          {/* Left Conversion Copy & Actions */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DCE5F0]">
                Direct Inquiry & Supply Desk
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-black uppercase tracking-[-0.025em] leading-[1.05] text-white">
              Looking for Reliable <span className="text-[#D51F2A]">Copper Solutions?</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#DCE5F0] leading-relaxed max-w-xl">
              Connect with {companyInfo.name} for your industrial copper requirements.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote({ source: 'CTA Inquiry Banner' })}
                className="inline-flex items-center gap-2.5 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm sm:text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={companyInfo.contact.phoneHref}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-[#F5F6F8] text-[#123D70] text-sm sm:text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D51F2A]" aria-hidden="true" />
                <span>Call Us Now</span>
              </a>
            </div>

            <p className="mt-6 font-mono text-xs text-[#B6C7DC]">
              Direct Mobile: {companyInfo.contact.phoneDisplay} • Rakhial, Ahmedabad - 380023
            </p>
          </div>

          {/* Right Industrial Copper Visual */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#123D70] overflow-hidden">
            <img
              src={ctaCopperImg}
              alt="Precision rolled bright copper pipes and rods inside industrial mill"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}