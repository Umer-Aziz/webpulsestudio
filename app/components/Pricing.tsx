"use client";

import { motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

interface Plan {
  name: string;
  price: string;
  tagline: string;
  idealFor: string;
  timeline: string;
  features: string[];
  cta: string;
  popular: boolean;
  popularLabel?: string;
}

interface TrustPoint {
  label: string;
}

const plans = [
  {
    name: "Starter",
    price: "£499",
    tagline: "Launch fast with a polished online presence",
    idealFor: "Solo founders and early-stage local businesses",
    timeline: "2 weeks",
    features: [
      "5-page custom website",
      "Mobile responsive design",
      "Contact form setup",
      "Basic on-page SEO",
      "Google Analytics",
      "1 month free support",
      "Launch quality assurance checklist",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
  {
    name: "Business",
    price: "£999",
    tagline: "Best-value package for serious growth",
    idealFor: "Established businesses ready to scale enquiries",
    timeline: "3 weeks",
    features: [
      "Up to 10-page custom website",
      "Premium bespoke design",
      "Booking / enquiry system",
      "Advanced SEO & keyword strategy",
      "Google Business Profile setup",
      "Speed & performance optimisation",
      "3 months free support",
      "Conversion-focused content guidance",
    ],
    cta: "Book Strategy Call",
    popular: true,
    popularLabel: "Most Popular",
  },
  {
    name: "Pro",
    price: "£1,999",
    tagline: "Full performance package for ambitious brands",
    idealFor: "Teams needing deeper integrations and flexibility",
    timeline: "4 weeks",
    features: [
      "Unlimited pages",
      "Custom functionality & integrations",
      "E-commerce ready",
      "Premium SEO package",
      "Priority build queue",
      "CMS training session",
      "6 months free support",
      "Advanced analytics and attribution setup",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
] satisfies Plan[];

const trustPoints: TrustPoint[] = [
  { label: "Fixed one-time project fees" },
  { label: "Clear scope before build starts" },
  { label: "No hidden charges or surprise add-ons" },
];

const includedForAll = [
  "Mobile-first responsive build",
  "Speed optimization baseline",
  "On-page SEO foundations",
  "Analytics and tracking setup",
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-[#f7faff] py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 55% at 0% -15%, rgba(59,130,246,0.13), transparent 62%), radial-gradient(ellipse 60% 45% at 100% 0%, rgba(6,182,212,0.1), transparent 60%), radial-gradient(ellipse 45% 35% at 50% 108%, rgba(99,102,241,0.08), transparent 64%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.24]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(15,23,42,0.03) 0 1px, transparent 1px 18px), repeating-linear-gradient(35deg, rgba(15,23,42,0.02) 0 1px, transparent 1px 20px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-[#bfdbfe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
            Pricing
          </span>
          <h2 className="mb-5 text-3xl font-black leading-tight text-[#020617] sm:text-4xl lg:text-5xl">
            Websites Built for Growth
            <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#6366f1] bg-clip-text text-transparent">
              Clear Pricing. Serious Results.
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#475569]">
            Structured packages designed for different growth stages, so you can choose
            the right level confidently and scale when your business is ready.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {trustPoints.map((item) => (
              <span
                key={item.label}
                className="rounded-full border border-[#dbeafe] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#334155]"
              >
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -7 }}
              className={`relative flex flex-col rounded-3xl border p-7 lg:p-8 ${
                plan.popular
                  ? "md:-translate-y-2 border-[#2563eb] bg-[#0b1220] shadow-[0_30px_70px_-35px_rgba(37,99,235,0.72)]"
                  : "border-[#dbe7ff] bg-white shadow-[0_22px_50px_-35px_rgba(15,23,42,0.45)]"
              }`}
            >
              {plan.popular && (
                <div
                  className="pointer-events-none absolute -inset-2 rounded-[1.8rem] opacity-55 blur-xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at top, rgba(59,130,246,0.45), transparent 62%)",
                  }}
                />
              )}

              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background: plan.popular
                    ? "linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 45%, rgba(255,255,255,0) 100%)"
                    : "linear-gradient(160deg, rgba(37,99,235,0.06) 0%, rgba(37,99,235,0) 55%)",
                }}
              />

              {/* Popular badge */}
              {plan.popularLabel && (
                <div className="absolute right-5 top-5 z-20">
                  <span className="rounded-full border border-white/20 bg-[#3b82f6] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.1em] text-white shadow-lg shadow-blue-500/35 whitespace-nowrap">
                    {plan.popularLabel}
                  </span>
                </div>
              )}

              <div className={`relative z-10 mb-6 ${plan.popular ? "pr-28" : ""}`}>
                <span
                  className={`mb-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                    plan.popular
                      ? "border border-white/20 bg-white/[0.06] text-[#7dd3fc]"
                      : "border border-[#dbeafe] bg-[#eff6ff] text-[#2563eb]"
                  }`}
                >
                  {plan.name} Plan
                </span>
                <h3
                  className={`mb-1 text-xl font-bold ${
                    plan.popular ? "text-white" : "text-[#0f172a]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${plan.popular ? "text-white/60" : "text-[#64748b]"}`}
                >
                  {plan.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="relative z-10 mb-6">
                <div
                  className={`text-5xl font-black tracking-tight ${
                    plan.popular ? "text-white" : "text-[#0f172a]"
                  }`}
                >
                  {plan.price}
                </div>
                <div
                  className={`mt-1 text-sm ${
                    plan.popular ? "text-white/40" : "text-[#94a3b8]"
                  }`}
                >
                  one-time project fee
                </div>
              </div>

              <div
                className={`relative z-10 mb-7 rounded-2xl border px-4 py-3 text-sm ${
                  plan.popular
                    ? "border-white/15 bg-white/[0.04] text-white/80"
                    : "border-[#e2e8f0] bg-[#f8fafc] text-[#475569]"
                }`}
              >
                <p className="font-semibold">Ideal for: {plan.idealFor}</p>
                <p className={`mt-1 text-xs ${plan.popular ? "text-white/55" : "text-[#64748b]"}`}>
                  Typical delivery timeline: {plan.timeline}
                </p>
              </div>

              {/* Features */}
              <ul className="relative z-10 mb-8 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#3b82f6]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-white/78" : "text-[#475569]"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.button
                type="button"
                onClick={openCalendly}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`relative z-10 block w-full rounded-xl py-3.5 text-center text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                  plan.popular
                    ? "bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                    : "bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#0f172a]"
                }`}
              >
                {plan.cta}
              </motion.button>

              <p
                className={`relative z-10 mt-3 text-center text-xs ${
                  plan.popular ? "text-white/50" : "text-[#64748b]"
                }`}
              >
                Scope confirmed before development starts.
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-7 grid grid-cols-1 gap-3 rounded-2xl border border-[#dbe7ff] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {includedForAll.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#dbeafe] text-[#2563eb]">
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm font-medium text-[#334155]">{item}</span>
            </div>
          ))}
        </motion.div>

        {/* ── Care Plan — featured card ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="relative overflow-hidden rounded-3xl border border-[#1e3a5f] bg-[#060e1c]"
        >
          {/* Atmosphere glows */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 75% 65% at 0% 50%, rgba(59,130,246,0.18), transparent 58%), radial-gradient(ellipse 55% 55% at 100% 50%, rgba(6,182,212,0.12), transparent 58%)",
            }}
          />
          {/* Top accent line */}
          <div
            className="absolute left-0 right-0 top-0 h-[2px]"
            style={{
              background: "linear-gradient(90deg, #3b82f6 0%, #06b6d4 50%, transparent 100%)",
            }}
          />

          <div className="relative z-10 p-7 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

              {/* ── Left: copy + features ── */}
              <div className="flex-1">
                {/* Status badges */}
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#3b82f6]/30 bg-[#3b82f6]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#60a5fa]">
                    Optional Add-On
                  </span>
                  <span className="rounded-full border border-[#22c55e]/25 bg-[#22c55e]/10 px-3 py-1 text-[11px] font-bold text-[#4ade80]">
                    ✓ No lock-in · Cancel anytime
                  </span>
                </div>

                <h3 className="mb-1 text-2xl font-black leading-tight text-white lg:text-3xl">
                  Website Care Plan
                </h3>
                <p className="mb-4 text-xl font-bold text-[#60a5fa]">£149 / month</p>

                <p className="mb-7 max-w-xl text-sm leading-relaxed text-white/60">
                  Your website is your 24/7 sales asset — don&apos;t let it go stale or go down.
                  We handle every maintenance task every month so you can focus on running your
                  business, not managing hosting panels.
                </p>

                {/* Features grid — outcome-focused copy */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    "Monthly security scans & hardening",
                    "Daily automated cloud backups",
                    "Performance monitoring & monthly report",
                    "Plugin & software updates handled",
                    "Priority support — fixes within 24 hrs",
                    "Minor content edits included",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3b82f6]/18">
                        <svg className="h-3 w-3 text-[#60a5fa]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-sm text-white/75">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Right: price card + CTA ── */}
              <div className="lg:w-60 shrink-0">
                <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                    Monthly Fee
                  </p>
                  <p className="text-5xl font-black text-white">£149</p>
                  <p className="mt-1 text-sm text-white/35">per month</p>
                  <div className="my-4 h-px bg-white/10" />
                  <p className="text-[11px] leading-relaxed text-white/45">
                    Add to any package or start as a standalone service after launch.
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={openCalendly}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(59,130,246,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  className="mb-2 w-full cursor-pointer rounded-xl bg-[#3b82f6] px-6 py-3.5 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2563eb]"
                >
                  Add Care Plan →
                </motion.button>
                <p className="text-center text-xs text-white/28">
                  No commitment · Cancel any time
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
