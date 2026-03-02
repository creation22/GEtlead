import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useInView, animate } from "motion/react";

// ─── Serious SVG Icons ────────────────────────────────────────────────────────

const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
    </svg>
);

const BoltIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
);

const DatabaseIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
);

const ExportIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const LayoutIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
    </svg>
);

// ─── Background Micro-Visuals ─────────────────────────────────────────────────

const PulsePing = ({ cx, cy, delay = 0 }) => (
    <motion.circle
        cx={cx} cy={cy} r="3" fill="currentColor"
        animate={{ scale: [1, 2, 1], opacity: [0.8, 0.2, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, delay, ease: "easeInOut" }}
    />
);

const GlobeBack = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <div ref={ref} className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <svg width="380" height="380" viewBox="0 0 380 380" fill="none" className="transition-opacity duration-700">
                {/* Outer glow ring */}
                <circle cx="190" cy="190" r="148" stroke="currentColor" strokeWidth="0.4" className="text-neutral-300 opacity-40" />

                {/* Main globe circle - dark thick stroke */}
                <motion.circle cx="190" cy="190" r="140" stroke="currentColor" strokeWidth="1.5"
                    className="text-neutral-700"
                    initial={{ pathLength: 0, opacity: 0 }} animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 1.8, ease: "easeInOut" }} />

                {/* Inner equator circle */}
                <motion.circle cx="190" cy="190" r="100" stroke="currentColor" strokeWidth="0.8"
                    className="text-neutral-600"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.8, ease: "easeInOut", delay: 0.2 }} />

                {/* Inner core circle */}
                <motion.circle cx="190" cy="190" r="55" stroke="currentColor" strokeWidth="0.5"
                    className="text-neutral-500"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.8, ease: "easeInOut", delay: 0.4 }} />

                {/* Latitude lines - dense */}
                {[-105, -75, -50, -25, 0, 25, 50, 75, 105].map((y, i) => {
                    const rx = Math.sqrt(Math.max(0, 140 * 140 - y * y));
                    return (
                        <motion.ellipse key={i} cx="190" cy={190 + y} rx={rx} ry={Math.max(rx * 0.15, 5)}
                            stroke="currentColor" strokeWidth={i === 4 ? "1" : "0.5"}
                            className={i === 4 ? "text-neutral-600" : "text-neutral-500"}
                            initial={{ pathLength: 0, opacity: 0 }} animate={isInView ? { pathLength: 1, opacity: i === 4 ? 0.9 : 0.55 } : {}}
                            transition={{ duration: 1.4, delay: 0.6 + i * 0.08 }} />
                    );
                })}

                {/* Longitude lines - dense */}
                {[0, 25, 50, 75, 100, 125, 150].map((angle, i) => (
                    <motion.ellipse key={i} cx="190" cy="190" rx={angle === 0 || angle === 90 ? "22" : "18"} ry="140"
                        stroke="currentColor" strokeWidth={angle === 0 || angle === 90 ? "0.8" : "0.5"}
                        className={angle === 0 || angle === 90 ? "text-neutral-600" : "text-neutral-500"}
                        transform={`rotate(${angle} 190 190)`}
                        initial={{ pathLength: 0, opacity: 0 }} animate={isInView ? { pathLength: 1, opacity: angle === 0 || angle === 90 ? 0.85 : 0.55 } : {}}
                        transition={{ duration: 1.4, delay: 1.4 + i * 0.08 }} />
                ))}

                {/* Location ping groups with outer rings */}
                {[[115, 145], [225, 195], [165, 248], [255, 150], [140, 210]].map(([cx, cy], i) => (
                    <g key={i}>
                        {/* Outer pulse ring */}
                        <motion.circle cx={cx} cy={cy} r="10" stroke="currentColor" strokeWidth="0.8"
                            className="text-indigo-500"
                            animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }} />
                        {/* Middle ring */}
                        <motion.circle cx={cx} cy={cy} r="5" stroke="currentColor" strokeWidth="1"
                            className="text-indigo-600"
                            animate={{ scale: [1, 1.6, 1], opacity: [0.7, 0.2, 0.7] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 + 0.2, ease: "easeInOut" }} />
                        {/* Solid center dot */}
                        <motion.circle cx={cx} cy={cy} r="3" fill="currentColor"
                            className="text-indigo-600"
                            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}}
                            transition={{ delay: 2 + i * 0.2 }} />
                    </g>
                ))}

                {/* Connection lines between pings */}
                {[
                    [115, 145, 225, 195],
                    [225, 195, 255, 150],
                    [115, 145, 165, 248],
                    [165, 248, 140, 210],
                ].map(([x1, y1, x2, y2], i) => (
                    <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5"
                        className="text-indigo-400"
                        initial={{ pathLength: 0, opacity: 0 }} animate={isInView ? { pathLength: 1, opacity: 0.5 } : {}}
                        transition={{ duration: 0.8, delay: 2.4 + i * 0.15 }} />
                ))}
            </svg>
        </div>
    );
};

