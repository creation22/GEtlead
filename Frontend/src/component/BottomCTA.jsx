import React from "react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

// ─── SVG Assets ───────────────────────────────────────────────────────────────

const CheckCircleIcon = () => (
    <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

const StarIcon = () => (
    <svg className="h-3 w-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const UserAvatars = () => {
    const urls = [
        "https://i.pravatar.cc/60?img=11",
        "https://i.pravatar.cc/60?img=32",
        "https://i.pravatar.cc/60?img=57",
        "https://i.pravatar.cc/60?img=44",
        "https://i.pravatar.cc/60?img=68"
    ];
    return (
        <div className="flex -space-x-2">
            {urls.map((url, i) => (
                <img
                    key={i}
                    src={url}
                    alt="User"
                    className="inline-block h-6 w-6 rounded-full ring-2 ring-slate-900 object-cover"
                />
            ))}
        </div>
    );
};

// ─── Background Micro-Visual ──────────────────────────────────────────────────

const TechGrid = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 select-none">
            <svg width="100%" height="100%" fill="none" className="min-w-[800px]">
                {/* Horizontal lines */}
                {[0, 20, 40, 60, 80, 100].map((percent, i) => (
                    <motion.line
                        key={`h-${i}`} x1="0" y1={`${percent}%`} x2="100%" y2={`${percent}%`}
                        stroke="rgba(255,255,255,0.05)" strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 1.5, delay: i * 0.1, ease: "easeInOut" }}
                    />
                ))}

                {/* Vertical lines */}
                {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((percent, i) => (
                    <motion.line
                        key={`v-${i}`} x1={`${percent}%`} y1="0" x2={`${percent}%`} y2="100%"
                        stroke="rgba(255,255,255,0.05)" strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.05), ease: "easeInOut" }}
                    />
                ))}

                {/* Animated scanning bar */}
                <motion.rect
                    x="0" y="0" width="100%" height="2" fill="url(#scanGradient)"
                    animate={{ y: ["0%", "100%", "0%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="opacity-40"
                />

                <defs>
                    <linearGradient id="scanGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="50%" stopColor="rgba(99, 102, 241, 0.8)" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
};

// ─── Component ────────────────────────────────────────────────────────────────

const BottomCTA = () => {
    return (
        <section className="bg-white py-24 sm:py-32 overflow-hidden relative">

            <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, type: "spring", bounce: 0.2 }}
                    className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 px-6 py-16 sm:px-12 sm:py-20 shadow-2xl"
                >
                    {/* Dark gradient base / glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-blue-500/10 opacity-100 pointer-events-none" />

                    {/* Technical Grid Overlay */}
                    <TechGrid />

                    <div className="relative z-10 flex flex-col items-center text-center">

                        <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-[2.75rem] leading-[1.15]">
                            Scale your cold outbound{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400 inline-block">
                                exponentially.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-[15px] leading-relaxed font-medium text-slate-400">
                            Stop wasting hours manually scraping Google Maps. Join thousands of high-velocity sales teams generating 60 verified leads per click.
                        </p>

                        <div className="mt-10 flex flex-col items-center gap-6">

                            {/* CTA Button */}
                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="#pricing"
                                className="group flex h-14 w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-indigo-500 px-8 text-[14.5px] font-extrabold text-white shadow-[0_4px_14px_0_rgba(99,102,241,0.39)] transition-all hover:bg-indigo-400 hover:shadow-[0_6px_20px_rgba(99,102,241,0.23)] hover:-translate-y-0.5"
                            >
                                Start your free 3-day trial
                                <svg className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </motion.a>

                            {/* Trust badges row */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 mt-2">
                                {/* Avatars & Stars */}
                                <div className="flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm rounded-full pl-2 pr-4 py-1.5 border border-slate-700/50">
                                    <UserAvatars />
                                    <div className="flex flex-col items-start justify-center">
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mt-0.5">
                                            Trusted by 10k+
                                        </span>
                                    </div>
                                </div>

                                {/* No Credit Card badge */}
                                <div className="flex items-center gap-2">
                                    <CheckCircleIcon />
                                    <span className="text-[13px] font-bold text-slate-300">
                                        No credit card required
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BottomCTA;
