import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
    { name: "Features", link: "#features" },
    { name: "How it works", link: "#how-it-works" },
    { name: "Pricing", link: "#pricing" },
];

export default function NavbarComponent() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        // Initial check
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-[100] transition-all duration-500 pointer-events-none",
                scrolled ? "py-4" : "py-6"
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pointer-events-auto">
                <nav
                    className={cn(
                        "relative flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300",
                        scrolled
                            ? "bg-white/70 backdrop-blur-xl border border-neutral-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                            : "bg-transparent border border-transparent"
                    )}
                >
                    {/* Logo */}
                    <a
                        href="/"
                        className="group relative z-20 flex items-center gap-2.5 px-2 py-1 transition-opacity"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-black">
                            Tonleads
                        </span>
                    </a>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex lg:items-center lg:justify-center">
                        <div className="flex items-center gap-1 rounded-full bg-white/60 p-1.5 backdrop-blur-md border border-neutral-200/50 shadow-sm">
                            {navItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.link}
                                    onMouseEnter={() => setHoveredIndex(idx)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className="relative rounded-full px-5 py-2 text-sm font-extrabold text-neutral-900 transition-colors hover:text-black"
                                >
                                    {hoveredIndex === idx && (
                                        <motion.div
                                            layoutId="nav-hover-pill"
                                            className="absolute inset-0 z-0 rounded-full bg-black/5"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Buttons */}
                    <div className="hidden lg:flex lg:items-center lg:gap-3 lg:px-2">
                        <Link
                            to="/login"
                            className="rounded-full px-5 py-2.5 text-sm font-extrabold text-neutral-800 transition-colors hover:text-black hover:bg-neutral-100"
                        >
                            Log in
                        </Link>
                        <Link
                            to="/signup"
                            className="rounded-full bg-black px-6 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_14px_0_rgb(0,0,0,0.15)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)]"
                        >
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100/80 text-neutral-900 transition-colors hover:bg-neutral-200/80 lg:hidden"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>

                </nav>

                {/* Mobile Navigation Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="absolute inset-x-4 top-[calc(100%+0.5rem)] origin-top rounded-[2rem] border border-neutral-200/60 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl lg:hidden pointer-events-auto"
                        >
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col gap-1">
                                    {navItems.map((item, idx) => (
                                        <a
                                            key={idx}
                                            href={item.link}
                                            onClick={() => setIsOpen(false)}
                                            className="rounded-2xl px-4 py-3 text-lg font-extrabold text-neutral-900 transition-colors hover:bg-neutral-100"
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                                <div className="h-px bg-neutral-200/70" />
                                <div className="flex flex-col gap-3">
                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-base font-extrabold text-neutral-900 shadow-sm transition-all hover:bg-neutral-50"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/signup"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center rounded-2xl bg-black px-4 py-3 text-base font-extrabold text-white shadow-md transition-all hover:bg-neutral-800"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
