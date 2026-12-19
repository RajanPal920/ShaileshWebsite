import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Phone,
    ShieldCheck,
    Factory,
    Truck,
} from 'lucide-react';
import { products } from '../data/products';
import { companyInfo } from '../data/company';

export default function Products() {
    const [activeFilter, setActiveFilter] = useState('All');
    const prefersReducedMotion = useReducedMotion();
    const navigate = useNavigate();

    const getCategory = (product) => {
        const name = product.name.toLowerCase();
        if (name.includes('medical')) return 'Medical';
        if (name.includes('ac') || name.includes('airconditioner')) return 'HVAC';
        return 'Industrial';
    };

    const filters = ['All', 'Industrial', 'HVAC', 'Medical'];

    const visibleProducts =
        activeFilter === 'All'
            ? products
            : products.filter((p) => getCategory(p) === activeFilter);

    const handleViewDetails = (product) => {
        navigate(`/products/${product.slug}`);
    };

    return (
        <main className="bg-white text-[#172536]">
            {/* ── HERO SECTION (same height as About) ─────────────── */}
            <section className="bg-[#123D70] text-white relative overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none opacity-15"
                    aria-hidden="true"
                >
                    <svg
                        viewBox="0 0 1200 400"
                        className="w-full h-full object-cover"
                        preserveAspectRatio="xMidYMid slice"
                    >
                        {[100, 200, 300].map((y) => (
                            <line
                                key={`h-${y}`}
                                x1="0"
                                y1={y}
                                x2="1200"
                                y2={y}
                                stroke="#FFFFFF"
                                strokeWidth="1"
                                strokeDasharray="4 6"
                            />
                        ))}
                        {[200, 400, 600, 800, 1000].map((x) => (
                            <line
                                key={`v-${x}`}
                                x1={x}
                                y1="0"
                                x2={x}
                                y2="400"
                                stroke="#FFFFFF"
                                strokeWidth="1"
                                strokeDasharray="4 6"
                            />
                        ))}
                    </svg>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-44">
                    <div className="mb-8">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-[#C7D4E5] hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                        <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#DCE5F0]">
                            Products
                        </span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.025em] leading-[1.05] max-w-4xl">
                        <span className="text-white">Copper Product</span>{' '}
                        <span className="text-sky-400">Range</span>
                    </h1>

                    <p className="mt-5 text-lg sm:text-xl md:text-2xl font-bold text-white max-w-3xl leading-[1.45]">
                        Precision-engineered copper pipes, fittings, AC lines, and medical gas
                        pipeline systems — manufactured to international quality standards.
                    </p>
                </div>
            </section>

            {/* ── TRUST STRIP ───────────────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-b border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
                        {[
                            { icon: ShieldCheck, label: 'ISO 9001:2015 Certified' },
                            { icon: Factory, label: 'In-house Manufacturing' },
                            { icon: Truck, label: 'Global Export Ready' },
                        ].map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="flex items-center justify-center sm:justify-start gap-2.5"
                            >
                                <Icon className="w-4 h-4 text-[#D51F2A] shrink-0" aria-hidden="true" />
                                <span className="text-sm font-extrabold text-[#123D70]">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FILTER TABS ───────────────────────────────────────── */}
            <section className="pt-10 lg:pt-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE2EB]">
                        <div className="flex flex-wrap items-center gap-2">
                            {filters.map((filter) => {
                                const isActive = activeFilter === filter;
                                return (
                                    <button
                                        key={filter}
                                        type="button"
                                        onClick={() => setActiveFilter(filter)}
                                        className={`px-4 py-2 text-sm font-extrabold rounded-lg border transition-colors ${isActive
                                            ? 'bg-[#123D70] border-[#123D70] text-white'
                                            : 'bg-white border-[#DCE2EB] text-[#123D70] hover:border-[#123D70]'
                                            }`}
                                    >
                                        {filter}
                                    </button>
                                );
                            })}
                        </div>

                        <span className="font-extrabold text-xs text-[#4A5B70] uppercase tracking-wider">
                            Showing {visibleProducts.length} of {products.length} products
                        </span>
                    </div>
                </div>
            </section>

            {/* ── PRODUCT CARDS GRID ────────────────────────────────── */}
            <section className="py-10 lg:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                        {visibleProducts.map((product, idx) => (
                            <motion.article
                                key={product.slug}
                                initial={
                                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: prefersReducedMotion ? 0.08 : 0.35,
                                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                onClick={() => handleViewDetails(product)}
                                className="group flex flex-col border border-[#DCE2EB] hover:border-[#123D70] bg-white rounded-2xl overflow-hidden transition-colors duration-300 cursor-pointer shadow-sm hover:shadow-md"
                            >
                                {/* Image */}
                                <div className="relative h-56 sm:h-60 bg-[#0B284D] overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.imageAlt}
                                        loading="lazy"
                                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 flex items-center gap-2">
                                        <span className="font-extrabold text-xs px-2.5 py-1 bg-[#123D70] text-white tracking-wider rounded-md">
                                            {product.code}
                                        </span>
                                        <span className="font-extrabold text-[11px] px-2.5 py-1 bg-white text-[#123D70] border border-[#DCE2EB] rounded-md">
                                            {getCategory(product)}
                                        </span>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="flex-1 p-6 flex flex-col justify-between bg-[#F5F6F8]">
                                    <div>
                                        <span className="font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#D51F2A]">
                                            {product.shortTag}
                                        </span>
                                        <h2 className="mt-1.5 text-xl font-bold text-[#123D70] tracking-tight">
                                            {product.name}
                                        </h2>
                                        <p className="mt-2.5 text-sm text-[#4A5B70] leading-relaxed line-clamp-3">
                                            {product.shortDescription || product.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {product.applications.slice(0, 3).map((app) => (
                                                <span
                                                    key={app}
                                                    className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#DCE2EB] text-[#172536] bg-white"
                                                >
                                                    {app}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-[#DCE2EB] flex items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleViewDetails(product);
                                            }}
                                            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                                        >
                                            <span>View Details</span>
                                            <ArrowRight
                                                className="w-4 h-4 text-[#D51F2A] transition-transform duration-300 group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </button>

                                        <Link
                                            to="/contact"
                                            onClick={(e) => e.stopPropagation()}
                                            className="text-xs font-extrabold text-[#4A5B70] hover:text-[#D51F2A] transition-colors uppercase tracking-wider"
                                        >
                                            Enquire →
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── BOTTOM CTA BANNER ─────────────────────────────────── */}
            <section className="bg-[#0B284D] text-white py-14 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] leading-[1.1]">
                            Need a <span className='text-red-600'>Custom Specification?</span>
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#C7D4E5] max-w-2xl">
                            Share your drawing, grade, or dimensional requirements — our team
                            will respond with a tailored quotation.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-extrabold px-6 py-3.5 rounded-lg transition-colors"
                        >
                            <span>Request a Quote</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                            href={companyInfo.contact.phoneHref}
                            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white text-sm font-extrabold px-6 py-3.5 rounded-lg transition-colors"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            <span>{companyInfo.contact.phoneDisplay}</span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}