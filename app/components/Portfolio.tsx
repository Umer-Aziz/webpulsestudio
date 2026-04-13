"use client";

import { motion } from "framer-motion";

const approachCards = [
  {
    title: "Strategy First",
    description:
      "We start every project by understanding your customers, competitors and goals before writing a single line of code",
    iconGradient: "from-[#2563eb] to-[#3b82f6]",
    shadowColor: "rgba(37,99,235,0.18)",
    number: "01",
    icon: (
      <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "Design That Converts",
    description:
      "Every layout decision is made with one goal: turning visitors into enquiries",
    iconGradient: "from-[#0891b2] to-[#06b6d4]",
    shadowColor: "rgba(8,145,178,0.18)",
    number: "02",
    icon: (
      <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
  },
  {
    title: "Built to Grow",
    description:
      "We build on solid technical foundations so your site performs faster and ranks better from day one",
    iconGradient: "from-[#6366f1] to-[#8b5cf6]",
    shadowColor: "rgba(99,102,241,0.18)",
    number: "03",
    icon: (
      <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

const categories = ["All", "Health & Wellness", "Trades", "Restaurants", "Professional Services"];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden bg-[#f5f9ff] py-24 lg:py-32">

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 76% 52% at 0% -18%, rgba(59,130,246,0.1), transparent 62%), radial-gradient(ellipse 52% 42% at 100% 6%, rgba(6,182,212,0.07), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(15,23,42,0.025) 0 1px, transparent 1px 24px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-[#bfdbfe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
            Our Work
          </span>
          <h2 className="mb-5 text-3xl sm:text-4xl lg:text-5xl font-black text-[#020617] leading-tight">
            Recent Work
            <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#6366f1] bg-clip-text text-transparent">
              Built to Perform
            </span>
          </h2>
          <p className="text-[#475569] text-lg max-w-2xl mx-auto">
            Here&apos;s how we think about building websites that actually grow businesses
          </p>
        </motion.div>

        {/* Filter tabs — Coming Soon */}
        <motion.div
          className="mb-12 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#94a3b8] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
            Portfolio filtering coming soon
          </span>
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#e2e8f0] bg-white p-2 shadow-sm">
            {categories.map((cat, i) => (
              <div
                key={cat}
                className={`relative flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold select-none ${
                  i === 0
                    ? "bg-[#2563eb] text-white shadow-sm"
                    : "text-[#94a3b8] cursor-default"
                }`}
              >
                {cat}
                {i !== 0 && (
                  <span className="rounded-full bg-[#f1f5f9] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#94a3b8]">
                    Soon
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Approach cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 mb-14">
          {approachCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -7 }}
              className="group relative overflow-hidden rounded-3xl bg-white border border-[#e2ecf8] shadow-[0_8px_40px_-12px_rgba(15,23,42,0.12)] transition-all duration-300 hover:shadow-[0_22px_60px_-14px_rgba(15,23,42,0.22)]"
            >
              {/* Gradient top panel */}
              <div
                className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${card.iconGradient}`}
              >
                {/* Grid texture */}
                <div
                  className="absolute inset-0 opacity-[0.11]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                    backgroundSize: "26px 26px",
                  }}
                />
                {/* Radial vignette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.28) 100%)",
                  }}
                />

                {/* Number badge */}
                <span className="absolute top-4 right-4 rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[11px] font-black tracking-widest text-white/75 backdrop-blur-sm">
                  {card.number}
                </span>

                {/* Icon */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-[0_8px_28px_rgba(0,0,0,0.22)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                  {card.icon}
                </div>
              </div>

              {/* Card body */}
              <div className="p-7 lg:p-8">
                <h3 className="mb-3 text-xl font-black text-[#0f172a]">{card.title}</h3>
                <p className="text-[#475569] text-[0.94rem] leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Yorkshire banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="flex flex-col items-center gap-5 rounded-3xl border border-[#bfdbfe] bg-gradient-to-r from-[#eff6ff] via-white to-[#ecfeff] px-8 py-9 text-center shadow-[0_4px_28px_-6px_rgba(59,130,246,0.14)] sm:flex-row sm:text-left"
        >
          <div className="flex-1">
            <p className="mb-1 text-lg font-bold text-[#0f172a]">
              Currently onboarding our first Yorkshire clients
            </p>
            <p className="text-[#64748b] text-sm">
              Want to be featured here?
            </p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1d4ed8]"
          >
            Start Your Project
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
            </svg>
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
