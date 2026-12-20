"use client";

import { useState } from "react";
import { openCalendly } from "@/app/lib/calendly";
import s from "./HowItWorks.module.css";

const steps = [
  {
    label: "Discover",
    title: "Free discovery call",
    description: "A focused strategy session to understand your goals, audience and offer. Together, we agree what your website needs to achieve.",
    outcome: "A clear action plan, scope and timeline.",
  },
  {
    label: "Create",
    title: "See your ideas take shape",
    description: "We bring your brand to life with thoughtful layouts, conversion-focused content and a fast, responsive website.",
    outcome: "A working preview, ready for your feedback.",
  },
  {
    label: "Refine",
    title: "Polished down to the details",
    description: "We review your feedback, refine the experience and check responsive layouts, performance, accessibility and the initial SEO setup.",
    outcome: "Reviewed and launch-ready pages.",
  },
  {
    label: "Launch",
    title: "Ready for the world",
    description: "We publish your website and prepare the initial indexing setup. Optional ongoing care keeps your website secure, updated and supported.",
    outcome: "A live website and a clear path to ongoing care.",
  },
] as const;

const artwork = [
  <g key="0"><rect x="10" y="44" width="86" height="43" rx="5" fill="currentColor" opacity=".09"/><circle cx="32" cy="64" r="10" fill="none" stroke="currentColor"/><circle cx="32" cy="64" r="5" fill="currentColor" opacity=".3"/><path d="M49 56 H84 M49 64 H77 M49 72 H69" stroke="currentColor" opacity=".5" strokeWidth="2"/></g>,
  <g key="1"><rect x="10" y="44" width="86" height="43" rx="5" fill="currentColor" opacity=".09"/><rect x="20" y="50" width="65" height="29" rx="3" fill="white" stroke="currentColor" strokeOpacity=".4"/><rect x="25" y="55" width="22" height="18" rx="2" fill="currentColor" opacity=".3"/><path d="M53 57 H79 M53 63 H75 M53 69 H70" stroke="currentColor" opacity=".5"/></g>,
  <g key="2"><rect x="10" y="44" width="86" height="43" rx="5" fill="currentColor" opacity=".09"/><circle cx="53" cy="65" r="15" fill="white" stroke="currentColor"/><path d="M45 65 L51 71 L62 57" fill="none" stroke="currentColor" strokeWidth="2"/></g>,
  <g key="3"><rect x="10" y="44" width="86" height="43" rx="5" fill="currentColor" opacity=".09"/><path d="M19 77 L38 67 L51 70 L70 56 L86 49" fill="none" stroke="currentColor" strokeWidth="2"/></g>,
];

const wave = "M0 278 C36 258 57 281 90 258 S130 226 154 214 S192 179 218 163 S270 126 360 84";

export default function HowItWorks() {
  const [selected, setSelected] = useState(0);
  const current = steps[selected];

  return (
    <section id="process" data-nav-theme="light" className={s.section} aria-labelledby="process-heading">
      <div className={s.layout}>
        <div className={s.heading}>
          <span>The WebPulse method</span>
          <h2 id="process-heading">From vision <em>to reality.</em></h2>
        </div>
        <div className={s.scene} role="group" aria-label="Select a step to read about it">
          {steps.map((step, i) => (
            <button key={step.label} type="button" className={s.step}
              aria-pressed={selected === i} aria-controls="process-detail"
              onClick={() => setSelected(i)}>
              <span>0{i + 1}</span>
              <strong>{step.label}</strong>
              <svg aria-hidden="true" viewBox="10 44 86 43">{artwork[i]}</svg>
            </button>
          ))}
          <svg className={s.ribbon} aria-hidden="true" viewBox="0 0 360 320" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id="process-wave">
                <stop stopColor="#60a5fa" />
                <stop offset=".5" stopColor="#4338ff" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path d={wave} stroke="#60a5fa" strokeWidth="10" opacity=".14" />
            <path d={wave} stroke="url(#process-wave)" strokeWidth="2.5" />
            <path d={wave} pathLength="100" stroke="white" strokeWidth="1.8" className={s.signal} />
          </svg>
        </div>
        <div className={s.copy}>
          <div id="process-detail" aria-live="polite" aria-atomic="true">
            <h3><span>0{selected + 1}</span> {current.title}</h3>
            <p>{current.description}</p>
            <p className={s.outcome}>{current.outcome}</p>
          </div>
          <button type="button" className={s.cta} onClick={openCalendly}>
            Book strategy call <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
