"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { openCalendly } from "@/app/lib/calendly";

import Link from "next/link";
import { MotionLink } from "./MotionLink";
import { navLinks } from "@/app/lib/navigation";

// Header-only: the shared footer navigation remains unchanged.
const headerLinks = navLinks.flatMap<{ href: string; label: string }>(link => link.href === "/portfolio" ? [link, { href: "/blog", label: "Insights" }] : [link]);

// The root layout owns the one persistent header. Keep the standalone demos,
// confirmation screens and simple service landing pages header-free as before.
const navbarPaths = new Set<string>([
  "/", ...headerLinks.map(link => link.href), "/privacy", "/terms",
  "/web-design-leeds", "/web-design-sheffield", "/web-design-bradford", "/web-design-york",
  "/websites-for-plumbers", "/websites-for-restaurants", "/websites-for-dentists",
  "/local-seo", "/website-maintenance",
  "/ai-agent-vs-chatbot", "/ai-automation-readiness-checklist",
]);

/* ─── Logo ──────────────────────────────────────────────────────── */
function PulseLogo({
  onClick,
}: {
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-3 group"
      aria-label="WebPulse Studio - go to home"
    >
      <div className="relative flex-shrink-0">
        <svg
          width="46"
          height="28"
          viewBox="0 0 46 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="wp-navbar-heartbeat-signal"
            pathLength="100"
            d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14"
            strokeWidth="3.2"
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
    </Link>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────────── */
function deepestSection(sections: HTMLElement[]) {
  return sections.reduce<HTMLElement | undefined>(
    (best, el) => (!best || best.contains(el) ? el : best),
    undefined,
  );
}

function resolveNavTheme(
  sections: HTMLElement[],
  x: number,
  y: number,
  readColor: (color: string) => boolean | undefined,
  fallback: boolean,
) {
  const matches = sections.filter((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom > y && r.left <= x && r.right > x;
  });

  // A nested card/gallery must not override the surrounding section's theme.
  // Only another explicit theme marker can override an explicit ancestor.
  const themed = deepestSection(
    matches.filter((el) => el.dataset.navTheme === "light" || el.dataset.navTheme === "dark"),
  );
  if (themed) return themed.dataset.navTheme === "dark";

  // For older, unmarked sections, skip transparent wrappers and inspect their
  // actual background rather than the content of individual cards or images.
  for (let section = deepestSection(matches); section && section !== document.body; section = section.parentElement ?? undefined) {
    const color = readColor(getComputedStyle(section).backgroundColor);
    if (color !== undefined) return color;
  }
  return fallback;
}

function createBackgroundReader() {
  const cache = new Map<string, boolean | undefined>();
  let context: CanvasRenderingContext2D | null = null;

  return (color: string): boolean | undefined => {
    if (cache.has(color)) return cache.get(color);
    // Tailwind may emit OKLab/OKLCH or color() values. Normalize through the
    // browser rather than interpreting their numeric channels as RGB.
    if (!context) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      context = canvas.getContext("2d", { willReadFrequently: true });
    }
    if (!context) return undefined;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = "transparent";
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
    const theme = alpha > 0 ? r * 0.2126 + g * 0.7152 + b * 0.0722 < 128 : undefined;
    cache.set(color, theme);
    return theme;
  };
}

export default function Navbar() {
  const pathname = usePathname();
  const showNavbar = navbarPaths.has(pathname);
  const [appearance, setAppearance] = useState({ pathname, dark: false, scrolled: false });
  const [mobileOpen, setMobileOpen] = useState(false);

  // A new pathname must never inherit a dark section or scroll shadow from
  // the page being left. Measure the destination before its first paint.
  const dark = appearance.pathname === pathname && appearance.dark;
  const scrolled = appearance.pathname === pathname && appearance.scrolled;

  /* ── Scroll-based blur ── */
  useLayoutEffect(() => {
    if (!showNavbar) return;
    let frame = 0;
    const readColor = createBackgroundReader();
    const update = () => {
      const header = document.querySelector<HTMLElement>("[data-adaptive-nav]");
      const y = header
        ? header.offsetTop + Math.min(header.offsetHeight, 64) / 2
        : 40;
      const x = window.innerWidth / 2;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main section, main > div, footer, [data-nav-theme]",
        ),
      );
      const next = { pathname, dark: resolveNavTheme(sections, x, y, readColor, false), scrolled: window.scrollY > 60 };
      setAppearance(previous => previous.pathname === next.pathname && previous.dark === next.dark && previous.scrolled === next.scrolled ? previous : next);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, showNavbar]);

  // Close on back/forward and navigation initiated outside the header, too.
  useLayoutEffect(() => { setMobileOpen(false); }, [pathname]);

  /* ── Close mobile menu on desktop resize ── */
  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const followLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    setMobileOpen(false);
    if (pathname === href && !window.location.hash) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (!showNavbar) return null;

  return (
    <header
      data-adaptive-nav
      data-theme={dark ? "dark" : "light"}
      className={`pulse-adaptive-nav fixed top-3 left-3 right-3 mx-auto max-w-[1160px] xl:left-[clamp(12px,4vw,56px)] xl:right-[clamp(12px,4vw,56px)] xl:max-w-[1440px] rounded-2xl z-50 transition-[background-color,border-color,box-shadow,color] duration-300 motion-reduce:transition-none ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border border-blue-100 shadow-lg"
          : "bg-white/90 backdrop-blur-xl border border-blue-100"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-4 xl:px-5">
        <div className="flex items-center justify-between h-14 lg:h-16 lg:gap-3">
          <PulseLogo onClick={(e) => followLink(e, "/")} />

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex shrink-0 items-center gap-2 xl:gap-3 2xl:gap-4"
            aria-label="Main navigation"
          >
            {headerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={(e) => followLink(e, link.href)}
                className="text-slate-700 hover:text-blue-700 text-sm font-medium transition-colors duration-200 relative group cursor-pointer whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#3b82f6] transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block shrink-0">
            <motion.button
              type="button"
              onClick={openCalendly}
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[#1d4ed8] hover:bg-[#1e40af] text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 shadow-lg shadow-blue-500/20 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              Book Strategy Call
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 flex flex-col gap-[5px] cursor-pointer"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22 }}
              className="w-6 h-0.5 bg-slate-900 block origin-center"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.22 }}
              className="w-6 h-0.5 bg-slate-900 block"
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }
              }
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
            data-mobile-nav
            className="lg:hidden bg-white backdrop-blur-xl border-t border-blue-100 overflow-hidden"
          >
            <div className="max-h-[calc(100dvh-84px)] overflow-y-auto overscroll-contain px-5 py-5 flex flex-col gap-1">
              {headerLinks.map((link, i) => (
                <MotionLink
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={(e) => followLink(e, link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.05 }}
                  className="text-slate-700 hover:text-blue-700 py-3 text-base font-medium border-b border-slate-100 last:border-0 transition-colors cursor-pointer"
                >
                  {link.label}
                </MotionLink>
              ))}
              <motion.button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCalendly();
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 bg-[#1d4ed8] hover:bg-[#1e40af] text-white px-5 py-3 rounded-full font-semibold text-sm cursor-pointer"
              >
                Book Strategy Call
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
