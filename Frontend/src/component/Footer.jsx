import React from "react";

const Footer = () => {
    return (
        <footer className="border-t border-neutral-200 bg-white pt-16 pb-12">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">

                    {/* Logo Column */}
                    <div className="col-span-2 lg:col-span-2">
                        <a href="#" className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-black text-white">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <span className="text-lg font-black tracking-tighter text-black">Tonleads</span>
                        </a>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">
                            The fastest way to scan directories, build prospect lists, and supercharge your outbound.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Products</h3>
                        <ul className="mt-4 space-y-3">
                            {["Features", "Integrations", "Pricing", "Changelog"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm font-medium text-neutral-600 transition hover:text-black">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Resources</h3>
                        <ul className="mt-4 space-y-3">
                            {["Documentation", "Help Center", "Blog", "Community"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm font-medium text-neutral-600 transition hover:text-black">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Company</h3>
                        <ul className="mt-4 space-y-3">
                            {["About", "Customers", "Careers", "Legal"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm font-medium text-neutral-600 transition hover:text-black">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="mt-16 flex flex-col items-center justify-between border-t border-neutral-100 pt-8 sm:flex-row">
                    <p className="text-xs font-medium text-neutral-500">
                        &copy; {new Date().getFullYear()} Tonleads. All rights reserved.
                    </p>
                    <div className="mt-4 flex gap-6 sm:mt-0">
                        {/* Social icons */}
                        {["X", "GitHub", "LinkedIn"].map((social, i) => (
                            <a key={i} href="#" className="text-neutral-400 transition hover:text-black">
                                <span className="text-sm font-bold">{social}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
