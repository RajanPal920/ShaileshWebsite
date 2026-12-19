import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowUpRight,
    Phone,
    ShieldCheck,
    Award,
    FileText,
    Download,
    Eye,
    CheckCircle2,
    X,
} from 'lucide-react';
import { certificates, certificatesMeta } from '../data/certificates';
import { companyInfo } from '../data/company';

export default function Certificates() {
    const [activeCert, setActiveCert] = useState(null);
    const prefersReducedMotion = useReducedMotion();

    return (
        <main className="bg-white text-[#172536]">
            {/* ── HERO / PAGE BANNER (Full Width) ───────────────────── */}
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

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-37">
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
                            Certificates
                        </span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.025em] leading-[1.05] text-white max-w-4xl">
                        {certificatesMeta.title.split(' ').slice(0, -1).join(' ')}{' '}
                        <span className="text-sky-400">
                            {certificatesMeta.title.split(' ').slice(-1)[0]}
                        </span>
                    </h1>

                    <p className="mt-5 text-lg sm:text-xl md:text-2xl font-bold text-white max-w-3xl leading-[1.45]">
                        {certificatesMeta.subtitle}
                    </p>
                </div>
            </section>

            {/* ── TRUST STRIP ───────────────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-b border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left ">
                        {[
                            { icon: ShieldCheck, label: 'ISO 9001:2015 Certified' },
                            { icon: Award, label: 'Audited Quality Systems' },
                            { icon: FileText, label: 'Complete Documentation Support' },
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

            {/* ── CERTIFICATES GRID ─────────────────────────────────── */}
            <section className="py-14 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl mb-10">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D51F2A] font-semibold">
                                Compliance Portfolio
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-[#123D70] leading-[1.1]">
                            Our <span className="text-[#D51F2A]">Certifications</span>
                        </h2>
                        <p className="mt-3 text-base text-[#4A5B70] leading-relaxed">
                            View or download each certificate below. For additional
                            documentation or batch-specific test reports, please contact our
                            team.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
                        {certificates.map((cert, idx) => (
                            <motion.article
                                key={cert.id}
                                initial={
                                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: prefersReducedMotion ? 0.08 : 0.35,
                                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.06, 0.3),
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group border border-[#DCE2EB] hover:border-[#123D70] bg-white rounded-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-sm hover:shadow-md"
                            >
                                {/* Document Preview Header */}
                                <div className="relative bg-[#F5F6F8] border-b border-[#DCE2EB] px-6 py-5 flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-3.5">
                                        <div className="w-11 h-11 flex items-center justify-center bg-[#123D70] rounded-xl shrink-0">
                                            <FileText className="w-5 h-5 text-white" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#D51F2A] font-semibold">
                                                {cert.code}
                                            </span>
                                            <h3 className="text-lg font-bold text-[#123D70] leading-snug">
                                                {cert.title}
                                            </h3>
                                            <p className="text-xs text-[#4A5B70] mt-0.5">
                                                {cert.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 bg-white border border-[#DCE2EB] text-[#123D70] rounded-md shrink-0">
                                        <CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                                        {cert.status}
                                    </span>
                                </div>

                                {/* Body */}
                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div>
                                        <p className="text-sm text-[#4A5B70] leading-relaxed">
                                            {cert.description}
                                        </p>

                                        {/* Scope tags */}
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {cert.scope.map((s) => (
                                                <span
                                                    key={s}
                                                    className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#DCE2EB] text-[#172536] bg-[#F5F6F8]"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Meta */}
                                        <div className="mt-4 pt-3 border-t border-[#DCE2EB] grid grid-cols-2 gap-3 text-xs">
                                            <div>
                                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7A8BA0]">
                                                    Issuer
                                                </span>
                                                <span className="text-[#172536] font-medium">
                                                    {cert.issuer}
                                                </span>
                                            </div>
                                            <div>
                                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7A8BA0]">
                                                    Validity
                                                </span>
                                                <span className="text-[#172536] font-medium">
                                                    {cert.validity}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="mt-6 pt-4 border-t border-[#DCE2EB] flex flex-wrap items-center gap-3">
                                        <a
                                            href={cert.fileUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors"
                                        >
                                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                                            <span>View PDF</span>
                                        </a>

                                        <a
                                            href={cert.fileUrl}
                                            download
                                            className="inline-flex items-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors"
                                        >
                                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                            <span>Download</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => setActiveCert(cert)}
                                            className="ml-auto text-xs font-bold text-[#D51F2A] hover:text-[#123D70] transition-colors"
                                        >
                                            Details →
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── DOCUMENTATION NOTE ────────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-y border-[#DCE2EB] py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <ShieldCheck
                            className="w-6 h-6 text-[#D51F2A] shrink-0 mt-1"
                            aria-hidden="true"
                        />
                        <div>
                            <h3 className="text-base font-bold text-[#123D70]">
                                Need a specific certificate or batch test report?
                            </h3>
                            <p className="mt-1 text-sm text-[#4A5B70] max-w-2xl">
                                Share your product requirement, quantity, or export destination —
                                our team will provide the relevant compliance documents and
                                material test certificates.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-colors shrink-0 shadow-sm"
                    >
                        <span>Request Documentation</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </div>
            </section>

            {/* ── BOTTOM CTA ────────────────────────────────────────── */}
            <section className="bg-[#0B284D] text-white py-14 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] leading-[1.1]">
                            Discuss Your <span className='text-red-600'>Compliance Requirements</span>
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#C7D4E5] max-w-2xl">
                            Our team is ready to assist with certification details and export
                            documentation.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-colors shadow-sm"
                        >
                            <span>Contact Us</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                            href={companyInfo.contact.phoneHref}
                            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-colors"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            <span>{companyInfo.contact.phoneDisplay}</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* ── DETAILS MODAL ─────────────────────────────────────── */}
            {activeCert && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="cert-modal-title"
                >
                    <div
                        onClick={() => setActiveCert(null)}
                        className="fixed inset-0 bg-[#0B284D]/75"
                        aria-hidden="true"
                    />
                    <div className="relative z-10 max-w-lg w-full bg-white border border-[#DCE2EB] rounded-2xl overflow-hidden shadow-2xl">
                        <div className="bg-[#123D70] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#D51F2A]">
                            <div>
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#DCE5F0]">
                                    {activeCert.code}
                                </span>
                                <h2 id="cert-modal-title" className="text-lg font-bold">
                                    {activeCert.title}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActiveCert(null)}
                                aria-label="Close details"
                                className="w-8 h-8 inline-flex items-center justify-center border border-white/25 hover:border-white rounded-lg"
                            >
                                <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            <p className="text-sm text-[#4A5B70] leading-relaxed">
                                {activeCert.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#DCE2EB]">
                                <div>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7A8BA0]">
                                        Issuer
                                    </span>
                                    <span className="text-sm font-semibold text-[#123D70]">
                                        {activeCert.issuer}
                                    </span>
                                </div>
                                <div>
                                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7A8BA0]">
                                        Validity
                                    </span>
                                    <span className="text-sm font-semibold text-[#123D70]">
                                        {activeCert.validity}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#DCE2EB]">
                                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#7A8BA0] mb-2">
                                    Scope
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {activeCert.scope.map((s) => (
                                        <span
                                            key={s}
                                            className="text-xs font-medium px-2.5 py-1 rounded-md border border-[#DCE2EB] text-[#172536] bg-[#F5F6F8]"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-[#DCE2EB] flex gap-3">
                                <a
                                    href={activeCert.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#123D70] hover:bg-[#0B284D] text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                                >
                                    <Eye className="w-4 h-4" />
                                    <span>View PDF</span>
                                </a>
                                <a
                                    href={activeCert.fileUrl}
                                    download
                                    className="flex-1 inline-flex items-center justify-center gap-2 border border-[#123D70] text-[#123D70] hover:bg-[#123D70] hover:text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>Download</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}