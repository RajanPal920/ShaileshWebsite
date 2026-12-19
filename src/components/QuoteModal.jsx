import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, Phone } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function QuoteModal({ isOpen, context, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Quote Request — ${context?.productName || context?.source || 'General'}`
    );

    const body = encodeURIComponent(
      [
        'New Quote Request — Shailesh Copper Industries',
        '',
        `Name: ${form.name || '-'}`,
        `Phone: ${form.phone || '-'}`,
        `Email: ${form.email || '-'}`,
        `Source: ${context?.source || '-'}`,
        `Product: ${context?.productName || '-'}`,
        '',
        'Message:',
        form.message || '-',
      ].join('\n')
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=Info@shaileshcopperindustries.com&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    onClose?.();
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
            onClick={onClose}
            className="fixed inset-0 bg-[#0B284D]/75"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="relative z-10 max-w-lg w-full bg-white border border-[#DCE2EB] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="bg-[#123D70] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#D51F2A]">
              <div>
                <h2 id="quote-modal-title" className="text-base font-extrabold">
                  Get a Quote
                </h2>
                {context?.productName && (
                  <p className="text-xs text-[#DCE5F0] mt-0.5">
                    For: {context.productName}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 inline-flex items-center justify-center border border-white/25 hover:border-white rounded-lg"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="qm-name"
                    className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="qm-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                    className="w-full px-3.5 py-2.5 border border-[#DCE2EB] rounded-xl text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qm-phone"
                    className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                  >
                    Phone *
                  </label>
                  <input
                    id="qm-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-[#DCE2EB] rounded-xl text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="qm-email"
                  className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="qm-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter Your Email"
                  className="w-full px-3.5 py-2.5 border border-[#DCE2EB] rounded-xl text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="qm-message"
                  className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                >
                  Requirement / Message
                </label>
                <textarea
                  id="qm-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share dimensions, grade, quantity..."
                  className="w-full px-3.5 py-2.5 border border-[#DCE2EB] rounded-xl text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-extrabold px-5 py-3 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Quote Request</span>
                </button>
                <a
                  href={companyInfo.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-extrabold px-5 py-3 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}