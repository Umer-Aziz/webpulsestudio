"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { openCalendly } from "@/app/lib/calendly";

/* ─── Nav link data ───────────────────────────────────────────── */
const navLinks = [
  { hash: "services",    label: "Services"  },
  { hash: "ai-automation", label: "AI & Automation" },
  { hash: "portfolio",   label: "Portfolio" },
  { hash: "pricing",     label: "Pricing"   },
  { hash: "about",       label: "About"     },
  { hash: "faq",         label: "FAQ"       },
  { hash: "contact",     label: "Contact"   },
];

/* ─── Logo ──────────────────────────────────────────────────────── */
function PulseLogo({
  onClick,
}: {
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href="/"
      onClick={onClick}
      className="flex items-center gap-3 group"
      aria-label="WebPulse Studio - go to home"
    >
      <div className="relative flex-shrink-0">
        <svg width="46" height="28" viewBox="0 0 46 28" fill="none" aria-hidden="true">
          <path
            className="pulse-path" style={{ strokeDasharray: "none", animation: "none" }}
            d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {/* glow layer */}
        <svg
          width="46"
          height="28"
          viewBox="0 0 46 28"
          fill="none"
          className="absolute inset-0 opacity-30 blur-[3px] pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="flex items-center gap-2.5 leading-none">
        <span className="bg-gradient-to-r from-[#0f172a] via-[#1748a6] to-[#2563eb] bg-clip-text text-[1.08rem] font-black tracking-[-0.015em] text-transparent">
          WebPulse
        </span>
        <span className="rounded-full border border-[#60a5fa]/35 bg-[#3b82f6]/10 px-2 py-[2px] text-[0.52rem] font-bold uppercase tracking-[0.16em] text-[#1748a6] transition-all duration-300 group-hover:border-[#93c5fd]/60 group-hover:bg-[#3b82f6]/20 group-hover:text-[#1d4ed8]">
          Studio
        </span>
      </span>
    </a>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────────── */
export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  /* ── Scroll-based blur ── */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      setScrolled(window.scrollY > 60);
      const header = document.querySelector<HTMLElement>("[data-adaptive-nav]");
      const y = header ? header.getBoundingClientRect().top + Math.min(header.getBoundingClientRect().height, 64) / 2 : 40;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section, main > div, footer, [data-nav-theme]"));
      const matches = sections.filter(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y && r.width > 0; });
      const section = matches.reduce<HTMLElement | undefined>((best, el) => !best || best.contains(el) ? el : best, undefined);
      if (!section) { setDark(!isHome); return; }
      const explicit = section.dataset.navTheme;
      if (explicit) { setDark(explicit === "dark"); return; }
      const color = getComputedStyle(section).backgroundColor.match(/[\d.]+/g)?.map(Number);
      setDark(color && color.length >= 3 && (color[3] ?? 1) > 0 ? (color[0]*.2126+color[1]*.7152+color[2]*.0722)<128 : !isHome);
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [isHome, pathname]);

  /* ── Close mobile menu on desktop resize ── */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1280) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ── Close mobile menu when route changes ── */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  /* ──────────────────────────────────────────────────────────────
     Smart href:
       • on home page  → "#hash"   (hash-only, prevents full reload)
       • on other pages → "/#hash"  (navigate home then scroll)
  ─────────────────────────────────────────────────────────────── */
  const getHref = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  /* ──────────────────────────────────────────────────────────────
     Click handler:
       • on home page  → prevent default, smooth-scroll via JS
       • on other pages → let native anchor navigation handle it
         (CSS scroll-behavior: smooth fires after page load)
  ─────────────────────────────────────────────────────────────── */
  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (!isHome) {
      window.location.href = `/#${hash}`;
      return;
    }

    const scrollToSection = () => {
      const el = document.getElementById(hash);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", `#${hash}`);
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(scrollToSection, 0);
    });
  };

  /* Logo click — scroll to top on home, navigate to / on other pages */
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return; // normal link navigation to "/"
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", "/");
  };

  return (
    <motion.header
      data-adaptive-nav
      data-theme={dark ? "dark" : "light"}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`pulse-adaptive-nav fixed top-3 left-3 right-3 mx-auto max-w-[1160px] rounded-2xl z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border border-blue-100 shadow-lg"
          : "bg-white/90 backdrop-blur-xl border border-blue-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">

          <PulseLogo onClick={handleLogoClick} />

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-4" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.hash}
                href={getHref(link.hash)}
                onClick={(e) => handleAnchorClick(e, link.hash)}
                className="text-slate-700 hover:text-blue-700 text-sm font-medium transition-colors duration-200 relative group cursor-pointer"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#3b82f6] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden xl:block">
            <motion.button
              type="button"
              onClick={openCalendly}
              className="inline-flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 shadow-lg shadow-blue-500/20 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Book Strategy Call
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="xl:hidden p-2 flex flex-col gap-[5px] cursor-pointer"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45,  y:  7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="w-6 h-0.5 bg-slate-900 block origin-center"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.22 }}
              className="w-6 h-0.5 bg-slate-900 block"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="w-6 h-0.5 bg-slate-900 block origin-center"
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="xl:hidden bg-white backdrop-blur-xl border-t border-blue-100 overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.hash}
                  href={getHref(link.hash)}
                  onClick={(e) => handleAnchorClick(e, link.hash)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.05 }}
                  className="text-slate-700 hover:text-blue-700 py-3 text-base font-medium border-b border-slate-100 last:border-0 transition-colors cursor-pointer"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                type="button"
                onClick={() => { setMobileOpen(false); openCalendly(); }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 bg-[#3b82f6] text-white px-5 py-3 rounded-full font-semibold text-sm cursor-pointer"
              >
                Book Strategy Call
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
