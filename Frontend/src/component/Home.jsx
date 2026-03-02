import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

const Home = () => {
    const { scrollY } = useScroll();
    const yImage = useTransform(scrollY, [0, 500], [0, -50]);

    return (
        <section id="home" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 lg:pb-32">
            {/* Playful animated background glows */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <motion.div
                    animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-violet-200/40 blur-[120px]"
                />
                <motion.div
                    animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]"
                />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Intro Tagline */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 150 }}
                    className="flex justify-center"
                >
                    <a
                        href="#pricing"
                        className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-700 transition-all hover:bg-slate-100 shadow-sm hover:shadow"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-400 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-600"></span>
                        </span>
                        Lead Generation 2.0
                        <svg className="h-3 w-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </motion.div>

                {/* Hero Copy */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                    className="mx-auto mt-8 max-w-4xl text-center"
                >
                    <h1 className="font-semibold text-5xl font-black tracking-tight text-neutral-900 sm:text-6xl lg:text-[5.5rem] leading-[1.05]">
                        Find local Businesses <span style={{ fontFamily: 'Caveat, cursive' }} className="font-bold text-blue-600 px-1 text-[1.1em] inline-block -rotate-2">Instantly</span>
                        {/* <motion.span
                            key="gradient-text"
                            initial={{ backgroundPosition: "0% 50%" }}
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                            className="bg-[length:200%_auto] text-gradient-primary ml-3"
                        >
                            Instantly
                        </motion.span> */}

                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-500 sm:text-xl">
                        Discover up to 100  businesses you can contact, complete with verified emails and phone numbers and global ratings
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#pricing"
                            className="inline-flex h-14 items-center justify-center rounded-2xl bg-black px-8 text-base font-bold text-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] transition-all hover:bg-neutral-800 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.4)]"
                        >
                            Start Free Trial
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#demo"
                            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-8 text-base font-bold text-neutral-800 shadow-sm transition-all hover:bg-neutral-50 hover:shadow-md"
                        >
                            <svg className="h-5 w-5 text-violet-600" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            View Demo
                        </motion.a>
                    </div>
                    <p className="mt-5 text-sm font-medium text-neutral-400">
                        No credit card required. Free 3-day trial.
                    </p>
                </motion.div>

                {/* Dashboard Preview */}
                <motion.div
                    style={{ y: yImage }}
                    initial={{ opacity: 0, y: 60, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
                    className="mx-auto mt-20 max-w-5xl"
                >
                    <div className="relative overflow-hidden rounded-[2.5rem] border border-neutral-200/80 bg-neutral-100/50 p-2 shadow-2xl sm:p-4 backdrop-blur-xl">
                        <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/50 bg-white shadow-inner">
                            <div className="flex items-center gap-2 border-b border-neutral-100 bg-white/60 px-4 py-3 backdrop-blur-md">
                                <div className="flex gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-red-400" />
                                    <div className="h-3 w-3 rounded-full bg-amber-400" />
                                    <div className="h-3 w-3 rounded-full bg-green-400" />
                                </div>
                                <div className="mx-auto flex h-7 w-1/3 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50/50 text-xs font-semibold text-neutral-400 shadow-inner">
                                    <svg className="mr-2 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                                    </svg>
                                    app.tonleads.io/search
                                </div>
                            </div>
                            <img
                                src="/map1.jpg"
                                alt="leadFind Dashboard Preview"
                                className="w-full object-cover max-h-[600px] bg-neutral-50 brightness-[1.02]"
                            />
                            {/* Overlay Mockup Elements */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1, duration: 0.6, type: "spring", stiffness: 120 }}
                                className="absolute bottom-6 left-6 flex items-center gap-4 rounded-3xl border border-white/40 bg-white/80 p-5 shadow-2xl backdrop-blur-xl"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-inner text-white">
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-base font-extrabold text-neutral-900">48 leads imported</p>
                                    <p className="text-sm font-medium text-neutral-500">Ready to export to CSV</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Social Proof */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mx-auto mt-28 max-w-5xl text-center relative"
                >
                    <p className="text-sm font-bold uppercase tracking-widest text-neutral-600">
                        Trusted by fast-growing sales teams
                    </p>

                    <div className="mt-10 relative flex w-full overflow-hidden mask-image-linear-gradient">
                        {/* Gradient fades for the edges to blend with the background */}
                        <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#fafafa] to-transparent pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#fafafa] to-transparent pointer-events-none" />

                        <motion.div
                            animate={{ x: ["0%", "-50%"] }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="flex flex-none items-center gap-x-16 pr-16 text-neutral-600 grayscale hover:grayscale-0 transition-all duration-500"
                        >
                            {[
                                "Acme Corp", "Lumina", "GlobalTech", "Quantum", "Nexus Agency",
                                "Acme Corp", "Lumina", "GlobalTech", "Quantum", "Nexus Agency"
                            ].map((company, i) => (
                                <span key={i} className="text-3xl font-black tracking-tighter opacity-90 transition-opacity hover:opacity-100 hover:text-slate-800">
                                    {company}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Home;
