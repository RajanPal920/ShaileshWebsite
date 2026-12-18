import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/company';
import { products } from '../data/products';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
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

const ROUTE_MAP = {
  '#home': '/',
  '#about': '/about',
  '#products': '/products',
  '#certificates': '/certificates',
  '#contact': '/contact',
};

const resolveRoute = (item) => {
  if (item.route) return item.route;
  if (item.href && ROUTE_MAP[item.href]) return ROUTE_MAP[item.href];
  return '/';
};

export default function Footer({ onOpenLegalModal }) {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <footer className="bg-[#123D70] text-white border-t-4 border-[#D51F2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Official Company Logo & Summary */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block bg-white px-4 py-3 rounded-2xl shadow-sm"
              aria-label="Shailesh Copper Industries — Home"
            >
              <img
                src={companyInfo.logo.src}
                alt={companyInfo.logo.alt}
                width={companyInfo.logo.width}
                height={companyInfo.logo.height}
                className="w-[210px] sm:w-[235px] lg:w-[265px] xl:w-[285px] h-auto object-contain select-none"
                loading="lazy"
              />
            </Link>

            <p className="mt-5 text-sm sm:text-base font-bold text-white leading-relaxed max-w-sm">
              {companyInfo.shortSummary}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 border border-white/20 bg-[#0B284D] px-3.5 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-[#D51F2A]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-white">
                {companyInfo.certificationClaim}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white font-black pb-2 border-b-2 border-[#D51F2A] inline-block">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {companyInfo.navigation.map((link) => {
                const to = resolveRoute(link);
                return (
                  <li key={link.label}>
                    <Link
                      to={to}
                      className="text-sm sm:text-[15px] font-bold text-white hover:text-[#FFD6D9] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div className="lg:col-span-3">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white font-black pb-2 border-b-2 border-[#D51F2A] inline-block">
              Our Products
            </h3>
            <ul className="mt-5 space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-left text-sm sm:text-[15px] font-bold text-white hover:text-[#FFD6D9] inline-flex items-center gap-2 transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 bg-[#D51F2A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white font-black pb-2 border-b-2 border-[#D51F2A] inline-block">
              Contact Information
            </h3>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#D51F2A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic text-xs sm:text-sm font-medium text-white leading-relaxed">
                  {companyInfo.address.line1}
                  <br />
                  {companyInfo.address.line2}
                  <br />
                  {companyInfo.address.line3}
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-[#D51F2A] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={companyInfo.contact.phoneHref}
                  className="text-sm sm:text-[15px] font-extrabold text-white hover:text-[#FFD6D9] transition-colors"
                >
                  {companyInfo.contact.phoneDisplay}
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={companyInfo.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider border border-white/30 hover:border-[#25D366] bg-[#0B284D] hover:bg-[#25D366] px-4 py-2.5 rounded-xl text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:text-white shrink-0" />
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-white/80"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Bar */}
      <div className="bg-[#0B284D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white">
          <p className="font-bold text-center md:text-left">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('Privacy Policy')}
              className="font-bold uppercase tracking-wider text-white hover:text-[#FFD6D9] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('Terms of Service')}
              className="font-bold uppercase tracking-wider text-white hover:text-[#FFD6D9] transition-colors"
            >
              Terms
            </button>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              |
            </span>
            <a
              href="https://sunmargindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold uppercase tracking-wider text-white hover:text-[#D51F2A] transition-colors"
            >
              SEO &amp; Design by SunMargIndia
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}