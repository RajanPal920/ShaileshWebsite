import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { products, productsCatalogMeta } from '../data/products';

// 7-card asymmetric editorial grid layout:
// Row 1: 7 + 5
// Row 2: 5 + 7
// Row 3: 7 + 5
// Row 4: 12 (full-width horizontal feature card)
const editorialSpans = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-12',
];

export default function ProductsSection({ onSelectProduct }) {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DCE2EB]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                Industrial Portfolio
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem] font-black uppercase tracking-[-0.025em] text-[#123D70] leading-[1.05]">
              Our Products
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4A5B70] leading-relaxed">
              Reliable Copper Solutions Engineered for Industrial Excellence.
            </p>
          </div>

          {productsCatalogMeta.isProvisionalCatalog && (
            <div className="max-w-md bg-[#F5F6F8] border border-[#DCE2EB] px-4 py-3 rounded-sm flex items-start gap-3">
              <Info
                className="w-4 h-4 text-[#D51F2A] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#123D70]">
                  {productsCatalogMeta.provisionalLabel}
                </p>
                <p className="mt-1 text-xs text-[#4A5B70] leading-relaxed">
                  {productsCatalogMeta.provisionalNotice}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {products.map((product, index) => {
            const spanClass = editorialSpans[index] || 'lg:col-span-6';
            const isFullWidth = spanClass === 'lg:col-span-12';
            const isNavyAccent = index === 0 || index === 3 || index === 4;

            return (
              <motion.article
                key={product.id}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${spanClass} group flex ${isFullWidth ? 'flex-col lg:flex-row' : 'flex-col'
                  } border border-[#DCE2EB] hover:border-[#123D70] bg-white transition-colors duration-300 rounded-sm overflow-hidden`}
              >
                {/* Photographic Showcase */}
                <div
                  className={`relative bg-[#0B284D] overflow-hidden ${isFullWidth
                    ? 'h-64 sm:h-72 lg:h-auto lg:w-[46%] shrink-0'
                    : 'h-64 sm:h-72 lg:h-[310px] w-full'
                    }`}
                >
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Corner Index & Status Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#123D70] text-white tracking-wider">
                      {product.code}
                    </span>
                    <span className="font-mono text-[11px] font-medium px-2.5 py-1 bg-white text-[#172536] border border-[#DCE2EB]">
                      {product.status}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div
                  className={`flex-1 flex flex-col justify-between transition-colors ${isFullWidth ? 'p-6 sm:p-8 lg:p-10' : 'p-6 sm:p-7'
                    } ${isNavyAccent
                      ? 'bg-[#123D70] text-white'
                      : 'bg-[#F5F6F8] text-[#172536]'
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] ${isNavyAccent ? 'text-[#E2E8F0]' : 'text-[#D51F2A]'
                          }`}
                      >
                        {product.shortTag}
                      </span>
                    </div>

                    <h3
                      className={`font-bold tracking-tight ${isFullWidth
                        ? 'text-2xl sm:text-3xl'
                        : 'text-xl sm:text-2xl'
                        } ${isNavyAccent ? 'text-white' : 'text-[#123D70]'}`}
                    >
                      {product.name}
                    </h3>

                    <p
                      className={`mt-2.5 leading-relaxed ${isFullWidth
                        ? 'text-base sm:text-[17px] max-w-2xl'
                        : 'text-sm sm:text-[15px]'
                        } ${isNavyAccent ? 'text-[#DCE5F0]' : 'text-[#4A5B70]'
                        }`}
                    >
                      {product.description}
                    </p>

                    {/* Application Tags */}
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${isFullWidth ? 'mt-5' : ''
                        }`}
                    >
                      {product.applications.map((app) => (
                        <span
                          key={app}
                          className={`text-[11px] font-medium px-2.5 py-1 rounded-sm border ${isNavyAccent
                            ? 'border-white/25 text-white/90 bg-[#0B284D]/50'
                            : 'border-[#DCE2EB] text-[#172536] bg-white'
                            }`}
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Action Footer */}
                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between ${isFullWidth ? 'lg:mt-8' : ''
                      } ${isNavyAccent ? 'border-white/20' : 'border-[#DCE2EB]'}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${isNavyAccent
                        ? 'text-white hover:text-[#FFD6D9]'
                        : 'text-[#123D70] hover:text-[#D51F2A]'
                        }`}
                    >
                      <span>Explore Product</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#D51F2A] transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Explore All Products CTA */}
        <div className="mt-14 flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="group inline-flex items-center gap-2.5 bg-[#123D70] hover:bg-[#D51F2A] text-white text-sm sm:text-base font-bold px-7 py-3.5 rounded-sm transition-colors duration-300 shadow-sm"
          >
            <span>Explore All Products</span>
            <ArrowUpRight
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

        </div>
      </div>
    </section>
  );
}