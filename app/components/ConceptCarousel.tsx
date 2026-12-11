"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
const projects = [
  {name:"Peak Fitness",category:"Fitness",slug:"fitness",detail:"Bold membership and training concept."},
  {name:"Yorkshire Homes",category:"Real Estate",slug:"property",detail:"Premium property discovery and enquiry experience."},
  {name:"Velora Fashion",category:"E-commerce",slug:"fashion",detail:"Editorial fashion storefront and collection discovery."},
  {name:"CloudSync",category:"Technology",slug:"saas",detail:"Product-led SaaS landing page with a clear trial journey."},
  { name: "Aurelia Dental", category: "Health & Wellness", slug: "dental", detail: "Premium patient experience, treatment discovery and appointment enquiries." },
  { name: "Northline Plumbing", category: "Trades", slug: "trades", detail: "Mobile-first emergency enquiries and clear service coverage." },
  { name: "Ember & Oak", category: "Restaurants", slug: "restaurant", detail: "Editorial menu presentation and a direct reservation journey." },
  { name: "Sterling Advisory", category: "Professional Services", slug: "advisory", detail: "Trust-led consultancy positioning and consultation requests." },
];
export default function ConceptCarousel() {
 const reduced=useReducedMotion();
 const [category,setCategory]=useState("All");
 const [active,setActive]=useState(0);
 const [paused,setPaused]=useState(false);
 const [focused,setFocused]=useState(false);
 const rail=useRef<HTMLDivElement>(null);
 const [inView,setInView]=useState(false);
 useEffect(()=>{const el=rail.current;if(!el)return;const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting && entry.intersectionRatio >= 0.2),{threshold:0.2});observer.observe(el);return ()=>observer.disconnect();},[]);
 const visible=projects.filter(p=>category==="All"||p.category===category);
 function go(i:number) { const el=rail.current; if(!el)return; const card=el.children[i] as HTMLElement; if(card) el.scrollTo({left:card.offsetLeft,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}); }
 useEffect(()=>{ if(!inView||paused||focused||visible.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return; const timer=window.setInterval(()=>{const el=rail.current; if(!el||document.hidden)return; const next=(Math.round(el.scrollLeft/el.clientWidth)+1)%visible.length; const card=el.children[next] as HTMLElement; if(card)el.scrollTo({left:card.offsetLeft,behavior:"smooth"});},2000); return ()=>window.clearInterval(timer); },[paused,focused,visible.length,inView]);
 return <div className="mx-auto mb-16 w-full max-w-[1000px] min-w-0" onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
 <p className="mb-5 text-center text-sm text-slate-600">Independent design concepts for fictional brands — not commissioned client work. All figures and interface details are illustrative.</p>
 <div className="mb-6 flex flex-wrap justify-center gap-2">{["All",...projects.map(p=>p.category)].map(c=><button key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setActive(0);rail.current?.scrollTo({left:0,behavior:"instant"});}} className={`rounded-full px-4 py-2 text-sm font-bold cursor-pointer ${category===c?"bg-blue-600 text-white":"bg-white text-slate-700 border border-blue-100"}`}>{c}</button>)}</div>
 <div ref={rail} onScroll={()=>{const el=rail.current;if(!el)return;const cards=Array.from(el.children) as HTMLElement[];setActive(cards.reduce((best,c,i)=>Math.abs(c.offsetLeft-el.scrollLeft)<Math.abs(cards[best].offsetLeft-el.scrollLeft)?i:best,0));}} className="relative flex items-start snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Concept project carousel" tabIndex={0}>
 {visible.map((p,i)=><article key={p.slug} className="w-full shrink-0 snap-start overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm"><motion.div initial={false} animate={{opacity:reduced||active===i?1:.78}} transition={{duration:reduced?0:.4}}><Image src={`/portfolio/${p.slug}.webp`} alt={`${p.name} website design concept`} width={p.slug==="dental"?1619:["saas","property"].includes(p.slug)?1536:1672} height={p.slug==="dental"?971:["saas","property"].includes(p.slug)?1024:941} unoptimized className="block w-full h-auto"/></motion.div><motion.div className="p-6 sm:p-8" initial={false} animate={{opacity:reduced||active===i?1:.65,y:reduced||active===i?0:6}} transition={{duration:reduced?0:.35}}><span className="text-xs font-bold uppercase tracking-widest text-blue-700">Concept project · {p.category}</span><h3 className="mt-2 text-2xl font-black text-slate-900">{p.name}</h3><p className="mt-2 text-slate-600">{p.detail}</p><a href={`/portfolio/${p.slug}.webp`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg bg-blue-700 px-4 py-3 text-sm font-bold text-white">View full design ↗</a></motion.div></article>)}
 </div><div className="mt-5 flex flex-wrap items-center justify-center gap-3"><button aria-label="Previous project" className="rounded-full border border-blue-200 bg-white text-blue-700 px-4 py-2 cursor-pointer" onClick={()=>go((active+visible.length-1)%visible.length)}>←</button>{visible.map((p,i)=><button key={p.slug} aria-label={`Show ${p.name}`} aria-current={active===i?"true":undefined} onClick={()=>go(i)} className={`h-9 min-w-9 rounded-full text-sm font-bold cursor-pointer ${active===i?"bg-blue-600 text-white":"bg-white text-slate-700 border border-blue-100"}`}>{i+1}</button>)}<button aria-label="Next project" className="rounded-full border border-blue-200 bg-white text-blue-700 px-4 py-2 cursor-pointer" onClick={()=>go((active+1)%visible.length)}>→</button><button onClick={()=>setPaused(v=>!v)} className="text-sm font-semibold text-blue-700 cursor-pointer">{paused?"Play":"Pause"} autoplay</button></div></div>;
}
