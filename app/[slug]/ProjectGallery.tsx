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
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];

  function step(by: number) {
    setIndex((i) => (i + by + projects.length) % projects.length);
  }

  function navigate(event: KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  const photo = (
    <Image
      key={project.src}
      src={project.src}
      alt={project.alt}
      width={1448}
      height={1086}
      unoptimized
      loading="eager"
      fetchPriority="high"
      className={s.picture}
    />
  );
  const caption = (
    <div className={s.caption}>
      <div aria-live="polite" aria-atomic="true">
        <strong>{project.name}</strong>
        <span className={s.sector}>{project.sector} concept</span>
      </div>
      <div className={s.controls}>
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
      <button
        className={s.photo}
        type="button"
        aria-haspopup="dialog"
        aria-label={"Enlarge " + project.name + " design"}
        onClick={() => {
          dialog.current?.showModal();
          setExpanded(true);
        }}
      >
        {photo}
        <span className={s.expand}>
          <svg
            aria-hidden="true"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7" />
          </svg>
        </span>
      </button>
      {caption}
      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label="Enlarged website designs"
        onClose={() => setExpanded(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className={s.viewerBody}>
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
          {expanded && photo}
          {caption}
        </div>
      </dialog>
    </div>
  );
}
