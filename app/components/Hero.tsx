"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

/* ─── Rotating phrases ───────────────────────────────────────── */
const rotatingPhrases = [
  "That Win More Clients",
  "That Drive Bookings",
  "That Rank on Google",
  "That Grow Revenue",
];

/* ─── Animated number counter ────────────────────────────────── */
function Counter({
  target,
  suffix = "",
  duration = 2,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        setCount(Math.round(v));
      },
    });
    return controls.stop;
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─── Animated background orbs ──────────────────────────────── */
function Orbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 800,
          height: 800,
          top: "-25%",
          left: "-20%",
          background: "radial-gradient(circle, rgba(59,130,246,0.14), transparent 65%)",
        }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          top: "20%",
          right: "-15%",
          background: "radial-gradient(circle, rgba(6,182,212,0.11), transparent 65%)",
        }}
        animate={{ x: [0, -50, 0], y: [0, 70, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 450,
          height: 450,
          bottom: "-10%",
          left: "35%",
          background: "radial-gradient(circle, rgba(59,130,246,0.08), transparent 65%)",
        }}
        animate={{ x: [0, 40, 0], y: [0, -50, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 5 }}
      />
    </div>
  );
}

/* ─── Floating achievement badge ────────────────────────────── */
function FloatingBadge({
  children,
  className,
  entryDelay,
  floatDuration,
  floatAmount,
  floatDelay = 0,
}: {
  children: React.ReactNode;
  className: string;
  entryDelay: number;
  floatDuration: number;
  floatAmount: number;
  floatDelay?: number;
}) {
  return (
    <motion.div
      className={`absolute glass-card rounded-2xl shadow-2xl shadow-black/30 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: entryDelay }}
    >
      <motion.div
        animate={{ y: [0, floatAmount, 0] }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ─── Browser / website mockup ──────────────────────────────── */
function BrowserMockup() {
  return (
    <div className="relative">
      {/* Glow behind the mockup */}
      <div
        className="absolute inset-[-5%] rounded-3xl blur-3xl pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1))",
        }}
      />

      {/* Browser frame */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
        className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{
          border: "1px solid rgba(255,255,255,0.1)",
          background: "#161b27",
        }}
      >
        {/* Browser chrome */}
        <div
          className="px-4 py-3 flex items-center gap-3 border-b"
          style={{ background: "#1e2433", borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div
            className="flex-1 rounded-md px-3 py-1.5 flex items-center gap-2"
            style={{ background: "#0d1117" }}
          >
            <svg className="w-3 h-3 shrink-0" fill="none" stroke="rgba(255,255,255,0.25)" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth={2} />
              <path d="M12 8v4l3 3" strokeLinecap="round" strokeWidth={2} />
            </svg>
            <span className="text-white/30 text-xs">webpulsestudio.co.uk/preview</span>
          </div>
        </div>

        {/* Website content */}
        <div style={{ background: "#0d1117" }}>
          {/* Mini navbar */}
          <div
            className="px-5 py-3 flex items-center justify-between border-b"
            style={{ background: "rgba(10,10,10,0.8)", borderColor: "rgba(255,255,255,0.05)" }}
          >
            <div className="w-20 h-2.5 rounded-full" style={{ background: "rgba(59,130,246,0.55)" }} />
            <div className="flex gap-3">
              {[52, 44, 56].map((w, i) => (
                <div key={i} className="h-2 rounded-full" style={{ width: w, background: "rgba(255,255,255,0.12)" }} />
              ))}
            </div>
            <div className="w-[72px] h-6 rounded-full" style={{ background: "rgba(59,130,246,0.5)" }} />
          </div>

          {/* Hero area */}
          <div
            className="px-5 pt-6 pb-5"
            style={{ background: "linear-gradient(135deg, #0e1d38 0%, #0a0d1e 100%)" }}
          >
            <div className="w-[55%] h-4 rounded-md mb-2" style={{ background: "rgba(255,255,255,0.22)" }} />
            <div className="w-[40%] h-4 rounded-md mb-1.5" style={{ background: "rgba(59,130,246,0.65)" }} />
            <div className="w-[65%] h-2.5 rounded-md mb-1" style={{ background: "rgba(255,255,255,0.1)" }} />
            <div className="w-[50%] h-2.5 rounded-md mb-5" style={{ background: "rgba(255,255,255,0.07)" }} />
            <div className="flex gap-2">
              <div className="h-7 w-[88px] rounded-full" style={{ background: "rgba(59,130,246,0.75)" }} />
              <div className="h-7 w-[72px] rounded-full border" style={{ borderColor: "rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)" }} />
            </div>
          </div>

          {/* Stats row */}
          <div
            className="px-5 py-3 flex justify-around border-y"
            style={{ background: "rgba(255,255,255,0.015)", borderColor: "rgba(255,255,255,0.04)" }}
          >
            {[40, 36, 44].map((w, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="h-3 rounded" style={{ width: w, background: "rgba(255,255,255,0.22)" }} />
                <div className="h-2 rounded w-12" style={{ background: "rgba(255,255,255,0.08)" }} />
              </div>
            ))}
          </div>

          {/* Service cards */}
          <div className="px-5 py-4">
            <div className="w-24 h-2.5 rounded mb-3" style={{ background: "rgba(255,255,255,0.15)" }} />
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-xl p-2.5 border"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderColor: "rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-lg mb-2"
                    style={{ background: i % 2 === 0 ? "rgba(59,130,246,0.3)" : "rgba(6,182,212,0.3)" }}
                  />
                  <div className="w-full h-2 rounded mb-1" style={{ background: "rgba(255,255,255,0.15)" }} />
                  <div className="w-2/3 h-1.5 rounded" style={{ background: "rgba(255,255,255,0.07)" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial strip */}
          <div
            className="px-5 py-3 flex items-center gap-3 border-t"
            style={{ background: "rgba(10,10,10,0.5)", borderColor: "rgba(255,255,255,0.04)" }}
          >
            <div className="flex">
              {["#3b82f6", "#06b6d4", "#f97316"].map((c, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full border-2"
                  style={{
                    background: c,
                    borderColor: "#0d1117",
                    marginLeft: i > 0 ? -6 : 0,
                    zIndex: 3 - i,
                    position: "relative",
                  }}
                />
              ))}
            </div>
            <div className="flex-1">
              <div className="h-2 w-28 rounded mb-1" style={{ background: "rgba(255,255,255,0.15)" }} />
              <div className="h-1.5 w-20 rounded" style={{ background: "rgba(255,255,255,0.07)" }} />
            </div>
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} className="w-2.5 h-2.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── Floating badge: Google Rating ─── */}
      <FloatingBadge
        className="-top-5 -right-3 xl:-right-8"
        entryDelay={1.1}
        floatDuration={3.5}
        floatAmount={-9}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(59,130,246,0.2)" }}>
            <svg className="w-4 h-4 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <div className="text-white text-xs font-bold">Leeds Based</div>
            <div className="text-white/40 text-[10px] mt-0.5">Leeds, Yorkshire, UK</div>
          </div>
        </div>
      </FloatingBadge>

      {/* ─── Floating badge: Enquiries ─── */}
      <FloatingBadge
        className="-bottom-5 -left-3 xl:-left-8"
        entryDelay={1.4}
        floatDuration={4.2}
        floatAmount={10}
        floatDelay={0.7}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(139,92,246,0.2)" }}>
            <svg className="w-4 h-4 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <div className="text-white text-xs font-bold">Fixed Pricing</div>
            <div className="text-white/40 text-[10px] mt-0.5">No surprises, no hidden fees</div>
          </div>
        </div>
      </FloatingBadge>

      {/* ─── Floating badge: Live fast ─── */}
      <FloatingBadge
        className="top-[36%] -right-3 xl:-right-10"
        entryDelay={1.7}
        floatDuration={3.8}
        floatAmount={-12}
        floatDelay={1.2}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(59,130,246,0.2)" }}>
            <svg className="w-4 h-4 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <div className="text-white text-xs font-bold">UK Registered</div>
            <div className="text-white/40 text-[10px] mt-0.5">Aurapulse Ltd, England &amp; Wales</div>
          </div>
        </div>
      </FloatingBadge>
    </div>
  );
}

/* ─── Main Hero component ────────────────────────────────────── */
export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const longestPhrase = rotatingPhrases.reduce((a, b) =>
    a.length > b.length ? a : b
  );

  useEffect(() => {
    const t = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
      style={{ background: "#0a0a0a" }}
    >
      {/* Animated orbs background */}
      <Orbs />

      {/* Dot grid texture */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0a0a0a)" }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-6 lg:gap-8 xl:gap-14 items-center">

          {/* ── LEFT: Text content ── */}
          <div>
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 border rounded-full px-4 py-2 mb-5 sm:mb-8"
              style={{
                background: "rgba(34,197,94,0.08)",
                borderColor: "rgba(34,197,94,0.2)",
              }}
            >
              <span className="relative flex w-2.5 h-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-emerald-400" />
              </span>
              <span className="text-emerald-400 text-sm font-medium">
                Now taking new projects · 2–4 week delivery
              </span>
            </motion.div>

            {/* Headline with rotating phrase */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-[1.65rem] xs:text-3xl sm:text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-tight mb-3"
            >
              We Build Websites
              <br />
              {/* Rotating gradient phrase */}
              {/*
                Mobile (block): full-width container, spacer hidden → no overflow.
                Desktop (sm:inline-flex): spacer holds width to avoid layout shift.
              */}
              <span
                className="block sm:inline-flex relative overflow-hidden"
                style={{ height: "1.2em" }}
              >
                {/* Width-setter — desktop only, prevents jank when phrase length changes */}
                <span
                  className="hidden sm:inline invisible whitespace-nowrap gradient-text"
                  aria-hidden="true"
                >
                  {longestPhrase}
                </span>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingPhrases[phraseIndex]}
                    className="gradient-text absolute inset-0 whitespace-nowrap"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.38, ease: "easeInOut" }}
                  >
                    {rotatingPhrases[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="text-white/55 text-base sm:text-lg leading-relaxed mb-7 sm:mb-9 max-w-lg"
            >
              From Leeds plumbers to Sheffield restaurants — we craft fast, beautiful
              websites that convert visitors into paying customers.{" "}
              <span className="text-white/75 font-medium">No templates. No faff. Just results.</span>
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="flex flex-col sm:flex-row gap-3 mb-7 sm:mb-10"
            >
              <motion.button
                type="button"
                onClick={openCalendly}
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59,130,246,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-colors duration-200 shadow-lg shadow-blue-500/25 cursor-pointer"
              >
                Book Strategy Call
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.button>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/10 border border-white/10 hover:border-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200"
              >
                View Our Work
              </motion.a>
            </motion.div>

            {/* Stat chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44 }}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {[
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  text: "Leeds Based",
                  color: "#3b82f6",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  text: "2–4 Week Delivery",
                  color: "#06b6d4",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  text: "Fixed Pricing",
                  color: "#8b5cf6",
                },
                {
                  icon: (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ),
                  text: "UK Registered",
                  color: "#22c55e",
                },
              ].map((chip) => (
                <div
                  key={chip.text}
                  className="flex items-center gap-1.5 border rounded-full px-3.5 py-2 text-xs font-semibold text-white/80"
                  style={{
                    background: `${chip.color}12`,
                    borderColor: `${chip.color}25`,
                    color: chip.color,
                  }}
                >
                  {chip.icon}
                  <span className="text-white/75">{chip.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Social proof — avatar stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="flex">
                {["#3b82f6", "#06b6d4", "#f97316", "#8b5cf6", "#22c55e"].map((c, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                    style={{
                      background: c,
                      borderColor: "#0a0a0a",
                      marginLeft: i > 0 ? -10 : 0,
                      zIndex: 5 - i,
                      position: "relative",
                    }}
                  />
                ))}
              </div>
              <p className="text-white/40 text-xs">
                Be one of the first — <span className="text-white/70 font-semibold">founding client spots</span> are open now
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: Browser mockup — two-column desktop ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="hidden lg:block relative px-6 xl:px-10 py-6 xl:py-8"
            style={{ overflowX: "clip" }}
          >
            <BrowserMockup />
          </motion.div>
        </div>

        {/* ── Tablet mockup — shown only on md (768–1023px) ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="hidden md:block lg:hidden mt-10 max-w-lg mx-auto relative"
          style={{ overflowX: "clip" }}
        >
          {/* Condensed mockup without floating badges — just the frame */}
          <div className="relative">
            <div
              className="absolute inset-[-5%] rounded-3xl blur-3xl pointer-events-none"
              style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.08))" }}
            />
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#161b27" }}
            >
              {/* Browser chrome */}
              <div className="px-4 py-2.5 flex items-center gap-3 border-b" style={{ background: "#1e2433", borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="flex gap-1.5">
                  {["#ff5f57","#febc2e","#28c840"].map((c) => <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
                </div>
                <div className="flex-1 rounded-md px-3 py-1 text-xs text-white/30" style={{ background: "#0d1117" }}>
                  webpulsestudio.co.uk/preview
                </div>
              </div>
              {/* Mini hero area */}
              <div className="px-4 pt-4 pb-3" style={{ background: "linear-gradient(135deg,#0e1d38,#0a0d1e)" }}>
                <div className="w-2/3 h-3 rounded mb-2" style={{ background: "rgba(255,255,255,0.2)" }} />
                <div className="w-1/2 h-3 rounded mb-3" style={{ background: "rgba(59,130,246,0.6)" }} />
                <div className="flex gap-2">
                  <div className="h-6 w-20 rounded-full" style={{ background: "rgba(59,130,246,0.7)" }} />
                  <div className="h-6 w-16 rounded-full border" style={{ borderColor: "rgba(255,255,255,0.15)" }} />
                </div>
              </div>
              {/* Mini cards row */}
              <div className="px-4 py-3 grid grid-cols-3 gap-2">
                {[0,1,2].map((i) => (
                  <div key={i} className="rounded-lg p-2 border" style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}>
                    <div className="w-5 h-5 rounded mb-1.5" style={{ background: i%2===0 ? "rgba(59,130,246,0.3)" : "rgba(6,182,212,0.3)" }} />
                    <div className="w-full h-1.5 rounded mb-1" style={{ background: "rgba(255,255,255,0.15)" }} />
                    <div className="w-2/3 h-1.5 rounded" style={{ background: "rgba(255,255,255,0.07)" }} />
                  </div>
                ))}
              </div>
            </div>
            {/* Two mini floating badges on tablet */}
            <div className="absolute -top-4 -right-2 glass-card rounded-xl px-3 py-2 shadow-xl text-xs">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-white font-semibold">Leeds Based</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-2 glass-card rounded-xl px-3 py-2 shadow-xl text-xs">
              <div className="flex items-center gap-1.5">
                <svg className="w-3 h-3 text-[#06b6d4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-white font-semibold">2–4 Week Build</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <span className="text-white/20 text-[10px] font-medium tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="w-3.5 h-3.5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
