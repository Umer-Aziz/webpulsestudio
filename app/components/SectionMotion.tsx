"use client";

import { useEffect } from "react";

export default function SectionMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("main section:not(#home) :is(h1, h2)"),
    ).filter((el) => !el.closest("[data-static-headings]"));

    const revealed = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (!entry.isIntersecting || entry.intersectionRatio < 0.25 || revealed.has(el)) continue;

        // Stop observing before the reveal changes the heading's position.
        // Replaying it on threshold crossings can create an animation loop.
        revealed.add(el);
        observer.unobserve(el);
        if (!preference.matches) el.classList.add("pulse-heading-reveal");
      }
    }, { threshold: 0.25 });

    headings.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      headings.forEach((el) => el.classList.remove("pulse-heading-reveal"));
    };
  }, []);

  return null;
}
