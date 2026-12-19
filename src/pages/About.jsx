import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    Factory,
    Globe2,
    ShieldCheck,
    Target,
    Eye,
    Award,
    Wrench,
    Phone,
    PackageCheck,
} from 'lucide-react';
import { companyInfo } from '../data/company';

/* ── Count-up hook ─────────────────────────────────────────── */
function useCountUp(target, { duration = 1600, start = 0, decimals = 0 } = {}) {
    const [value, setValue] = useState(start);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });

    useEffect(() => {
        if (!inView) return;

        let rafId;
        let startTime;

        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

        const tick = (now) => {
            if (!startTime) startTime = now;
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = easeOutCubic(progress);
            const current = start + (target - start) * eased;
            setValue(Number(current.toFixed(decimals)));
            if (progress < 1) rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [inView, target, duration, start, decimals]);

    return { ref, value };
}

/* ── Single stat item ──────────────────────────────────────── */
function StatItem({ stat }) {
    const match = String(stat.value).match(/^(\d+(?:\.\d+)?)(.*)$/);
    const isNumeric = Boolean(match);

    if (!isNumeric) {
        return (
            <div className="text-center">
                <div className="font-display text-3xl sm:text-4xl font-black text-[#123D70] tracking-tight">
                    {stat.value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B70]">
                    {stat.label}
                </div>
            </div>
        );
    }

    const targetNum = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = (match[1].split('.')[1] || '').length;

    const { ref, value } = useCountUp(targetNum, {
        duration: 1600,
        decimals,
    });

    return (
        <div ref={ref} className="text-center">
            <div className="font-display text-3xl sm:text-4xl font-black text-[#123D70] tracking-tight tabular-nums">
                {value.toFixed(decimals)}
                {suffix}
            </div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A5B70]">
                {stat.label}
            </div>
        </div>
    );
}

