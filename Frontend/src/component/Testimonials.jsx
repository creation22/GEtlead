import React from "react";
import { motion } from "motion/react";

// ─── Testimonial Data ─────────────────────────────────────────────────────────

const testimonials = [
    {
        quote: "We previously hand-scraped leads from Google Maps. It took 5 hours a week. With Tonleads it takes 5 minutes. The 30+ hour saving per month is insane.",
        name: "Alex M.",
        role: "Founder",
        company: "Zenith Media",
        avatar: "https://i.pravatar.cc/80?img=11",
        color: "bg-indigo-600",
    },
    {
        quote: "Every SDR should be using this. Type a niche and a city, get 60 qualified targets straight into Lemlist. I don't use anything else for prospecting.",
        name: "Sarah J.",
        role: "Head of Sales",
        company: "FlowPath",
        avatar: "https://i.pravatar.cc/80?img=32",
        color: "bg-sky-600",
    },
    {
        quote: "Cleanest, fastest UI out there. No bloated features—just a laser-focused tool for getting highly targeted local businesses delivered to your inbox.",
        name: "Thomas W.",
        role: "Freelance Marketer",
        company: "Self-Employed",
        avatar: "https://i.pravatar.cc/80?img=57",
        color: "bg-slate-700",
    },
    {
        quote: "Closed 4 new agency clients in the first week. The data quality is excellent—verified phone numbers, actual websites. Nothing like the junk from other tools.",
        name: "Priya K.",
        role: "Agency Owner",
        company: "GrowthLab",
        avatar: "https://i.pravatar.cc/80?img=44",
        color: "bg-emerald-600",
    },
    {
        quote: "The ROI is immediate. I pay $49/month and closed a $4,200 retainer in week one using leads I found in 10 minutes. This tool pays for itself 80× over.",
        name: "Jordan R.",
        role: "Sales Consultant",
        company: "Pipeline Co.",
        avatar: "https://i.pravatar.cc/80?img=68",
        color: "bg-rose-600",
    },
];

// ─── Stats Bar ────────────────────────────────────────────────────────────────

const stats = [
    { value: "10,000+", label: "Active users" },
    { value: "2M+", label: "Leads extracted" },
    { value: "30 hrs", label: "Saved per month" },
    { value: "4.9 / 5", label: "Average rating" },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────

const Stars = ({ count = 5 }) => (
    <div className="flex gap-0.5">
        {[...Array(count)].map((_, i) => (
            <svg key={i} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

// ─── Quote Mark ───────────────────────────────────────────────────────────────

const QuoteMark = () => (
    <svg width="36" height="28" viewBox="0 0 36 28" fill="none" className="opacity-20">
        <path d="M0 28V17.2C0 12.267 1.2 8.133 3.6 4.8C6.133 1.467 9.8 0 14.6 0L16.4 3.6C13.067 3.6 10.533 4.6 8.8 6.6C7.067 8.467 6.2 11 6.2 14.2H14V28H0ZM20 28V17.2C20 12.267 21.2 8.133 23.6 4.8C26.133 1.467 29.8 0 34.6 0L36.4 3.6C33.067 3.6 30.533 4.6 28.8 6.6C27.067 8.467 26.2 11 26.2 14.2H34V28H20Z" fill="currentColor" />
    </svg>
);

// ─── Single Card ──────────────────────────────────────────────────────────────

const TestiCard = ({ t, idx }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", bounce: 0.25 }}
        className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
    >
        <div>
            {/* Quote mark + stars */}
            <div className="flex items-start justify-between mb-5">
                <QuoteMark />
                <Stars />
            </div>

            <p className="text-[0.98rem] leading-relaxed font-medium text-neutral-700">
                {t.quote}
            </p>
        </div>

        {/* Author */}
        <div className="mt-7 flex items-center gap-3.5 pt-5 border-t border-neutral-100">
            <img
                src={t.avatar}
                alt={t.name}
                className="h-10 w-10 flex-shrink-0 rounded-xl object-cover shadow-sm ring-2 ring-white"
            />
            <div>
                <p className="text-sm font-extrabold text-neutral-900">{t.name}</p>
                <p className="text-xs font-semibold text-neutral-400">{t.role} · {t.company}</p>
            </div>
        </div>
    </motion.div>
);

// ─── Marquee strip ────────────────────────────────────────────────────────────

const STRIP = [
    { text: "Saved 30 hrs/month", color: "text-emerald-700 bg-emerald-50 border-emerald-100" },
    { text: "60 leads per search", color: "text-indigo-700 bg-indigo-50 border-indigo-100" },
    { text: "4.9 ★ customer rating", color: "text-amber-700 bg-amber-50 border-amber-100" },
    { text: "Zero manual scraping", color: "text-rose-700 bg-rose-50 border-rose-100" },
    { text: "Instant CSV export", color: "text-sky-700 bg-sky-50 border-sky-100" },
    { text: "Global niche targeting", color: "text-slate-700 bg-slate-50 border-slate-200" },
];

const MarqueeStrip = () => {
    const items = [...STRIP, ...STRIP];
    return (
        <div className="relative flex overflow-hidden mt-16 py-3">
            <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#fafafa] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#fafafa] to-transparent pointer-events-none" />
            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="flex flex-none gap-3 pr-3"
            >
                {items.map((item, i) => (
                    <span key={i} className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-xs font-black tracking-wide ${item.color}`}>
                        {item.text}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

// ─── Section ──────────────────────────────────────────────────────────────────

const Testimonials = () => {
    return (
        <section className="relative overflow-hidden bg-[#fafafa] py-28 border-t border-neutral-100">

            {/* Background texture */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_100%,#000_60%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                    className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-[11px] font-black tracking-widest text-neutral-600 uppercase shadow-sm mb-6">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400" />
                        Customer Stories
                    </span>

                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
                        Real results from{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-sky-600">
                            real teams
                        </span>.
                    </h2>
                    <p className="mt-5 text-base font-medium text-neutral-500 leading-relaxed">
                        Thousands of sales teams, freelancers, and agencies use Tonleads to close more deals every month.
                    </p>
                </motion.div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
                >
                    {stats.map((s, i) => (
                        <div key={i} className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-white py-5 px-4 shadow-sm text-center">
                            <span className="text-2xl font-black tracking-tight text-neutral-900">{s.value}</span>
                            <span className="text-[11px] font-bold tracking-widest uppercase text-neutral-400 mt-1">{s.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Masonry-style grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.slice(0, 3).map((t, idx) => (
                        <TestiCard key={idx} t={t} idx={idx} />
                    ))}
                </div>

                {/* Second row - offset for masonry feel */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-4">
                    {testimonials.slice(3).map((t, idx) => (
                        <TestiCard key={idx + 3} t={t} idx={idx + 3} />
                    ))}
                </div>

                {/* Moving tag strip */}
                <MarqueeStrip />
            </div>
        </section>
    );
};

export default Testimonials;
