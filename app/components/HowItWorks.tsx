"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { openCalendly } from "@/app/lib/calendly";

interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  outcome: string;
  accent: string;
  bgTint: string;
  icon: ReactNode;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    label: "Discovery",
    accent: "#2563eb",
    bgTint: "rgba(37,99,235,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Free Discovery Call",
    description:
      "A focused strategy session to map your goals, audience and offer so we build the right site from day one.",
    outcome: "You get: a clear action plan, scope and timeline.",
  },
  {
    number: "02",
    label: "Design + Build",
    accent: "#7c3aed",
    bgTint: "rgba(124,58,237,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
    title: "Design & Build",
    description:
      "We design your pages, write conversion-focused structure and build a polished, fast website for your brand.",
    outcome: "You get: a fully working preview ready for feedback.",
  },
  {
    number: "03",
    label: "Refine + Launch",
    accent: "#0891b2",
    bgTint: "rgba(8,145,178,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M5 3l14 9-14 9V3z" />
      </svg>
    ),
    title: "Review & Launch",
    description:
      "You review, we refine, then launch with clean SEO setup so your site goes live and starts getting discovered quickly.",
    outcome: "You get: launch-ready pages and initial indexing setup.",
  },
  {
    number: "04",
    label: "Growth Support",
    accent: "#059669",
    bgTint: "rgba(5,150,105,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Ongoing Support",
    description:
      "Post-launch care keeps everything secure, optimized and updated so your website keeps performing over time.",
    outcome: "You get: peace of mind with proactive site management.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative overflow-hidden bg-[#f8fbff] py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 45% at 50% -8%, rgba(59,130,246,0.12), transparent 62%), radial-gradient(ellipse 45% 35% at 0% 100%, rgba(6,182,212,0.08), transparent 65%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(30,41,59,0.18) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-16 text-center lg:mb-18"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-[#dbeafe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
            Our Process
          </span>
          <h2 className="mb-5 text-3xl font-black leading-tight text-[#020617] sm:text-4xl lg:text-5xl">
            A Clear 4-Step Process
            <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#059669] bg-clip-text text-transparent">
              From Idea to Launch
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#475569]">
            No confusing handoffs, no agency fog. You always know the next milestone,
            what we are building and what you receive at each stage.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* connector line */}
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-[#2563eb]/20 via-[#0891b2]/45 to-[#059669]/20 lg:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.35)]"
            >
              <div
                className="absolute left-0 right-0 top-0 h-[3px]"
                style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)` }}
              />

              <div
                className="pointer-events-none absolute -right-2 -top-7 text-[90px] font-black leading-none opacity-10"
                style={{ color: step.accent }}
              >
                {step.number}
              </div>

              <div className="relative z-10 mb-5 flex items-center justify-between">
                <span
                  className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{
                    color: step.accent,
                    background: step.bgTint,
                    border: `1px solid ${step.accent}40`,
                  }}
                >
                  {step.label}
                </span>
                <span className="text-xs font-black text-[#94a3b8]">Step {step.number}</span>
              </div>

              <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-xl border"
                style={{
                  color: step.accent,
                  background: step.bgTint,
                  borderColor: `${step.accent}50`,
                }}
              >
                {step.icon}
              </div>

              <h3 className="relative z-10 mb-2 text-lg font-bold text-[#0f172a]">{step.title}</h3>
              <p className="relative z-10 mb-5 text-sm leading-relaxed text-[#64748b]">{step.description}</p>

              <div
                className="relative z-10 mt-auto rounded-xl border px-3 py-2 text-xs font-semibold leading-relaxed"
                style={{
                  color: step.accent,
                  background: step.bgTint,
                  borderColor: `${step.accent}40`,
                }}
              >
                {step.outcome}
              </div>

              {/* desktop arrow */}
              {i < steps.length - 1 && (
                <div className="pointer-events-none absolute -right-3 top-9 z-20 hidden h-6 w-6 items-center justify-center rounded-full border border-[#dbeafe] bg-white text-[#60a5fa] shadow-sm lg:flex">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.button
            type="button"
            onClick={openCalendly}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#1e293b] cursor-pointer"
          >
            Book Strategy Call
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
