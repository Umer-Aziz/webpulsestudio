"use client";

import { motion } from "framer-motion";

/* ─── Badge data ────────────────────────────────────────────────── */
const badges = [
  {
    id: "location",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    platform: "Yorkshire Studio",
    value: "Leeds, UK",
    sub: "Serving businesses nationwide",
    accent: "#4285F4",
  },
  {
    id: "delivery",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    platform: "Fast Delivery",
    value: "2–4 Weeks",
    sub: "Strategy to launch, fast",
    accent: "#00B67A",
  },
  {
    id: "registered",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M3 21h18M9 8h1m4 0h1M9 12h1m4 0h1M9 16h1m4 0h1
          M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16" />
      </svg>
    ),
    platform: "UK Registered",
    value: "England & Wales",
    sub: "Aurapulse Ltd, trading as Webpulse",
    accent: "#6366f1",
  },
  {
    id: "ssl",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944
          a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9
          c0 5.591 3.824 10.29 9 11.622
          5.176-1.332 9-6.03 9-11.622
          0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    platform: "SSL & GDPR",
    value: "Fully Secured",
    sub: "Your data is protected",
    accent: "#22c55e",
  },
  {
    id: "founding",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M13 10l-2 5-2-5m2-7l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    platform: "Founding Offer",
    value: "20% Off",
    sub: "3 client spots remaining",
    accent: "#f59e0b",
  },
];

export default function TrustBar() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-[#060c14]">
      {/* Subtle centre glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 120% at 50% 50%, rgba(59,130,246,0.07), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Scrollable on mobile, centered on desktop */}
        <div className="flex items-stretch gap-3 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:justify-center">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.035] px-4 py-3 backdrop-blur-sm"
            >
              {/* Icon */}
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1.5"
                style={{ background: `${badge.accent}18`, color: badge.accent }}
              >
                <div className="h-full w-full">{badge.icon}</div>
              </div>

              {/* Text */}
              <div className="min-w-0">
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.13em] leading-none mb-0.5"
                  style={{ color: badge.accent }}
                >
                  {badge.platform}
                </p>
                <p className="text-white text-sm font-bold leading-tight whitespace-nowrap">
                  {badge.value}
                </p>
                <p className="text-white/38 text-[10px] leading-none mt-0.5 whitespace-nowrap">
                  {badge.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
