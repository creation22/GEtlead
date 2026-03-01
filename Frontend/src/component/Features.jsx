import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

const features = [
    {
        title: "Global Search Engine",
        desc: "Target any niche—restaurants in London, gyms in LA. Results returned in seconds.",
        span: "lg:col-span-2",
        icon: (
            <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        gradient: "from-indigo-500 to-indigo-600",
    },
    {
        title: "Instant Extraction",
        desc: "Scrape up to 60 mapped leads per query without writing code.",
        span: "lg:col-span-1",
        icon: (
            <svg className="h-6 w-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        gradient: "from-rose-500 to-orange-500",
    },
    {
        title: "One-Click Export",
        desc: "Save lists to CSV and upload directly to Apollo, Lemlist, or Hubspot.",
        span: "lg:col-span-1",
        icon: (
            <svg className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
        ),
        gradient: "from-emerald-400 to-emerald-600",
    },
    {
        title: "Data Enrichment",
        desc: "Get websites, phone numbers, and ratings included instantly.",
        span: "lg:col-span-1",
        icon: (
            <svg className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        ),
        gradient: "from-amber-400 to-yellow-600",
    },
    {
        title: "List Management",
        desc: "Save searches and businesses directly in your cloud dashboard.",
        span: "lg:col-span-1",
        icon: (
            <svg className="h-6 w-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
        ),
        gradient: "from-cyan-400 to-blue-600",
    },
];

const FeatureCard = ({ feature, idx }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 100 }}
            onMouseMove={(e) => {
                const { left, top } = e.currentTarget.getBoundingClientRect();
                mouseX.set(e.clientX - left);
                mouseY.set(e.clientY - top);
            }}
            className={`group relative overflow-hidden rounded-[2.5rem] border border-neutral-200 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${feature.span}`}
        >
            {/* Dynamic Hover Glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[2.5rem] opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              var(--tw-gradient-stops)
            )
          `,
                }}
            >
                <div className={`h-full w-full bg-gradient-to-r opacity-5 mix-blend-overlay ${feature.gradient}`} />
            </motion.div>

            <div className="relative z-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-50 shadow-inner ring-1 ring-neutral-100 transition-transform duration-300 group-hover:scale-110">
                    {feature.icon}
                </div>
                <h3 className="mb-3 text-2xl font-extrabold tracking-tight text-neutral-900">
                    {feature.title}
                </h3>
                <p className="border-l-4 border-violet-100 pl-4 text-sm font-medium leading-relaxed text-neutral-500 group-hover:border-violet-400 transition-colors">
                    {feature.desc}
                </p>
            </div>
        </motion.div>
    );
};

const Features = () => {
    return (
        <section id="features" className="relative bg-white py-32 overflow-hidden">

            <div className="absolute top-1/2 left-0 h-px w-full bg-gradient-to-r from-transparent via-violet-100 to-transparent pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                >
                    <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-bold tracking-widest text-violet-600 uppercase border border-violet-100">
                        Everything you need
                    </span>
                    <h2 className="mt-6 max-w-2xl text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                        A prospect database designed for scale.
                    </h2>
                    <p className="mt-6 max-w-xl text-lg text-neutral-500 font-medium">
                        Engineered to replace slow manual research with instant mapping technology and rich data enrichment.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, idx) => (
                        <FeatureCard key={idx} feature={feature} idx={idx} />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Features;
