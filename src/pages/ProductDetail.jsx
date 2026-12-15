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

    // Find product by id/slug
    const product = products.find((p) => p.id === slug);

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
                        className="mt-6 inline-flex items-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm font-bold px-5 py-3 rounded-[4px] transition-colors"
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

    // Related products (excluding current)
    const relatedProducts = products
        .filter((p) => p.id !== product.id)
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
                    <nav className="flex items-center gap-2 text-sm text-[#C7D4E5] mb-6">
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
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DCE5F0] font-semibold">
                            Product {product.code} • {getCategory()}
                        </span>
                    </div>

                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.025em] leading-[1.05] text-white max-w-4xl">
                        {product.name}
                    </h1>
                </div>
            </section>

            {/* ── PRODUCT DETAIL CONTENT ────────────────────────────── */}
            <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Left: Image */}
                    <div className="lg:col-span-7">
                        <div className="relative bg-[#0B284D] rounded-sm overflow-hidden border border-[#DCE2EB]">
                            <img
                                src={product.image}
                                alt={product.imageAlt}
                                className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover"
                            />
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <span className="font-mono text-xs font-semibold px-2.5 py-1 bg-[#123D70] text-white tracking-wider">
                                    {product.code}
                                </span>
                                <span className="font-mono text-[11px] font-medium px-2.5 py-1 bg-white text-[#123D70] border border-[#DCE2EB]">
                                    {getCategory()}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="lg:col-span-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D51F2A] font-semibold">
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
                            <h3 className="font-mono text-xs uppercase tracking-wider text-[#123D70] font-semibold mb-3">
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

                        {/* Key Features */}
                        <div className="mt-8">
                            <h3 className="font-mono text-xs uppercase tracking-wider text-[#123D70] font-semibold mb-3">
                                Key Highlights
                            </h3>
                            <ul className="space-y-2.5">
                                {[
                                    'ISO 9001:2015 certified manufacturing',
                                    'Tight dimensional tolerances and surface finish',
                                    'Available in custom lengths and grades',
                                    'Global export packaging and documentation',
                                ].map((item) => (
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

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <button
                                type="button"
                                onClick={handleRequestQuote}
                                className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-bold px-6 py-3.5 rounded-[4px] transition-colors"
                            >
                                <span>Request Quote</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <a
                                href={companyInfo.contact.phoneHref}
                                className="inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-bold px-6 py-3.5 rounded-[4px] transition-colors"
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
                                <span className="text-sm font-semibold text-[#123D70]">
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
                                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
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
                            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                        >
                            <span>View All</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedProducts.map((rel) => (
                            <article
                                key={rel.id}
                                className="group border border-[#DCE2EB] hover:border-[#123D70] bg-white rounded-sm overflow-hidden transition-colors"
                            >
                                <div className="relative h-48 bg-[#0B284D] overflow-hidden">
                                    <img
                                        src={rel.image}
                                        alt={rel.imageAlt}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-5">
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#D51F2A] font-semibold">
                                        {rel.shortTag}
                                    </span>
                                    <h3 className="mt-1 text-base font-bold text-[#123D70]">
                                        {rel.name}
                                    </h3>
                                    <Link
                                        to={`/products/${rel.id}`}
                                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                                    >
                                        View Details
                                        <ArrowRight className="w-3.5 h-3.5 text-[#D51F2A]" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}