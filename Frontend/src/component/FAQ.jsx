import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
    {
        q: "How accurate is the data?",
        a: "We pull exactly what is currently public on Google Maps. Because it's live data, the accuracy is essentially 99%. If a business has an email or website listed, you'll get it.",
    },
    {
        q: "Do I need a credit card to start?",
        a: "No. The 3-day trial is completely free and doesn't require payment details. You only pay when you're ready to subscribe.",
    },
    {
        q: "How does the export work?",
        a: "Every search result can be exported instantly to a CSV file. The file is formatted cleanly to be uploaded directly into CRM tools like Apollo, Lemlist, or Hubspot.",
    },
    {
        q: "Are there any hidden fees?",
        a: "None. You pay a flat monthly rate for your query limit. That's it.",
    },
    {
        q: "Can I cancel anytime?",
        a: "Yes. All our plans are month-to-month by default (unless you choose annual). Cancel from your dashboard with one click.",
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section id="faq" className="bg-white py-32">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="text-center"
                >
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase border border-blue-100">
                        FAQ
                    </span>
                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                        Common questions.
                    </h2>
                </motion.div>

                {/* Accordion */}
                <div className="mt-20 space-y-4">
                    {faqs.map((faq, idx) => {
                        const isOpen = openIndex === idx;

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: idx * 0.1, type: "spring" }}
                                className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm transition-colors hover:border-neutral-300"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className="flex w-full items-center justify-between p-6 text-left focus:outline-none group"
                                >
                                    <span className={`text-lg font-extrabold transition-colors ${isOpen ? "text-blue-600" : "text-neutral-900 group-hover:text-blue-600"}`}>
                                        {faq.q}
                                    </span>
                                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-200 transition-all duration-300 group-hover:bg-blue-50 group-hover:ring-blue-200 ${isOpen ? "bg-blue-600 text-white ring-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600" : "text-neutral-500"}`}>
                                        <svg
                                            className={`h-4 w-4 transition-transform duration-500 ${isOpen ? "rotate-45" : ""
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="3"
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
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 pt-2">
                                                <p className="border-l-4 border-blue-200 pl-4 text-base font-medium leading-relaxed text-neutral-500">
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
            </div>
        </section>
    );
};

export default FAQ;
