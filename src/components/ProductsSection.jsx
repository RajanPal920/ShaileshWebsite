import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { products, productsCatalogMeta } from '../data/products';

const editorialSpans = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-12',
];

export default function ProductsSection() {
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate(`/products/${product.slug}`);
  };

  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DCE2EB]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
              <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#D51F2A]">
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
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {products.map((product, index) => {
            const spanClass = editorialSpans[index] || 'lg:col-span-6';
            const isFullWidth = spanClass === 'lg:col-span-12';
            const isNavyAccent = index === 0 || index === 3 || index === 4;

            return (
              <motion.article
                key={product.slug}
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
                onClick={() => handleProductClick(product)}
                className={`${spanClass} group flex ${isFullWidth ? 'flex-col lg:flex-row' : 'flex-col'
                  } border border-[#DCE2EB] hover:border-[#123D70] bg-white transition-colors duration-300 rounded-sm overflow-hidden cursor-pointer`}
              >
                {/* Image */}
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
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="font-extrabold text-xs px-2.5 py-1 bg-[#123D70] text-white tracking-wider">
                      {product.code}
                    </span>
                    <span className="font-extrabold text-[11px] px-2.5 py-1 bg-white text-[#172536] border border-[#DCE2EB]">
                      {product.status}
                    </span>
                  </div>
                </div>

                {/* Body */}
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
                        className={`font-extrabold text-[11px] uppercase tracking-[0.14em] ${isNavyAccent ? 'text-[#E2E8F0]' : 'text-[#D51F2A]'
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
                      {product.shortDescription || product.description}
                    </p>

                    {/* Application Tags */}
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${isFullWidth ? 'mt-5' : ''
                        }`}
                    >
                      {product.applications.slice(0, 3).map((app) => (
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

                  {/* Action Footer */}
                  <div
                    className={`mt-6 pt-4 border-t flex items-center justify-between ${isFullWidth ? 'lg:mt-8' : ''
                      } ${isNavyAccent ? 'border-white/20' : 'border-[#DCE2EB]'}`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProductClick(product);
                      }}
                      className={`inline-flex items-center gap-2 text-sm font-extrabold transition-colors ${isNavyAccent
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
            className="group inline-flex items-center gap-2.5 bg-[#123D70] hover:bg-[#D51F2A] text-white text-sm sm:text-base font-extrabold px-7 py-3.5 rounded-sm transition-colors duration-300 shadow-sm"
          >
            <span>Explore All Products</span>
            <ArrowUpRight
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
          <p className="mt-3 font-extrabold text-[11px] uppercase tracking-[0.16em] text-[#7A8BA0]">
            {products.length} Product Categories • Full Catalogue
          </p>
        </div>
      </div>
    </section>
  );
}