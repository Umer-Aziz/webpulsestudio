"use client";
import Link from "next/link";

import { motion } from "framer-motion";

const benefits = [
  {
    title: "20% Off",
    description: "Any package, founding clients only",
    iconGradient: "from-[#1d4ed8] to-[#3b82f6]",
    glowColor: "rgba(59,130,246,0.2)",
    borderHover: "rgba(59,130,246,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10l-2 5-2-5m2-7l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "Priority Build",
    description: "Jump to the front of the queue",
    iconGradient: "from-[#0891b2] to-[#06b6d4]",
    glowColor: "rgba(6,182,212,0.2)",
    borderHover: "rgba(6,182,212,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Shape Our Story",
    description: "Your review helps us grow",
    iconGradient: "from-[#6366f1] to-[#8b5cf6]",
    glowColor: "rgba(99,102,241,0.2)",
    borderHover: "rgba(99,102,241,0.35)",
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

export default function Testimonials(){
return <section id="testimonials" data-nav-theme="light" className="relative overflow-hidden bg-[#f5f9ff] py-14 text-[#0f172a] lg:py-20">
<div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 0% 100%,#dbeafe 0%,transparent 35%),radial-gradient(ellipse at 90% 0%,#dbeafe 0%,transparent 35%)"}}/>
<div className="relative mx-auto grid max-w-[1440px] items-center gap-6 px-4 sm:px-8 lg:grid-cols-[1.2fr_.85fr_1fr]">
<motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
<span className="inline-flex rounded-full border border-[#93b9e8] px-4 py-2 text-xs font-bold tracking-widest text-[#2563eb]">● LIMITED AVAILABILITY</span>
<h2 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Become a <span className="block text-[#2563eb]">Founding Client</span></h2>
<p className="mt-4 max-w-lg leading-relaxed text-[#475569]">We&apos;re accepting a small number of founding clients who get premium quality at a reduced rate — in exchange for an honest review after launch.</p>
<div className="mt-6 flex flex-wrap items-center gap-4"><Link href="/contact" className="rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-5 py-3 text-sm font-bold text-white hover:brightness-110">Claim Founding Client Spot →</Link><span className="text-xs text-[#475569]">Limited founding client availability</span></div>
</motion.div>
<div className="grid gap-3">{benefits.map(b=><motion.div key={b.title} whileHover={{y:-2}} className="flex items-center gap-4 rounded-2xl border border-[#d6e5f5] bg-[#ffffff] p-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563eb]">{b.icon}</div><div><h3 className="text-lg font-bold">{b.title}</h3><p className="mt-1 text-sm text-[#475569]">{b.description}</p></div></motion.div>)}</div>
<div className="relative flex min-h-[270px] items-center justify-center overflow-hidden rounded-3xl border border-[#93b9e8] bg-[#eff6ff] p-6" style={{perspective:900,backgroundImage:"radial-gradient(ellipse at 50% 15%,#345a87,transparent 75%)"}}><div className="absolute bottom-0 h-20 w-full bg-[#c7ddf5]" style={{clipPath:"polygon(0 65%,60% 0,100% 30%,100% 100%,0 100%)"}}/><div className="relative w-full" style={{transform:"rotateY(-19deg) rotateZ(-8deg)"}}><div className="overflow-hidden rounded-lg border-[6px] border-[#111116] shadow-2xl"><img src="/portfolio/saas.webp" alt="Illustrative WebPulse website concept" className="aspect-[16/10] w-full object-cover"/></div><div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-xl bg-gradient-to-b from-[#aaa6b2] to-[#393640]"/></div></div>
</div></section>
}
