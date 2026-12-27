"use client";
import HeroWelcome from "./HeroWelcome";
import { useRef, useState, useEffect } from "react";


import { motion, AnimatePresence, useReducedMotion, useInView, useMotionValue, animate } from "framer-motion";
import type { ReactNode } from "react";

interface Service {
  step: string;
  category: string;
  title: string;
  description: string;
  outcomes: [string, string, string?];
  accent: string;
  glow: string;
  span: 1 | 2;
  icon: ReactNode;
}

const services: Service[] = [
  {
    step: "01",
    category: "Design",
    title: "Custom Website Design",
    description:
      "Custom website design for small businesses and growing brands, with clear pages and enquiry journeys shaped around your goals.",
    outcomes: [
      "Premium first impression in under 3 seconds",
      "Clear call paths that increase enquiries",
      "Conversion focused page architecture",
    ],
    accent: "#3b82f6",
    glow: "rgba(59,130,246,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "02",
    category: "Experience",
    title: "Mobile Responsive Build",
    description:
      "Responsive web development gives your business a fast, accessible experience on phones, tablets and desktop displays.",
    outcomes: [
      "Flawless UX from 320px to ultrawide",
      "Fast touch-first interactions",
      "No broken layouts on new devices",
    ],
    accent: "#06b6d4",
    glow: "rgba(6,182,212,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "03",
    category: "SEO",
    title: "SEO Optimisation",
    description:
      "Technical SEO from day one: clear website structure, fast pages, descriptive metadata and local search foundations.",
    outcomes: [
      "Core Web Vitals friendly performance",
      "Location-targeted local visibility",
      "Search-ready metadata and schema",
    ],
    accent: "#8b5cf6",
    glow: "rgba(139,92,246,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    step: "04",
    category: "Automation",
    title: "Booking and Lead Automation",
    description:
      "Online booking and lead automation connect enquiry forms to your inbox, calendar and CRM workflows.",
    outcomes: [
      "Instant enquiry alerts",
      "Calendar and CRM integration",
      "Less manual admin every week",
    ],
    accent: "#0ea5e9",
    glow: "rgba(14,165,233,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    step: "05",
    category: "Care",
    title: "Security and Maintenance",
    description:
      "Monthly website maintenance and care brings together updates, backups, security checks and monitoring.",
    outcomes: [
      "24/7 uptime and issue monitoring",
      "Scheduled updates and backups",
      "Priority fix response when needed",
    ],
    accent: "#22c55e",
    glow: "rgba(34,197,94,0.24)",
    span: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    step: "06",
    category: "Local",
    title: "Local Search Setup",
    description:
      "Local SEO and Google Business Profile optimisation help customers find accurate business details and useful local service pages.",
    outcomes: [
      "Google profile optimised",
      "Accurate local citation footprint",
      "Higher intent traffic from nearby",
    ],
    accent: "#6366f1",
    glow: "rgba(99,102,241,0.24)",
    span: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];


const SERVICE_DURATION_SECONDS = 8;

export default function Services(){
 const reduced=useReducedMotion();
 const welcomeRef=useRef<HTMLDivElement>(null);
 const welcomeVisible=useInView(welcomeRef,{amount:.35});
 const [selected,setSelected]=useState(0);
 const service=services[selected];
 const galleryRef=useRef<HTMLDivElement>(null);
 const galleryVisible=useInView(galleryRef,{amount:"some"});
 const [paused,setPaused]=useState(false);
 const [pageVisible,setPageVisible]=useState(true);
 const progress=useMotionValue(0);
 const autoplay=!reduced&&!paused&&galleryVisible&&pageVisible;
 useEffect(()=>{const sync=()=>setPageVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return()=>document.removeEventListener("visibilitychange",sync)},[]);
 // Use a single clock for the indicator and the service transition.
 useEffect(()=>{progress.set(0)},[selected,progress]);
 useEffect(()=>{
  if(!autoplay)return;
  const remaining=Math.max(0,1-progress.get())*SERVICE_DURATION_SECONDS;
  const playback=animate(progress,1,{duration:remaining,ease:"linear",onComplete:()=>{
   if(!document.hidden)setSelected(v=>(v+1)%services.length);
  }});
  return()=>playback.stop();
 },[selected,autoplay,progress]);
 return <section id="services" data-nav-theme="dark" className="relative bg-wp-page px-3 pb-16 pt-24 text-wp-ink sm:px-6 lg:pt-28">
 <div className="relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-5 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
 <div className="absolute inset-0 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised"/>
 <motion.div animate={reduced?{}:{rotate:[-24,-16,-24],y:[0,-18,0]}} transition={{duration:12,repeat:Infinity,ease:"easeInOut"}} className="absolute left-[35%] top-[24%] h-[420px] w-[420px] rounded-full border-[76px] border-[#2375f5] shadow-[inset_12px_18px_30px_#063c9d,20px_35px_65px_#2b64b36b] sm:h-[560px] sm:w-[560px] sm:border-[105px]" style={{background:"transparent",borderTopColor:"#78c7ff",borderRightColor:"#0752d5",borderBottomColor:"#123c9b"}}/>
 <motion.div animate={reduced?{}:{rotate:[-32,-27,-32],y:[0,12,0]}} transition={{duration:10,repeat:Infinity,ease:"easeInOut"}} className="absolute -right-[8%] top-[36%] h-[260px] w-[60%] rounded-[60px] border border-wp-line/80 bg-gradient-to-br from-wp-surface via-wp-raised to-[#2478ef] shadow-[0_30px_60px_#3469b86b]" style={{backgroundImage:"repeating-linear-gradient(90deg,#ffffff60 0px,#ffffff60 3px,transparent 4px,transparent 17px),linear-gradient(145deg,#fff,#a9d8ff,#2678f0)"}}/>
 <div className="absolute -bottom-28 -left-20 h-72 w-[70%] -rotate-12 rounded-[90px] bg-gradient-to-br from-wp-surface to-wp-raised shadow-2xl"/>
 </div>
 <header className="relative mb-8 grid items-center gap-3 lg:grid-cols-[1fr_190px]">
 <div><span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em]">WebPulse Studio / Services</span><h1 className="mt-6 max-w-5xl text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl lg:text-5xl xl:text-6xl">Designed to attract.<span className="block text-wp-accent">Built to convert.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-wp-muted sm:text-base">Bespoke website design and development, built for businesses that need mobile-friendly pages, search visibility and easier bookings and enquiries.</p></div>
 <div ref={welcomeRef} className="mx-auto w-full max-w-[190px]"><HeroWelcome visible={welcomeVisible}/></div>
 </header>
 <div ref={galleryRef} className="grid gap-3 lg:grid-cols-[.95fr_1.12fr_1fr]">
 <div className="flex min-w-0 flex-col rounded-[22px] border border-wp-line/80 bg-wp-surface/50 p-5 shadow-sm backdrop-blur-xl sm:p-7">
 <span className="text-[10px] font-bold uppercase tracking-[.2em] text-wp-muted">01 / Explore</span><h2 className="mt-3 text-2xl font-bold tracking-tight">Our capabilities</h2><p className="mt-3 text-sm text-wp-muted">Digital solutions shaped around your business.</p>
 <div className="mt-8 flex flex-col gap-1 lg:mt-auto lg:pt-10">{services.map((item,i)=><button key={item.step} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} className={`flex items-center justify-between gap-3 border-b border-slate-500/30 py-3 text-left text-sm transition-colors ${selected===i?"font-bold text-wp-accent":"text-wp-muted hover:text-wp-accent"}`}><span>{item.title}</span><span aria-hidden="true">{selected===i?"↗":"↘"}</span></button>)}</div>
 </div>
 <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-wp-line/80 bg-wp-raised/60 p-5 shadow-sm backdrop-blur-xl sm:p-7">
 <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-wp-accent">02 / Featured service</span><div aria-hidden="true" className="flex -space-x-2">{[0,1,2].map(n=><span key={n} className="h-7 w-7 rounded-full border border-wp-line"/>)}</div></div>
 <AnimatePresence mode="wait" initial={false}><motion.div key={service.step} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:reduced?0:.24,ease:"easeInOut"}} className="flex flex-1 flex-col">
 <h2 className="mt-5 text-3xl font-bold uppercase leading-tight tracking-[-.04em]">{service.title}</h2><p className="mt-5 text-sm leading-relaxed text-wp-ink">{service.description}</p>
 <ul className="mt-5 space-y-2 text-sm font-medium text-wp-ink">{service.outcomes.map(item=><li key={item} className="flex gap-2"><span className="text-wp-accent">✓</span>{item}</li>)}</ul>
 <div className="mt-auto pt-8"><div className="flex items-end justify-between"><span className="text-5xl font-light tracking-tighter">{service.step}<span className="text-xl text-wp-muted"> / 06</span></span><span className="h-10 w-10 text-wp-accent">{service.icon}</span></div></div>
 </motion.div></AnimatePresence>
 <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-wp-surface/70"><motion.div data-service-countdown className="h-full w-full origin-left rounded-full bg-blue-700" style={{scaleX:progress}}/></div>
 <div className="mt-5 flex justify-between border-t border-slate-800/50 pt-4"><button type="button" aria-label="Previous service" onClick={()=>setSelected(v=>(v+5)%6)} className="rounded-full bg-wp-surface/70 px-4 py-2 hover:bg-wp-surface">←</button><button type="button" aria-label={paused?"Resume automatic rotation":"Pause automatic rotation"} aria-pressed={paused} onClick={()=>setPaused(v=>!v)} className="rounded-full bg-wp-surface/70 px-4 py-2 text-sm hover:bg-wp-surface">{paused?"▶":"Ⅱ"}</button><button type="button" aria-label="Next service" onClick={()=>setSelected(v=>(v+1)%6)} className="rounded-full bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">→</button></div>
 </div>
 <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1">
 {[services[(selected+1)%6],services[(selected+2)%6]].map((item,i)=><motion.button key={i} type="button" onClick={()=>setSelected(Number(item.step)-1)} className={`group flex min-h-[190px] flex-col rounded-[22px] border border-wp-line/70 p-5 text-left backdrop-blur-xl transition-colors sm:p-6 ${i===0?"bg-wp-page text-white hover:bg-[#172b4d]":"bg-wp-surface/80 text-wp-ink hover:bg-wp-surface"}`}><motion.div key={item.step} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.4}} className="flex flex-1 flex-col"><div className="flex items-center justify-between"><span className="text-xs font-medium opacity-80">{item.category}</span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-current text-sm">{item.step}</span></div><div className="mt-4 flex items-center gap-2"><span className="h-6 w-6 shrink-0">{item.icon}</span><h3 className="text-xl font-semibold tracking-tight underline decoration-1 underline-offset-4">{item.title}</h3></div><p className="mt-4 text-xs leading-relaxed opacity-80">{item.description}</p><span className="mt-auto self-end pt-3 text-lg transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span></motion.div></motion.button>)}
 </div>
 </div>
 <p className="relative mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-wp-muted">Your website is not just a brochure. It should be your hardest working sales asset, running every day to attract, qualify and convert higher-value customers.</p>
 </div></section>
}
