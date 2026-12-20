"use client";

import { modelAsset } from "../lib/modelAsset";
import { createElement, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useCursorGaze } from "./useCursorGaze";
import { motion, useReducedMotion } from "framer-motion";

type GuideTarget = { anchor: HTMLElement; boundary: HTMLElement; tip: string; side: number };
type GuidePosition = { left: number; top: number; width: number; compact: boolean; visible: boolean };
type ActiveGuide = GuideTarget & { position: GuidePosition };

const GUIDE_WIDTH = 300;
const GUIDE_HEIGHT = 112;
const COMPACT_WIDTH = 264;
const COMPACT_HEIGHT = 96;

function guidePosition(target: GuideTarget, measuredHeight?: number): GuidePosition {
  const rect = target.anchor.getBoundingClientRect();
  const boundary = target.boundary.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);
  const compact = viewportWidth < 640;
  const margin = compact ? 12 : 16;
  const width = Math.min(compact ? COMPACT_WIDTH : GUIDE_WIDTH, Math.max(0, viewportWidth - margin * 2));
  const height = Math.max(compact ? COMPACT_HEIGHT : GUIDE_HEIGHT, measuredHeight ?? 0);
  const nav = document.querySelector<HTMLElement>("[data-adaptive-nav]");
  const safeTop = Math.max(84, (nav?.getBoundingClientRect().bottom ?? 0) + 8);
  const safeBottom = viewportHeight - 12;
  const menuOpen = !!nav?.querySelector('button[aria-expanded="true"][aria-label="Close menu"]');
  const left = target.side > 0 ? rect.right - width : rect.left;
  // Keep the guide above its heading where possible; overlap is intentional if space is tight.
  const top = Math.max(safeTop, Math.min(Math.max(boundary.top + 8, rect.top - height - 8), safeBottom - height));
  return {
    left: Math.max(margin, Math.min(left, viewportWidth - width - margin)),
    top,
    width,
    compact,
    visible: target.anchor.isConnected && !menuOpen && width > 0 && safeBottom - safeTop >= height &&
      rect.bottom > safeTop && rect.top < safeBottom &&
      boundary.bottom > safeTop && boundary.top < safeBottom,
  };
}

export default function TourCompanion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const gazeRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState<ActiveGuide | null>(null);
  const [show, setShow] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const gaze = useCursorGaze(gazeRef, !!current && show && finePointer);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let alive = true;
    if (!customElements.get("model-viewer") && !document.getElementById("webpulse-model-viewer-script")) {
      const script = document.createElement("script");
      script.id = "webpulse-model-viewer-script";
      script.type = "module";
      script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
      document.head.appendChild(script);
    }
    customElements.whenDefined("model-viewer").then(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!ready || !root.current || !("IntersectionObserver" in window)) return;
    const sections = Array.from(root.current.querySelectorAll<HTMLElement>("[data-tour]"));
    const targets = new Map<HTMLElement, GuideTarget>();
    let timer: ReturnType<typeof setTimeout>;
    let removal: ReturnType<typeof setTimeout>;
    let lastScroll = -Infinity;
    let lastTime = 0;
    const seen = new Set<HTMLElement>();

    // Observe the existing headings/sections. Do not insert layout-affecting hosts.
    sections.forEach((section, i) => {
      const boundary = section.matches("section") ? section : section.querySelector<HTMLElement>("section") ?? section;
      const first = boundary.querySelector<HTMLElement>("h1,h2,h3") ?? boundary;
      const headings = Array.from(boundary.querySelectorAll<HTMLElement>("h2,h3,h4")).filter(heading => heading !== first);
      [first, ...headings].forEach((anchor, j) => {
        if (targets.has(anchor) || anchor.closest("[aria-hidden='true']")) return;
        const heading = anchor.textContent?.trim().slice(0, 90) || "";
        const tip = j === 0 ? section.dataset.tour?.split("|")[1] || "" : "Explore " + heading + " to see how it fits your project.";
        if (tip) targets.set(anchor, { anchor, boundary: anchor.closest("section") ?? boundary, tip, side: (i + j) % 2 ? 1 : -1 });
      });
    });

    const observer = new IntersectionObserver(changes => {
      for (const entry of changes) {
        if (!entry.isIntersecting) continue;
        const anchor = entry.target as HTMLElement;
        if (seen.has(anchor) || Math.abs(window.scrollY - lastScroll) < 200 || Date.now() - lastTime < 7000) continue;
        const target = targets.get(anchor);
        if (!target) continue;
        const position = guidePosition(target);
        if (!position.visible) continue;
        seen.add(anchor);
        lastScroll = window.scrollY;
        lastTime = Date.now();
        clearTimeout(timer);
        clearTimeout(removal);
        setCurrent({ ...target, position });
        setShow(true);
        timer = setTimeout(() => {
          setShow(false);
          removal = setTimeout(() => setCurrent(null), 850);
        }, 6500);
        break;
      }
    }, { rootMargin: "-15% 0px -25% 0px" });
    targets.forEach(target => observer.observe(target.anchor));
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(removal);
    };
  }, [ready]);

  useEffect(() => {
    if (!current) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const overlay = overlayRef.current;
      if (!overlay) return;
      const position = guidePosition(current, overlay.offsetHeight);
      overlay.style.width = `${position.width}px`;
      overlay.style.left = `${position.left}px`;
      overlay.style.top = `${position.top}px`;
      overlay.style.visibility = position.visible ? "visible" : "hidden";
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    const resize = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;
    resize?.observe(current.anchor);
    resize?.observe(current.boundary);
    if (overlayRef.current) resize?.observe(overlayRef.current);
    const nav = document.querySelector<HTMLElement>("[data-adaptive-nav]");
    if (nav) resize?.observe(nav);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      resize?.disconnect();
    };
  }, [current]);

  return <div ref={root}>
    {children}
    {current && createPortal(
      <div ref={overlayRef} className="pointer-events-none fixed z-[45]"
        style={{ left: current.position.left, top: current.position.top, width: current.position.width, visibility: current.position.visible ? "visible" : "hidden" }}>
        <motion.div key={current.tip} initial={reduced ? false : { opacity: 0, x: current.position.compact ? 0 : current.side * 12, y: 8, scale: .94 }}
          animate={show ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, y: -10 }}
          transition={{ duration: reduced ? 0 : .45, ease: "easeOut" }}
          className={"flex items-center gap-2 " + (current.side > 0 ? "flex-row-reverse justify-start" : "justify-start")}>
          <motion.div animate={reduced ? {} : { y: [0, -5, 0] }} transition={{ duration: 3, repeat: reduced ? 0 : Infinity }} ref={gazeRef} className="h-[72px] w-14 shrink-0 sm:h-24 sm:w-20">
            {createElement("model-viewer", { src: modelAsset("/ai/ai-premium-companion.glb"), alt: "WebPulse guide", "camera-orbit": gaze.orbit, "interaction-prompt": "none", "shadow-intensity": "0", style: { width: "100%", height: "100%", pointerEvents: "none" } })}
          </motion.div>
          <div role="status" className="min-w-0 max-w-48 break-words rounded-xl border border-cyan-300/30 bg-slate-900 p-2.5 text-xs leading-relaxed text-white shadow-xl sm:p-3">{current.tip}</div>
        </motion.div>
      </div>,
      document.body
    )}
  </div>;
}
