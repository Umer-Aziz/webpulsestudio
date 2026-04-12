"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Category = "All" | "Health & Wellness" | "Trades" | "Restaurants" | "Professional Services";

interface Project {
  id: number;
  name: string;
  category: Category;
  tagline: string;
  result1: string;
  result2: string;
  gradient: string;
  accentColor: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Fresh Start Physio",
    category: "Health & Wellness",
    tagline: "Leeds physiotherapy clinic",
    result1: "↑ 156% more enquiries",
    result2: "★ 4.9 Google rating",
    gradient: "linear-gradient(135deg, #1e3a5f 0%, #0d1b2a 100%)",
    accentColor: "#3b82f6",
  },
  {
    id: 2,
    name: "Henderson's Plumbing",
    category: "Trades",
    tagline: "Bradford emergency plumber",
    result1: "↑ 3× more call volume",
    result2: "Page 1 Google in 6 weeks",
    gradient: "linear-gradient(135deg, #1a2f1a 0%, #0d1a0d 100%)",
    accentColor: "#22c55e",
  },
  {
    id: 3,
    name: "The Rustic Fork",
    category: "Restaurants",
    tagline: "Harrogate farm-to-table bistro",
    result1: "↑ 89% online bookings",
    result2: "Featured in Harrogate Advertiser",
    gradient: "linear-gradient(135deg, #2d1a0e 0%, #1a0e06 100%)",
    accentColor: "#f97316",
  },
  {
    id: 4,
    name: "Leeds Law Partners",
    category: "Professional Services",
    tagline: "City-centre solicitors",
    result1: "↑ 2× lead generation",
    result2: "↓ 40% bounce rate",
    gradient: "linear-gradient(135deg, #1e1a3f 0%, #110e26 100%)",
    accentColor: "#8b5cf6",
  },
  {
    id: 5,
    name: "Serenity Yoga Studio",
    category: "Health & Wellness",
    tagline: "Sheffield wellness centre",
    result1: "Fully booked in 2 months",
    result2: "↑ 210% social referrals",
    gradient: "linear-gradient(135deg, #2d1f3d 0%, #1a1225 100%)",
    accentColor: "#ec4899",
  },
  {
    id: 6,
    name: "Harrogate Builders",
    category: "Trades",
    tagline: "Premium residential builders",
    result1: "↑ 4× quote requests",
    result2: "Top 3 for 'builders Harrogate'",
    gradient: "linear-gradient(135deg, #1f2d1a 0%, #111a0d 100%)",
    accentColor: "#06b6d4",
  },
];

const categories: Category[] = [
  "All",
  "Health & Wellness",
  "Trades",
  "Restaurants",
  "Professional Services",
];

const proofMetrics = [
  { value: "50+", label: "Websites Delivered" },
  { value: "162%", label: "Avg Enquiry Growth" },
  { value: "4.9/5", label: "Client Satisfaction" },
];

export default function Portfolio() {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative overflow-hidden bg-[#090f18] py-24 lg:py-32">
      {/* Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 55% at 5% -10%, rgba(59,130,246,0.2), transparent 62%), radial-gradient(ellipse 65% 50% at 98% 8%, rgba(6,182,212,0.16), transparent 60%), radial-gradient(ellipse 55% 45% at 50% 110%, rgba(99,102,241,0.14), transparent 64%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 18px), repeating-linear-gradient(40deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 22px)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.38) 0.8px, transparent 0.8px)",
          backgroundSize: "3px 3px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-12 text-center lg:mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7dd3fc]">
            Our Work
          </span>
          <h2 className="mb-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            Recent Work Built To
            <span className="block bg-gradient-to-r from-[#93c5fd] via-[#67e8f9] to-[#a5b4fc] bg-clip-text text-transparent">
              Look Premium and Perform
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/65">
            Real websites for Yorkshire businesses, combining brand-level design with
            measurable growth in enquiries, bookings and qualified leads.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {proofMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/12 bg-white/[0.045] px-4 py-3 text-center backdrop-blur-sm"
              >
                <p className="text-xl font-black text-white">{metric.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="mb-12 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#0b1220]/70 p-2 shadow-[0_18px_45px_-30px_rgba(2,6,23,1)] backdrop-blur-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  active === cat
                    ? "bg-[#2563eb] text-white shadow-lg shadow-blue-500/30"
                    : "border border-transparent text-white/60 hover:border-white/10 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const isFeatured = active === "All" && i === 0;

              return (
                <motion.div
                  key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.38 }}
                whileHover={{ y: -8 }}
                className={`group relative cursor-default overflow-hidden rounded-3xl border border-white/12 bg-white/[0.045] backdrop-blur-md ${
                  isFeatured ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "linear-gradient(0deg, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Preview */}
                <div
                  className={`relative flex items-end p-5 ${isFeatured ? "h-56" : "h-48"}`}
                  style={{ background: project.gradient }}
                >
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(15,23,42,0.16) 0%, rgba(15,23,42,0.68) 100%)",
                    }}
                  />

                  {/* pseudo screenshot */}
                  <div className="absolute left-5 right-5 top-5 rounded-xl border border-white/15 bg-black/20 p-3 backdrop-blur-sm">
                    <div className="mb-2 flex items-center gap-1.5">
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                      <div className="ml-2 h-2 w-24 rounded-full bg-white/20" />
                    </div>
                    <div className="mb-2 h-2.5 w-1/2 rounded bg-white/30" />
                    <div className="mb-1.5 h-2 w-2/3 rounded bg-white/15" />
                    <div className="h-2 w-1/2 rounded bg-white/10" />
                  </div>

                  {/* Browser mockup bar */}
                  <div className="relative z-10 flex w-full items-end justify-between gap-3">
                    <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85">
                      Case Study
                    </span>
                    <span
                      className="rounded-full px-2.5 py-1 text-xs font-semibold"
                      style={{
                        background: `${project.accentColor}30`,
                        color: "#ffffff",
                        border: `1px solid ${project.accentColor}66`,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 lg:p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="mb-1 text-lg font-bold text-white lg:text-xl">{project.name}</h3>
                      <p className="text-sm text-white/55">{project.tagline}</p>
                    </div>
                    <div
                      className="mt-0.5 h-2.5 w-2.5 flex-shrink-0 rounded-full"
                      style={{ background: project.accentColor }}
                    />
                  </div>

                  <div className="mb-4 grid grid-cols-1 gap-2">
                    {[project.result1, project.result2].map((r) => (
                      <div
                        key={r}
                        className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5"
                      >
                        <span className="text-sm font-semibold text-white/90">{r}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                      Strategy + Design + Build
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: project.accentColor }}
                    >
                      View approach
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
