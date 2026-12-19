"use client";
import HeroWelcome from "./HeroWelcome";
import { useRef, useState } from "react";
import CompanionRail from "./CompanionRail";

import { motion, useReducedMotion, useInView } from "framer-motion";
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
      "Bespoke visual systems shaped around your brand voice, built to turn first-time visitors into qualified leads.",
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
      "Every screen gets a tailored layout so your business looks polished on phones, tablets and desktop displays.",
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
      "Technical SEO baked in from day one with clean structure, fast pages and local search visibility foundations.",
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
      "Smart forms and booking flows that route leads instantly to your inbox, calendar and CRM pipelines.",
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
      "Continuous updates, backups and hardening so your website stays secure, stable and reliable month after month.",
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
      "Google Business profile tuning and citation consistency to help nearby customers discover and trust you faster.",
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


const panel="rounded-2xl border border-blue-200/20 bg-[#101e35] p-4 shadow-xl";
function Demo({id,active}:{id:string;active:boolean}){
 const reduced=useReducedMotion();
 const [mode,setMode]=useState(0);
 const [run,setRun]=useState(0);
 const animate=active&&!reduced;
 const tabs=(items:string[]) => <div className="flex flex-wrap gap-2">{items.map((item,i)=><button key={item} type="button" aria-pressed={mode===i} onClick={()=>setMode(i)} className={`rounded-full px-3 py-2 text-xs font-semibold transition-colors ${mode===i?"bg-blue-500 text-white":"bg-white/10 text-blue-100 hover:bg-white/20"}`}>{item}</button>)}</div>;
 return <div className="relative flex min-h-[300px] flex-col justify-center overflow-hidden rounded-[24px] border border-blue-300/20 bg-[#0b172b] p-4 text-white sm:p-7">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle at 80% 15%,#2563eb 0,transparent 45%),linear-gradient(#ffffff12 1px,transparent 1px),linear-gradient(90deg,#ffffff12 1px,transparent 1px)",backgroundSize:"auto,28px 28px,28px 28px"}}/>
 <div className="relative z-10 space-y-4">
 {id==="01"||id==="02"?<>
 {tabs(id==="01"?["Studio","Commerce","Editorial"]:["Desktop","Tablet","Mobile"])}
 <motion.div layout={!reduced} className={panel+" mx-auto overflow-hidden"} style={{width:id==="02"?["100%","76%","48%"][mode]:"100%"}}>
 <div className="mb-3 flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-red-400"/><i className="h-2 w-2 rounded-full bg-amber-400"/><i className="h-2 w-2 rounded-full bg-green-400"/><span className="ml-2 truncate text-[10px] text-blue-200">yourbrand.co.uk</span></div>
 <div className="relative overflow-hidden rounded-xl bg-slate-900"><img src={`/services/${id}.webp`} alt="Illustrative website design preview" width={1648} height={928} loading="lazy" className="w-full object-cover"/>{id==="01"&&<div className="absolute inset-x-0 bottom-0 bg-slate-950/85 p-3 text-sm font-bold">{["Make your first impression count.","Turn browsers into buyers.","Tell a story worth exploring."][mode]}</div>}</div>
 </motion.div></>:id==="03"?<>
 <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-widest text-blue-200">Search performance</span><span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs text-emerald-300">Demo</span></div>
 {tabs(["Traffic","Visibility","Speed"])}
 <div className={panel}><div className="text-xs text-blue-200">{["Organic visits","Search impressions","Performance score"][mode]}</div><div className="mt-1 text-4xl font-black">{["2,480","18.6k","96/100"][mode]}</div>
 <svg viewBox="0 0 300 110" className="mt-4 w-full" role="img" aria-label="Illustrative improving performance chart"><path d="M0 25H300M0 60H300M0 95H300" stroke="#ffffff20" fill="none"/><motion.path key={mode} d={["M0 95L38 81L76 87L114 56L152 65L190 35L228 42L300 8","M0 100L50 89L100 62L150 70L200 32L250 24L300 5","M0 90L60 75L120 45L180 28L240 16L300 10"][mode]} fill="none" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" initial={{pathLength:animate?0:1}} animate={{pathLength:1}} transition={{duration:animate?1.4:0}}/></svg></div>
 </>:id==="04"?<>
 <div className="flex items-center justify-between gap-2"><span className="text-xs uppercase tracking-widest text-blue-200">Lead pipeline</span><button type="button" onClick={()=>setRun(v=>v+1)} className="rounded-full bg-blue-500 px-4 py-2 text-xs font-bold">Run demo</button></div>
 <div key={run} className="grid gap-2 sm:grid-cols-2">{["01 · New enquiry","02 · Instant response","03 · Booking confirmed","04 · CRM updated"].map((label,i)=><motion.div key={label} initial={{opacity:animate ? .35:1,y:animate?8:0}} animate={{opacity:1,y:0}} transition={{delay:animate?i*.45:0}} className={panel}><span className="text-xs font-bold text-blue-300">{label}</span><div className="mt-2 text-sm">{["Customer submits form","AI routes the request","Calendar slot reserved","Lead ready for follow-up"][i]}</div></motion.div>)}</div>
 <div className="rounded-xl bg-emerald-400/10 p-3 text-xs text-emerald-200">Example workflow · no real messages sent</div>
 </>:id==="05"?<>
 <div className="flex items-center justify-between"><span className="text-xs uppercase tracking-widest text-blue-200">Website health</span><button type="button" onClick={()=>setRun(v=>v+1)} className="rounded-full bg-blue-500 px-4 py-2 text-xs font-bold">Run check</button></div>
 <div className="flex items-center justify-center"><motion.svg key={run} viewBox="0 0 100 100" className="h-28 w-28" initial={{scale:animate ? .85:1}} animate={{scale:1}}><circle cx="50" cy="50" r="46" fill="#2563eb22" stroke="#60a5fa"/><path d="M50 18L77 29V51Q77 70 50 84Q23 70 23 51V29Z" fill="#2563eb" stroke="#93c5fd" strokeWidth="2"/><motion.path d="M36 50L46 60L65 40" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" initial={{pathLength:animate?0:1}} animate={{pathLength:1}} transition={{duration:animate?1:0}}/></motion.svg></div>
 <div key={"checks"+run} className="grid grid-cols-2 gap-2">{["SSL active","Backup ready","Uptime normal","Updates checked"].map((label,i)=><motion.div key={label} initial={{opacity:animate ? .3:1}} animate={{opacity:1}} transition={{delay:animate?i*.25:0}} className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-xs text-emerald-200">✓ {label}</motion.div>)}</div>
 </>:<>
 {tabs(["Leeds","Sheffield","Bradford","York"])}
 <div className={panel}><div className="rounded-xl bg-blue-100 p-3 text-sm font-semibold text-slate-900">Web design near {["Leeds","Sheffield","Bradford","York"][mode]}</div><div className="mt-3 rounded-xl border border-blue-300/20 p-4"><span className="text-xs text-blue-300">Example business listing</span><p className="mt-2 font-bold">Your local business</p><p className="mt-1 text-xs text-blue-100">Location · Opening hours · Website</p></div></div>
 </>}
 <p className="text-[10px] uppercase tracking-wider text-blue-200/80">Interactive concept · illustrative data</p>
 </div></div>
}
function ServiceFeature({service,i}:{service:Service;i:number}){
 const ref=useRef<HTMLDivElement>(null);const visible=useInView(ref,{amount:.2});const reduced=useReducedMotion();
 return <motion.article ref={ref} initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.55}} className={`relative grid items-center gap-6 overflow-hidden rounded-[32px] border border-white/15 bg-white/[.055] p-5 sm:p-8 lg:grid-cols-2 lg:gap-10 ${i===0||i===3?"lg:p-10":""}`}>
 <div className={i%2?"lg:order-2":""}><div className="mb-5 flex items-center gap-3"><span className="text-3xl font-black text-blue-300/70">{service.step}</span><span className="text-xs font-bold uppercase tracking-[.22em] text-blue-200">{service.category}</span></div><h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">{service.title}</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">{service.description}</p><ul className="mt-6 space-y-3">{service.outcomes.map(item=><li key={item} className="flex items-start gap-3 text-sm text-slate-200"><span className="text-blue-300" aria-hidden="true">✓</span>{item}</li>)}</ul></div>
 <Demo id={service.step} active={visible}/>
 </motion.article>
}
export default function Services(){
 const welcomeRef=useRef<HTMLDivElement>(null);const welcomeVisible=useInView(welcomeRef,{amount:.35});
 return <section id="services" data-nav-theme="dark" className="relative overflow-hidden bg-[#0a1425] pb-20 pt-28 text-white lg:pt-36">
 <div className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 80% 0%,#1e40af55,transparent 45%),radial-gradient(ellipse at 0% 65%,#0e749033,transparent 45%)"}}/>
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <header className="mb-12 grid items-center gap-8 lg:grid-cols-[1fr_280px]"><div><span className="text-xs font-bold uppercase tracking-[.25em] text-blue-300">WebPulse Studio / Services</span><h1 className="mt-5 text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Designed to attract.<span className="block text-blue-300">Built to convert.</span></h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Explore the systems behind better digital experiences. Try the interactive demonstrations below.</p></div><div ref={welcomeRef}><HeroWelcome visible={welcomeVisible}/></div></header>
 <CompanionRail kind="web"><div className="space-y-6">{services.map((service,i)=><ServiceFeature key={service.step} service={service} i={i}/>)}</div></CompanionRail>
 <div className="mt-12 rounded-[32px] border border-blue-300/20 bg-blue-500/10 p-8 text-center sm:p-12"><h2 className="text-3xl font-black">Make your website work harder.</h2><p className="mx-auto mt-3 max-w-xl text-slate-300">Build a digital experience that attracts, qualifies and converts the right customers.</p><a href="/contact" className="mt-6 inline-flex rounded-full bg-blue-500 px-7 py-3 font-bold text-white hover:bg-blue-400">Discuss your project →</a></div>
 </div></section>
}
