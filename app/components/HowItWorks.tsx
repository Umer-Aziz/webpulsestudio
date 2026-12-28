"use client";

import { AUTO_SLIDE_MS } from "../lib/autoSlide";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";
import s from "./HowItWorks.module.css";

const stages = [
  ["Discover", "On a free call, we agree on your goals, project scope and timeline."],
  ["Create", "See your first working website and tell us what you think."],
  ["Refine", "We apply your feedback and check speed, accessibility and mobile layouts."],
  ["Launch", "We publish your site, set up indexing and offer ongoing support."],
] as const;

const pulse = "M0 62 H447 C456 62 454 52 464 52 S475 63 481 62 C487 61 492 5 498 5 S508 91 514 91 S520 54 530 54 S537 62 550 62 H1000";

function BrowserPreview() {
  return (
    <div className={s.scene} aria-hidden="true">
      <div className={s.glass}>
        <div className={s.chrome}><i /><i /><i /><span /></div>
        <div className={s.brand}>Forma<i /></div>
        <div className={s.canvas}>
          <svg className={s.plan} viewBox="0 0 900 600" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.45">
            <path pathLength="1" opacity=".92" d="M15 330V209L246 59 715 209V355L216 308 0 353 M246 59V113L59 219V320 M246 113L626 216V326 M59 219L122 227 251 165 548 235V317 M548 235L626 216" />
            <path pathLength="1" opacity=".92" d="M0 333L216 276 715 337 M216 276V308 M66 316V288L227 233 579 291V321 M227 233V278 M122 227V300M156 211V291M199 190V280M250 165V281M386 197V296M471 217V307" />
            <path pathLength="1" opacity=".92" d="M55 463V343L175 346 280 331 594 353V458L0 467 M594 367L715 355 M82 463V345L108 340 176 346 280 331 543 351V459 M108 340V462M176 346V421M254 335V421M261 334V422M387 339V464M471 347V460M554 352V459" />
            <path pathLength="1" opacity=".92" d="M0 502L648 464M0 514L641 471M489 486L900 504M489 486V490L900 510M0 523L484 490M130 470V435Q130 432 136 432H183L192 435V470 M132 458H191L284 456V437L192 439 M153 433V422L274 423 284 437 M193 439L183 432H281M206 419L211 437M233 418L239 437 M260 467V449L339 448V465 M260 454H339M328 464V425H397L406 459H329" />
            <path pathLength="1" opacity=".3" d="M0 217L264 48 M225 52L747 219M246 15V550M216 180V387M0 274L754 341 M0 364L266 297M15 168V492M0 465L900 454 M0 327L777 362 M626 105V409 M0 210H817M0 59H790 M715 158V409M0 558L900 472" />
          </svg>
          <div className={s.photo}>
            <Image src="/process/forma.webp" alt="Finished Forma architectural website concept featuring a modern villa and pool" fill unoptimized draggable={false} />
          </div>
          <div className={s.beam} />
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const visible = useInView(root, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [autoplay, setAutoplay] = useState<boolean | null>(null);
  const playing = autoplay ?? (visible && reduced === false);

  useEffect(() => {
    if (!playing || !visible) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) setSelected(i => (i + 1) % stages.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(interval);
  }, [playing, visible]);

  return (
    <section ref={root} id="process" data-nav-theme="dark" aria-labelledby="process-heading"
      className={s.section} data-stage={selected} data-running={visible && playing}>
      <div className={s.layout}>
        <div className={s.heading}>
          <span>The WebPulse method</span>
          <h2 id="process-heading">From vision <em>to reality.</em></h2>
        </div>
        <BrowserPreview />
        <div className={s.controls}>
          <div className={s.track} role="group" aria-label="Explore the four steps">
            <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
              <path d={pulse} vectorEffect="non-scaling-stroke" strokeWidth="2" />
              <path d={pulse} vectorEffect="non-scaling-stroke" pathLength="100" strokeWidth="3" className={s.signal} />
            </svg>
            {stages.map(([label], index) => (
              <button type="button" key={label} aria-pressed={selected === index}
                aria-controls="process-detail" className={s.step}
                onClick={() => { setAutoplay(false); setSelected(index); }}>
                {label}
              </button>
            ))}
          </div>
          <button type="button" className={s.toggle} aria-label={playing ? "Pause process animation" : "Play process animation"}
            onClick={() => setAutoplay(!playing)}>
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <path d={playing ? "M11 10h3v12h-3zM18 10h3v12h-3z" : "M12 9l11 7-11 7z"} />
            </svg>
          </button>
        </div>
        <div className={s.details}>
          <div id="process-detail" aria-live={playing ? "off" : "polite"} aria-atomic="true" className={s.stack}>
            {stages.map(([label, description], index) => (
              <div key={label} aria-hidden={index !== selected}>
                <h3><span>0{index + 1}</span> {label}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <button type="button" className={s.cta} onClick={openCalendly}>
            Book strategy call <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