/* ── Main component ────────────────────────────────────────── */
export default function About() {
    const stats = [
        { value: '30+', label: 'Global Markets' },
        { value: '5', label: 'Continents Served' },
        { value: 'ISO 9001', label: 'Quality Certified' },
        { value: '100%', label: 'QC Inspected' },
    ];

    const values = [
        {
            icon: Target,
            title: 'Our Mission',
            desc: 'Deliver precision-engineered copper products that meet international standards and support critical industrial infrastructure worldwide.',
        },
        {
            icon: Eye,
            title: 'Our Vision',
            desc: 'To be a trusted global partner for copper solutions — recognized for quality, consistency, and responsive service.',
        },
        {
            icon: Award,
            title: 'Our Values',
            desc: 'Quality first, customer focus, transparent communication, and continuous improvement across every process.',
        },
    ];

    const capabilities = [
        'Precision-drawn seamless copper pipes & tubes',
        'Cold-rolled sheets, plates, strips, and coils',
        'Medical-grade degreased pipes & fittings',
        'Custom busbars, profiles, and OEM components',
        'Strict dimensional, surface, and purity inspection',
        'Export-ready packaging with full documentation',
    ];

    const whyChoose = [
        {
            icon: Factory,
            title: 'In-House Manufacturing',
            desc: 'Complete production control at our Rakhial, Ahmedabad facility.',
        },
        {
            icon: ShieldCheck,
            title: 'ISO 9001:2015 Certified',
            desc: 'Audited quality management systems and documented processes.',
        },
        {
            icon: Globe2,
            title: 'Global Export Reach',
            desc: 'Serving HVAC, medical, and industrial customers across 30+ markets.',
        },
        {
            icon: PackageCheck,
            title: 'Reliable Delivery',
            desc: 'Export-grade packaging, documentation, and on-time dispatch.',
        },
    ];

    return (
        <main className="bg-white">
            {/* ── HERO / PAGE BANNER (taller) ─────────────────────────── */}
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
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DCE5F0] font-semibold">
                            About Us
                        </span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.025em] leading-[1.05] max-w-4xl">
                        <span className="text-white">Precision Copper</span>{' '}
                        <span className="text-sky-400">Manufacturing Since Day One</span>
                    </h1>

                    <p className="mt-5 text-lg sm:text-xl md:text-2xl font-bold text-white max-w-3xl leading-[1.45]">
                        Based in Rakhial, Ahmedabad — Gujarat, India, we manufacture and export
                        high-quality copper solutions to global markets.
                    </p>
                </div>
            </section>

            {/* ── STATS STRIP (COUNT-UP) ─────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-b border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat) => (
                            <StatItem key={stat.label} stat={stat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHO WE ARE ─────────────────────────────────────────── */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                                Company Overview
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-[#123D70] leading-[1.1]">
                            Who <span className="text-[#D51F2A]">We Are</span>
                        </h2>
                        <p className="mt-5 text-base text-[#4A5B70] leading-relaxed">
                            Shailesh Copper Industries is an ISO 9001:2015 certified manufacturer
                            and exporter of precision copper products — pipes, fittings, AC pipes,
                            medical-grade pipes, and medical gas pipeline systems.
                        </p>
                        <p className="mt-4 text-base text-[#4A5B70] leading-relaxed">
                            From our facility in Ahmedabad, Gujarat, we serve HVAC, refrigeration,
                            medical gas infrastructure, power distribution, and industrial
                            fabrication customers across 30+ global markets.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <Link
                                to="/products"
                                className="inline-flex items-center justify-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm font-bold px-6 py-3.5 rounded-lg transition-colors"
                            >
                                <span>Explore Products</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-bold px-6 py-3.5 rounded-lg transition-colors"
                            >
                                <span>Contact Us</span>
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <ul className="space-y-4">
                            {[
                                {
                                    icon: Factory,
                                    label: 'In-house Manufacturing',
                                    desc: 'Ahmedabad, Gujarat, India',
                                },
                                {
                                    icon: ShieldCheck,
                                    label: 'ISO 9001:2015 Certified',
                                    desc: 'Audited quality systems',
                                },
                                {
                                    icon: Globe2,
                                    label: 'Global Export Reach',
                                    desc: '5 continents • 30+ markets',
                                },
                                {
                                    icon: CheckCircle2,
                                    label: 'Strict Quality Control',
                                    desc: 'Dimensional & purity checks',
                                },
                            ].map(({ icon: Icon, label, desc }) => (
                                <li
                                    key={label}
                                    className="flex items-start gap-4 p-4 border border-[#DCE2EB] rounded-xl bg-[#F5F6F8] shadow-sm"
                                >
                                    <Icon
                                        className="w-5 h-5 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <p className="text-sm font-bold text-[#123D70]">{label}</p>
                                        <p className="text-xs text-[#4A5B70] mt-0.5">{desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── MISSION / VISION / VALUES ─────────────────────────── */}
            <section className="bg-[#F5F6F8] border-y border-[#DCE2EB] py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                                What Drives Us
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-[#123D70] leading-[1.1]">
                            Mission, Vision & <span className="text-[#D51F2A]">Values</span>
                        </h2>
                    </div>

                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map(({ icon: Icon, title, desc }) => (
                            <div
                                key={title}
                                className="bg-white border border-[#DCE2EB] rounded-2xl p-7 hover:border-[#123D70] transition-colors shadow-sm hover:shadow-md"
                            >
                                <div className="w-11 h-11 flex items-center justify-center bg-[#123D70] rounded-lg">
                                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                                </div>
                                <h3 className="mt-5 text-lg font-bold text-[#123D70]">{title}</h3>
                                <p className="mt-2.5 text-sm text-[#4A5B70] leading-relaxed">
                                    {desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MANUFACTURING CAPABILITIES ────────────────────────── */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                                Manufacturing
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-[#123D70] leading-[1.1]">
                            Built for <span className="text-[#D51F2A]">Industrial Precision</span>
                        </h2>
                        <p className="mt-5 text-base text-[#4A5B70] leading-relaxed">
                            Our production lines are engineered for dimensional accuracy, surface
                            cleanliness, and consistent material properties — from raw copper to
                            finished, export-ready products.
                        </p>

                        <div className="mt-6 flex items-center gap-3 p-4 border border-[#DCE2EB] rounded-xl bg-[#F5F6F8] shadow-sm">
                            <Wrench className="w-5 h-5 text-[#D51F2A] shrink-0" aria-hidden="true" />
                            <div>
                                <p className="text-sm font-bold text-[#123D70]">
                                    In-house Tooling & Finishing
                                </p>
                                <p className="text-xs text-[#4A5B70] mt-0.5">
                                    Custom dimensions and profiles supported
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {capabilities.map((cap) => (
                                <li
                                    key={cap}
                                    className="flex items-start gap-3 p-4 border border-[#DCE2EB] rounded-xl bg-white shadow-sm"
                                >
                                    <CheckCircle2
                                        className="w-4 h-4 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <span className="text-sm text-[#172536] leading-relaxed">
                                        {cap}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
            <section className="bg-[#123D70] text-white py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#DCE5F0] font-semibold">
                                Why Partner With Us
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-white leading-[1.1]">
                            Reliable Copper, <span className="text-[#D51F2A]">Delivered Right</span>
                        </h2>
                    </div>

                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {whyChoose.map(({ icon: Icon, title, desc }) => (
                            <div
                                key={title}
                                className="bg-[#0B284D] border border-white/15 rounded-2xl p-6 shadow-sm"
                            >
                                <Icon className="w-6 h-6 text-[#D51F2A]" aria-hidden="true" />
                                <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                                <p className="mt-2 text-sm text-[#C7D4E5] leading-relaxed">
                                    {desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── BOTTOM CTA ─────────────────────────────────────────── */}
            <section className="bg-[#0B284D] text-white py-14 lg:py-16 border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] leading-[1.1]">
                            Ready to Discuss Your <span className='text-red-600'>Copper Requirements?</span>
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#C7D4E5] max-w-2xl">
                            Share your specifications, quantities, or drawings — our team will
                            respond with a tailored quotation.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-bold px-6 py-3.5 rounded-lg transition-colors"
                        >
                            <span>Request a Quote</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                            href={companyInfo.contact.phoneHref}
                            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white text-sm font-bold px-6 py-3.5 rounded-lg transition-colors"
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