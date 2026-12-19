"use client";

import { useState } from "react";
import { siteUrl } from "../lib/navigation";
import type { Note } from "./showcase";
import s from "./destination.module.css";

export default function GuideChecklist({
  notes,
  title,
  slug,
}: {
  notes: Note[];
  title: string;
  slug: string;
}) {
  const [done, setDone] = useState<number[]>([]);
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const text = [
    title,
    ...notes.map(
      ([name, tip], i) =>
        (done.includes(i) ? "[x] " : "[ ] ") + name + "\n" + tip,
    ),
    siteUrl + "/" + slug,
  ].join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("select");
    }
  }

  return (
    <div className={s.checklist}>
      <div className={s.progressLine}>
        <span aria-live="polite">
          {done.length} of {notes.length} checked
        </span>
        <button type="button" onClick={copy}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M16 5v-1a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1" />
          </svg>
          {status === "copied" ? "Copied" : "Copy checklist"}
        </button>
      </div>
      <div className={s.track} aria-hidden="true">
        <div style={{ width: (done.length / notes.length) * 100 + "%" }} />
      </div>
      {status === "select" && (
        <label className={s.fallback}>
          Select the text below to copy it.
          <textarea
            value={text}
            readOnly
            onFocus={(e) => e.currentTarget.select()}
            rows={5}
          />
        </label>
      )}
      {notes.map(([name, tip], i) => (
        <label key={name} className={s.task}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={(e) => {
              setStatus("idle");
              setDone(
                e.target.checked ? [...done, i] : done.filter((n) => n !== i),
              );
            }}
          />
          <span>
            <strong>{name}</strong>
            <span className={s.tip}>{tip}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
