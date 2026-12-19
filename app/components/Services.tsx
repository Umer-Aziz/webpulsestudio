"use client";
import HeroWelcome from "./HeroWelcome";
import { useRef } from "react";
import CompanionRail from "./CompanionRail";

import { motion, useReducedMotion, useInView } from "framer-motion";
import type { ReactNode } from "react";

interface Service {
  step: string;
  category: string;
  title: string;
  description: string;
  outcomes: [string, string, string?];
  accent: string;
  glow: string;
  span: 1 | 2;
  icon: ReactNode;
}

const services: Service[] = [
  {
    step: "01",
    category: "Design",
    title: "Custom Website Design",
    description:
      "Bespoke visual systems shaped around your brand voice, built to turn first-time visitors into qualified leads.",
    outcomes: [
      "Premium first impression in under 3 seconds",
      "Clear call paths that increase enquiries",
      "Conversion focused page architecture",
    ],
    accent: "#3b82f6",
    glow: "rgba(59,130,246,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "02",
    category: "Experience",
    title: "Mobile Responsive Build",
    description:
      "Every screen gets a tailored layout so your business looks polished on phones, tablets and desktop displays.",
    outcomes: [
      "Flawless UX from 320px to ultrawide",
      "Fast touch-first interactions",
      "No broken layouts on new devices",
    ],
    accent: "#06b6d4",
    glow: "rgba(6,182,212,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "03",
    category: "SEO",
    title: "SEO Optimisation",
    description:
      "Technical SEO baked in from day one with clean structure, fast pages and local search visibility foundations.",
    outcomes: [
      "Core Web Vitals friendly performance",
      "Location-targeted local visibility",
      "Search-ready metadata and schema",
    ],
    accent: "#8b5cf6",
    glow: "rgba(139,92,246,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    step: "04",
    category: "Automation",
    title: "Booking and Lead Automation",
    description:
      "Smart forms and booking flows that route leads instantly to your inbox, calendar and CRM pipelines.",
    outcomes: [
      "Instant enquiry alerts",
      "Calendar and CRM integration",
      "Less manual admin every week",
    ],
    accent: "#0ea5e9",
    glow: "rgba(14,165,233,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "05",
    category: "Care",
    title: "Security and Maintenance",
    description:
      "Continuous updates, backups and hardening so your website stays secure, stable and reliable month after month.",
    outcomes: [
      "24/7 uptime and issue monitoring",
      "Scheduled updates and backups",
      "Priority fix response when needed",
    ],
    accent: "#22c55e",
    glow: "rgba(34,197,94,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    step: "06",
    category: "Local",
    title: "Local Search Setup",
    description:
      "Google Business profile tuning and citation consistency to help nearby customers discover and trust you faster.",
    outcomes: [
      "Google profile optimised",
      "Accurate local citation footprint",
      "Higher intent traffic from nearby",
    ],
    accent: "#6366f1",
    glow: "rgba(99,102,241,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Services() {
  const reduced = useReducedMotion();
  const welcomeRef=useRef<HTMLDivElement>(null);
  const welcomeVisible=useInView(welcomeRef,{amount:.35});
  return (
    <section id="services" data-nav-theme="dark" className="relative overflow-hidden bg-[#0a0f17] pt-28 pb-12 lg:pt-32 lg:pb-16">
      {/* base canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(165deg, #090d15 0%, #0e1420 42%, #0b111c 100%)",
        }}
      />

      {/* color atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 85% 55% at 8% -12%, rgba(56,189,248,0.18), transparent 62%), radial-gradient(ellipse 70% 52% at 100% 8%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(ellipse 60% 48% at 50% 110%, rgba(20,184,166,0.15), transparent 64%)",
        }}
      />

      {/* contour texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.22]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(120deg, rgba(148,163,184,0.05) 0 1px, transparent 1px 18px), repeating-linear-gradient(35deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 24px)",
        }}
      />

      {/* fine grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.09]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.45) 0.75px, transparent 0.75px)",
          backgroundSize: "2.8px 2.8px",
        }}
      />

      {/* edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 30%, rgba(2,6,23,0.58) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="relative mb-9 grid items-center gap-6 lg:mb-12 lg:grid-cols-[minmax(260px,30%)_minmax(0,1fr)]"><motion.div
          className="text-center lg:col-start-2 lg:row-start-1"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex items-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7dd3fc]">
            Services
          </span>
          <h1 className="mb-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Designed to attract.
            <span className="block bg-gradient-to-r from-[#93c5fd] via-[#67e8f9] to-[#a5b4fc] bg-clip-text text-transparent">
              Built to convert.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/70">
            We design each touchpoint to remove friction and increase trust, so more of
            the right visitors enquire, book and become long-term customers.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              "Brand Positioning",
              "Lead Conversion",
              "Local Visibility",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-wide text-white/80"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div><div ref={welcomeRef} className="relative lg:col-start-1 lg:row-start-1"><HeroWelcome visible={welcomeVisible}/></div></div>

        {/* Bento grid */}
        <CompanionRail kind="web"><div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={reduced ? false : { opacity: 0.65, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.08 }}
              transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : (i % 2) * 0.04 }}
              whileHover={reduced ? {} : { y: -4 }}
              className={`group relative cursor-default overflow-hidden rounded-3xl border border-white/[0.14] bg-white/[0.05] shadow-[0_20px_55px_-30px_rgba(2,6,23,0.9)] backdrop-blur-md ${
                ""
              }`}
              style={{ boxShadow: `0 0 0 0 ${service.glow}` }}
            >
              {/* soft sheen */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 36%, rgba(255,255,255,0) 72%)",
                }}
              />

              {/* glow ring */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ boxShadow: `inset 0 0 0 1px ${service.accent}55, 0 0 30px -10px ${service.glow}` }}
              />

              {/* tint wash */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(ellipse 75% 75% at 0% 0%, ${service.accent}20, transparent 62%)`,
                }}
              />

              {/* top accent */}
              <div
                className="absolute left-0 right-0 top-0 z-10 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, ${service.accent}, transparent 70%)`,
                }}
              />

              {/* decorative step number */}
              <div
                className="pointer-events-none absolute right-4 top-2 text-[80px] font-black leading-none tracking-tight opacity-[0.12] sm:text-[92px]"
                style={{ color: service.accent }}
              >
                {service.step}
              </div>

              {/* icon watermark */}
              <div
                className="pointer-events-none absolute -bottom-5 -right-6 h-32 w-32 opacity-[0.09] sm:h-36 sm:w-36"
                style={{ color: service.accent }}
              >
                {service.icon}
              </div>

              <figure className="relative z-10 m-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f17]">
                  <img src={`/services/${service.step}.webp`} alt={service.title+" illustrative concept"} loading={i < 2 ? "eager" : "lazy"} decoding="async" width={1648} height={928} className="block aspect-video w-full object-contain transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]" />
                  <figcaption className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-1 text-[10px] text-white">Illustrative concept · sample data</figcaption>
                </figure>
              <div className="relative z-10 flex flex-col p-5 lg:p-6">
                <span
                  className="mb-5 self-start rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{
                    color: service.accent,
                    background: `${service.accent}1a`,
                    border: `1px solid ${service.accent}3d`,
                  }}
                >
                  {service.category}
                </span>

                <h3 className="mb-3 text-xl font-bold leading-tight text-white">
                  {service.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-white/70">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-2">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-2.5">
                      <span
                        className="flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full"
                        style={{ background: `${service.accent}24` }}
                      >
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={service.accent}
                          strokeWidth={3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-xs font-medium text-white/80">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div></CompanionRail>

        <motion.p
          className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-white/55"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          Your website is not just a brochure. It should be your hardest working sales
          asset, running every day to attract, qualify and convert higher-value customers.
        </motion.p>
      </div>
    </section>
  );
}
