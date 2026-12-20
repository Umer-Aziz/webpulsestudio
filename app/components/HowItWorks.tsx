"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";
import { modelAsset } from "@/app/lib/modelAsset";
import { useCursorGaze } from "./useCursorGaze";
import s from "./HowItWorks.module.css";

const steps = [
  {
    label: "Discovery",
    title: "Free discovery call",
    description: "A focused strategy session to understand your goals, audience and offer. Together, we agree what your website needs to achieve.",
    outcome: "A clear action plan, scope and timeline.",
    tip: "Let’s map out your goals before we start designing.",
  },
  {
    label: "Design & build",
    title: "See your ideas take shape",
    description: "We bring your brand to life with thoughtful layouts, conversion-focused content and a fast, responsive website.",
    outcome: "A working preview, ready for your feedback.",
    tip: "You can explore the working preview and shape the details.",
  },
  {
    label: "Refinement",
    title: "Polished down to the details",
    description: "We review your feedback, refine the experience and check responsive layouts, performance, accessibility and the initial SEO setup.",
    outcome: "Reviewed and launch-ready pages.",
    tip: "We test the experience across screen sizes before launch.",
  },
  {
    label: "Launch & support",
    title: "Ready for the world",
    description: "We publish your website and prepare the initial indexing setup. Optional ongoing care keeps your website secure, updated and supported.",
    outcome: "A live website and a clear path to ongoing care.",
    tip: "Your site goes live. We can support you as your business grows.",
  },
] as const;

const spatialQuery = "(min-width: 1050px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";

function Check({ className }: { className?: string }) {
  return <svg className={className} aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>;
}

