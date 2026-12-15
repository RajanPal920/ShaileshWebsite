import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/company';
import { products } from '../data/products';

const ROUTE_MAP = {
  '#home': '/',
  '#about': '/about',
  '#products': '/products',
  '#product': '/products',
  '#industries': '/products',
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
              className="inline-block bg-white px-4 py-3 rounded-sm"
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

            <p className="mt-5 text-sm sm:text-base font-semibold text-[#DCE5F0] leading-relaxed max-w-sm">
              {companyInfo.shortSummary}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 border border-white/20 bg-[#0B284D] px-3 py-1.5 rounded-sm">
              <ShieldCheck className="w-4 h-4 text-[#D51F2A]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-wider uppercase text-white">
                {companyInfo.certificationClaim}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D51F2A] font-extrabold">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {companyInfo.navigation.map((link) => {
                const to = resolveRoute(link);
                return (
                  <li key={link.label}>
                    <Link
                      to={to}
                      className="text-sm sm:text-[15px] font-semibold text-[#DCE5F0] hover:text-white inline-flex items-center gap-1.5 transition-colors"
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
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D51F2A] font-extrabold">
              Our Products
            </h3>
            <ul className="mt-5 space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-left text-sm sm:text-[15px] font-semibold text-[#DCE5F0] hover:text-white inline-flex items-center gap-2 transition-colors"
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
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D51F2A] font-extrabold">
              Contact Information
            </h3>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#D51F2A] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic text-xs sm:text-sm font-semibold text-[#DCE5F0] leading-relaxed">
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
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider border border-white/25 hover:border-[#D51F2A] bg-[#0B284D] px-3.5 py-2 rounded-sm text-white transition-colors"
                >
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#D51F2A]"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#B6C7DC]">
          <p className="font-semibold text-center md:text-left">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('Privacy Policy')}
              className="font-semibold uppercase tracking-wider hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal?.('Terms of Service')}
              className="font-semibold uppercase tracking-wider hover:text-white transition-colors"
            >
              Terms
            </button>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              |
            </span>
            <a
              href="https://sunmargindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold uppercase tracking-wider text-[#B6C7DC] hover:text-[#D51F2A] transition-colors"
            >
              SEO &amp; Design by SunMargIndia
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}