"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface TrustSignal {
  label: string;
  value: string;
  description: string;
  accent: string;
  icon: ReactNode;
}

const trustSignals: TrustSignal[] = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      </svg>
    ),
    label: "UK Based",
    value: "Leeds, Yorkshire",
    description:
      "A local team you can reach directly, with no outsourcing or faceless handoffs.",
    accent: "#3b82f6",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    label: "Fast Delivery",
    value: "2–4 Weeks",
    description:
      "A streamlined build process that gets you live quickly without compromising quality.",
    accent: "#06b6d4",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    label: "Personal Service",
    value: "Direct Access",
    description:
      "You work directly with the specialist building your site from first call to launch.",
    accent: "#3b82f6",
  },
];

const proofStats = [
  { value: "2–4 Weeks", label: "Typical delivery" },
  { value: "Direct", label: "No outsourcing, ever" },
  { value: "Yorkshire", label: "Leeds-based studio" },
  { value: "Founding", label: "First clients open now" },
];

export default function About(){
return <section id="about" data-nav-theme="dark" className="relative overflow-hidden bg-[#0b1220] pb-14 text-[#f1f5f9] lg:pb-20">
<div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
<div className="border-t border-[#334155] pt-12">
<div className="grid items-center gap-6 lg:grid-cols-[1.1fr_1.25fr_.75fr]">
<motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
<span className="inline-block rounded-full border border-[#5279a8] px-4 py-2 text-xs font-bold tracking-widest text-[#bfdbfe]">● ABOUT US</span>
<h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl">Built in Leeds.<span className="block text-[#93c5fd]">Building for Growing UK Businesses.</span></h2>
<p className="mt-4 leading-relaxed text-[#c1cddd]">We combine strategy, design and development to build websites that help local businesses look credible, rank better and convert more enquiries.</p>
<div className="mt-5 flex flex-wrap gap-2">{["Local team","Transparent process","Results focused"].map(t=><span key={t} className="rounded-full border border-[#334967] px-3 py-1.5 text-xs">{t}</span>)}</div>
</motion.div>
<div className="relative overflow-hidden rounded-3xl border border-[#334967] bg-[#172337] p-6">
<div className="relative z-10"><h3 className="text-2xl font-black">A digital studio that keeps things simple.</h3><p className="mt-4 text-sm leading-relaxed text-[#c1cddd]">WebPulse Studio started to give Yorkshire businesses access to high-quality digital work without agency overheads. We focus on practical outcomes: stronger first impressions, better search visibility and more qualified leads.</p><p className="mt-3 text-sm leading-relaxed text-[#c1cddd]">Our process is direct and transparent. You always know what we are building, when it will be delivered, and how each decision supports your growth.</p></div>
<div className="relative mt-5 overflow-hidden rounded-xl border border-[#334967]"><img src="/portfolio/advisory.webp" alt="Illustrative WebPulse studio design concept" className="aspect-[3/1] w-full object-cover object-top"/><span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-[10px]">Design concept</span></div>
</div>
<div className="grid gap-3">{trustSignals.map(s=><motion.div key={s.label} whileHover={{y:-2}} className="rounded-2xl border border-[#334155] bg-[#151f30] p-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#294b77] text-[#dbeafe]">{s.icon}</div><div><p className="text-[10px] font-bold uppercase tracking-widest text-[#93c5fd]">{s.label}</p><h3 className="font-bold">{s.value}</h3></div></div><p className="mt-2 text-xs leading-relaxed text-[#c1cddd]">{s.description}</p></motion.div>)}</div>
</div>
<div className="mt-8 grid grid-cols-2 gap-y-5 rounded-2xl border border-[#334967] bg-[#172337] p-5 lg:grid-cols-4">{proofStats.map((s,i)=><div key={s.label} className={"px-3 text-center "+(i?"lg:border-l lg:border-[#334967]":"")}><p className="text-xl font-black">{s.value}</p><p className="mt-1 text-xs text-[#c1cddd]">{s.label}</p></div>)}</div>
</div></div></section>
}
