"use client";

import { useRef, useState, type KeyboardEvent } from "react";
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

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];

  function openGallery() {
    dialog.current?.showModal();
    setExpanded(true);
  }

  function step(by: number) {
    setZoomed(false);
    setIndex((i) => (i + by + projects.length) % projects.length);
  }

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
      <div aria-live="polite" aria-atomic="true">
        <strong>{project.name}</strong>
        <span className={s.sector}>{project.sector} concept</span>
      </div>
      <div className={s.controls}>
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
      className={s.gallery}
    >
      {caption()}
      <div className={s.spread}>
        {projects.map((item, i) => {
          const active = i === index;
          const next = i === (index + 1) % projects.length;
          return (
            <button
              key={item.src}
              type="button"
              className={s.photo}
              data-position={active ? "centre" : next ? "right" : "left"}
              aria-haspopup={active ? "dialog" : undefined}
              aria-label={(active ? "Enlarge " : "Show ") + item.name + " design"}
              onClick={active ? openGallery : () => setIndex(i)}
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
