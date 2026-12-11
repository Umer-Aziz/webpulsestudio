"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { openCalendly } from "@/app/lib/calendly";

interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  outcome: string;
  accent: string;
  bgTint: string;
  icon: ReactNode;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    label: "Discovery",
    accent: "#2563eb",
    bgTint: "rgba(37,99,235,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "Free Discovery Call",
    description:
      "A focused strategy session to map your goals, audience and offer so we build the right site from day one.",
    outcome: "You get: a clear action plan, scope and timeline.",
  },
  {
    number: "02",
    label: "Design + Build",
    accent: "#7c3aed",
    bgTint: "rgba(124,58,237,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
    title: "Design & Build",
    description:
      "We design your pages, write conversion-focused structure and build a polished, fast website for your brand.",
    outcome: "You get: a fully working preview ready for feedback.",
  },
  {
    number: "03",
    label: "Refine + Launch",
    accent: "#0891b2",
    bgTint: "rgba(8,145,178,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M5 3l14 9-14 9V3z" />
      </svg>
    ),
    title: "Review & Launch",
    description:
      "You review, we refine, then launch with clean SEO setup so your site goes live and starts getting discovered quickly.",
    outcome: "You get: launch-ready pages and initial indexing setup.",
  },
  {
    number: "04",
    label: "Growth Support",
    accent: "#059669",
    bgTint: "rgba(5,150,105,0.08)",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Ongoing Support",
    description:
      "Post-launch care keeps everything secure, optimized and updated so your website keeps performing over time.",
    outcome: "You get: peace of mind with proactive site management.",
  },
];

export default function HowItWorks() {
 const rail=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:rail,offset:["start 65%","end 65%"]});
 const progress=useSpring(scrollYProgress,{stiffness:100,damping:28});
 const drift=useTransform(progress,[0,1],[0,-24]);
 const [active,setActive]=useState(0);
 useMotionValueEvent(scrollYProgress,"change",v=>setActive(Math.min(3,Math.floor(v*4))));
 return <section id="process" className="relative bg-[#f8fbff] py-16 lg:py-20">
 <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 15% 15%, #dbeafe80, transparent 55%)"}}/>
 <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
 <div className="self-start lg:sticky lg:top-32">
 <span className="inline-flex rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">Our process</span>
 <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">A Clear 4-Step Process <span className="block text-blue-700">From Idea to Launch</span></h2>
 <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">No confusing handoffs, no agency fog. You always know the next milestone, what we are building and what you receive at each stage.</p>
 <motion.div style={reduced?{}:{y:drift}} className="mt-8 hidden rounded-2xl border border-blue-100 bg-white/80 p-5 shadow-sm lg:block">
 <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-500"><span>Explore the journey</span><span className="text-blue-700">0{active+1} / 04</span></div>
 <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-100"><motion.div className="h-full origin-left rounded-full bg-blue-600" style={{scaleX:reduced?1:progress}}/></div>
 <div className="mt-5 grid grid-cols-4 gap-2">{steps.map((step,i)=><div key={step.number} className="text-center"><div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl transition-colors" style={{background:i===active?step.accent:step.bgTint,color:i===active?"white":step.accent}}>{step.icon}</div><span className="mt-2 block text-[10px] font-semibold text-slate-600">{step.label}</span></div>)}</div>
 </motion.div>
 <button onClick={openCalendly} className="mt-7 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-blue-700">Book Strategy Call →</button>
 </div>
 <div ref={rail} className="relative space-y-5 pl-12 sm:pl-16">
 <div aria-hidden="true" className="absolute bottom-10 left-4 top-10 w-[2px] rounded-full bg-blue-100 sm:left-6"><motion.div className="h-full origin-top rounded-full bg-gradient-to-b from-blue-600 via-violet-500 to-emerald-500 shadow-[0_0_12px_#60a5fa]" style={{scaleY:reduced?1:progress}}/></div>
 {steps.map((step,i)=><motion.article key={step.number} initial={false} whileInView={reduced?{}:{y:[12,0],opacity:[.65,1]}} viewport={{once:false,amount:.35}} transition={{duration:.55}} className="relative rounded-2xl border bg-white p-5 shadow-sm transition-[border-color,box-shadow] duration-500 sm:p-7" style={{borderColor:i===active?step.accent+"80":"#e2e8f0",boxShadow:i===active?"0 12px 40px -18px "+step.accent+"55":undefined}}>
 <div aria-hidden="true" className="absolute -left-12 top-8 flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white text-xs font-bold sm:-left-14" style={{borderColor:step.accent,color:i<=active?"white":step.accent,background:i<=active?step.accent:"white"}}>{step.number}</div>
 <div className="flex items-center justify-between gap-3"><motion.div animate={reduced?{}:{scale:i===active?1.08:1}} className="flex h-12 w-12 items-center justify-center rounded-xl" style={{background:step.bgTint,color:step.accent}}>{step.icon}</motion.div><span className="text-xs font-bold uppercase tracking-widest" style={{color:step.accent}}>{step.label}</span></div>
 <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{step.description}</p>
 <div className="mt-4 rounded-lg px-4 py-3 text-sm font-semibold" style={{background:step.bgTint,color:step.accent}}>{step.outcome}</div>
 </motion.article>)}
 </div></div></section>;
}
