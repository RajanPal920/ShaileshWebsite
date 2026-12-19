import React, { useState, useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, MapPin, Phone, ShieldCheck, ChevronDown } from 'lucide-react';
import aboutFacilityImg from '../assets/images/about-facility.jpg';
import { companyInfo } from '../data/company';

export default function AboutSection({ onOpenQuote }) {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const imageContainerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F5F6F8] border-y border-[#DCE2EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetrical Photographic Composition */}
          <motion.div
            ref={imageContainerRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative border border-[#DCE2EB] bg-[#0B284D] overflow-hidden rounded-2xl shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img
                  src={aboutFacilityImg}
                  alt="Quality inspector measuring copper tubes at Shailesh Copper Industries manufacturing floor"
                  loading="lazy"
                  style={prefersReducedMotion ? undefined : { y: parallaxY, scale: 1.06 }}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Clean Architectural Footer Plate */}
              <div className="bg-[#123D70] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t-2 border-[#D51F2A]">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D51F2A] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.12em] uppercase">
                    {companyInfo.certificationClaim}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#DCE5F0]">
                  RAKHIAL, AHMEDABAD
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Narrative & Verified Company Details */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                About {companyInfo.name}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-black uppercase tracking-[-0.025em] text-[#123D70] leading-[1.05]">
              Excellence in <span className="text-[#D51F2A]">Copper Manufacturing</span>
            </h2>

            <p className="mt-5 text-base sm:text-[17px] text-[#172536] leading-relaxed font-medium">
              {companyInfo.name} is dedicated to supplying dependable, precision-engineered copper solutions tailored to modern industrial operations.
            </p>

            <p className="mt-4 text-[15px] sm:text-base text-[#4A5B70] leading-relaxed">
              Operating from our facility in Rakhial, Ahmedabad, we prioritize disciplined quality control, dimensional consistency, and responsive customer coordination—delivering copper materials prepared for demanding electrical, thermal, construction, and engineering applications.
            </p>

            {/* Expandable Company Details on Read More */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.05 : 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 pt-5 border-t border-[#DCE2EB] space-y-4">
                    <p className="text-sm sm:text-[15px] text-[#4A5B70] leading-relaxed">
                      As represented in our company identity as an{' '}
                      <strong className="text-[#123D70] font-semibold">
                        ISO 9001:2015 Certified Company
                      </strong>
                      , our focus remains centered on reliable material standards, attentive specification support, and consistent dispatch readiness for industrial partners.
                    </p>

                    <div className="bg-white border border-[#DCE2EB] p-4 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          className="w-4 h-4 text-[#D51F2A] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#123D70] font-semibold">
                            Facility Address
                          </p>
                          <p className="mt-1 text-xs text-[#4A5B70] leading-relaxed">
                            {companyInfo.address.full}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Phone
                          className="w-4 h-4 text-[#D51F2A] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#123D70] font-semibold">
                            Direct Desk
                          </p>
                          <a
                            href={companyInfo.contact.phoneHref}
                            className="mt-1 inline-block text-sm font-mono font-semibold text-[#172536] hover:text-[#D51F2A] transition-colors"
                          >
                            {companyInfo.contact.phoneDisplay}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2.5 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm sm:text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-colors"
              >
                <span>{expanded ? 'Show Less' : 'Read More'}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D51F2A] transition-transform duration-200 ${expanded ? 'rotate-180' : ''
                    }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote({ source: 'About Section' })}
                className="inline-flex items-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm sm:text-[15px] font-semibold px-6 py-3.5 rounded-lg transition-colors"
              >
                <span>Connect With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}