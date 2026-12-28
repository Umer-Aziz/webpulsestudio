"use client";

import { AUTO_SLIDE_MS } from "../lib/autoSlide";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import type { Project } from "./showcase";
import s from "./destination.module.css";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        transform={back ? "rotate(180 12 12)" : undefined}
      />
    </svg>
  );
}

export default function ProjectGallery({ projects, intervalMs = AUTO_SLIDE_MS, pauseOnHover = false }: { projects: Project[]; intervalMs?: number; pauseOnHover?: boolean }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 0 });
  const [paused, setPaused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [autoplayAllowed, setAutoplayAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const spread = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];

  function openGallery() {
    dialog.current?.showModal();
    setExpanded(true);
  }

  const step = useCallback(
    (by: number) => {
      setZoomed(false);
      setSlide(({ index }) => ({
        index: (index + by + projects.length) % projects.length,
        direction: by,
      }));
    },
    [projects.length],
  );

  useEffect(() => {
    const el = spread.current;
    if (!el) return;
    const query = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const sync = () => setAutoplayAllowed(query.matches && !document.hidden);
    sync();
    query.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.intersectionRatio >= 0.4);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const playing = autoplayAllowed && visible && !paused && !expanded && !touching && (!pauseOnHover || !hovering) && !focused;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => step(1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [playing, index, step, intervalMs]);

  function endTouch() {
    touch.current = null;
    setTouching(false);
  }

  const swipe = {
    onTouchStart(e: TouchEvent) {
      if (zoomed || e.touches.length !== 1) return endTouch();
      const point = e.touches[0];
      touch.current = { x: point.clientX, y: point.clientY };
      setTouching(true);
    },
    onTouchEnd(e: TouchEvent) {
      if (!touch.current) return;
      const point = e.changedTouches[0];
      const dx = point.clientX - touch.current.x;
      const dy = point.clientY - touch.current.y;
      endTouch();
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (e.cancelable) e.preventDefault();
        step(dx < 0 ? 1 : -1);
      }
    },
    onTouchCancel: endTouch,
  };

  function navigate(event: KeyboardEvent) {
    if (
      zoomed &&
      event.target === event.currentTarget.querySelector("[data-zoomed]")
    )
      return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  const photo = (item: Project, active = true) => (
    <Image
      key={item.src}
      src={item.src}
      alt={item.alt}
      width={1122}
      height={1402}
      unoptimized
      loading="eager"
      fetchPriority={active ? "high" : "auto"}
      className={s.picture}
    />
  );
  const caption = (inDialog = false) => (
    <div className={s.caption}>
      <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
        <strong>{project.name}</strong>
        <span className={s.sector}>{project.sector} concept</span>
      </div>
      <div className={s.controls}>
        {!inDialog && autoplayAllowed && (
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d={paused ? "M6 4v16l14-8z" : "M5 4h5v16H5zM14 4h5v16h-5z"}
              />
            </svg>
          </button>
        )}
        {!inDialog && (
          <button
            type="button"
            aria-label="View fullscreen"
            onClick={openGallery}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7" />
            </svg>
          </button>
        )}
        <span className={s.counter}>
          0{index + 1} <span>/</span> 0{projects.length}
        </span>
        <button
          type="button"
          aria-label="Previous design"
          onClick={() => step(-1)}
        >
          <Arrow back />
        </button>
        <button type="button" aria-label="Next design" onClick={() => step(1)}>
          <Arrow />
        </button>
      </div>
    </div>
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Website design concepts"
      onKeyDown={navigate}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={(e) => { if (e.target.matches(":focus-visible")) setFocused(true); }}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      className={s.gallery}
    >
      {caption()}
      <div ref={spread} className={s.spread} {...swipe}>
        {projects.map((item, i) => {
          const active = i === index;
          const next = i === (index + 1) % projects.length;
          return (
            <button
              key={item.src}
              type="button"
              className={s.photo}
              data-position={active ? "centre" : next ? "right" : "left"}
              data-wrap={!active && direction === (next ? 1 : -1)}
              aria-haspopup={active ? "dialog" : undefined}
              aria-label={
                (active ? "Enlarge " : "Show ") + item.name + " design"
              }
              onClick={active ? openGallery : () => step(next ? 1 : -1)}
            >
              {photo(item, active)}
            </button>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label="Enlarged website designs"
        onClose={() => {
          setExpanded(false);
          setZoomed(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className={s.toolbar}>
          <button
            type="button"
            aria-pressed={zoomed}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? "Fit to screen" : "Zoom in"}
          </button>
          <button
            type="button"
            className={s.close}
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              width="22"
              height="22"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
        </div>
        {expanded && (
          <div
            key={project.src + zoomed}
            {...swipe}
            className={s.canvas}
            data-zoomed={zoomed}
            tabIndex={0}
            aria-label="Design preview"
          >
            {photo(project)}
          </div>
        )}
        {caption(true)}
      </dialog>
    </div>
  );
}
