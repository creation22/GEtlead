import React from "react";
import { motion } from "motion/react";

const testimonials = [
    {
        quote: "We previously hand-scraped leads from Google Maps. It took 5 hours a week. With leadFind it takes 5 minutes. The 30+ hour saving per month is insane.",
        name: "Alex M.",
        role: "Founder, Zenith Media",
        avatar: "bg-fuchsia-100 text-fuchsia-600",
        initial: "A",
    },
    {
        quote: "Every SDR should be using this. You type in a niche, a city, and get 60 qualified targets to drop right into lemList. I don't use anything else.",
        name: "Sarah J.",
        role: "Head of Sales, FlowPath",
        avatar: "bg-blue-100 text-blue-600",
        initial: "S",
    },
    {
        quote: "Cleanest, fastest UI out there. No bloated features, just a laser-focused tool for getting highly targeted local businesses.",
        name: "Thomas W.",
        role: "Freelance Marketer",
        avatar: "bg-orange-100 text-orange-600",
        initial: "T",
    },
];

const Testimonials = () => {
    return (
        <section className="relative overflow-hidden bg-white py-32 border-t border-neutral-100">

            {/* Background glow shape */}
            <div className="absolute left-1/2 bottom-0 h-[400px] w-[600px] -translate-x-1/2 translate-y-1/2 bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="text-center"
                >
                    <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-bold tracking-widest text-violet-600 uppercase border border-violet-100">
                        Testimonials
                    </span>
                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                        Don't just take our word for it.
                    </h2>
                </motion.div>

                {/* Cards */}
                <div className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.5, delay: idx * 0.15, type: "spring", stiffness: 100 }}
                            className="flex flex-col justify-between rounded-[2rem] border border-neutral-200 bg-white p-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:border-neutral-300"
                        >
                            {/* Star Rating SVG */}
                            <div className="flex gap-1 mb-6 text-amber-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            <p className="text-lg leading-relaxed text-neutral-800 font-semibold border-l-4 border-violet-100 pl-4">
                                "{t.quote}"
                            </p>

                            <div className="mt-10 flex items-center gap-4">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-extrabold text-lg shadow-sm ${t.avatar}`}>
                                    {t.initial}
                                </div>
                                <div>
                                    <p className="font-extrabold text-neutral-900">{t.name}</p>
                                    <p className="text-sm font-semibold text-neutral-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
