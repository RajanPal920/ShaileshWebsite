import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { companyInfo } from '../data/company';
import { products } from '../data/products';
import { certificates } from '../data/certificates';

const NAV_ITEMS = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  {
    label: 'Product',
    route: '/products',
    children: [
      { label: 'All Copper Products', route: '/products' },
      ...products.map((p) => ({
        label: p.name,
        route: `/products/${p.slug}`,
      })),
    ],
  },
  {
    label: 'Certificate',
    route: '/certificates',
    children: [
      { label: 'All Certifications', route: '/certificates' },
      ...certificates.map((c) => ({
        label: c.title,
        route: '/certificates',
      })),
    ],
  },
  { label: 'Contact', route: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isRouteActive = (route) => {
    if (route === '/') return location.pathname === '/';
    return (
      location.pathname === route ||
      location.pathname.startsWith(`${route}/`)
    );
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    navigate('/contact');
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white border-b transition-colors duration-200 ${isScrolled ? 'border-[#C7D2E2]' : 'border-[#DCE2EB]'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] sm:h-[84px] lg:h-[108px] gap-3 lg:gap-6">
            {/* Logo — smaller on mobile, full size on desktop */}
            <Link
              to="/"
              className="flex items-center shrink min-w-0 py-1 focus-visible:outline-2 focus-visible:outline-[#D51F2A]"
              aria-label="Shailesh Copper Industries Home"
            >
              <img
                src={companyInfo.logo.src}
                alt={companyInfo.logo.alt}
                width={companyInfo.logo.width}
                height={companyInfo.logo.height}
                className="w-[165px] sm:w-[210px] lg:w-[265px] xl:w-[295px] h-auto object-contain select-none"
                decoding="async"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isRouteActive(item.route);
                const hasChildren = Boolean(item.children?.length);
                const isDropdownOpen = openDropdown === item.route;

                return (
                  <div
                    key={item.route}
                    className="relative"
                    onMouseEnter={() => hasChildren && setOpenDropdown(item.route)}
                    onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                  >
                    <Link
                      to={item.route}
                      onClick={() => setOpenDropdown(null)}
                      className={`relative py-2.5 text-[16px] xl:text-[17px] font-bold tracking-wide transition-colors duration-200 whitespace-nowrap inline-flex items-center gap-1 ${isActive
                          ? 'text-[#123D70]'
                          : 'text-[#123D70]/90 hover:text-[#D51F2A]'
                        }`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-[#D51F2A]' : ''
                            }`}
                          aria-hidden="true"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion ? undefined : 'nav-underline'
                          }
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#D51F2A]"
                        />
                      )}
                    </Link>

                    {hasChildren && isDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-50">
                        <div className="rounded-2xl border border-[#DCE2EB] border-t-2 border-t-[#D51F2A] bg-white shadow-xl overflow-hidden py-2">
                          {item.children.map((sub, subIdx) => (
                            <Link
                              key={`${sub.route}-${subIdx}`}
                              to={sub.route}
                              onClick={() => setOpenDropdown(null)}
                              className={`flex items-center justify-between px-4 py-2.5 text-sm font-bold transition-colors ${subIdx === 0
                                  ? 'text-[#D51F2A] bg-[#F5F6F8]/70 border-b border-[#DCE2EB] mb-1'
                                  : 'text-[#123D70] hover:bg-[#F5F6F8] hover:text-[#D51F2A]'
                                }`}
                            >
                              <span>{sub.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Actions — Get a Quote DESKTOP only, Menu button mobile only */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={handleQuoteClick}
                className="group hidden lg:inline-flex items-center gap-2.5 bg-[#D51F2A] hover:bg-[#123D70] text-white text-[15px] xl:text-[16px] font-bold tracking-wide px-5 sm:px-6 xl:px-7 py-3 xl:py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap shadow-sm"
              >
                <span>Get a Quote</span>
                <ArrowUpRight
                  className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              {/* Mobile Menu Button — visible below lg */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-[#D51F2A] hover:bg-[#B51822] border border-[#D51F2A] text-white rounded-[4px] transition-colors shrink-0 shadow-sm"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.24 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B284D]/70"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                duration: prefersReducedMotion ? 0.05 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed top-0 right-0 bottom-0 w-[min(86vw,360px)] bg-white border-l border-[#DCE2EB] flex flex-col justify-between z-50"
            >
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCE2EB]">
                  <Link to="/" onClick={() => setMobileOpen(false)}>
                    <img
                      src={companyInfo.logo.src}
                      alt={companyInfo.logo.alt}
                      width={companyInfo.logo.width}
                      height={companyInfo.logo.height}
                      className="w-[160px] h-auto object-contain"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#DCE2EB] text-[#172536] hover:border-[#D51F2A] hover:text-[#D51F2A] rounded-[4px] transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="px-5 py-6 overflow-y-auto max-h-[calc(100vh-170px)]">
                  <ul className="divide-y divide-[#DCE2EB]">
                    {NAV_ITEMS.map((item, idx) => {
                      const isActive = isRouteActive(item.route);
                      const hasChildren = Boolean(item.children?.length);
                      const isExpanded = mobileExpanded === item.route;

                      return (
                        <li key={item.route}>
                          <div className="flex items-center justify-between py-4">
                            <Link
                              to={item.route}
                              onClick={() => setMobileOpen(false)}
                              className={`flex-1 flex items-center gap-3.5 text-lg font-bold transition-colors ${isActive
                                  ? 'text-[#D51F2A]'
                                  : 'text-[#123D70] hover:text-[#D51F2A]'
                                }`}
                            >
                              <span className="font-mono text-xs text-[#D51F2A]">
                                0{idx + 1}
                              </span>
                              <span>{item.label}</span>
                            </Link>

                            {hasChildren ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileExpanded(isExpanded ? null : item.route)
                                }
                                aria-label={`Toggle ${item.label} submenu`}
                                aria-expanded={isExpanded}
                                className="p-2 text-[#123D70] hover:text-[#D51F2A] transition-colors"
                              >
                                <ChevronDown
                                  className={`w-5 h-5 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#D51F2A]' : ''
                                    }`}
                                  aria-hidden="true"
                                />
                              </button>
                            ) : (
                              <Link
                                to={item.route}
                                onClick={() => setMobileOpen(false)}
                                className="p-2 text-[#123D70]"
                                aria-hidden="true"
                                tabIndex={-1}
                              >
                                <ArrowUpRight className="w-5 h-5 opacity-75" />
                              </Link>
                            )}
                          </div>

                          {hasChildren && isExpanded && (
                            <ul className="pb-4 pl-7 space-y-2">
                              {item.children.map((sub, subIdx) => (
                                <li key={`${sub.route}-${subIdx}`}>
                                  <Link
                                    to={sub.route}
                                    onClick={() => setMobileOpen(false)}
                                    className="block py-1.5 text-sm font-bold text-[#4A5B70] hover:text-[#D51F2A] transition-colors"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="p-5 bg-[#F5F6F8] border-t border-[#DCE2EB] space-y-3">
                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#D51F2A] hover:bg-[#B51822] text-white text-base font-bold rounded-xl transition-colors"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}