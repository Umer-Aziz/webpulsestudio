"use client";
import { MotionLink } from "./MotionLink";

import ConceptCarousel from "./ConceptCarousel";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stages = [
  { title:"Strategy First", description:"We start every project by understanding your customers, competitors and goals before writing a single line of code.", tags:["Audience research","Competitor review","Project roadmap"], images:["property","fashion","saas"], label:"Research & direction" },
  { title:"Design That Converts", description:"Every layout decision is made with one goal: turning visitors into enquiries.", tags:["Responsive layouts","Clear calls to action","Enquiry journeys"], images:["fitness","fitness","fitness"], label:"Responsive experience" },
  { title:"Built to Grow", description:"We build on solid technical foundations so your site performs faster and is easier for search engines to discover.", tags:["Technical SEO","Performance checks","Growth planning"], images:["saas","property","advisory"], label:"Launch & refinement" }
];

function ProjectJourney(){
  const [active,setActive]=useState(0);
  const steps=useRef<Array<HTMLDivElement|null>>([]);
  const reduced=useReducedMotion();
  useEffect(()=>{
    const update=()=>{
      const center=window.innerHeight*.53;
      let nearest=0, distance=Infinity;
      steps.current.forEach((el,i)=>{if(!el)return;const r=el.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-center);if(d<distance){nearest=i;distance=d;}});
      setActive(nearest);
    };
    update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
    return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[]);
  return <div data-nav-theme="dark" className="relative mb-14 rounded-[2rem] bg-[#0b1220] px-6 py-12 text-white sm:px-10 lg:px-12">
    <div className="mb-8 border-b border-white/10 pb-8">
      <span className="text-xs font-semibold uppercase tracking-[.24em] text-[#93c5fd]">Our process</span>
      <h3 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">From idea to impact.</h3>
      <p className="mt-3 text-neutral-400">Three stages. One seamless digital experience.</p>
    </div>
    <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
      <div>{stages.map((s,i)=><div key={s.title} ref={el=>{steps.current[i]=el;}} className="flex min-h-[300px] flex-col justify-center border-b border-white/10 py-10 last:border-0 lg:min-h-[460px]">
        <div className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[.2em] text-[#93c5fd]"><span>0{i+1} / 03</span><span className="h-px w-10 bg-white/25"/>{s.label}</div>
        <h4 className="text-3xl font-bold tracking-tight">{s.title}</h4>
        <p className="mt-4 max-w-md leading-relaxed text-neutral-300">{s.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">{s.tags.map(t=><span key={t} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-neutral-300">{t}</span>)}</div>
        <div className="mt-8 lg:hidden"><JourneyVisual index={i}/></div>
      </div>)}</div>
      <div className="sticky top-28 hidden lg:block">
        <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400"><span>Concept showcase</span><span>0{active+1} / 03</span></div>
        <div className="relative aspect-[5/4]">
          <AnimatePresence mode="wait" initial={false}><motion.div key={active} className="absolute inset-0" initial={reduced?false:{opacity:0,y:18,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:reduced?0:-12}} transition={{duration:reduced?0:.35}}><JourneyVisual index={active}/></motion.div></AnimatePresence>
        </div>
        <div className="mt-5 flex gap-2">{stages.map((s,i)=><button key={s.title} type="button" aria-label={s.title} aria-current={active===i?"step":undefined} onClick={()=>steps.current[i]?.scrollIntoView({behavior:reduced?"instant":"smooth",block:"center"})} className="group flex-1 py-3"><span className={"block h-1 rounded-full transition-colors "+(active===i?"bg-[#93c5fd]":"bg-white/15 group-hover:bg-white/40")}/></button>)}</div>
        <p className="text-xs text-neutral-400">Illustrative website concepts · scroll to explore</p>
      </div>
    </div>
  </div>
}