const SpeedBack = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <div ref={ref} className="absolute bottom-0 right-0 pointer-events-none overflow-hidden opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-700">
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                {/* Speedometer arc */}
                <motion.path d="M20 120 A70 70 0 1 1 140 120" stroke="currentColor" strokeWidth="1" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.5 }} />
                {/* Needle */}
                <motion.line x1="80" y1="120" x2="115" y2="55" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                    initial={{ rotate: -90, originX: "80px", originY: "120px" }}
                    animate={isInView ? { rotate: 30 } : {}}
                    transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }} />
                <circle cx="80" cy="120" r="5" fill="currentColor" opacity="0.6" />
                {/* Tick marks */}
                {[0, 30, 60, 90, 120, 150, 180].map((deg, i) => {
                    const rad = ((deg - 180) * Math.PI) / 180;
                    const x1 = 80 + 70 * Math.cos(rad);
                    const y1 = 120 + 70 * Math.sin(rad);
                    const x2 = 80 + 62 * Math.cos(rad);
                    const y2 = 120 + 62 * Math.sin(rad);
                    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.8" />;
                })}
            </svg>
        </div>
    );
};

const DataBack = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const bars = [60, 80, 50, 95, 70, 85, 45];
    return (
        <div ref={ref} className="absolute bottom-0 right-0 pointer-events-none overflow-hidden opacity-[0.08] group-hover:opacity-[0.15] transition-opacity duration-700">
            <svg width="150" height="120" viewBox="0 0 150 120" fill="none">
                {bars.map((h, i) => (
                    <motion.rect key={i}
                        x={i * 20 + 5} y={120 - h}
                        width="14" height={h} rx="3"
                        fill="currentColor"
                        initial={{ scaleY: 0, originY: "120px" }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }} />
                ))}
            </svg>
        </div>
    );
};

const ExportBack = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <div ref={ref} className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.07] group-hover:opacity-[0.13] transition-opacity duration-700">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                {/* Table-like grid */}
                {[20, 45, 70, 95].map((y, i) => (
                    <motion.line key={i} x1="10" y1={y} x2="110" y2={y} stroke="currentColor" strokeWidth="0.6"
                        initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 0.6, delay: i * 0.15 }} />
                ))}
                {[10, 45, 80, 110].map((x, i) => (
                    <motion.line key={i} x1={x} y1="20" x2={x} y2="95" stroke="currentColor" strokeWidth="0.6"
                        initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                        transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }} />
                ))}
                {/* Arrow pointing down-right */}
                <motion.path d="M50 40 L85 40 L85 75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.8, delay: 1 }} />
                <motion.path d="M78 68 L85 75 L92 68" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.4, delay: 1.6 }} />
            </svg>
        </div>
    );
};

const DashboardBack = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <div ref={ref} className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-700">
            <svg width="280" height="140" viewBox="0 0 280 140" fill="none" className="translate-x-8">
                {/* Window chrome */}
                <motion.rect x="10" y="10" width="260" height="120" rx="8" stroke="currentColor" strokeWidth="0.8"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.2 }} />
                <motion.line x1="10" y1="28" x2="270" y2="28" stroke="currentColor" strokeWidth="0.6"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 }} />
                {/* Dots */}
                {[22, 32, 42].map((x, i) => (
                    <motion.circle key={i} cx={x} cy="19" r="3" fill="currentColor"
                        initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: 0.9 + i * 0.1 }} />
                ))}
                {/* Sidebar */}
                <motion.line x1="70" y1="28" x2="70" y2="130" stroke="currentColor" strokeWidth="0.6"
                    initial={{ pathLength: 0 }} animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1 }} />
                {/* Content rows */}
                {[45, 60, 75, 90, 105].map((y, i) => (
                    <motion.rect key={i} x="82" y={y} width={60 + (i % 3) * 25} height="8" rx="2" fill="currentColor" opacity="0.4"
                        initial={{ scaleX: 0, originX: "82px" }} animate={isInView ? { scaleX: 1 } : {}}
                        transition={{ duration: 0.5, delay: 1.1 + i * 0.1 }} />
                ))}
            </svg>
        </div>
    );
};

// ─── Animated Stat ────────────────────────────────────────────────────────────

const AnimatedStat = ({ value, suffix = "", label }) => {
    const [display, setDisplay] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        const controls = animate(0, value, {
            duration: 1.5, ease: "easeOut",
            onUpdate: (v) => setDisplay(Math.round(v)),
        });
        return controls.stop;
    }, [isInView, value]);

    return (
        <div ref={ref} className="flex flex-col">
            <span className="text-2xl font-black tracking-tight text-neutral-900 tabular-nums">{display}{suffix}</span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-neutral-400 mt-0.5">{label}</span>
        </div>
    );
};

// ─── Feature Data ─────────────────────────────────────────────────────────────

