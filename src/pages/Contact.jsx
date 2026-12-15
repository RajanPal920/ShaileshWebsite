import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowUpRight,
    Phone,
    MapPin,
    Clock,
    Send,
    CheckCircle2,
    User,
    Mail,
    FileText,
} from 'lucide-react';
import { companyInfo } from '../data/company';

const TARGET_EMAIL = 'info@shaileshpipefittings.com';

// Official WhatsApp brand glyph
function WhatsAppIcon({ className = 'w-5 h-5' }) {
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

const ADDRESS_LINES = [
    'Shop No. 4, Shree Rajeshwar Ind. Estate-2,',
    '1/S Janak Estate, Chakudia Mahadev Road,',
    'Rakhial, Ahmedabad — 380023, Gujarat, India',
];

// ✅ Exact Google Maps embed for SHAILESH PIPE FITTINGS
const MAP_EMBED_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.3354077876384!2d72.82226829999999!3d18.960789000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf980220c723%3A0x9cff980bb893cfd8!2sSHAILESH%20PIPE%20FITTINGS!5e0!3m2!1sen!2sin!4v1797332582828!5m2!1sen!2sin';

// Direct Google Maps link using the same place coordinates
const MAP_DIRECTIONS_URL =
    'https://www.google.com/maps/dir/?api=1&destination=SHAILESH%20PIPE%20FITTINGS%2C%20Chakudia%20Mahadev%20Road%2C%20Rakhial%2C%20Ahmedabad%2C%20Gujarat%20380023';

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        interest: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const buildEmailContent = () => {
        const subject = encodeURIComponent(
            `Website Enquiry — ${form.interest || 'General'} | ${form.name || 'Visitor'}`
        );

        const bodyLines = [
            'New Enquiry — Shailesh Copper Industries Website',
            '',
            `Name: ${form.name || '-'}`,
            `Phone: ${form.phone || '-'}`,
            `Email: ${form.email || '-'}`,
            `Product Interest: ${form.interest || '-'}`,
            '',
            'Message / Specifications:',
            form.message || '-',
            '',
            '---',
            'Sent from shailesh website contact form',
        ];

        const body = encodeURIComponent(bodyLines.join('\n'));
        return { subject, body };
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { subject, body } = buildEmailContent();

        // Gmail web compose URL (opens in new tab)
        const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            TARGET_EMAIL
        )}&su=${subject}&body=${body}`;

        window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
    };

    const mailtoHref = (() => {
        const { subject, body } = buildEmailContent();
        return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
    })();

    return (
        <main className="bg-white text-[#172536]">
            {/* ── HERO / PAGE BANNER ───────────────────────────────── */}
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

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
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
                            Contact
                        </span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black uppercase tracking-[-0.025em] leading-[1.05] text-white max-w-4xl">
                        Get in Touch
                    </h1>

                    <p className="mt-5 text-base sm:text-lg text-[#C7D4E5] max-w-2xl leading-relaxed">
                        Reach our team for export quotations, technical specifications, custom
                        dimensions, or partnership inquiries.
                    </p>
                </div>
            </section>

            {/* ── QUICK CONTACT CARDS ───────────────────────────────── */}
            <section className="bg-[#F5F6F8] border-b border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* Phone */}
                        <a
                            href={companyInfo.contact.phoneHref}
                            className="group bg-white border border-[#DCE2EB] hover:border-[#123D70] rounded-sm p-6 transition-colors"
                        >
                            <div className="w-11 h-11 flex items-center justify-center bg-[#123D70] rounded-sm">
                                <Phone className="w-5 h-5 text-white" aria-hidden="true" />
                            </div>
                            <p className="mt-5 font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#D51F2A]">
                                Call Us
                            </p>
                            <p className="mt-1.5 text-lg font-extrabold text-[#123D70]">
                                +91 9967950447
                            </p>
                            <p className="mt-1 text-xs text-[#4A5B70]">
                                Mon–Sat, 9:30 AM – 7:00 PM IST
                            </p>
                        </a>

                        {/* Email */}
                        <a
                            href={`mailto:${TARGET_EMAIL}`}
                            className="group bg-white border border-[#DCE2EB] hover:border-[#123D70] rounded-sm p-6 transition-colors"
                        >
                            <div className="w-11 h-11 flex items-center justify-center bg-[#123D70] rounded-sm">
                                <Mail className="w-5 h-5 text-white" aria-hidden="true" />
                            </div>
                            <p className="mt-5 font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#D51F2A]">
                                Email Us
                            </p>
                            <p className="mt-1.5 text-sm sm:text-base font-extrabold text-[#123D70] break-all">
                                {TARGET_EMAIL}
                            </p>
                            <p className="mt-1 text-xs text-[#4A5B70]">
                                Quotations, drawings & documents
                            </p>
                        </a>

                        {/* Location */}
                        <a
                            href={MAP_DIRECTIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white border border-[#DCE2EB] hover:border-[#123D70] rounded-sm p-6 transition-colors"
                        >
                            <div className="w-11 h-11 flex items-center justify-center bg-[#123D70] rounded-sm">
                                <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
                            </div>
                            <p className="mt-5 font-extrabold text-[11px] uppercase tracking-[0.14em] text-[#D51F2A]">
                                Factory & Office
                            </p>
                            <p className="mt-1.5 text-sm font-extrabold text-[#123D70] leading-snug">
                                Rakhial, Ahmedabad — 380023
                            </p>
                            <p className="mt-1 text-xs text-[#4A5B70]">
                                Gujarat, India • Open in Google Maps
                            </p>
                        </a>
                    </div>
                </div>
            </section>

            {/* ── ENQUIRY FORM + ADDRESS DETAILS ─────────────────────── */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Left: Form */}
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                            <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#D51F2A]">
                                Send an Enquiry
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.02em] text-[#123D70] leading-[1.1]">
                            Request a Quotation
                        </h2>
                        <p className="mt-3 text-base text-[#4A5B70] leading-relaxed max-w-xl">
                            Fill in the details below — clicking "Send Enquiry" will open your
                            email client (Gmail) pre-filled with your message to{' '}
                            <strong className="text-[#123D70]">{TARGET_EMAIL}</strong>.
                        </p>

                        {submitted ? (
                            <div className="mt-8 p-6 border border-[#25D366] bg-[#F0FDF4] rounded-sm flex items-start gap-3">
                                <CheckCircle2
                                    className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                />
                                <div>
                                    <p className="text-sm font-extrabold text-[#123D70]">
                                        Email compose window opened
                                    </p>
                                    <p className="mt-1 text-sm text-[#4A5B70] leading-relaxed">
                                        Your enquiry details have been prepared in a Gmail compose
                                        window addressed to{' '}
                                        <strong className="text-[#123D70]">{TARGET_EMAIL}</strong>.
                                        Press <strong>Send</strong> in that window to submit.
                                    </p>
                                    <p className="mt-2 text-sm text-[#4A5B70] leading-relaxed">
                                        If the window didn't open,{' '}
                                        <a
                                            href={mailtoHref}
                                            className="font-extrabold text-[#123D70] underline hover:text-[#D51F2A]"
                                        >
                                            click here to open your default mail app
                                        </a>{' '}
                                        or call us at{' '}
                                        <a
                                            href={companyInfo.contact.phoneHref}
                                            className="font-extrabold text-[#123D70] hover:text-[#D51F2A]"
                                        >
                                            +91 9967950447
                                        </a>
                                        .
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className="mt-4 text-sm font-extrabold text-[#D51F2A] hover:text-[#123D70] transition-colors"
                                    >
                                        Send another enquiry
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="mt-8 bg-[#F5F6F8] border border-[#DCE2EB] rounded-sm p-6 sm:p-8 space-y-5"
                            >
                                <div className="flex items-center gap-3 pb-3 border-b border-[#DCE2EB]">
                                    <FileText className="w-4 h-4 text-[#D51F2A]" aria-hidden="true" />
                                    <span className="font-extrabold text-xs uppercase tracking-wider text-[#123D70]">
                                        Enquiry Details
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                                        >
                                            Full Name *
                                        </label>
                                        <div className="relative">
                                            <User
                                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8BA0]"
                                                aria-hidden="true"
                                            />
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Your name"
                                                className="w-full pl-9 pr-4 py-3 border border-[#DCE2EB] rounded-sm text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                                        >
                                            Phone *
                                        </label>
                                        <div className="relative">
                                            <Phone
                                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8BA0]"
                                                aria-hidden="true"
                                            />
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                required
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+91 9XXXXXXXXX"
                                                className="w-full pl-9 pr-4 py-3 border border-[#DCE2EB] rounded-sm text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                                        >
                                            Your Email
                                        </label>
                                        <div className="relative">
                                            <Mail
                                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8BA0]"
                                                aria-hidden="true"
                                            />
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="you@company.com"
                                                className="w-full pl-9 pr-4 py-3 border border-[#DCE2EB] rounded-sm text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="interest"
                                            className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                                        >
                                            Product Interest
                                        </label>
                                        <select
                                            id="interest"
                                            name="interest"
                                            value={form.interest}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-[#DCE2EB] rounded-sm text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 transition-all"
                                        >
                                            <option value="">Select a product</option>
                                            <option value="Copper Pipe">Copper Pipe</option>
                                            <option value="Copper Fittings">Copper Fittings</option>
                                            <option value="Copper Airconditioner Pipe">
                                                Copper Airconditioner Pipe
                                            </option>
                                            <option value="Copper AC Pipe">Copper AC Pipe</option>
                                            <option value="Medical Grade Copper Pipe">
                                                Medical Grade Copper Pipe
                                            </option>
                                            <option value="Medical Grade Copper Fittings">
                                                Medical Grade Copper Fittings
                                            </option>
                                            <option value="Medical Gas Pipeline">
                                                Medical Gas Pipeline
                                            </option>
                                            <option value="Custom Requirement">Custom Requirement</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block font-extrabold text-[11px] uppercase tracking-wider text-[#123D70] mb-1.5"
                                    >
                                        Message / Specifications
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Share dimensions, grade, quantity, or drawing notes..."
                                        className="w-full px-4 py-3 border border-[#DCE2EB] rounded-sm text-sm text-[#172536] bg-white focus:outline-none focus:border-[#123D70] focus:ring-2 focus:ring-[#123D70]/10 transition-all resize-y"
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-[#DCE2EB]">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-extrabold px-7 py-3.5 rounded-[4px] transition-colors"
                                    >
                                        <Send className="w-4 h-4" aria-hidden="true" />
                                        <span>Send Enquiry via Email</span>
                                    </button>
                                    <a
                                        href={companyInfo.contact.whatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white text-sm font-extrabold px-7 py-3.5 rounded-[4px] transition-colors"
                                    >
                                        <WhatsAppIcon className="w-4 h-4" />
                                        <span>Chat on WhatsApp</span>
                                    </a>
                                </div>

                                <p className="text-xs text-[#7A8BA0] leading-relaxed">
                                    By submitting, your email client will open with a pre-filled
                                    message to <strong>{TARGET_EMAIL}</strong>. You can review and
                                    send it from there.
                                </p>
                            </form>
                        )}
                    </div>

                    {/* Right: Address & Details */}
                    <div className="lg:col-span-5">
                        <div className="border border-[#DCE2EB] rounded-sm bg-[#F5F6F8] p-7">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                                <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#D51F2A]">
                                    Visit Us
                                </span>
                            </div>

                            <h3 className="font-display text-xl font-black uppercase tracking-tight text-[#123D70]">
                                Shailesh Copper Industries
                            </h3>

                            <div className="mt-5 space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin
                                        className="w-5 h-5 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <address className="not-italic text-sm text-[#4A5B70] leading-relaxed">
                                        {ADDRESS_LINES.map((line) => (
                                            <span key={line} className="block">
                                                {line}
                                            </span>
                                        ))}
                                    </address>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Phone
                                        className="w-5 h-5 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <p className="font-extrabold text-[11px] uppercase tracking-wider text-[#123D70]">
                                            Mobile
                                        </p>
                                        <a
                                            href="tel:+919967950447"
                                            className="text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                                        >
                                            +91 9967950447
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Mail
                                        className="w-5 h-5 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <p className="font-extrabold text-[11px] uppercase tracking-wider text-[#123D70]">
                                            Email
                                        </p>
                                        <a
                                            href={`mailto:${TARGET_EMAIL}`}
                                            className="text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors break-all"
                                        >
                                            {TARGET_EMAIL}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Clock
                                        className="w-5 h-5 text-[#D51F2A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <p className="font-extrabold text-[11px] uppercase tracking-wider text-[#123D70]">
                                            Business Hours
                                        </p>
                                        <p className="text-sm text-[#4A5B70]">
                                            Monday – Saturday: 9:30 AM – 7:00 PM
                                        </p>
                                        <p className="text-xs text-[#4A5B70] mt-0.5">
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href={MAP_DIRECTIONS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                            >
                                <span>Get Directions</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FULL-WIDTH GOOGLE MAP ──────────────────────────────── */}
            <section className="border-t border-[#DCE2EB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="w-6 h-[2px] bg-[#D51F2A]" aria-hidden="true" />
                                <span className="font-extrabold text-xs uppercase tracking-[0.18em] text-[#D51F2A]">
                                    Location
                                </span>
                            </div>
                            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] text-[#123D70]">
                                Find Us on Map
                            </h2>
                        </div>

                        <a
                            href={MAP_DIRECTIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#123D70] hover:text-[#D51F2A] transition-colors"
                        >
                            <span>Open in Google Maps</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="w-full h-[380px] sm:h-[440px] border border-[#DCE2EB] rounded-sm overflow-hidden bg-[#F5F6F8]">
                        <iframe
                            title="SHAILESH PIPE FITTINGS — Rakhial, Ahmedabad"
                            src={MAP_EMBED_URL}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>
                </div>
            </section>

            {/* ── BOTTOM CTA ─────────────────────────────────────────── */}
            <section className="bg-[#0B284D] text-white py-14 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] leading-[1.1]">
                            Prefer to Talk Directly?
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-[#C7D4E5] max-w-2xl">
                            Our sales team is available during business hours for immediate
                            assistance.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a
                            href="tel:+919967950447"
                            className="inline-flex items-center justify-center gap-2 bg-[#D51F2A] hover:bg-[#B51822] text-white text-sm font-extrabold px-6 py-3.5 rounded-[4px] transition-colors"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            <span>+91 9967950447</span>
                        </a>
                        <a
                            href={companyInfo.contact.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white text-sm font-extrabold px-6 py-3.5 rounded-[4px] transition-colors"
                        >
                            <WhatsAppIcon className="w-4 h-4" />
                            <span>WhatsApp</span>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}