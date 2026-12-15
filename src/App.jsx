import React, { useState } from 'react';
import { MotionConfig, AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { X } from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import QuoteModal from './components/QuoteModal';
import { companyInfo } from './data/company';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';

export default function App() {
  const [quoteModalState, setQuoteModalState] = useState({
    isOpen: false,
    context: null,
  });
  const [legalModalTitle, setLegalModalTitle] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const openQuoteModal = (context = {}) => {
    setQuoteModalState({ isOpen: true, context });
  };

  const closeQuoteModal = () => {
    setQuoteModalState({ isOpen: false, context: null });
  };

  const handleSelectProduct = (product) => {
    openQuoteModal({
      source: `Product Inquiry — ${product.code}`,
      productName: product.name,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white text-[#172536]">
          {/* Single Global Navbar — har page par */}
          <Navbar />

          {/* Page Content */}
          <main className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    onOpenQuote={openQuoteModal}
                    onSelectProduct={handleSelectProduct}
                  />
                }
              />
              <Route path="/about" element={<About onOpenQuote={openQuoteModal} />} />
              <Route
                path="/products"
                element={
                  <Products
                    onOpenQuote={openQuoteModal}
                    onSelectProduct={handleSelectProduct}
                  />
                }
              />
              <Route
                path="/products/:slug"
                element={
                  <ProductDetail
                    onOpenQuote={openQuoteModal}
                    onSelectProduct={handleSelectProduct}
                  />
                }
              />
              <Route
                path="/certificates"
                element={<Certificates onOpenQuote={openQuoteModal} />}
              />
              <Route
                path="/contact"
                element={<Contact onOpenQuote={openQuoteModal} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Single Global Footer — har page par */}
          <Footer
            onSelectProduct={handleSelectProduct}
            onOpenLegalModal={(title) => setLegalModalTitle(title)}
            onOpenQuote={openQuoteModal}
          />

          {/* Global Floating Actions (WhatsApp, Call, etc.) */}
          <FloatingActions />

          {/* Global Quote Modal */}
          <QuoteModal
            isOpen={quoteModalState.isOpen}
            context={quoteModalState.context}
            onClose={closeQuoteModal}
          />

          {/* Global Legal Modal */}
          <AnimatePresence>
            {legalModalTitle && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="legal-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setLegalModalTitle(null)}
                  className="fixed inset-0 bg-[#0B284D]/75"
                  aria-hidden="true"
                />
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                  }
                  className="relative z-10 max-w-md w-full bg-white border border-[#DCE2EB] rounded-sm overflow-hidden"
                >
                  <div className="bg-[#123D70] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#D51F2A]">
                    <h2 id="legal-modal-title" className="text-base font-bold">
                      {legalModalTitle}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setLegalModalTitle(null)}
                      aria-label="Close legal notice"
                      className="w-8 h-8 inline-flex items-center justify-center border border-white/25 hover:border-white rounded-sm"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="p-6 text-sm text-[#4A5B70] leading-relaxed space-y-3">
                    <p>
                      This {legalModalTitle} placeholder is reserved for the
                      dedicated legal documentation page in the subsequent phase
                      of the {companyInfo.name} website.
                    </p>
                    <p>
                      For immediate compliance or business inquiries, please
                      contact us directly at{' '}
                      <a
                        href={companyInfo.contact.phoneHref}
                        className="font-mono font-semibold text-[#123D70] hover:text-[#D51F2A]"
                      >
                        {companyInfo.contact.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}