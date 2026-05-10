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

/* ─── Score ring (SVG arc) ───────────────────────────────────── */
function ScoreRing({ score, size = 96 }: { score: number; size?: number }) {
  const r = size * 0.4;
  const circ = 2 * Math.PI * r;
  const circleRef = useRef<SVGCircleElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapRef, { once: true });

  useEffect(() => {
    if (!isInView || !circleRef.current) return;
    const target = circ - (score / 100) * circ;
    if (circleRef.current) circleRef.current.style.strokeDashoffset = String(circ);
    const ctrl = animate(circ, target, {
      duration: 1.6,
      delay: 0.9,
      ease: "easeOut",
      onUpdate(v) {
        if (circleRef.current) circleRef.current.style.strokeDashoffset = String(v);
      },
    });
    return ctrl.stop;
  }, [isInView, score, circ]);

  return (
    <div ref={wrapRef} className="relative shrink-0 flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        className="absolute inset-0 -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ}
        />
      </svg>
      <div className="text-center z-10">
        <div className="text-white font-black leading-none" style={{ fontSize: size * 0.22 }}>
          <Counter target={score} duration={1.6} />
        </div>
        <div className="text-white/30 font-bold tracking-widest mt-0.5" style={{ fontSize: size * 0.085 }}>
          SCORE
        </div>
      </div>
    </div>
  );
}

/* ─── Animated metric bar ────────────────────────────────────── */
function MetricBar({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapRef, { once: true });

  useEffect(() => {
    if (!isInView || !barRef.current) return;
    if (barRef.current) barRef.current.style.width = "0%";
    const ctrl = animate(0, value, {
      duration: 1.2,
      delay,
      ease: "easeOut",
      onUpdate(v) {
        if (barRef.current) barRef.current.style.width = `${v}%`;
      },
    });
    return ctrl.stop;
  }, [isInView, value, delay]);

  return (
    <div ref={wrapRef}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-white/40 text-[10px] font-medium">{label}</span>
        <span className="font-bold text-[10px]" style={{ color }}>
          {value}/100
        </span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{ width: "0%", background: `linear-gradient(90deg, ${color}55, ${color})` }}
        />
      </div>
    </div>
  );
}

