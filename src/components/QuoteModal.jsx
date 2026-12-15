import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import { products } from '../data/products';

export default function QuoteModal({ isOpen, context, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [requirements, setRequirements] = useState('');

  useEffect(() => {
    if (context?.productName) {
      setSelectedProduct(context.productName);
    } else if (context?.industryName) {
      setSelectedProduct('');
      setRequirements(
        `Inquiry regarding copper requirements for the ${context.industryName} sector.`
      );
    } else {
      setSelectedProduct('');
      setRequirements('');
    }
  }, [context]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const lines = [
      `Hello Shailesh Copper Industries,`,
      name ? `Name: ${name}` : null,
      company ? `Company: ${company}` : null,
      phone ? `Phone: ${phone}` : null,
      selectedProduct ? `Product Category: ${selectedProduct}` : null,
      requirements ? `Requirements: ${requirements}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    window.open(`${companyInfo.contact.whatsappHref}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B284D]/75"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.24 }}
            className="relative z-10 w-full max-w-lg bg-white border border-[#DCE2EB] rounded-sm overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#123D70] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#D51F2A]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DCE5F0]">
                  {context?.source || 'Direct Specification Inquiry'}
                </p>
                <h2 id="quote-modal-title" className="text-lg font-bold tracking-tight mt-0.5">
                  Request a Copper Quote
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote inquiry dialog"
                className="w-8 h-8 inline-flex items-center justify-center border border-white/25 hover:border-white rounded-sm text-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmitWhatsApp} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold text-[#172536] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE2EB] focus:border-[#123D70] rounded-sm outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-semibold text-[#172536] mb-1.5"
                  >
                    Company Name
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE2EB] focus:border-[#123D70] rounded-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-[#172536] mb-1.5"
                  >
                    Contact Phone *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE2EB] focus:border-[#123D70] rounded-sm outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-product"
                    className="block text-xs font-semibold text-[#172536] mb-1.5"
                  >
                    Product Category
                  </label>
                  <select
                    id="quote-product"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE2EB] focus:border-[#123D70] bg-white rounded-sm outline-none"
                  >
                    <option value="">Select category (optional)</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-requirements"
                  className="block text-xs font-semibold text-[#172536] mb-1.5"
                >
                  Dimensions, Grade & Quantity Requirements
                </label>
                <textarea
                  id="quote-requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share outer diameter, thickness, length, or project specification..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#DCE2EB] focus:border-[#123D70] rounded-sm outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-semibold py-3 px-5 rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Inquiry via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={companyInfo.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-semibold py-3 px-4 rounded-sm transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Directly</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
