"use client";

import Image from "next/image";
import { MotionLink } from "./MotionLink";
import ConceptCarousel from "./ConceptCarousel";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ribbonProjects = ["fitness","property","fashion","saas","dental","trades","restaurant","advisory"];

function FilmRibbon() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, {amount:"some"});
  const reduced = useReducedMotion();
  const [pageVisible,setPageVisible] = useState(true);
  useEffect(()=>{const sync=()=>setPageVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return()=>document.removeEventListener("visibilitychange",sync);},[]);
  const running=visible&&pageVisible&&!reduced;
  return <div ref={stage} aria-hidden="true" className="wp-film-stage absolute -right-[8%] top-1 aspect-[1.7] w-[46%] opacity-35 sm:-right-[4%] sm:top-4 sm:w-[43%] sm:opacity-70 lg:top-7 lg:w-[40%] lg:opacity-100" style={{perspective:1000,maskImage:"linear-gradient(to right, transparent 0%, black 16%, black 100%)"}}>
    <div className="absolute inset-x-[8%] bottom-[8%] h-[12%] rounded-full bg-blue-900/25 blur-xl"/>
    {[false,true].map(front=><div key={String(front)} className={`wp-film-band absolute left-[-8%] w-[132%] overflow-hidden rounded-xl border border-white/80 shadow-[0_20px_35px_-14px_#123e886e] ${front?"wp-film-near top-[43%]":"wp-film-far top-[8%]"}`} style={{transform:front?"rotate(-17deg) rotateY(-10deg)":"rotate(17deg) rotateY(-19deg)"}}>
      <div className="wp-film-perforations"/>
      <div className="wp-film-track flex w-max" style={{animationPlayState:running?"running":"paused",animationDirection:front?"normal":"reverse"}}>{[0,1].map(copy=><div key={copy} className="flex shrink-0 gap-1.5 pr-1.5">{ribbonProjects.map(slug=><div key={slug} className="wp-film-frame relative aspect-[16/10] shrink-0 overflow-hidden rounded-[4px] border border-white/40 bg-[#101114]"><Image src={`/portfolio/${slug}.webp`} alt="" fill sizes="(max-width: 640px) 84px, 160px" unoptimized className="object-cover object-top"/></div>)}</div>)}</div>
      <div className="wp-film-perforations"/>
    </div>)}
    <style>{`
      .wp-film-band{background:linear-gradient(180deg,#f5fbff 0%,#9bbbe0 13%,#3a6195 25%,#14263f 45%,#163c73 75%,#b7d8f7 100%);padding:3px 0;}
      .wp-film-near{box-shadow:0 16px 26px -10px #173e7a80,inset 0 1px 2px #fff;}
      .wp-film-far{opacity:.64;filter:saturate(.75);}
      .wp-film-frame{width:clamp(76px,10.5vw,156px)}
      .wp-film-perforations{height:clamp(5px,0.75vw,10px);background:repeating-linear-gradient(90deg,transparent 0 6px,#e6f2ffb0 6px 13px,transparent 13px 19px);border-top:1px solid #ffffff55;border-bottom:1px solid #ffffff35;margin:2px 0;}
      .wp-film-track{animation:wpFilmFlow 30s linear infinite;will-change:transform;}
      .wp-film-far .wp-film-track{animation-duration:38s;}
      @keyframes wpFilmFlow{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
      @media(prefers-reduced-motion:reduce){.wp-film-track{animation:none!important;will-change:auto}}
    `}</style>
  </div>;
}

export default function Portfolio() {
  const reduced = useReducedMotion();
  return <section id="portfolio" data-nav-theme="light" className="relative overflow-clip bg-[#e9eef5] px-3 pb-16 pt-24 text-[#101828] sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-white/90 bg-[#dce5f1] p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      {/* Actual project artwork travels through two folded passes of a cinematic film ribbon. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-[#f6f7f9] via-[#dce5f1] to-[#b9cde8]">
        <div className="absolute right-0 top-0 h-[340px] w-[52%] bg-[radial-gradient(ellipse_at_top_right,#92c4ff70,transparent_72%)]"/>
        <FilmRibbon/>
        <div className="absolute left-[27%] top-[40%] h-[300px] w-[85%] -rotate-12 rounded-[32px] border border-white/45 bg-gradient-to-br from-white/55 to-[#97bdec]/25 shadow-[0_30px_70px_#3469b820]"/>
      </div>
      <header className="relative mb-7 max-w-4xl"><span className="inline-flex rounded-full bg-white/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em]">WebPulse Studio / Our work</span><h1 className="mt-6 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl lg:text-5xl xl:text-6xl">Selected concepts.<span className="block text-[#0647ed]">Built to perform.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">Explore how we turn distinct business identities into digital experiences built around their customers.</p></header>
      <ConceptCarousel/>
      <section data-nav-theme="light" className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-white/90 bg-gradient-to-br from-white/85 to-[#c9dff6]/80 p-5 sm:flex-row sm:items-center sm:p-7">
        <div className="flex min-w-0 items-start gap-3"><div aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/80 text-[#1748a6]"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/></svg></div><div><h2 className="text-xl font-black tracking-tight sm:text-2xl">Turn inspiration into a plan.</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Explore practical guides and build your website brief.</p></div></div>
        <MotionLink href="/blog" whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.98}} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0647ed] px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">Explore Insights ↗</MotionLink>
      </section>
      <motion.div initial={reduced?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:.4}} className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold">Your business could be next.</h2><p className="mt-2 text-sm text-slate-700">Currently onboarding our first Yorkshire clients.</p></div><MotionLink href="/contact" whileHover={reduced?undefined:{scale:1.03}} whileTap={reduced?undefined:{scale:.97}} className="inline-flex shrink-0 items-center rounded-full bg-[#0647ed] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] hover:bg-blue-700">Start Your Project →</MotionLink></motion.div>
    </div>
  </section>;
}
