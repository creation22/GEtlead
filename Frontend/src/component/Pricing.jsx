import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// ─── SVG Icons ────────────────────────────────────────────────────────────────

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const BoltIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 mr-1.5 inline-block">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
);

// ─── Pricing Data ─────────────────────────────────────────────────────────────

const plans = [
    {
        name: "Starter",
        desc: "Perfect for freelancers and solo prospectors just getting started.",
        price: 49,
        searches: "30",
        features: [
            "Up to 60 leads per search",
            "Map & Table view",
            "Export to CSV",
            "Save target businesses",
        ],
        highlight: false,
        theme: "slate",
        buttonText: "Start free trial",
    },
    {
        name: "Professional",
        desc: "For sales teams that need high volume and consistent data flow.",
        price: 99,
        searches: "100",
        features: [
            "Up to 60 leads per search",
            "Saved searches & watchlists",
            "Priority email support",
            "Early access to new features",
        ],
        highlight: true,
        theme: "indigo",
        buttonText: "Start free trial",
    },
    {
        name: "Agency",
        desc: "Unlimited scale and dedicated support for large growth operations.",
        price: 249,
        searches: "300",
        features: [
            "Everything in Professional",
            "Priority API Access",
            "Unlimited team seats",
            "Dedicated account manager",
        ],
        highlight: false,
        theme: "slate",
        buttonText: "Contact sales",
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section id="pricing" className="relative py-32 overflow-hidden bg-[#f9f9fb] border-t border-neutral-100/80">

            {/* Background Texture & Glows */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_10%,#000_40%,transparent_100%)] opacity-25 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-100/30 blur-[100px] rounded-[100%] pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-[11px] font-black tracking-widest text-slate-600 uppercase shadow-sm mb-7">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        Transparent Pricing
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
                        Plans designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">teams of all sizes</span>.
                    </h2>
                    <p className="mt-6 text-lg font-medium text-neutral-500 leading-relaxed max-w-xl">
                        Start for free. Upgrade when your pipeline needs more capacity. Cancel anytime with zero friction.
                    </p>
                </motion.div>

                {/* Elegant Toggle */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-16 flex items-center justify-center gap-6"
                >
                    <span className={`text-[13px] font-bold tracking-wide uppercase transition-colors duration-300 ${!isAnnual ? "text-neutral-900" : "text-neutral-400"}`}>
                        Monthly
                    </span>

                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className="group relative flex h-[34px] w-16 cursor-pointer items-center rounded-full bg-slate-200 shadow-inner ring-1 ring-slate-200/50 transition-colors focus:outline-none hover:bg-slate-300"
                    >
                        <motion.div
                            layout
                            transition={{ type: "spring", stiffness: 600, damping: 25 }}
                            className={`absolute h-7 w-7 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-all duration-300 ${isAnnual ? "translate-x-8" : "translate-x-1"}`}
                        >
                            <div className="absolute inset-0 rounded-full border border-neutral-100" />
                        </motion.div>
                    </button>

                    <div className="flex items-center gap-3">
                        <span className={`text-[13px] font-bold tracking-wide uppercase transition-colors duration-300 ${isAnnual ? "text-neutral-900" : "text-neutral-400"}`}>
                            Annually
                        </span>
                        <AnimatePresence>
                            {isAnnual && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.5, x: -10 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.5, x: -10 }}
                                    className="rounded-full bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-[10px] items-center font-black tracking-widest text-indigo-600 uppercase shadow-sm flex"
                                >
                                    Save 20%
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3 max-w-[64rem] mx-auto items-end">
                    {plans.map((plan, idx) => {
                        const finalPrice = isAnnual ? Math.floor(plan.price * 0.8) : plan.price;

                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", bounce: 0.2 }}
                                className={`relative flex flex-col rounded-3xl p-6 sm:p-7 transition-all duration-300 ${plan.highlight
                                    ? "bg-slate-900 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] ring-1 ring-slate-800 scale-100 md:scale-105 z-10"
                                    : "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-neutral-200/80 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-1"
                                    }`}
                            >
                                {/* Highlight Badges & Effects */}
                                {plan.highlight && (
                                    <>
                                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-blue-500/10 pointer-events-none" />
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30">
                                            <BoltIcon /> Most Popular
                                        </div>
                                    </>
                                )}

                                {/* Plan Name & Desc */}
                                <h3 className={`text-xl font-black tracking-tight ${plan.highlight ? "text-white" : "text-neutral-900"}`}>
                                    {plan.name}
                                </h3>
                                <p className={`mt-2 text-[13px] font-medium leading-relaxed ${plan.highlight ? "text-slate-400" : "text-neutral-500"}`}>
                                    {plan.desc}
                                </p>

                                {/* Price */}
                                <div className="mt-5 mb-1.5 flex items-baseline gap-1.5">
                                    <span className={`text-4xl font-black tracking-tighter ${plan.highlight ? "text-white" : "text-neutral-900"}`}>
                                        ${finalPrice}
                                    </span>
                                    <span className={`text-xs font-bold ${plan.highlight ? "text-slate-400" : "text-neutral-400"}`}>
                                        /mo
                                    </span>
                                </div>
                                <p className={`text-[12px] font-bold ${plan.highlight ? "text-slate-500" : "text-neutral-400"}`}>
                                    Billed {isAnnual ? "annually" : "monthly"}
                                </p>

                                {/* CTA Button */}
                                <a
                                    href="#"
                                    className={`mt-6 mb-6 flex w-full items-center justify-center rounded-xl px-4 py-3 text-[13px] font-extrabold transition-all duration-300 ${plan.highlight
                                        ? "bg-indigo-500 text-white shadow-[0_4px_14px_0_rgba(99,102,241,0.39)] hover:bg-indigo-600 hover:shadow-[0_6px_20px_rgba(99,102,241,0.23)] hover:-translate-y-0.5"
                                        : "bg-slate-100 text-slate-800 hover:bg-slate-200 hover:text-black"
                                        }`}
                                >
                                    {plan.buttonText}
                                </a>

                                {/* Feature List Header */}
                                <p className={`mb-4 text-[10px] font-black uppercase tracking-widest ${plan.highlight ? "text-indigo-400" : "text-slate-900"}`}>
                                    {plan.searches} searches per month
                                </p>

                                {/* Features List */}
                                <ul className="flex-1 space-y-3.5">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${plan.highlight
                                                ? "bg-indigo-500/20 text-indigo-400"
                                                : "bg-indigo-50 text-indigo-600"
                                                }`}>
                                                <CheckIcon />
                                            </div>
                                            <span className={`text-[13px] font-semibold leading-snug ${plan.highlight ? "text-slate-300" : "text-slate-700"}`}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
