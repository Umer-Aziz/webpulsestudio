"use client";

import { motion } from "framer-motion";

/* ─── Google "G" logo (official 4-colour) ───────────────────────── */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0
           14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94
           c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6
           c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59
           l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78
           l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6
           c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91
           l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/* ─── Trustpilot star logo ──────────────────────────────────────── */
function TrustpilotStar() {
  return (
    <svg viewBox="0 0 126 117" className="w-full h-full" aria-hidden="true">
      <path
        d="M63 0L77.5 44.6H124L85.75 72.2L100.25 116.8L63 89.2L25.75 116.8
           L40.25 72.2L2 44.6H48.5L63 0Z"
        fill="#00B67A"
      />
    </svg>
  );
}

/* ─── Badge data ────────────────────────────────────────────────── */
const badges = [
  {
    id: "google",
    icon: <GoogleG />,
    platform: "Google Reviews",
    value: "4.9 / 5 ★",
    sub: "50+ verified reviews",
    accent: "#4285F4",
  },
  {
    id: "trustpilot",
    icon: <TrustpilotStar />,
    platform: "Trustpilot",
    value: "Excellent",
    sub: "5-star rated service",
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
    platform: "Registered Ltd",
    value: "England & Wales",
    sub: "Trading as Webpulse Studio",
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
    id: "track",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69
          h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118
          l1.518 4.674c.3.922-.755 1.688-1.538 1.118
          l-3.976-2.888a1 1 0 00-1.176 0
          l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118
          l1.518-4.674a1 1 0 00-.363-1.118
          l-3.976-2.888c-.784-.57-.38-1.81.588-1.81
          h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    platform: "Track Record",
    value: "50+ Projects",
    sub: "98% client satisfaction",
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