/* ─── Traffic sparkline ──────────────────────────────────────── */
function TrafficChart() {
  const pts = [18, 28, 22, 38, 32, 46, 41, 55, 50, 63, 59, 80];
  const W = 260;
  const H = 46;
  const lo = Math.min(...pts);
  const hi = Math.max(...pts);
  const norm = (v: number) => H - 6 - ((v - lo) / (hi - lo)) * (H - 14);
  const lineD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${(i / (pts.length - 1)) * W} ${norm(p)}`)
    .join(" ");
  const areaD = `${lineD} L ${W} ${H} L 0 ${H} Z`;

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/30 text-[10px]">Organic traffic · 12 weeks</span>
        <span className="text-emerald-400 text-[10px] font-semibold">+187%</span>
      </div>
      <svg
        width="100%"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        style={{ height: H, display: "block" }}
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineFill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#areaFill)" />
        <path d={lineD} fill="none" stroke="url(#lineFill)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={W} cy={norm(pts[pts.length - 1])} r="3" fill="#3b82f6" />
        <circle cx={W} cy={norm(pts[pts.length - 1])} r="5.5" fill="#3b82f6" fillOpacity="0.18" />
      </svg>
    </div>
  );
}

/* ─── Performance dashboard (hero mockup) ────────────────────── */
function PerformanceDashboard() {
  return (
    <div className="relative">
      {/* Ambient glow behind card */}
      <div
        className="absolute pointer-events-none"
       
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 44, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden"
        style={{
          borderRadius: 22,
          background: "linear-gradient(150deg, rgba(28, 33, 43, 0.98) 0%, rgba(8,11,20,0.99) 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Top-right inner glow */}
        <div
          className="absolute top-0 right-0 pointer-events-none"
          style={{
            width: 220,
            height: 220,
            background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
            transform: "translate(35%, -35%)",
          }}
        />

        {/* ── Header ── */}
        <div
          className="relative flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: "rgba(59,130,246,0.14)",
                border: "1px solid rgba(59,130,246,0.22)",
              }}
            >
              <svg className="w-4 h-4 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <div className="text-white/90 text-sm font-semibold">Site Performance</div>
              <div className="text-white/25 text-[11px] mt-0.5 font-mono tracking-tight">
                webpulsestudio.co.uk
              </div>
            </div>
          </div>
          <div
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1"
            style={{
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.18)",
            }}
          >
            <span className="relative flex w-1.5 h-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-emerald-400" />
            </span>
            <span className="text-emerald-400 text-[10px] font-bold tracking-widest">LIVE</span>
          </div>
        </div>

        {/* ── Score ring + Metric bars ── */}
        <div className="relative flex items-center gap-6 px-6 py-6">
          <ScoreRing score={96} size={114} />
          <div className="flex-1 space-y-4">
            <MetricBar label="Page Speed" value={96} color="#22c55e" delay={0.85} />
            <MetricBar label="SEO Score" value={98} color="#3b82f6" delay={1.0} />
            <MetricBar label="Mobile UX" value={100} color="#06b6d4" delay={1.15} />
          </div>
        </div>

        {/* ── Sparkline chart ── */}
        <div className="relative px-6 pb-5">
          <TrafficChart />
        </div>

        {/* ── Stats row ── */}
        <div
          className="relative grid grid-cols-3 px-6 py-5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          {[
            { label: "Conversion", value: "4.2%", delta: "+1.8%" },
            { label: "Load Time", value: "0.9s", delta: "2× faster" },
            { label: "Leads / mo", value: "47", delta: "+23" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={i > 0 ? "border-l pl-4" : ""}
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <div className="text-white/30 text-[10px] font-semibold uppercase tracking-widest mb-1">
                {s.label}
              </div>
              <div className="text-white text-base font-black">{s.value}</div>
              <div className="text-emerald-400 text-[10px] font-semibold">{s.delta}</div>
            </div>
          ))}
        </div>

        {/* ── Social proof strip ── */}
        <div
          className="relative flex items-center gap-3 px-6 py-4"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(255,255,255,0.012)",
          }}
        >
          <div className="flex">
            {["#3b82f6", "#06b6d4", "#f97316", "#8b5cf6"].map((c, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border-2 shrink-0"
                style={{
                  background: c,
                  borderColor: "#090c14",
                  marginLeft: i > 0 ? -6 : 0,
                  zIndex: 4 - i,
                  position: "relative",
                }}
              />
            ))}
          </div>
          <span className="text-white/28 text-xs flex-1">
            <span className="text-white/55 font-semibold">24 happy clients</span> across the UK
          </span>
          <div className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </motion.div>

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
        <div className="grid grid-cols-1 lg:grid-cols-[50fr_50fr] gap-6 lg:gap-8 xl:gap-10 items-center">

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
                Be one of the first —{" "}
                <span className="text-white/70 font-semibold">founding client spots</span> are open now
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: Performance dashboard — desktop ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="hidden lg:block relative px-2 xl:px-4 py-6 xl:py-8"
            style={{ overflowX: "clip" }}
          >
            <PerformanceDashboard />
          </motion.div>
        </div>

        {/* ── Tablet: condensed performance card — md only ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="hidden md:block lg:hidden mt-10 max-w-lg mx-auto relative"
          style={{ overflowX: "clip" }}
        >
          <div className="relative">
            <div
              className="absolute pointer-events-none"
              style={{
                inset: "-8%",
                borderRadius: 32,
                background: "radial-gradient(ellipse at 60% 30%, rgba(59,130,246,0.16), rgba(6,182,212,0.08) 50%, transparent 70%)",
                filter: "blur(16px)",
              }}
            />
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: 18,
                background: "linear-gradient(150deg, rgba(18,24,38,0.98), rgba(8,11,20,0.99))",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 30px 60px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Dot grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />

              {/* Header */}
              <div className="relative flex items-center justify-between px-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(59,130,246,0.14)", border: "1px solid rgba(59,130,246,0.2)" }}>
                    <svg className="w-3 h-3 text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="text-white/85 text-xs font-semibold">Site Performance</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-full px-2 py-0.5" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.16)" }}>
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-emerald-400" />
                  </span>
                  <span className="text-emerald-400 text-[9px] font-bold tracking-widest">LIVE</span>
                </div>
              </div>

              {/* Score + bars */}
              <div className="relative flex items-center gap-4 px-4 py-4">
                <ScoreRing score={96} size={80} />
                <div className="flex-1 space-y-3">
                  <MetricBar label="Page Speed" value={96} color="#22c55e" delay={0.85} />
                  <MetricBar label="SEO Score" value={98} color="#3b82f6" delay={1.0} />
                  <MetricBar label="Mobile UX" value={100} color="#06b6d4" delay={1.15} />
                </div>
              </div>

              {/* Mini stats */}
              <div className="relative grid grid-cols-3 px-4 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                {[
                  { label: "Conversion", value: "4.2%", delta: "+1.8%" },
                  { label: "Load Time", value: "0.9s", delta: "2× faster" },
                  { label: "Leads/mo", value: "47", delta: "+23" },
                ].map((s, i) => (
                  <div key={s.label} className={i > 0 ? "border-l pl-3" : ""} style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <div className="text-white/30 text-[8px] font-semibold uppercase tracking-widest mb-0.5">{s.label}</div>
                    <div className="text-white text-xs font-black">{s.value}</div>
                    <div className="text-emerald-400 text-[8px] font-semibold">{s.delta}</div>
                  </div>
                ))}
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
