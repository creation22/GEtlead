import React from "react";
import { motion } from "motion/react";

const steps = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-indigo-600 transition-colors duration-300">
                <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor" opacity="0.2" />
                <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 12V12.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "Target Your Ideal Client",
        desc: 'Enter any niche and city—like "Roofer in Austin". Our engine pinpoints your exact target market instantly, anywhere in the world.',
        color: "bg-indigo-600",
        shadow: "shadow-indigo-600/30",
        ring: "ring-indigo-100",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-violet-600 transition-colors duration-300">
                <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 14H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="3" y="6" width="18" height="4" fill="currentColor" opacity="0.1" />
            </svg>
        ),
        title: "Extract Verified Data",
        desc: "We scrape real-time Maps data to pull accurate phone numbers, emails, websites, and ratings. No stale databases, just fresh leads.",
        color: "bg-violet-600",
        shadow: "shadow-violet-600/30",
        ring: "ring-violet-100",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-fuchsia-600 transition-colors duration-300">
                <path d="M4 16V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 14V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 10L12 14L16 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 4L12 14" fill="currentColor" opacity="0.3" />
            </svg>
        ),
        title: "Export & Close Deals",
        desc: "Download a clean CSV instantly. Plug the data directly into Lemlist, Apollo, or your CRM and watch your calendar fill up.",
        color: "bg-fuchsia-600",
        shadow: "shadow-fuchsia-600/30",
        ring: "ring-fuchsia-100",
    },
];

const Working = () => {
    return (
        <section id="how-it-works" className="relative border-t border-neutral-100 bg-neutral-50 py-32 overflow-hidden">

            {/* Premium subtle background meshes */}
            <div className="absolute top-0 right-1/4 h-[400px] w-[400px] opacity-20 blur-[120px] rounded-full bg-violet-300 pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Conversion Focused Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                    className="max-w-2xl"
                >
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-black tracking-widest text-neutral-800 uppercase shadow-sm border border-neutral-200">
                        The Workflow
                    </span>
                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl leading-[1.1]">
                        From cold search to booked meetings in seconds
                    </h2>
                </motion.div>

                {/* Original Steps Grid (Enhanced with Framer Motion) */}
                <div className="mt-24 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15, type: "spring", bounce: 0.4 }}
                            className="group relative border-l-[3px] border-neutral-200 pl-8 transition-colors duration-500 hover:border-black"
                        >
                            {/* Animated progress line on hover */}
                            <motion.div
                                className="absolute left-[-3px] top-0 w-[3px] bg-black origin-top"
                                initial={{ scaleY: 0 }}
                                whileHover={{ scaleY: 1 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            />

                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg ring-4 ${step.ring} transition-all duration-300 group-hover:${step.color} group-hover:text-white group-hover:${step.shadow} group-hover:ring-0`}
                            >
                                {step.icon}
                            </motion.div>

                            <h3 className="mb-4 text-2xl font-extrabold tracking-tight text-neutral-900 transition-colors">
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
