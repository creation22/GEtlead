import React from "react";
import { motion } from "motion/react";

const steps = [
    {
        num: "01",
        title: "Search any niche",
        desc: 'Type a target business, like "Dentist in Miami" or "Gym in London". Works anywhere globally.',
        color: "bg-blue-500",
        shadow: "shadow-blue-500/20",
        ring: "ring-blue-100",
    },
    {
        num: "02",
        title: "Extract local data",
        desc: "Our engine scans Map databases instantly, returning up to 60 verified leads per query.",
        color: "bg-violet-500",
        shadow: "shadow-violet-500/20",
        ring: "ring-violet-100",
    },
    {
        num: "03",
        title: "Export & scale",
        desc: "Download full datasets as CSV. Plug into your CRM or outbound tool and close more deals.",
        color: "bg-fuchsia-500",
        shadow: "shadow-fuchsia-500/20",
        ring: "ring-fuchsia-100",
    },
];

const Working = () => {
    return (
        <section id="how-it-works" className="relative border-t border-neutral-100 bg-neutral-50 py-32 overflow-hidden">

            {/* Animated abstract gradient shapes */}
            <div className="absolute top-0 right-1/4 h-[300px] w-[300px] opacity-30 blur-[100px] rounded-full bg-blue-300 pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="max-w-2xl"
                >
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase border border-blue-100">
                        How it works
                    </span>
                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                        Go from search to prospect list in seconds.
                    </h2>
                </motion.div>

                {/* Steps Grid */}
                <div className="mt-24 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15, type: "spring", stiffness: 100 }}
                            className="group relative border-l-2 border-neutral-200 pl-8 transition-all hover:border-black"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-[1.2rem] bg-white shadow-lg ring-4 ${step.ring} text-2xl font-black text-black transition-all group-hover:${step.color} group-hover:text-white group-hover:${step.shadow} group-hover:ring-0`}
                            >
                                {step.num}
                            </motion.div>
                            <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-neutral-900 group-hover:text-black transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-base leading-relaxed text-neutral-500 font-medium">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Working;