const features = [
    {
        icon: <GlobeIcon />,
        title: "Global Precision Mapping",
        desc: "Pinpoint hyper-specific niches anywhere on Earth. Dentists in Miami, plumbers in London, gyms in Sydney—results generated in seconds.",
        span: "lg:col-span-2 lg:row-span-2",
        accent: "from-indigo-500 to-blue-500",
        accentColor: "text-indigo-600",
        accentBorder: "border-indigo-100 group-hover:border-indigo-200",
        iconBg: "bg-indigo-50 text-indigo-600",
        visual: <GlobeBack />,
        stat: { value: 180, suffix: "+", label: "Countries" },
        large: true,
    },
    {
        icon: <BoltIcon />,
        title: "Instant Extraction",
        desc: "Scan Map databases in real time. Get up to 60 verified leads per query, instantly, with no code required.",
        span: "lg:col-span-1 lg:row-span-1",
        accent: "from-slate-700 to-slate-900",
        accentColor: "text-slate-700",
        accentBorder: "border-slate-100 group-hover:border-slate-200",
        iconBg: "bg-slate-100 text-slate-700",
        visual: <SpeedBack />,
        stat: { value: 60, suffix: "+", label: "Leads / query" },
    },
    {
        icon: <DatabaseIcon />,
        title: "Deep Enrichment",
        desc: "Don't just find names. Get verified phone numbers, websites, emails, and local ratings included automatically.",
        span: "lg:col-span-1 lg:row-span-1",
        accent: "from-emerald-600 to-teal-600",
        accentColor: "text-emerald-700",
        accentBorder: "border-emerald-100 group-hover:border-emerald-200",
        iconBg: "bg-emerald-50 text-emerald-700",
        visual: <DataBack />,
        stat: { value: 7, suffix: "", label: "Data fields" },
    },
    {
        icon: <ExportIcon />,
        title: "One-Click CSV Export",
        desc: "Download pristine, ready-to-import spreadsheets. Plug directly into Apollo, Lemlist, or HubSpot in seconds.",
        span: "lg:col-span-1 lg:row-span-1",
        accent: "from-rose-500 to-red-500",
        accentColor: "text-rose-600",
        accentBorder: "border-rose-100 group-hover:border-rose-200",
        iconBg: "bg-rose-50 text-rose-600",
        visual: <ExportBack />,
        stat: { value: 3, suffix: "", label: "CRM integrations" },
    },
    {
        icon: <LayoutIcon />,
        title: "Cloud Dashboard",
        desc: "Save searches, organize target lists, and manage your entire outbound pipeline from a single secure workspace.",
        span: "lg:col-span-2 lg:row-span-1",
        accent: "from-sky-500 to-blue-600",
        accentColor: "text-sky-600",
        accentBorder: "border-sky-100 group-hover:border-sky-200",
        iconBg: "bg-sky-50 text-sky-600",
        visual: <DashboardBack />,
        stat: { value: 99, suffix: "%", label: "Uptime SLA" },
    },
];

// ─── Feature Card ─────────────────────────────────────────────────────────────

const FeatureCard = ({ feature, idx }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: idx * 0.08, type: "spring", bounce: 0.2 }}
            onMouseMove={handleMouseMove}
            className={`group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 ${feature.span}`}
        >
            {/* Soft mouse-follow glow */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
                style={{
                    background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(0,0,0,0.025), transparent 70%)`,
                }}
            />

            {/* Behind-the-card themed SVG visual */}
            {feature.visual}

            {/* Content */}
            <div className="relative z-20 flex flex-col justify-between h-full p-7">
                <div>
                    {/* Icon + accent bar */}
                    <div className="flex items-center gap-3 mb-5">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${feature.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                            {feature.icon}
                        </div>
                        {/* Short accent bar that grows on hover */}
                        <div className={`h-0.5 w-8 rounded-full bg-gradient-to-r ${feature.accent} opacity-50 group-hover:w-12 group-hover:opacity-100 transition-all duration-500`} />
                    </div>

                    <h3 className="mb-2.5 text-lg font-extrabold tracking-tight text-neutral-900">
                        {feature.title}
                    </h3>

                    <p className="text-sm leading-relaxed font-medium text-neutral-500 group-hover:text-neutral-700 transition-colors duration-300">
                        {feature.desc}
                    </p>
                </div>

                {/* Stat row */}
                <div className={`mt-6 pt-5 border-t ${feature.accentBorder} transition-colors duration-300`}>
                    <AnimatedStat value={feature.stat.value} suffix={feature.stat.suffix} label={feature.stat.label} />
                </div>
            </div>
        </motion.div>
    );
};

// ─── Section ──────────────────────────────────────────────────────────────────

const Features = () => {
    return (
        <section id="features" className="relative bg-[#fafafa] py-28 overflow-hidden border-t border-neutral-100">

            {/* Subtle background texture */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_50%,transparent_100%)] opacity-25 pointer-events-none" />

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
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        Platform Capabilities
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
                        A prospect database{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
                            designed for scale
                        </span>.
                    </h2>
                    <p className="mt-5 text-base font-medium text-neutral-500 leading-relaxed">
                        Engineered to replace slow manual research with instant mapping technology and robust data enrichment.
                    </p>
                </motion.div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-3 auto-rows-[minmax(240px,1fr)]">
                    {features.map((feature, idx) => (
                        <FeatureCard key={idx} feature={feature} idx={idx} />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Features;