import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const plans = [
    {
        name: "Starter",
        price: 49,
        searches: "30",
        features: [
            "Up to 60 leads/search",
            "Map & Table view",
            "Export to CSV",
            "Save businesses",
        ],
        highlight: false,
        gradient: "from-blue-500 to-cyan-400",
    },
    {
        name: "Pro",
        price: 99,
        searches: "100",
        features: [
            "Everything in Starter",
            "Saved searches",
            "Email support",
            "Feature flags access",
        ],
        highlight: true, // Inverted colors
        gradient: "from-violet-500 to-fuchsia-400",
    },
    {
        name: "Agency",
        price: 249,
        searches: "300",
        features: [
            "Everything in Pro",
            "Priority API Access",
            "Unlimited seats",
            "Dedicated account manager",
        ],
        highlight: false,
        gradient: "from-amber-400 to-orange-500",
    },
];

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section id="pricing" className="relative bg-neutral-50 py-32 overflow-hidden">

            <div className="absolute top-0 right-0 h-[400px] w-[400px] opacity-20 blur-[120px] rounded-full bg-violet-300 pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="text-center"
                >
                    <span className="inline-block rounded-full bg-black px-3 py-1 text-xs font-bold tracking-widest text-white uppercase shadow-sm">
                        Pricing
                    </span>
                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                        Plans for teams of all sizes.
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-500 font-medium">
                        Start free. Upgrade when you need more leads. Cancel anytime.
                    </p>
                </motion.div>

                {/* Toggle */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                    className="mt-14 flex items-center justify-center gap-4"
                >
                    <span className={`text-sm font-bold transition-colors ${!isAnnual ? "text-neutral-900" : "text-neutral-400"}`}>
                        Monthly
                    </span>
                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className="group relative flex h-8 w-14 cursor-pointer items-center rounded-full bg-neutral-200/80 shadow-inner ring-1 ring-neutral-200 transition-colors focus:outline-none hover:bg-neutral-300"
                    >
                        <motion.div
                            layout
                            transition={{ type: "spring", stiffness: 700, damping: 30 }}
                            className={`absolute h-6 w-6 rounded-full bg-white shadow-md transition-all duration-300 ease-in-out ${isAnnual ? "translate-x-7 bg-violet-600 border border-violet-500 shadow-violet-500/50" : "translate-x-1"
                                }`}
                        />
                    </button>
                    <span className={`text-sm font-bold flex items-center gap-2 transition-colors ${isAnnual ? "text-neutral-900" : "text-neutral-400"}`}>
                        Annually
                        <AnimatePresence>
                            {isAnnual && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.5, x: -10 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.5, x: -10 }}
                                    className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700 shadow-sm"
                                >
                                    Save 20%
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </span>
                </motion.div>

                {/* Pricing Cards */}
                <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {plans.map((plan, idx) => {
                        const finalPrice = isAnnual ? Math.floor(plan.price * 0.8) : plan.price;

                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 100 }}
                                className={`group relative flex flex-col rounded-[2.5rem] p-10 shadow-xl transition-shadow hover:shadow-2xl ${plan.highlight
                                        ? "bg-neutral-900 border border-neutral-800 scale-105"
                                        : "bg-white border border-neutral-200"
                                    }`}
                            >
                                {/* Popular Badge */}
                                {plan.highlight && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-violet-500/30">
                                        Most Popular
                                    </div>
                                )}

                                <h3
                                    className={`text-2xl font-black tracking-tight ${plan.highlight ? "text-white" : "text-neutral-900"
                                        }`}
                                >
                                    {plan.name}
                                </h3>

                                <div className="mt-6 flex items-baseline gap-1">
                                    <span
                                        className={`text-6xl font-black tracking-tighter ${plan.highlight ? "text-white" : "text-neutral-900"
                                            }`}
                                    >
                                        ${finalPrice}
                                    </span>
                                    <span
                                        className={`text-base font-bold ${plan.highlight ? "text-neutral-400" : "text-neutral-500"
                                            }`}
                                    >
                                        /mo
                                    </span>
                                </div>
                                <p
                                    className={`mt-3 text-sm font-medium ${plan.highlight ? "text-neutral-400" : "text-neutral-500"
                                        }`}
                                >
                                    Billed {isAnnual ? "annually" : "monthly"}.
                                </p>

                                {/* Info Text */}
                                <div
                                    className={`mt-8 border-t ${plan.highlight ? "border-neutral-800" : "border-neutral-100"
                                        } pt-8`}
                                />

                                <p className={`mb-6 text-sm font-extrabold uppercase tracking-widest ${plan.highlight ? "text-violet-400" : "text-blue-600"}`}>
                                    {plan.searches} searches/month
                                </p>

                                <ul className="flex-1 space-y-4">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${plan.gradient} shadow-inner`}>
                                                <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <span
                                                className={`text-sm font-semibold ${plan.highlight ? "text-neutral-300" : "text-neutral-600"
                                                    }`}
                                            >
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#"
                                    className={`mt-10 block rounded-2xl px-6 py-4 text-center text-sm font-bold shadow-[0_4px_20px_-4px_rgb(0,0,0,0.1)] transition-transform hover:scale-105 ${plan.highlight
                                            ? "bg-white text-black hover:bg-neutral-100"
                                            : "bg-black text-white hover:bg-neutral-800"
                                        }`}
                                >
                                    Start free trial
                                </a>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
