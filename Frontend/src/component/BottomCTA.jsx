import React from "react";
import { motion } from "motion/react";

const BottomCTA = () => {
    return (
        <section className="bg-white py-32 border-t border-neutral-100 overflow-hidden relative">

            {/* Decorative background blurs inside section */}
            <div className="absolute top-0 right-0 h-[400px] w-[400px] bg-violet-400/20 blur-[120px] rounded-full mix-blend-multiply pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-[400px] w-[400px] bg-blue-400/20 blur-[120px] rounded-full mix-blend-multiply pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                    className="relative overflow-hidden rounded-[3rem] bg-black px-8 py-24 text-center shadow-2xl sm:px-16 border border-neutral-800"
                >
                    {/* Subtle gradient inside the card */}
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-transparent to-blue-900/40 opacity-80 pointer-events-none" />

                    <div className="relative z-10">
                        <h2 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl md:text-[4rem] leading-[1.1]">
                            Ready to scale your{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                                outreach?
                            </span>
                        </h2>
                        <p className="mx-auto mt-8 max-w-2xl text-lg md:text-xl font-medium text-neutral-400">
                            Join thousands of modern agencies saving over 30 hours a month with Tonleads. Get your next 60 leads instantly.
                        </p>
                        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#pricing"
                                className="group inline-flex h-14 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-white px-10 text-base font-extrabold text-black shadow-[0_4px_20px_rgb(255,255,255,0.1)] transition-all hover:shadow-[0_4px_30px_rgb(255,255,255,0.2)]"
                            >
                                Start free trial
                                <svg className="h-5 w-5 text-black transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </motion.a>
                            <p className="mt-4 text-sm font-bold text-neutral-500 sm:mt-0 sm:ml-4 flex items-center gap-2">
                                <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Cancel anytime.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BottomCTA;
