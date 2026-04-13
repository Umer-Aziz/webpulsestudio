"use client";

import { motion } from "framer-motion";

const benefits = [
  {
    title: "20% Off",
    description: "Any package, founding clients only",
    iconGradient: "from-[#1d4ed8] to-[#3b82f6]",
    glowColor: "rgba(59,130,246,0.2)",
    borderHover: "rgba(59,130,246,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10l-2 5-2-5m2-7l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "Priority Build",
    description: "Jump to the front of the queue",
    iconGradient: "from-[#0891b2] to-[#06b6d4]",
    glowColor: "rgba(6,182,212,0.2)",
    borderHover: "rgba(6,182,212,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Shape Our Story",
    description: "Your review helps us grow",
    iconGradient: "from-[#6366f1] to-[#8b5cf6]",
    glowColor: "rgba(99,102,241,0.2)",
    borderHover: "rgba(99,102,241,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#060d1a] py-24 lg:py-32">

      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 60% at 15% -12%, rgba(59,130,246,0.24), transparent 60%), radial-gradient(ellipse 60% 52% at 88% 8%, rgba(6,182,212,0.15), transparent 58%), radial-gradient(ellipse 55% 45% at 50% 108%, rgba(99,102,241,0.18), transparent 62%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 22px), repeating-linear-gradient(40deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 26px)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 0.75px, transparent 0.75px)",
          backgroundSize: "3px 3px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#93c5fd]">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#60a5fa]" />
            Limited Availability
          </span>
          <h2 className="mb-5 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Become a{" "}
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#a5b4fc] bg-clip-text text-transparent">
              Founding Client
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            We're accepting a small number of founding clients who get premium quality at a reduced rate — in exchange for an honest review after launch.
          </p>
        </motion.div>

        {/* Benefit cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-14">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.05] p-7 lg:p-8 backdrop-blur-md transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.08]"
            >
              {/* Top accent line */}
              <div
                className="absolute left-0 right-0 top-0 h-[1px] rounded-t-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${benefit.borderHover} 50%, transparent 100%)`,
                }}
              />

              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{
                  background: `radial-gradient(ellipse 70% 55% at 50% -5%, ${benefit.glowColor}, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                {/* Gradient icon */}
                <div
                  className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.iconGradient} shadow-lg`}
                >
                  {benefit.icon}
                </div>

                <h3 className="mb-2.5 text-xl font-black text-white">{benefit.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA + urgency */}
        <motion.div
          className="flex flex-col items-center gap-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.4 }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#3b82f6] px-8 py-4 text-sm font-bold text-white shadow-[0_8px_32px_rgba(37,99,235,0.45)] transition-shadow duration-300 hover:shadow-[0_12px_44px_rgba(37,99,235,0.62)]"
          >
            <span>Claim Founding Client Spot</span>
            <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
            </svg>
          </motion.a>

          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#f97316]" />
            <p className="text-sm text-white/50">
              Only{" "}
              <span className="font-bold text-[#fb923c]">3 founding client spots</span>{" "}
              remaining
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
