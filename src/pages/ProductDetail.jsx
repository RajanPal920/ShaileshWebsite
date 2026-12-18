import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Phone,
    CheckCircle2,
    Package,
    ShieldCheck,
    Truck,
} from 'lucide-react';
import { products } from '../data/products';
import { companyInfo } from '../data/company';

export default function ProductDetail({ onOpenQuote }) {
    const { slug } = useParams();
    const navigate = useNavigate();

    // ✅ Match by slug (primary), id (fallback)
    const product =
        products.find((p) => p.slug === slug) ||
        products.find((p) => p.id === slug);

    if (!product) {
        return (
            <main className="min-h-screen bg-white flex items-center justify-center px-4">
                <div className="text-center max-w-md">
                    <h1 className="font-display text-3xl font-black uppercase text-[#123D70]">
                        Product Not Found
                    </h1>
                    <p className="mt-3 text-sm text-[#4A5B70]">
                        The product you're looking for doesn't exist or may have been moved.
                    </p>
                    <Link
                        to="/products"
                        className="mt-6 inline-flex items-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm font-extrabold px-5 py-3 rounded-[4px] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Products
                    </Link>
                </div>
            </main>
        );
    }

    const getCategory = () => {
        const name = product.name.toLowerCase();
        if (name.includes('medical')) return 'Medical';
        if (name.includes('ac') || name.includes('airconditioner')) return 'HVAC';
        return 'Industrial';
    };

    // Related products (excluding current) — by slug
    const relatedProducts = products
        .filter((p) => p.slug !== product.slug)
        .slice(0, 3);

    const handleRequestQuote = () => {
        if (onOpenQuote) {
            onOpenQuote({
                source: `Product Detail — ${product.code}`,
                productName: product.name,
            });
        } else {
            navigate('/contact', { state: { product } });
        }
    };

    return (
        <main className="bg-white text-[#172536]">
            {/* ── BREADCRUMB BANNER ─────────────────────────────────── */}
            <section className="bg-[#123D70] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
                    <nav className="flex items-center gap-2 text-sm text-white/90 mb-6 flex-wrap font-medium">
                        <Link to="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/products" className="hover:text-white transition-colors">
                            Products
                        </Link>
                        <span>/</span>
                        <span className="text-white font-semibold">{product.name}</span>
                    </nav>

                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                        <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-white">
                            Product {product.code} • {getCategory()}
                        </span>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.025em] leading-[1.05] text-white max-w-4xl">
                        {product.name}
                    </h1>

                    {product.shortDescription && (
                        <p className="mt-4 text-lg sm:text-xl md:text-2xl font-bold text-white max-w-3xl leading-[1.45]">
                            {product.shortDescription}
                        </p>
                    )}
                </div>
            </section>

            {/* ── PRODUCT DETAIL CONTENT ────────────────────────────── */}
            <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Left: Image */}
                    <div className="lg:col-span-7">
                        <div className="relative bg-[#0B284D] rounded-2xl overflow-hidden border border-[#DCE2EB] shadow-sm">
                            <img
                                src={product.image}
                                alt={product.imageAlt}
                                className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover"
                            />
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <span className="font-extrabold text-xs px-2.5 py-1 bg-[#123D70] text-white tracking-wider rounded-md">
                                    {product.code}
                                </span>
                                <span className="font-extrabold text-[11px] px-2.5 py-1 bg-white text-[#123D70] border border-[#DCE2EB] rounded-md">
                                    {getCategory()}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="lg:col-span-5">
                        <span className="font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#D51F2A]">
                            {product.shortTag}
                        </span>
                        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#123D70] tracking-tight">
                            {product.name}
                        </h2>

                        <p className="mt-4 text-base text-[#4A5B70] leading-relaxed">
                            {product.description}
                        </p>

                        {/* Applications */}
                        <div className="mt-6">
                            <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#123D70] mb-3">
                                Key Applications
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {product.applications.map((app) => (
                                    <span
                                        key={app}
                                        className="text-xs font-medium px-3 py-1.5 rounded-sm border border-[#DCE2EB] text-[#172536] bg-[#F5F6F8]"
                                    >
                                        {app}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Features — dynamic per product */}
                        {product.features && product.features.length > 0 && (
                            <div className="mt-8">
                                <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#123D70] mb-3">
                                    Key Highlights
                                </h3>
                                <ul className="space-y-2.5">
                                    {product.features.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-2.5 text-sm text-[#4A5B70]"
                                        >
                                            <CheckCircle2
                                                className="w-4 h-4 text-[#D51F2A] shrink-0 mt-0.5"
                                                aria-hidden="true"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Specifications table */}
                        {product.specifications && product.specifications.length > 0 && (
                            <div className="mt-8">
                                <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#123D70] mb-3">
                                    Technical Specifications
                                </h3>
                                <dl className="border border-[#DCE2EB] rounded-2xl overflow-hidden divide-y divide-[#DCE2EB] shadow-sm bg-white">
                                    {product.specifications.map((spec) => (
                                        <div
                                            key={spec.label}
                                            className="flex items-center justify-between gap-4 px-5 py-3 text-sm even:bg-[#F5F6F8]"
                                        >
                                            <dt className="font-extrabold text-[#123D70] shrink-0">
                                                {spec.label}
                                            </dt>
                                            <dd className="text-[#4A5B70] text-right font-medium">{spec.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        )}

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <button
                                type="button"
                                onClick={handleRequestQuote}
                                className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-extrabold px-6 py-3.5 rounded-[4px] transition-colors"
                            >
                                <span>Request Quote</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <a
                                href={companyInfo.contact.phoneHref}
                                className="inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-extrabold px-6 py-3.5 rounded-[4px] transition-colors"
                            >
                                <Phone className="w-4 h-4" aria-hidden="true" />
                                <span>Call Now</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ───────────────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-y border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { icon: ShieldCheck, label: 'ISO 9001:2015 Certified' },
                            { icon: Package, label: 'Custom Packaging Available' },
                            { icon: Truck, label: 'Global Export Ready' },
                        ].map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="flex items-center gap-2.5 justify-center sm:justify-start"
                            >
                                <Icon
                                    className="w-4 h-4 text-[#D51F2A] shrink-0"
                                    aria-hidden="true"
                                />
                                <span className="text-sm font-extrabold text-[#123D70]">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── RELATED PRODUCTS ──────────────────────────────────── */}
            <section className="py-14 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between gap-4 mb-8">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="w-6 h-[2px] bg-[#D51F2A]" />
                                <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#D51F2A]">
                                    Explore More
                                </span>
                            </div>
                            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] text-[#123D70]">
                                Related Products
                            </h2>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate('/products')}
                            className="hidden sm:inline-flex items-center gap-2 text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                        >
                            <span>View All</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                        {relatedProducts.map((rel, idx) => {
                            const isNavyAccent = idx === 0;
                            return (
                                <article
                                    key={rel.slug}
                                    onClick={() => navigate(`/products/${rel.slug}`)}
                                    className="group flex flex-col border border-[#DCE2EB] hover:border-[#123D70] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                                >
                                    <div className="relative h-56 bg-[#0B284D] overflow-hidden">
                                        <img
                                            src={rel.image}
                                            alt={rel.imageAlt}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                                            <span className="font-extrabold text-xs px-2.5 py-1 bg-[#123D70] text-white tracking-wider rounded-md">
                                                {rel.code}
                                            </span>
                                            {rel.status && (
                                                <span className="font-extrabold text-[11px] px-2.5 py-1 bg-white text-[#172536] border border-[#DCE2EB] rounded-md">
                                                    {rel.status}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div
                                        className={`flex-1 flex flex-col justify-between p-6 transition-colors ${isNavyAccent
                                            ? 'bg-[#123D70] text-white'
                                            : 'bg-[#F5F6F8] text-[#172536]'
                                            }`}
                                    >
                                        <div>
                                            <span
                                                className={`font-extrabold text-[11px] uppercase tracking-[0.14em] ${isNavyAccent ? 'text-[#E2E8F0]' : 'text-[#D51F2A]'
                                                    }`}
                                            >
                                                {rel.shortTag}
                                            </span>
                                            <h3
                                                className={`mt-1.5 text-lg font-bold tracking-tight ${isNavyAccent ? 'text-white' : 'text-[#123D70]'
                                                    }`}
                                            >
                                                {rel.name}
                                            </h3>
                                            {rel.shortDescription && (
                                                <p
                                                    className={`mt-2 text-sm leading-relaxed line-clamp-2 ${isNavyAccent ? 'text-[#C7D4E5]' : 'text-[#4A5B70]'
                                                        }`}
                                                >
                                                    {rel.shortDescription}
                                                </p>
                                            )}
                                        </div>
                                        <Link
                                            to={`/products/${rel.slug}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className={`mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold transition-colors ${isNavyAccent
                                                ? 'text-white hover:text-[#FFD6D9]'
                                                : 'text-[#123D70] hover:text-[#D51F2A]'
                                                }`}
                                        >
                                            <span>View Details</span>
                                            <ArrowRight
                                                className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${isNavyAccent ? 'text-[#D51F2A]' : 'text-[#D51F2A]'
                                                    }`}
                                            />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>
        </main>
    );
}