"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface TrustSignal {
  label: string;
  value: string;
  description: string;
  accent: string;
  icon: ReactNode;
}

const trustSignals: TrustSignal[] = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      </svg>
    ),
    label: "UK Based",
    value: "Leeds, Yorkshire",
    description:
      "A local team you can reach directly, with no outsourcing or faceless handoffs.",
    accent: "#3b82f6",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    label: "Fast Delivery",
    value: "2–4 Weeks",
    description:
      "A streamlined build process that gets you live quickly without compromising quality.",
    accent: "#06b6d4",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    label: "Personal Service",
    value: "Direct Access",
    description:
      "You work directly with the specialist building your site from first call to launch.",
    accent: "#3b82f6",
  },
];

const proofStats = [
  { value: "2–4 Weeks", label: "Typical delivery" },
  { value: "Direct", label: "No outsourcing, ever" },
  { value: "Yorkshire", label: "Leeds-based studio" },
  { value: "Founding", label: "First clients open now" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#070d17] py-24 lg:py-32">
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 72% 50% at 10% -12%, rgba(59,130,246,0.2), transparent 62%), radial-gradient(ellipse 50% 42% at 102% 8%, rgba(6,182,212,0.16), transparent 58%), radial-gradient(ellipse 40% 34% at 50% 108%, rgba(139,92,246,0.14), transparent 62%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 20px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7dd3fc]">
            About Us
          </span>
          <h2 className="mb-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            Built in Leeds.
            <span className="block bg-gradient-to-r from-[#93c5fd] via-[#67e8f9] to-[#a5b4fc] bg-clip-text text-transparent">
              Trusted by Growing UK Businesses.
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/65">
            We combine strategy, design and development to build websites that help local businesses look credible,
            rank better and convert more enquiries.
          </p>
        </motion.div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/12 bg-white/[0.045] p-7 backdrop-blur-sm lg:col-span-7"
          >
            <h3 className="mb-4 text-2xl font-black leading-tight text-white">
              Local team, national-standard execution.
            </h3>
            <p className="mb-3 text-sm leading-relaxed text-white/68">
              WebPulse Studio started to give Yorkshire businesses access to high-quality digital work without agency overheads.
              We focus on practical outcomes: stronger first impressions, better search visibility and more qualified leads.
            </p>
            <p className="text-sm leading-relaxed text-white/62">
              Our process is direct and transparent. You always know what we are building, when it will be delivered,
              and how each decision supports your growth.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Direct communication",
                "Clear milestones",
                "No hidden costs",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-wide text-white/78"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {trustSignals.map((signal, i) => (
              <motion.div
                key={signal.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="group rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm"
              >
                <div className="mb-3 flex items-start gap-3">
                  <div
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: `${signal.accent}1f`,
                      color: signal.accent,
                    }}
                  >
                    {signal.icon}
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: signal.accent }}>
                      {signal.label}
                    </p>
                    <p className="text-lg font-black text-white">{signal.value}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-white/62">{signal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 text-center backdrop-blur-sm lg:grid-cols-4"
        >
          {proofStats.map((stat) => (
            <div key={stat.label}>
              <div className="mb-1 text-2xl font-black text-white lg:text-3xl">{stat.value}</div>
              <div className="text-xs text-white/50 lg:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
