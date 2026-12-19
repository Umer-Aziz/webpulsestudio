"use client";

import Image from "next/image";
import { MotionLink } from "./MotionLink";
import ConceptCarousel from "./ConceptCarousel";
import { motion, AnimatePresence, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stages = [
  { title: "Strategy & wireframe", description: "We start by understanding your customers, competitors and goals before deciding how the website should work.", tags: ["Audience research", "Information architecture", "Project roadmap"], label: "Research & direction" },
  { title: "Visual design", description: "We turn the structure into a visual identity, using typography, imagery and clear calls to action to shape the experience.", tags: ["Design system", "Brand expression", "Enquiry journeys"], label: "Design that converts" },
  { title: "Built to grow", description: "The concept becomes a responsive experience, with technical foundations that support performance, discoverability and future growth.", tags: ["Responsive build", "Technical SEO", "Performance planning"], label: "Launch & refinement" },
];

function BrowserBar() { return <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-slate-200/60 bg-white/90 px-2"><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><span className="mx-auto h-2 w-1/3 rounded-full bg-slate-200"/></div>; }

function Wireframe() {
  return <div aria-hidden="true" className="overflow-hidden rounded-xl border border-white bg-[#eef4fc] shadow-[0_15px_40px_#0e213e60]"><BrowserBar/><div className="p-3 sm:p-5"><div className="flex items-center justify-between gap-2"><span className="h-3 w-1/4 rounded bg-slate-400"/><span className="h-2 w-1/2 rounded bg-slate-300"/></div><div className="mt-4 grid grid-cols-2 gap-3"><div className="flex flex-col justify-center gap-2"><span className="h-2 w-2/5 rounded bg-blue-300"/><span className="h-5 w-full rounded bg-slate-400"/><span className="h-5 w-4/5 rounded bg-slate-400"/><span className="mt-1 h-2 w-full rounded bg-slate-300"/><span className="h-2 w-3/4 rounded bg-slate-300"/><span className="mt-2 h-5 w-3/5 rounded-full bg-blue-500"/></div><div className="relative aspect-[4/3] overflow-hidden rounded-lg border-2 border-dashed border-blue-300 bg-[#dce7f5]"><span className="absolute left-1/2 top-1/2 h-px w-[125%] -translate-x-1/2 -translate-y-1/2 rotate-[32deg] bg-blue-300"/><span className="absolute left-1/2 top-1/2 h-px w-[125%] -translate-x-1/2 -translate-y-1/2 -rotate-[32deg] bg-blue-300"/></div></div><div className="mt-4 grid grid-cols-3 gap-2">{[0,1,2].map(i=><div key={i} className="rounded-md border border-slate-200 bg-white p-2"><div className="mb-2 aspect-[2] rounded-sm bg-slate-200"/><div className="h-2 w-3/4 rounded bg-slate-300"/></div>)}</div></div></div>;
}

function DeviceSchematic({ mobile = false }: { mobile?: boolean }) {
  return <div aria-hidden="true" className={`overflow-hidden rounded-xl border-[4px] border-[#101828] bg-white shadow-xl ${mobile ? "sm:rounded-[18px]" : ""}`}><div className="mx-auto mt-1 h-1 w-1/4 rounded-full bg-slate-300"/><div className="p-1.5 sm:p-2"><div className="h-2 w-4/5 rounded bg-[#101828]"/><div className={`mt-2 rounded bg-[#17251c] ${mobile ? "aspect-square" : "aspect-[16/9]"}`}><div className="flex h-full flex-col justify-center gap-1 p-1.5"><span className="h-1.5 w-3/4 rounded bg-white"/><span className="h-1.5 w-2/3 rounded bg-[#b9f56a]"/><span className="mt-1 h-2 w-1/2 rounded-full bg-[#b9f56a]"/></div></div><div className={`mt-1.5 grid gap-1 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>{[0,1,2,3].map(i=><div key={i} className="rounded bg-slate-100 p-1"><span className="block h-1.5 w-3/4 rounded bg-slate-400"/><span className="mt-1 block h-1 w-full rounded bg-slate-200"/></div>)}</div></div></div>;
}

function JourneyVisual({ index }: { index: number }) {
  const reduced = useReducedMotion();
  const enter = reduced ? false : { opacity: 0, y: 10, scale: .97 };
  return <div className="relative isolate aspect-[5/4] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#233850] via-[#14233b] to-[#0c1628]" style={{perspective:1000}}>
    <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-50" style={{backgroundImage:"radial-gradient(#8bacd633 1px, transparent 1px)",backgroundSize:"19px 19px"}}/><div aria-hidden="true" className="absolute -right-[18%] -top-[18%] -z-10 h-[90%] w-[70%] -rotate-[18deg] rounded-[24px] border border-blue-300/15 bg-gradient-to-br from-blue-500/30 to-transparent"/>
    <div aria-hidden="true" className="absolute bottom-[8%] left-[14%] right-[10%] h-[16%] rounded-full bg-black/70 blur-2xl"/>
    {index === 0 ? <><motion.div initial={enter} animate={{opacity:1,y:0,scale:1}} transition={{duration:reduced?0:.4}} className="absolute left-[10%] top-[14%] w-[76%] -rotate-3"><Wireframe/></motion.div><motion.div initial={enter} animate={{opacity:1,y:0,scale:1}} transition={{duration:reduced?0:.35,delay:reduced?0:.15}} className="absolute bottom-[14%] right-[5%] w-[38%] rounded-xl border border-white/90 bg-white/90 p-3 shadow-xl backdrop-blur-lg sm:p-4"><p className="text-[10px] font-black text-blue-900 sm:text-xs">Layout plan</p><div className="mt-2 space-y-2">{["Navigation","Hero & enquiry","Service discovery"].map((name,i)=><div key={name} className="flex items-center gap-1.5 text-[9px] font-semibold text-slate-700 sm:text-[11px]"><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800">{i+1}</span>{name}</div>)}</div></motion.div></> : index === 1 ? <><motion.div initial={enter} animate={{opacity:1,y:0,scale:1}} transition={{duration:reduced?0:.45}} className="absolute left-[7%] top-[12%] w-[86%] overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_18px_45px_#0008]"><BrowserBar/><Image src="/portfolio/fitness.webp" width={1672} height={941} alt="Peak Fitness concept artwork" unoptimized className="block h-auto w-full"/></motion.div><div className="absolute bottom-[12%] right-[6%] flex items-center gap-1.5 rounded-full border border-white/30 bg-[#101114]/90 px-3 py-2"><span className="text-[10px] font-semibold text-white sm:text-xs">Palette</span>{["#101114","#b9f56a","#f6f5ef"].map(color=><span key={color} className="h-4 w-4 rounded-full border border-white/40 sm:h-5 sm:w-5" style={{background:color}}/>)}</div></> : <><motion.div initial={enter} animate={{opacity:1,y:0,scale:1}} transition={{duration:reduced?0:.4}} className="absolute left-[8%] top-[9%] w-[81%] overflow-hidden rounded-xl border-[5px] border-[#101828] bg-white shadow-2xl"><BrowserBar/><Image src="/portfolio/fitness.webp" width={1672} height={941} alt="Peak Fitness desktop artwork" unoptimized className="block h-auto w-full"/></motion.div><motion.div initial={reduced?false:{opacity:0,x:-13,y:10}} animate={{opacity:1,x:0,y:0}} transition={{duration:reduced?0:.5,delay:reduced?0:.1}} className="absolute bottom-[13%] left-[7%] w-[38%] -rotate-6"><DeviceSchematic/></motion.div><motion.div initial={reduced?false:{opacity:0,x:13,y:10}} animate={{opacity:1,x:0,y:0}} transition={{duration:reduced?0:.5,delay:reduced?0:.17}} className="absolute bottom-[11%] right-[9%] w-[20%] rotate-6"><DeviceSchematic mobile/></motion.div></>}
    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-[9px] font-semibold uppercase tracking-wider text-blue-100 sm:bottom-4 sm:left-4 sm:right-4 sm:text-[10px]"><span>{index===0?"Illustrative wireframe":index===1?"Original design artwork":"Illustrative responsive layouts"}</span><span className="text-right">Peak Fitness</span></div>
  </div>;
}

function ProjectJourney() {
  const [active,setActive] = useState(0);
  const steps = useRef<Array<HTMLDivElement|null>>([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    let frame = 0;
    const update = () => { frame = 0; const center = window.innerHeight * .53; let nearest=0, distance=Infinity; steps.current.forEach((element,i) => {if(!element)return;const bounds=element.getBoundingClientRect();const d=Math.abs(bounds.top+bounds.height/2-center);if(d<distance){nearest=i;distance=d;}});setActive(nearest); };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule(); window.addEventListener("scroll",schedule,{passive:true}); window.addEventListener("resize",schedule);
    return () => { window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule); if(frame) cancelAnimationFrame(frame); };
  }, []);
  return <section data-nav-theme="dark" aria-labelledby="portfolio-journey-heading" className="relative mt-8 rounded-[28px] bg-[#101114] p-4 text-white sm:p-8 lg:p-10">
    <header className="border-b border-white/10 pb-6"><span className="text-xs font-bold uppercase tracking-widest text-blue-200">Our process</span><h2 id="portfolio-journey-heading" className="mt-3 text-3xl font-black tracking-[-.035em] sm:text-5xl">From idea to <span className="text-[#8fc3ff]">impact.</span></h2><p className="mt-3 text-sm leading-relaxed text-slate-300">Follow a concept from its structure to its visual identity and responsive experience.</p></header>
    <div className="mt-3 grid gap-5 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:items-start lg:gap-8">
      <div className="min-w-0">{stages.map((stage,index)=><div key={stage.title} ref={element=>{steps.current[index]=element;}} className="flex min-h-0 flex-col justify-center border-b border-white/10 py-7 last:border-0 lg:min-h-[380px] lg:py-10">
        <motion.div initial={reduced?false:{opacity:.6,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:reduced?0:.4}}><div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-200"><span>{String(index+1).padStart(2,"0")} / 03</span><span className="h-px w-7 bg-blue-300/40"/>{stage.label}</div><h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{stage.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-300">{stage.description}</p><div className="mt-4 flex flex-wrap gap-1.5">{stage.tags.map(tag=><span key={tag} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-200">{tag}</span>)}</div></motion.div>
        <motion.div initial={reduced?false:{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.4}} className="mt-5 lg:hidden"><JourneyVisual index={index}/></motion.div>
      </div>)}</div>
      <div className="sticky top-28 hidden min-w-0 lg:block"><div className="my-4 flex justify-between gap-3 text-xs font-bold uppercase tracking-wider text-slate-300"><span>Concept transformation</span><span>{String(active+1).padStart(2,"0")} / 03</span></div><div className="relative aspect-[5/4]"><AnimatePresence mode="sync" initial={false}><motion.div key={active} initial={reduced?false:{opacity:0,y:12,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:reduced?0:.35,ease:"easeInOut"}} className="absolute inset-0"><JourneyVisual index={active}/></motion.div></AnimatePresence></div><div className="mt-3 flex gap-2">{stages.map((stage,index)=><button key={stage.title} type="button" aria-label={`Go to ${stage.title}`} aria-current={active===index?"step":undefined} onClick={()=>steps.current[index]?.scrollIntoView({behavior:reduced?"instant":"smooth",block:"center"})} className="group flex-1 py-3 focus-visible:outline-2 focus-visible:outline-blue-300"><span className={`block h-1.5 rounded-full transition-colors ${active===index?"bg-[#8fc3ff]":"bg-white/15 group-hover:bg-white/40"}`}/></button>)}</div><p className="text-xs text-slate-400">Scroll to follow the transformation.</p></div>
    </div>
  </section>;
}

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
      <ProjectJourney/>
      <motion.div initial={reduced?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:.4}} className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold">Your business could be next.</h2><p className="mt-2 text-sm text-slate-700">Currently onboarding our first Yorkshire clients.</p></div><MotionLink href="/contact" whileHover={reduced?undefined:{scale:1.03}} whileTap={reduced?undefined:{scale:.97}} className="inline-flex shrink-0 items-center rounded-full bg-[#0647ed] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] hover:bg-blue-700">Start Your Project →</MotionLink></motion.div>
    </div>
  </section>;
}
