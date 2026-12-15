import React from 'react';
import { Phone } from 'lucide-react';
import { companyInfo } from '../data/company';

// Official WhatsApp brand glyph (SVG path)
function WhatsAppIcon({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.59-1.73a12.76 12.76 0 0 0 6.21 1.6h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05a12.71 12.71 0 0 0-9.05-3.62zm0 23.32h-.004a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.01 1.05 1.07-3.91-.25-.4a10.6 10.6 0 0 1-1.62-5.65c0-5.87 4.78-10.65 10.66-10.65 2.85 0 5.52 1.11 7.53 3.12a10.58 10.58 0 0 1 3.12 7.54c0 5.87-4.78 10.65-10.66 10.65zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.53-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.29.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-3">
      {/* Call Action — big icon only */}
      <a
        href={companyInfo.contact.phoneHref}
        aria-label={`Call ${companyInfo.name} at ${companyInfo.contact.phoneDisplay}`}
        title="Call Now"
        className="w-14 h-14 rounded-full bg-[#123D70] hover:bg-[#0B284D] text-white flex items-center justify-center border border-white/20 transition-all shadow-lg hover:scale-105 active:scale-95"
      >
        <Phone className="w-7 h-7 shrink-0" aria-hidden="true" strokeWidth={2.2} />
      </a>

      {/* WhatsApp Action — big icon only */}
      <a
        href={companyInfo.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with Shailesh Copper Industries on WhatsApp"
        title="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white flex items-center justify-center border border-white/20 transition-all shadow-lg hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon className="w-8 h-8 shrink-0" />
      </a>
    </div>
  );
}