function JourneyVisual({index}:{index:number}){
  const s=stages[index];
  return <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-[#151f30]" style={{perspective:1100,backgroundImage:"radial-gradient(ellipse at 50% 70%, #334967 0%, #182b45 48%, #101a2b 100%)"}}>
    <div className="absolute bottom-[8%] left-[12%] right-[10%] h-[16%] rounded-[50%] bg-black/70 blur-2xl"/>
    {index===1?<><div className="absolute left-[19%] top-[10%] w-[69%]" style={{transform:"rotateY(-17deg) rotateX(5deg) rotateZ(-3deg)"}}>
      <div className="overflow-hidden rounded-xl border-[7px] border-[#111114] bg-black shadow-2xl"><img src="/portfolio/fitness.webp" alt="Fitness website concept on desktop" className="aspect-[16/10] w-full object-cover object-top"/></div><div className="mx-auto h-9 w-[12%] bg-gradient-to-r from-neutral-600 to-neutral-300"/><div className="mx-auto h-2 w-[35%] rounded-full bg-neutral-400"/></div>
      <div className="absolute bottom-[12%] left-[8%] w-[46%] overflow-hidden rounded-xl border-[5px] border-[#101013] bg-black shadow-2xl" style={{transform:"rotateY(-12deg) rotateZ(-9deg)"}}><img src="/portfolio/fitness.webp" alt="Tablet concept preview" className="aspect-[4/3] w-full object-cover object-left"/></div>
      <div className="absolute bottom-[8%] right-[9%] w-[20%] overflow-hidden rounded-[18px] border-[5px] border-[#111114] bg-black shadow-2xl" style={{transform:"rotateY(-15deg) rotateZ(7deg)"}}><img src="/portfolio/fitness.webp" alt="Mobile-sized concept preview" className="aspect-[9/16] w-full object-cover object-left"/></div></>:s.images.map((slug,j)=><div key={slug+j} className="absolute w-[72%] overflow-hidden rounded-lg border border-white/15 bg-[#111114] shadow-[0_25px_45px_rgba(0,0,0,.65)]" style={{left:(8+j*8)+"%",top:(26-j*8)+"%",transform:"rotateX(18deg) rotateY(-18deg) rotateZ(-9deg) translateY("+(j*9)+"px)",zIndex:j+1}}><div className="flex h-5 items-center gap-1 bg-[#303036] px-2">{[0,1,2].map(n=><i key={n} className="h-1.5 w-1.5 rounded-full bg-neutral-500"/>)}</div><img src={"/portfolio/"+slug+".webp"} alt={slug+" website concept"} className="aspect-[16/10] w-full object-cover object-top"/></div>)}
    <div className="absolute bottom-3 left-4 text-[10px] uppercase tracking-widest text-neutral-400">{s.label}</div>
  </div>
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-clip bg-[#f5f9ff] pt-28 pb-8 lg:pt-32 lg:pb-12">

      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 76% 52% at 0% -18%, rgba(59,130,246,0.1), transparent 62%), radial-gradient(ellipse 52% 42% at 100% 6%, rgba(6,182,212,0.07), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(15,23,42,0.025) 0 1px, transparent 1px 24px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-[#bfdbfe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
            Our Work
          </span>
          <h1 className="mb-5 text-3xl sm:text-4xl lg:text-5xl font-black text-[#020617] leading-tight">
            Selected Concepts
            <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#6366f1] bg-clip-text text-transparent">
              Built to Perform
            </span>
          </h1>
          <p className="text-[#475569] text-lg max-w-2xl mx-auto">
            Here&apos;s how we think about building websites that actually grow businesses
          </p>
        </motion.div>

        <ConceptCarousel />

        <ProjectJourney />

        {/* Yorkshire banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="flex flex-col items-center gap-5 rounded-3xl border border-[#bfdbfe] bg-gradient-to-r from-[#eff6ff] via-white to-[#ecfeff] px-8 py-9 text-center shadow-[0_4px_28px_-6px_rgba(59,130,246,0.14)] sm:flex-row sm:text-left"
        >
          <div className="flex-1">
            <p className="mb-1 text-lg font-bold text-[#0f172a]">
              Currently onboarding our first Yorkshire clients
            </p>
            <p className="text-[#64748b] text-sm">
              Want to be featured here?
            </p>
          </div>
          <MotionLink
            href="/contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-[#1d4ed8]"
          >
            Start Your Project
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
            </svg>
          </MotionLink>
        </motion.div>

      </div>
    </section>
  );
}
