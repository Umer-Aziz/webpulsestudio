"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "How quickly can you launch our website?",
    answer:
      "Most projects launch within 2 to 4 weeks depending on scope, feedback turnaround and required integrations.",
  },
  {
    question: "Do you offer fixed pricing or hourly billing?",
    answer:
      "We work with fixed project pricing, so you know your investment up front before any development starts.",
  },
  {
    question: "Can you redesign our existing website?",
    answer:
      "Yes. We can refresh your current site, improve user flow and conversion performance, or rebuild it from the ground up.",
  },
  {
    question: "Will my website be mobile friendly and SEO ready?",
    answer:
      "Absolutely. Every build is mobile-first, fast-loading, and includes SEO foundations like structure, metadata and technical hygiene.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You can choose ongoing support for updates, security checks, backups and performance monitoring, or manage the site in-house.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "We start with a short strategy call, then gather your goals, services, brand assets and any content you already have.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#f6faff] pt-10 pb-8 lg:pt-14 lg:pb-10">
      <script
        type="application/ld+json"
        // JSON-LD structured data for rich FAQ search results.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 72% 54% at 0% -15%, rgba(59,130,246,0.12), transparent 62%), radial-gradient(ellipse 48% 42% at 100% 10%, rgba(6,182,212,0.08), transparent 58%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(15,23,42,0.02) 0 1px, transparent 1px 22px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <span className="mb-4 inline-flex rounded-full border border-[#bfdbfe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
              FAQ
            </span>
            <h2 className="mb-4 text-3xl font-black leading-tight text-[#020617] sm:text-4xl">
              Questions,
              <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#6366f1] bg-clip-text text-transparent">
                Answered Clearly
              </span>
            </h2>
            <p className="mb-6 text-[#475569] leading-relaxed">
              Everything clients usually ask before starting, explained simply so you can move forward with confidence.
            </p>

            <motion.button
              type="button"
              onClick={openCalendly}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1e293b] cursor-pointer"
            >
              Book Strategy Call
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
              </svg>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-3 lg:col-span-8"
          >
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#dbe5f5] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex((prev) => (prev === i ? -1 : i))}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <span className="text-sm font-semibold text-[#0f172a] sm:text-[0.95rem]">
                      {faq.question}
                    </span>
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[#cbd5e1] bg-[#f8fafc] text-[#334155]">
                      <svg
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 5v14m-7-7h14" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        <div className="border-t border-[#edf2f8] px-5 py-4">
                          <p className="text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