function Arrow({ back = false }: { back?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={back ? "M19 12H5m7 7-7-7 7-7" : "M5 12h14m-7-7 7 7-7 7"} /></svg>;
}

function RobotFace() {
  return <span className={s.face} aria-hidden="true"><span><i /><i /></span></span>;
}

function JourneyGuide({ active, visible }: { active: number; visible: boolean }) {
  const robot = useRef<HTMLDivElement>(null);
  const viewer = useRef<(HTMLElement & { loaded?: boolean }) | null>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  const gaze = useCursorGaze(robot, visible && !reduced);
  useEffect(() => {
    if (!visible || ready || failed) return;
    let alive = true;
    const done = () => { if (alive) setReady(true); };
    if (customElements.get("model-viewer")) { done(); return; }
    let script = document.getElementById("webpulse-model-viewer-script");
    if (!script) {
      script = document.createElement("script");
      script.id = "webpulse-model-viewer-script";
      script.setAttribute("type", "module");
      script.setAttribute("src", "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js");
      document.head.appendChild(script);
    }
    const fail = () => { if (alive) setFailed(true); };
    script.addEventListener("error", fail);
    customElements.whenDefined("model-viewer").then(done);
    return () => { alive = false; script?.removeEventListener("error", fail); };
  }, [visible, ready, failed]);

  // model-viewer uses a native custom load event. Check its loaded flag as
  // well, in case the cached asset resolves before React attaches listeners.
  useEffect(() => {
    const el = viewer.current;
    if (!el || !ready || failed) return;
    let active = true;
    const onLoaded = () => { if (active) setLoaded(true); };
    const onFailed = () => { if (active) setFailed(true); };
    el.addEventListener("load", onLoaded);
    el.addEventListener("error", onFailed);
    if (el.loaded) queueMicrotask(onLoaded);
    return () => {
      active = false;
      el.removeEventListener("load", onLoaded);
      el.removeEventListener("error", onFailed);
    };
  }, [ready, failed]);

  return (
    <div className={s.guide}>
      <div ref={robot} className={s.robot} aria-hidden="true">
        {(!loaded || failed) && <RobotFace />}
        {ready && !failed && createElement("model-viewer", {
          className: s.robotModel,
          ref: viewer,
          src: modelAsset("/ai/ai-premium-companion.glb"),
          alt: "",
          "camera-orbit": gaze.orbit,
          "interaction-prompt": "none",
          "shadow-intensity": "0",
          loading: "eager",
          reveal: "auto",
          style: { opacity: loaded ? 1 : 0, animationPlayState: visible ? "running" : "paused" },
        })}
      </div>
      <div className={s.message} role="status"><span>WebPulse guide</span><p key={active}>{steps[active].tip}</p></div>
    </div>
  );
}

/* Small illustrative interfaces, built from real HTML so they stay crisp at any size. */
function DiscoveryVisual() {
  return <div className={s.demo + " " + s.discovery} aria-hidden="true">
    <div className={s.orbital} />
    <div className={s.meeting}>
      <div className={s.demoTop}><span className={s.callIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h3m3 0h3"/></svg></span><div><b>Strategy session</b><small>Discovery meeting</small></div></div>
      <div className={s.calendar}><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span>{[12,13,14,15,16].map(day => <i key={day} data-chosen={day === 14}>{day}</i>)}</div>
      <div className={s.confirm}><Check /> Meeting confirmed</div>
    </div>
    <div className={s.brief}><span className={s.fileMark}>↗</span><strong>Project brief</strong>{["Business goals", "Target audience", "Scope & timeline"].map(text => <div key={text}><Check />{text}</div>)}</div>
  </div>;
}

function DesignVisual() {
  return <div className={s.demo + " " + s.design} aria-hidden="true">
    <div className={s.orbital} />
    <div className={s.editor}>
      <div className={s.windowBar}><span /><span /><span /><b>Website preview</b></div>
      <div className={s.editorBody}><div className={s.editorSide}><i /><i /><i /><i /></div><div className={s.wireframe}><div><b>Make it<br />your own.</b><i /><i /><em>Explore →</em></div><div className={s.wireArt}><span/><span/><span/></div><div className={s.wireFooter}><i/><i/><i/></div></div></div>
    </div>
    <div className={s.swatches}><span>Brand system</span><div><i/><i/><i/><i/></div><b>Aa<span>Typography</span></b></div>
  </div>;
}

function RefineVisual() {
  return <div className={s.demo + " " + s.refine} aria-hidden="true">
    <div className={s.orbital} />
    <div className={s.audit}>
      <div className={s.auditHeading}><div><b>Launch checklist</b><small>Preview quality review</small></div><span><Check /></span></div>
      {["Responsive layout", "Performance", "Accessibility", "Security & SEO"].map((text,i) => <div key={text} className={s.auditRow}><span><Check /></span><b>{text}</b><i style={{ "--fill": (64 + i * 10) + "%" } as CSSProperties}/></div>)}
    </div>
    <div className={s.phone}><div className={s.phoneTop}/><div className={s.phoneHero}><i/><b>Preview</b><span/></div><i/><i/><div className={s.phoneGrid}><span/><span/><span/><span/></div><small>Mobile view</small></div>
  </div>;
}

function LaunchVisual() {
  return <div className={s.demo + " " + s.launch} aria-hidden="true">
    <div className={s.orbital} />
    <div className={s.liveWindow}><div className={s.windowBar}><span/><span/><span/><b>Website published</b><i /></div><Image src="/portfolio/advisory.webp" alt="" width={800} height={450} sizes="400px" /></div>
    <div className={s.liveBadge}><span><Check /></span><div><b>Ready for launch</b><small>SSL · SEO · Hosting</small></div></div>
    <div className={s.growth}><b>Growth tracking</b><svg viewBox="0 0 112 35" fill="none"><path d="M2 28 20 22 35 24 52 13 67 17 85 9 108 3V35H2Z" fill="#dbeafe"/><path d="M2 28 20 22 35 24 52 13 67 17 85 9 108 3" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Analytics ready</span></div>
  </div>;
}

const visuals = [DiscoveryVisual, DesignVisual, RefineVisual, LaunchVisual];

function EnergyRibbon() {
  const path = "M8 530 C63 550 90 508 135 516 S230 565 300 526 S405 454 456 455 C498 455 511 484 541 444 L553 421 566 468 580 404 592 432 C630 413 646 359 626 317 S601 247 630 209 S656 115 620 32";
  return <svg className={s.ribbon} viewBox="0 0 700 590" fill="none" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="journey-energy" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#a6d9fa"/><stop offset=".42" stopColor="#2f72ff"/><stop offset=".76" stopColor="#7055ef"/><stop offset="1" stopColor="#91caff"/></linearGradient></defs><path d={path} stroke="url(#journey-energy)" strokeWidth="18" opacity=".17" className={s.ribbonGlow}/><path d={path} stroke="url(#journey-energy)" strokeWidth="8" opacity=".25" strokeLinecap="round"/><path d={path} stroke="url(#journey-energy)" strokeWidth="2.5" strokeLinecap="round"/><path d={path} pathLength="100" stroke="#fff" strokeWidth="4" strokeLinecap="round" className={s.signal}/></svg>;
}

export default function HowItWorks() {
  const journey = useRef<HTMLDivElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const articles = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [spatial, setSpatial] = useState(false);
  const visible = useInView(journey, { amount: "some", margin: "-80px 0px -40px 0px" });

  useEffect(() => {
    const media = window.matchMedia(spatialQuery);
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = journey.current;
      const panel = sticky.current;
      if (!root || !panel) return;
      if (media.matches) {
        const top = parseFloat(getComputedStyle(panel).top) || 0;
        const range = Math.max(1, root.offsetHeight - panel.offsetHeight);
        const v = Math.max(0, Math.min(1, (top - root.getBoundingClientRect().top) / range));
        setActive(Math.round(v * (steps.length - 1)));
      } else {
        const target = window.innerHeight * 0.44;
        let best = 0;
        let distance = Infinity;
        articles.current.forEach((article, i) => {
          if (!article) return;
          const box = article.getBoundingClientRect();
          const d = Math.abs(box.top + Math.min(box.height * 0.4, 180) - target);
          if (d < distance) { distance = d; best = i; }
        });
        setActive(best);
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const change = () => { setSpatial(media.matches); queue(); };
    change();
    media.addEventListener("change", change);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    const observer = new ResizeObserver(queue);
    if (journey.current) observer.observe(journey.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", change);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  function select(i: number) {
    const root = journey.current;
    const panel = sticky.current;
    if (spatial && root && panel) {
      const top = parseFloat(getComputedStyle(panel).top) || 0;
      const start = root.getBoundingClientRect().top + window.scrollY - top;
      window.scrollTo({ top: start + (root.offsetHeight - panel.offsetHeight) * i / 3, behavior: "smooth" });
    } else {
      articles.current[i]?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  function parallax(event: PointerEvent<HTMLDivElement>) {
    if (!spatial || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width - .5) * 12 + "px");
    event.currentTarget.style.setProperty("--my", ((event.clientY - rect.top) / rect.height - .5) * 8 + "px");
  }

  return (
    <section id="process" className={s.section} data-nav-theme="light" aria-labelledby="process-heading">
      <div ref={journey} className={s.journey} data-journey-active={active + 1} data-visible={visible}>
        <div ref={sticky} className={s.sticky}>
          <div className={s.intro}>
            <span className={s.kicker}><i /> Our process</span>
            <h2 id="process-heading">From idea <span>to launch.</span></h2>
            <p className={s.lead}>Four clear steps, one connected journey. Know what we’re building, what happens next and what you receive at each stage.</p>
            <nav aria-label="Explore our four-step process" className={s.stages}>
              {steps.map((step, i) => <button key={step.label} onClick={() => select(i)} type="button" aria-controls={"journey-step-" + (i + 1)} aria-current={i === active ? "step" : undefined} className={s.stage}><span>{String(i + 1).padStart(2, "0")}</span>{step.label}<Arrow /></button>)}
            </nav>
            <JourneyGuide active={active} visible={visible} />
            <button type="button" onClick={openCalendly} className={s.cta}>Book strategy call <Arrow /></button>
          </div>
          <div ref={scene} className={s.scene} onPointerMove={parallax} onPointerLeave={() => { scene.current?.style.removeProperty("--mx"); scene.current?.style.removeProperty("--my"); }}>
            <div className={s.sceneBackground} aria-hidden="true" />
            <EnergyRibbon />
            <div className={s.deck}>
              {steps.map((step, i) => {
                const depth = (i - active + steps.length) % steps.length;
                const Visual = visuals[i];
                return <article ref={el => { articles.current[i] = el; }} id={"journey-step-" + (i + 1)} key={step.label} data-depth={depth} data-active={i === active} aria-hidden={spatial && i !== active ? true : undefined} className={s.panel} style={{ "--layer": depth, "--stack-order": 10 - depth, "--panel-index": i } as CSSProperties}>
                  <header className={s.panelTop}><span className={s.stepNumber}>{String(i + 1).padStart(2, "0")}</span><span>{step.label}</span><span className={s.panelDots}><i/><i/><i/></span></header>
                  <div className={s.panelBody}>
                    <Visual />
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <div className={s.outcome}><span><Check /></span><div><small>You get</small><strong>{step.outcome}</strong></div></div>
                  </div>
                  <div className={s.mobileTip}><RobotFace /><p>{step.tip}</p></div>
                </article>;
              })}
            </div>
            <div className={s.sceneControls}>
              <span className={s.count}>0{active + 1} <span>/ 04</span></span>
              <span className={s.progress} aria-hidden="true"><i style={{ width: ((active + 1) / 4 * 100) + "%" }}/></span>
              <button type="button" onClick={() => select(active - 1)} disabled={active === 0} aria-label="Previous stage"><Arrow back /></button>
              <button type="button" onClick={() => select(active + 1)} disabled={active === 3} aria-label="Next stage"><Arrow /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
