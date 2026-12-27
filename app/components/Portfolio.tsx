"use client";

import Image from "next/image";
import { MotionLink } from "./MotionLink";
import ConceptCarousel from "./ConceptCarousel";
import { concepts } from "../lib/concepts";
import lens from "./CinematicLens.module.css";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// The projection combines live client screenshots with the existing concept artwork.
const projectionProjects = ["reckon","property","fashion","saas","dental","trades","restaurant","advisory","fitness"];

function CinematicLens() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: 0.15 });
  const reduced = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const playing = visible && pageVisible && !reduced && !paused;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % projectionProjects.length), 4000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div ref={stage} className={lens.scene} data-playing={playing}
      onPointerMove={e => {
        if (e.pointerType !== "mouse" || reduced) return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--pan-x", ((e.clientX - box.left) / box.width - .5) * 10 + "px");
        e.currentTarget.style.setProperty("--pan-y", ((e.clientY - box.top) / box.height - .5) * 7 + "px");
      }}
      onPointerLeave={e => {
        e.currentTarget.style.removeProperty("--pan-x");
        e.currentTarget.style.removeProperty("--pan-y");
      }}>
      <div className={lens.world} aria-hidden="true">
        <Image className={lens.stageArt} src="/portfolio/projection-stage-airy.webp" alt="Sapphire glass lens projecting website projects" fill sizes="(max-width: 640px) 100vw, 720px" priority unoptimized draggable={false}/>
        <svg className={lens.power} viewBox="0 0 600 300" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="portfolioProjectionRay" x1="168" y1="145" x2="310" y2="145" gradientUnits="userSpaceOnUse">
              <stop stopColor="#aefbff" stopOpacity=".8"/>
              <stop offset=".65" stopColor="#56d8ff" stopOpacity=".55"/>
              <stop offset="1" stopColor="#56d8ff" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <g className={lens.rays} stroke="url(#portfolioProjectionRay)" strokeWidth="1.2" strokeLinecap="round">
            <path d="M174 145L310 77" vectorEffect="non-scaling-stroke"/>
            <path d="M174 145L310 133" vectorEffect="non-scaling-stroke"/>
            <path d="M174 145L310 199" vectorEffect="non-scaling-stroke"/>
          </g>
          <path d="M0 194L70 189l4-8 6 20 6-41 7 33 5-13 5 8L126 187" stroke="#43dfff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" opacity=".27" vectorEffect="non-scaling-stroke"/>
          <path d="M0 194L70 189l4-8 6 20 6-41 7 33 5-13 5 8L126 187" stroke="#25c7f2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
          <path d="M0 194L70 189l4-8 6 20 6-41 7 33 5-13 5 8L126 187" stroke="#d3ffff" strokeWidth=".85" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
          <path className={lens.signal} d="M0 194L70 189l4-8 6 20 6-41 7 33 5-13 5 8L126 187" pathLength="100" stroke="#ffffff" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
        </svg>
        <div key={index} className={lens.beam}/>
        <div className={lens.screens}>
          {projectionProjects.map((slug, i) => {
            const position = (i - index + projectionProjects.length) % projectionProjects.length;
            return (
              <div key={slug} className={lens.screen} data-position={position}>
                <div className={lens.panel}>
                  <div className={lens.chrome}><i/><i/><i/><span/></div>
                  <div className={lens.preview}>
                    <Image src={`/portfolio/${slug}.webp`} alt={slug === "reckon" ? "Reckon live website screenshot" : `${concepts.find(concept => concept.slug === slug)?.name ?? slug} fictional website design concept`} fill sizes="(max-width: 640px) 175px, 350px" unoptimized draggable={false} className={lens.screenshot}/>
                  </div>
                  <div className={lens.glint}/>
                </div>
                <div className={lens.reflection} style={{backgroundImage: `url("/portfolio/${slug}.webp")`}}/>
              </div>
            );
          })}
        </div>
      </div>
      <button type="button" className={lens.motion} onClick={() => setPaused(p => !p)}
        aria-label={paused ? "Resume portfolio projection" : "Pause portfolio projection"}
        title={paused ? "Resume projection" : "Pause projection"}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M7 4v16l13-8Z" : "M6 4h4v16H6ZM14 4h4v16h-4Z"}/>
        </svg>
      </button>
    </div>
  );
}

export default function Portfolio() {
  const reduced = useReducedMotion();
  return <section id="portfolio" data-nav-theme="dark" className="relative overflow-clip bg-wp-page px-3 pb-16 pt-24 text-wp-ink sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      {/* Preserve the existing portfolio backdrop and feature gallery. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised">
        <div className="absolute right-0 top-0 h-[340px] w-[52%] bg-[radial-gradient(ellipse_at_top_right,#172a4470,transparent_72%)]"/>
        <div className="absolute left-[27%] top-[40%] h-[300px] w-[85%] -rotate-12 rounded-[32px] border border-wp-line/45 bg-gradient-to-br from-wp-surface/55 to-wp-raised/25 shadow-[0_30px_70px_#3469b820]"/>
      </div>
      <div className="relative mb-7 grid items-center gap-3 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-1">
      <header className="relative min-w-0 max-w-4xl"><span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em]">WebPulse Studio / Our work</span><h1 className="mt-6 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl lg:text-5xl xl:text-6xl">Selected work.<span className="block text-wp-accent">Built to perform.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-wp-muted sm:text-base">Explore our live client work and original design concepts, built around the people who use them.</p></header>
      <CinematicLens/>
      </div>
      <ConceptCarousel/>
      <section data-nav-theme="dark" className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-wp-line/90 bg-gradient-to-br from-wp-surface/85 to-wp-raised/80 p-5 sm:flex-row sm:items-center sm:p-7">
        <div className="flex min-w-0 items-start gap-3"><div aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-wp-surface/80 text-wp-accent"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/></svg></div><div><h2 className="text-xl font-black tracking-tight sm:text-2xl">Turn inspiration into a plan.</h2><p className="mt-1 text-sm leading-relaxed text-wp-muted">Explore practical guides and build your website brief.</p></div></div>
        <MotionLink href="/blog" whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.98}} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Explore Insights ↗</MotionLink>
      </section>
      <motion.div initial={reduced?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:.4}} className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-wp-line/90 bg-wp-surface/65 p-6 backdrop-blur-xl sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold">Your business could be next.</h2><p className="mt-2 text-sm text-wp-muted">Welcoming new projects from businesses worldwide.</p></div><MotionLink href="/contact" whileHover={reduced?undefined:{scale:1.03}} whileTap={reduced?undefined:{scale:.97}} className="inline-flex shrink-0 items-center rounded-full bg-wp-action px-6 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] hover:bg-blue-700">Start Your Project →</MotionLink></motion.div>
    </div>
  </section>;
}
