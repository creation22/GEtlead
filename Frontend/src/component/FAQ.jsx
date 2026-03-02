import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// ─── FAQ Data ─────────────────────────────────────────────────────────────────

const faqs = [
    {
        q: "How accurate is the contact data?",
        a: "We pull exactly what is currently public on Google Maps in real-time. Because it's live data rather than a stale cached database, the accuracy is essentially 99%. If a business has an email, phone, or website listed, you will get it.",
    },
    {
        q: "Are the email addresses verified?",
        a: "Yes. We run a proprietary secondary pass to find and verify email addresses associated with the domain names we extract. This ensures lower bounce rates when you plug them into your cold outreach tools.",
    },
    {
        q: "Do I need a credit card to start the free trial?",
        a: "No. The trial is completely free and requires zero payment details. We believe the tool's value should speak for itself before you ever take out your wallet.",
    },
    {
        q: "Does this work outside the United States?",
        a: "Absolutely. Our engine supports global precision mapping. Whether you're targeting real estate agents in Dubai, plumbers in London, or software agencies in Tokyo, you will get localized results.",
    },
    {
        q: "How does the CRM export work?",
        a: "Every search result can be exported instantly to a pristine CSV file. The columns are pre-formatted to map perfectly when uploaded directly into CRMs like HubSpot, Apollo, Lemlist, and Salesforce.",
    },
    {
        q: "Is scraping this data legal and compliant?",
        a: "Yes. We only extract publicly available business information (B2B data) that these companies have intentionally listed for public view. We do not extract personal consumer data (B2C), ensuring compliance with GDPR and CCPA guidelines.",
    },
    {
        q: "What happens if I hit my monthly search limit?",
        a: "We do not hard-stop your workflow immediately. We provide a 10% overflow grace period. If you consistently exceed your limit, we'll prompt you to upgrade your plan from the dashboard.",
    },
    {
        q: "Do you offer API access for custom integrations?",
        a: "Yes. Users on our Agency plan get priority access to our REST API, allowing you to programmatically trigger searches and pipe enriched data directly into your internal tools.",
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0); // Open the first one by default

    return (
        <section id="faq" className="relative bg-white py-32 border-t border-neutral-100">

            <div className="mx-auto max-w-3xl px-6 lg:px-8 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-black tracking-widest text-slate-600 uppercase mb-6">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        Support
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
                        Frequently asked questions
                    </h2>
                    <p className="mt-4 text-[15px] font-medium text-neutral-500">
                        Everything you need to know about the product and billing.
                    </p>
                </motion.div>

                {/* Accordion */}
                <div className="space-y-3">
                    {faqs.map((faq, idx) => {
                        const isOpen = openIndex === idx;

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.4, delay: idx * 0.05 }}
                                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${isOpen ? "bg-slate-50 border-indigo-100 shadow-sm" : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-slate-50/50"
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className="flex w-full items-center justify-between px-6 py-5 text-left focus:outline-none group"
                                >
                                    <span className={`text-[15px] pr-8 font-extrabold transition-colors duration-200 ${isOpen ? "text-indigo-600" : "text-neutral-900 group-hover:text-indigo-600"
                                        }`}>
                                        {faq.q}
                                    </span>
                                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "bg-indigo-100 text-indigo-600" : "bg-neutral-100 text-neutral-400 group-hover:bg-indigo-50 group-hover:text-indigo-500"
                                        }`}>
                                        <svg
                                            className={`h-3 w-3 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="3.5"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </span>
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 w-11/12">
                                                <p className="text-[14.5px] font-medium leading-relaxed text-slate-600">
                                                    {faq.a}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Still have questions CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-between rounded-3xl bg-slate-900 p-8 shadow-xl"
                >
                    <div className="mb-6 sm:mb-0 text-center sm:text-left">
                        <h3 className="text-lg font-black text-white">Still have questions?</h3>
                        <p className="mt-1.5 text-[13px] font-medium text-slate-400">
                            Can't find the answer you're looking for? Please chat to our friendly team.
                        </p>
                    </div>
                    <a
                        href="#"
                        className="rounded-xl bg-indigo-500 px-6 py-3 text-[13px] font-extrabold text-white shadow-[0_4px_14px_0_rgba(99,102,241,0.39)] transition-all hover:bg-indigo-400 hover:shadow-[0_6px_20px_rgba(99,102,241,0.23)] hover:-translate-y-0.5 whitespace-nowrap"
                    >
                        Get in touch
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default FAQ;
