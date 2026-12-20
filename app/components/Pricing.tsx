"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { CurrencyPicker, PriceText } from "./CurrencyProvider";
import { openCalendly } from "@/app/lib/calendly";

interface Plan {
  name: string;
  price: string;
  tagline: string;
  idealFor: string;
  timeline: string;
  features: string[];
  cta: string;
  popular: boolean;
  popularLabel?: string;
}

interface TrustPoint {
  label: string;
}

const plans = [
  {
    name: "Starter",
    price: "£499",
    tagline: "Launch fast with a polished online presence",
    idealFor: "Solo founders and early-stage local businesses",
    timeline: "2 weeks",
    features: [
      "5-page custom website",
      "Mobile responsive design",
      "Contact form setup",
      "Basic on-page SEO",
      "Google Analytics",
      "1 month free support",
      "Launch quality assurance checklist",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
  {
    name: "Business",
    price: "£999",
    tagline: "Best-value package for serious growth",
    idealFor: "Established businesses ready to scale enquiries",
    timeline: "3 weeks",
    features: [
      "Up to 10-page custom website",
      "Premium bespoke design",
      "Booking / enquiry system",
      "Advanced SEO & keyword strategy",
      "Google Business Profile setup",
      "Speed & performance optimisation",
      "3 months free support",
      "Conversion-focused content guidance",
    ],
    cta: "Book Strategy Call",
    popular: true,
    popularLabel: "Most Popular",
  },
  {
    name: "Pro",
    price: "£1,999",
    tagline: "Full performance package for ambitious brands",
    idealFor: "Teams needing deeper integrations and flexibility",
    timeline: "4 weeks",
    features: [
      "Up to 15 standard pages (larger projects quoted separately)",
      "Custom functionality & integrations",
      "E-commerce ready",
      "Premium SEO package",
      "Priority build queue",
      "CMS training session",
      "6 months free support",
      "Advanced analytics and attribution setup",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
] satisfies Plan[];

const trustPoints: TrustPoint[] = [
  { label: "Fixed one-time project fees" },
  { label: "Clear scope before build starts" },
  { label: "No hidden charges or surprise add-ons" },
];

const includedForAll = [
  "Mobile-first responsive build",
  "Speed optimization baseline",
  "On-page SEO foundations",
  "Analytics and tracking setup",
];

const aiPlans: Plan[] = [
  {name:"AI Chatbots & RAG",price:"Custom quote",tagline:"Customer support and knowledge retrieval",features:["Customer support","Document retrieval","Source citations"],timeline:"Scope agreed together",idealFor:"Businesses needing intelligent customer assistance",cta:"Discuss your project",popular:false},
  {name:"Agentic AI & Integrations",price:"Custom quote",tagline:"Connected applications and intelligent agents",features:["Tool-using agents","Human approvals","Connected applications"],timeline:"Scope agreed together",idealFor:"Businesses connecting AI to existing tools",cta:"Discuss your project",popular:false},
  {name:"Business & Workflow Automation",price:"Custom quote",tagline:"Streamline repetitive business tasks",features:["CRM workflows","Onboarding","Reporting","Repetitive task automation"],timeline:"Scope agreed together",idealFor:"Businesses streamlining operations",cta:"Discuss your project",popular:false},
];
const websiteGoals = ["Build a professional online presence","Generate more enquiries or bookings","Sell products or services online","Integrate tools (CRM, email, etc.)"];
const aiGoals = ["Answer customer questions","Connect AI to business tools","Automate repetitive tasks","Not sure yet"];
const websitePreviews = [
  [{src:"/portfolio/advisory.webp",name:"Sterling Advisory"},{src:"/portfolio/trades.webp",name:"Northline Plumbing"},{src:"/portfolio/restaurant.webp",name:"Ember & Oak"}],
  [{src:"/portfolio/saas.webp",name:"CloudSync"},{src:"/portfolio/property.webp",name:"Yorkshire Homes"},{src:"/portfolio/dental.webp",name:"Aurelia Dental"}],
  [{src:"/portfolio/fashion.webp",name:"Velora Fashion"},{src:"/portfolio/fitness.webp",name:"Peak Fitness"},{src:"/portfolio/saas.webp",name:"CloudSync"}],
];
const aiPreviews = [
  [{src:"/ai/02.webp",name:"AI chatbots"},{src:"/ai/03.webp",name:"Knowledge assistants"},{src:"/ai/01.webp",name:"Intelligent agents"}],
  [{src:"/ai/01.webp",name:"Intelligent agents"},{src:"/ai/06.webp",name:"Custom integrations"},{src:"/ai/03.webp",name:"Knowledge assistants"}],
  [{src:"/ai/04.webp",name:"Workflow automation"},{src:"/ai/05.webp",name:"Business automation"},{src:"/ai/06.webp",name:"Connected systems"}],
];
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0647ed] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const secondary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-2 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const panel = "min-w-0 rounded-[24px] border border-white/90 bg-white/55 p-4 shadow-sm backdrop-blur-xl sm:p-6";
const careFeatures = [
  { title:"Monthly security scans & hardening",short:"Security",icon:"shield" },
  { title:"Daily automated cloud backups",short:"Backups",icon:"cloud" },
  { title:"Performance monitoring & monthly report",short:"Performance",icon:"speed" },
  { title:"Plugin & software updates handled",short:"Updates",icon:"refresh" },
  { title:"Priority support — fixes within 24 hrs",short:"Support",icon:"message" },
  { title:"Minor content edits included",short:"Content edits",icon:"edit" },
];
function CareIcon({ name }: { name: string }) {
  const paths:Record<string,string>={shield:"M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6",cloud:"M6 17h12a4 4 0 0 0 .5-8 6 6 0 0 0-11-2A5 5 0 0 0 6 17 M12 10v10m-3-3 3 3 3-3",speed:"M4 17a8 8 0 1 1 16 0 M12 14l4-5 M7 17h10",refresh:"M20 11a8 8 0 1 0-2 6 M20 4v7h-7",message:"M4 5h16v12h-9l-5 4v-4H4z M8 9h8 M8 13h5",edit:"M4 20h5L20 9l-5-5L4 15z M13 6l5 5"};
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

function PreviewCarousel({ items, ai }: { items: {src:string;name:string}[]; ai:boolean }) {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const [focused,setFocused]=useState(false);
  const [pageVisible,setPageVisible]=useState(true);
  const region=useRef<HTMLDivElement>(null);
  const visible=useInView(region,{amount:"some"});
  const reduced=useReducedMotion();
  const rx=useMotionValue(0),ry=useMotionValue(0);
  const rotateX=useSpring(rx,{stiffness:180,damping:26}),rotateY=useSpring(ry,{stiffness:180,damping:26});
  const autoplay=visible&&pageVisible&&!paused&&!focused&&!reduced;
  const item=items[index];
  useEffect(()=>{const sync=()=>setPageVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return()=>document.removeEventListener("visibilitychange",sync);},[]);
  useEffect(()=>{if(!autoplay)return;const timer=window.setTimeout(()=>{if(!document.hidden)setIndex(v=>(v+1)%items.length);},3000);return()=>window.clearTimeout(timer);},[index,autoplay,items.length]);
  function move(e:PointerEvent<HTMLDivElement>){if(reduced||e.pointerType!=="mouse")return;const bounds=e.currentTarget.getBoundingClientRect();rx.set((.5-(e.clientY-bounds.top)/bounds.height)*5);ry.set(((e.clientX-bounds.left)/bounds.width-.5)*5);}
  return <div ref={region} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocused(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}} className="relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-[#f6fbff] via-[#c5dcf6] to-[#87b5f5] p-4 sm:p-5">
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-[35%] -right-[18%] h-[100%] w-[70%] -rotate-[25deg] rounded-[24px] border border-white/50 bg-gradient-to-br from-white/45 to-blue-500/20"/>
    <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-widest text-blue-900">{ai?"AI capability preview":"Design concept preview"}</span><span className="flex items-center gap-2 text-xs font-semibold text-blue-900"><i className={`h-2 w-2 rounded-full bg-blue-600 ${autoplay?"wp-price-pulse":""}`}/>{autoplay?"Auto showcase":"Preview"}</span></div>
    <div onPointerMove={move} onPointerLeave={()=>{rx.set(0);ry.set(0);}} className="relative flex flex-1 items-center justify-center py-3" style={{perspective:1100}}>
      <motion.div style={{rotateX,rotateY}} className="w-full max-w-[490px] rounded-xl border border-white bg-white p-1.5 shadow-[0_20px_35px_-15px_#193b687f] sm:p-2"><div className="flex h-6 items-center gap-1.5 px-1.5"><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><i className="h-1.5 w-1.5 rounded-full bg-slate-300"/><span className="mx-auto h-2 w-1/3 rounded-full bg-slate-200"/></div><div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#101114]"><AnimatePresence initial={false} mode="sync"><motion.div key={item.src} initial={reduced?false:{opacity:0,x:14}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-14}} transition={{duration:reduced?0:.42,ease:[.22,1,.36,1]}} className="absolute inset-0"><Image src={item.src} alt={`${item.name} illustrative concept`} fill unoptimized sizes="(max-width: 768px) 90vw, 450px" className="object-contain"/></motion.div></AnimatePresence></div></motion.div>
    </div>
    <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-bold text-[#101828]">{item.name}</p><p className="text-xs text-slate-700">Illustrative concept · {index+1} / {items.length}</p></div><div className="flex gap-1.5"><button type="button" aria-label="Previous preview" onClick={()=>setIndex(v=>(v+items.length-1)%items.length)} className={secondary}>←</button><button type="button" aria-label={reduced?"Autoplay disabled by reduced-motion preference":paused?"Resume previews":"Pause previews"} aria-pressed={paused||!!reduced} disabled={!!reduced} onClick={()=>setPaused(v=>!v)} className={`${secondary} disabled:opacity-50`}>{paused||reduced?"▶":"Ⅱ"}</button><button type="button" aria-label="Next preview" onClick={()=>setIndex(v=>(v+1)%items.length)} className={primary}>→</button></div></div>
    <div className="relative mt-2 flex gap-1.5">{items.map((preview,i)=><button key={preview.src} type="button" aria-label={`Show ${preview.name}`} aria-current={i===index?"true":undefined} onClick={()=>setIndex(i)} className="flex-1 py-2 focus-visible:outline-2 focus-visible:outline-blue-600"><span className="relative block h-1 overflow-hidden rounded-full bg-white/75">{i===index&&<motion.span key={`${index}-${autoplay}`} initial={{width:autoplay?"0%":"100%"}} animate={{width:"100%"}} transition={{duration:autoplay?3:0,ease:"linear"}} className="absolute inset-y-0 left-0 rounded-full bg-[#0647ed]"/>}</span></button>)}</div>
  </div>;
}

function PlanComparison({ list,selected,ai,expanded,onToggle,onSelect }: { list:Plan[];selected:number;ai:boolean;expanded:boolean;onToggle:()=>void;onSelect:(index:number)=>void }) {
  const reduced=useReducedMotion();
  return <section className={`${panel} mt-3`} aria-labelledby="pricing-comparison-title"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="pricing-comparison-title" className="text-xl font-black tracking-tight">Compare all package details</h2><p className="mt-1 text-sm text-slate-600">See the full scope of each option before booking.</p></div><button type="button" aria-expanded={expanded} aria-controls="pricing-comparison" onClick={onToggle} className={secondary}>{expanded?"Hide comparison −":"Compare packages +"}</button></div><AnimatePresence initial={false}>{expanded&&<motion.div id="pricing-comparison" initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:reduced?"auto":0,opacity:0}} transition={{duration:reduced?0:.3,ease:"easeInOut"}} className="overflow-hidden"><div className="mt-5 hidden overflow-x-auto md:block"><table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm"><thead><tr><th scope="col" className="w-[17%] border-b border-slate-200 px-3 py-4 text-slate-600">Package</th>{list.map((p,i)=><th scope="col" key={p.name} className={`border-b border-slate-200 p-4 align-top ${i===selected?"rounded-t-xl bg-blue-100/80":""}`}><span className="block text-lg font-black">{p.name}</span><span className="mt-1 block text-base font-bold text-blue-800"><PriceText text={p.price} animate/></span>{i===selected&&<span className="mt-1 block text-xs font-semibold text-blue-800">Selected package</span>}</th>)}</tr></thead><tbody><tr><th scope="row" className="border-b border-slate-200 p-3 align-top text-slate-600">Best for</th>{list.map((p,i)=><td key={p.name} className={`border-b border-slate-200 p-4 align-top ${i===selected?"bg-blue-100/80":""}`}>{p.idealFor}</td>)}</tr><tr><th scope="row" className="border-b border-slate-200 p-3 align-top text-slate-600">Included features</th>{list.map((p,i)=><td key={p.name} className={`border-b border-slate-200 p-4 align-top ${i===selected?"bg-blue-100/80":""}`}><ul className="space-y-2">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="font-bold text-blue-700">✓</span>{feature}</li>)}</ul></td>)}</tr><tr><th scope="row" className="p-3 align-top text-slate-600">{ai?"Project scope":"Typical delivery"}</th>{list.map((p,i)=><td key={p.name} className={`p-4 align-top ${i===selected?"bg-blue-100/80":""}`}>{p.timeline}<div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></td>)}</tr></tbody></table></div><div className="mt-4 grid gap-3 md:hidden">{list.map((p,i)=><article key={p.name} className={`rounded-xl border p-4 ${selected===i?"border-[#0647ed] bg-blue-100/70":"border-white bg-white/70"}`}><h3 className="text-lg font-black">{p.name}</h3><p className="mt-1 font-bold text-blue-800"><PriceText text={p.price} animate/></p><p className="mt-2 text-sm text-slate-700">{p.idealFor}</p><ul className="mt-3 space-y-2 text-sm">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="text-blue-800">✓</span>{feature}</li>)}</ul><p className="mt-3 text-sm font-semibold">{p.timeline}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></article>)}</div></motion.div>}</AnimatePresence></section>;
}

function CarePlan({ care,onToggle,ai }: {care:boolean;onToggle:()=>void;ai:boolean}) {
  const reduced=useReducedMotion();
  const ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{amount:"some"});
  return <div id="care-plan" ref={ref} className={`mt-8 scroll-mt-24 ${ai?"hidden target:block":""}`}><section data-nav-theme="dark" className="relative isolate overflow-hidden rounded-[28px] bg-[#101114] p-5 text-white sm:p-8 lg:p-10"><div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 -rotate-12 rounded-[24px] border border-blue-300/15 bg-gradient-to-br from-blue-600/25 to-transparent"/><div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"><div><div className="flex flex-wrap gap-2"><span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-blue-200">Optional add-on</span><span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">No lock-in · 30 days’ written notice</span></div><h2 className="mt-4 text-3xl font-black tracking-[-.035em] sm:text-4xl">Website <span className="text-[#8fc3ff]">Care Plan.</span></h2><div className="mt-3 flex flex-wrap items-baseline gap-2"><span className="text-5xl font-black"><PriceText text="£149" animate/></span><span className="text-sm text-slate-300">/ month</span></div><p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">Keep your website secure, updated and performing month after month while you focus on running your business.</p><p className="mt-3 text-sm text-slate-300">Add to any package or start as a standalone service after launch.</p><div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={openCalendly} className={primary}>Add Care Plan →</button>{!ai&&<button type="button" onClick={onToggle} aria-pressed={care} className="min-h-11 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-300">{care?"✓ Included in estimate":"Include in my estimate +"}</button>}</div><p className="mt-3 text-xs text-slate-400">Cancel with 30 days’ written notice.</p></div><div className="min-w-0 rounded-[22px] border border-white/15 bg-[#162338]/90 p-3 sm:p-4"><div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3"><div><h3 className="text-sm font-bold">Website care dashboard</h3><p className="mt-1 text-xs text-slate-400">Illustrative service overview · not live data</p></div><span className="flex items-center gap-1.5 text-xs font-semibold text-blue-200"><i className={`h-2 w-2 rounded-full bg-blue-400 ${visible&&!reduced?"wp-price-pulse":""}`}/>Care plan</span></div><div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">{careFeatures.map((feature,i)=><motion.div key={feature.title} initial={reduced?false:{opacity:.6,y:5}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.3,delay:reduced?0:i*.045}} className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-3"><div className="flex items-center justify-between gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-200"><CareIcon name={feature.icon}/></span><span className="text-[10px] font-semibold text-blue-200">Included</span></div><p className="mt-2 text-sm font-bold">{feature.short}</p><p className="mt-1 text-xs leading-relaxed text-slate-300">{feature.title}</p><div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">{visible&&!reduced?<motion.div animate={{x:["-100%","240%"]}} transition={{duration:2.8,repeat:Infinity,delay:i*.23,ease:"linear"}} className="h-full w-1/3 rounded-full bg-blue-400/60"/>:<div className="h-full w-full bg-blue-400/40"/>}</div></motion.div>)}</div></div></div></section></div>;
}

type CubeBlock = {id:string;x:number;y:number;z:number;tone:"silver"|"blue"|"ice"};
const cubeBlocks:CubeBlock[] = [
  {id:"base-back",x:0,y:0,z:0,tone:"silver"},
  {id:"base-right",x:1,y:0,z:0,tone:"ice"},
  {id:"base-left",x:0,y:1,z:0,tone:"silver"},
  {id:"base-front",x:1,y:1,z:0,tone:"ice"},
  {id:"upper-back",x:0,y:0,z:1,tone:"blue"},
  {id:"upper-right",x:1,y:0,z:1,tone:"ice"},
  {id:"upper-left",x:0,y:1,z:1,tone:"silver"},
  {id:"upper-front",x:1,y:1,z:1,tone:"blue"},
];
const careBlock:CubeBlock = {id:"care",x:1,y:1,z:2,tone:"ice"};
// A gentle assembly/disassembly cycle with a short hold at both ends.
const cubeSequence=[2,2,3,4,5,6,7,8,8,7,6,5,4,3];
const initialCubePhase=[0,4,7];

function ModularCubes({ selected, care }: {selected:number;care:boolean}) {
  const reduced=useReducedMotion();
  const stage=useRef<HTMLDivElement>(null);
  const visible=useInView(stage,{amount:"some"});
  const [phase,setPhase]=useState(()=>initialCubePhase[selected]);
  const [pageVisible,setPageVisible]=useState(true);
  const playing=visible&&pageVisible&&!reduced;
  useEffect(()=>{const sync=()=>setPageVisible(!document.hidden);sync();document.addEventListener("visibilitychange",sync);return()=>document.removeEventListener("visibilitychange",sync);},[]);
  useEffect(()=>{if(!playing)return;const timer=window.setTimeout(()=>{if(!document.hidden)setPhase(value=>(value+1)%cubeSequence.length);},1150);return()=>window.clearTimeout(timer);},[phase,playing]);
  const count=reduced?[2,5,8][selected]:cubeSequence[phase];
  const visibleBlocks=cubeBlocks.slice(0,count);
  // The optional care cube always rests on an occupied block, even mid-cycle.
  const addOn=count<4?{...careBlock,x:1,y:0,z:1}:count<8?{...careBlock,z:1}:careBlock;
  const blocks=care?[...visibleBlocks,addOn]:visibleBlocks;
  return <div ref={stage} aria-hidden="true" className="wp-cube-stage absolute -right-[2%] top-0 aspect-[1.4] w-[42%] opacity-30 sm:right-[1%] sm:top-2 sm:w-[34%] sm:opacity-75 lg:opacity-100" style={{maskImage:"linear-gradient(to right,transparent 0%,black 13%)"}}>
    <div className="absolute bottom-[5%] left-[13%] h-[12%] w-[74%] rounded-full bg-[#224b96]/30 blur-xl"/>
    <motion.div animate={playing?{y:[0,-3,0]}:{y:0}} transition={{duration:6,repeat:playing?Infinity:0,ease:"easeInOut"}} className="absolute inset-0">
      <AnimatePresence initial={false}>{blocks.map((block,index)=>{
        const left=49+(block.x-block.y)*14.5-14.5;
        const top=29+(block.x+block.y)*10.15-block.z*20.3;
        const palette=block.tone==="blue"?["linear-gradient(145deg,#b1e1ff,#438af6)","linear-gradient(150deg,#80c4ff,#1855d8)","linear-gradient(155deg,#2b70ef,#103b9a)"]:block.tone==="ice"?["linear-gradient(145deg,#f2fbff,#9ed0ff)","linear-gradient(150deg,#d8ecff,#77b2ef)","linear-gradient(155deg,#8fbdf0,#3c78c2)"]:["linear-gradient(145deg,#ffffff,#d4e6f7)","linear-gradient(150deg,#f4faff,#a6c5e3)","linear-gradient(155deg,#b3cee7,#779ac6)"];
        return <motion.div key={block.id} initial={reduced?false:{opacity:0,y:-20,scale:.78}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:reduced?0:-15,scale:reduced?1:.78}} transition={{duration:reduced?0:.45,delay:reduced?0:index*.025,ease:[.22,1,.36,1]}} className={`absolute aspect-square w-[29%] drop-shadow-[0_8px_8px_#1e429930] ${block.id==="care"&&!reduced?"transition-[left,top] duration-500 ease-out":""}`} style={{left:`${left}%`,top:`${top}%`,zIndex:block.x+block.y+block.z*3+1}}>
          <div className="absolute inset-0" style={{clipPath:"polygon(50% 0,100% 25%,50% 50%,0 25%)",background:palette[0]}}/><div className="absolute inset-0" style={{clipPath:"polygon(0 25%,50% 50%,50% 100%,0 75%)",background:palette[1]}}/><div className="absolute inset-0" style={{clipPath:"polygon(50% 50%,100% 25%,100% 75%,50% 100%)",background:palette[2]}}/>
          <div className="absolute inset-0 opacity-80" style={{clipPath:"polygon(50% 0,100% 25%,98.5% 26%,50% 2%,1.5% 26%,0 25%)",background:"linear-gradient(90deg,#ffffff,#d9f4ff)"}}/><div className="absolute inset-0 opacity-55" style={{clipPath:"polygon(0 25%,50% 49%,100% 25%,100% 27%,51% 51%,51% 100%,49% 99%,49% 51%,0 27%)",background:"linear-gradient(135deg,#ffffff,#94caff)"}}/>
          {block.id==="care"&&<span className="absolute left-[56%] top-[53%] w-[34%] -skew-y-[25deg] text-center text-[clamp(8px,1.5vw,18px)] font-black text-white/95">+</span>}
        </motion.div>;
      })}</AnimatePresence>
    </motion.div>
  </div>;
}

export default function Pricing(){
  const [ai,setAi]=useState(false);
  const [choice,setChoice]=useState(1);
  const [expanded,setExpanded]=useState(false);
  const [care,setCare]=useState(false);
  const reduced=useReducedMotion();
  const options=ai?aiGoals:websiteGoals;
  const list:Plan[]=ai?aiPlans:plans;
  const selected=choice===3?(ai?1:2):choice;
  const featured=list[selected];
  const previews=(ai?aiPreviews:websitePreviews)[selected];
  function chooseCategory(value:boolean){if(value!==ai){setAi(value);setChoice(1);setExpanded(false);}}
  return <section id="pricing" data-static-headings="true" data-nav-theme="light" className="relative overflow-clip bg-[#e9eef5] px-3 pb-8 pt-24 text-[#101828] sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-white/90 bg-[#dce5f1] p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      {/* The modular illustration runs independently; package selection only sets its starting configuration. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-[#f6f7f9] via-[#dce5f1] to-[#b9cde8]">
        <div className="absolute right-0 top-0 h-[340px] w-[55%] bg-[radial-gradient(ellipse_at_top_right,#91c3ff70,transparent_72%)]"/>
        <ModularCubes key={`${ai}-${selected}`} selected={selected} care={!ai&&care}/>
        <div className="absolute left-[27%] top-[42%] h-[300px] w-[85%] -rotate-12 rounded-[32px] border border-white/45 bg-gradient-to-br from-white/55 to-[#97bdec]/25 shadow-[0_30px_70px_#3469b820]"/>
      </div>
      <header className="relative mb-7 max-w-4xl"><span className="inline-flex rounded-full bg-white/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em]">WebPulse Studio / Packages &amp; solutions</span><h1 className="mt-6 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl lg:text-5xl xl:text-6xl">Website Packages.<span className="block text-[#0647ed]">Intelligent Automations.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">Choose a package, or tell us your goals and we’ll recommend the right fit.</p></header>
      <div className="relative mb-4 max-w-2xl"><CurrencyPicker /></div>
      <div className="mb-4 inline-grid w-full max-w-xl grid-cols-2 gap-1 rounded-2xl border border-white/90 bg-white/55 p-1.5 shadow-sm" role="group" aria-label="Pricing category">{["Website Packages","AI & Automation"].map((label,i)=><button key={label} type="button" aria-pressed={ai===(i===1)} onClick={()=>chooseCategory(i===1)} className={`min-h-11 rounded-xl px-2 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${ai===(i===1)?"bg-[#0647ed] text-white shadow-sm":"text-slate-700 hover:bg-white/80"}`}>{label}</button>)}</div>
      <div className="mb-3 min-w-0 rounded-[24px] border border-white/90 bg-[#f4f7fc] p-4 shadow-sm sm:p-6"><div><h2 className="text-xl font-black tracking-tight sm:text-2xl">{ai?"What would you like to automate?":"What do you need from your website?"}</h2><p className="mt-1 text-sm text-slate-700">Select your main goal to find the best starting point.</p></div><div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Project goals">{options.map((label,i)=><button key={label} type="button" aria-pressed={choice===i} onClick={()=>{setChoice(i);setExpanded(false);}} className={`flex min-h-12 items-center gap-2 rounded-xl border p-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${choice===i?"border-[#0647ed] bg-[#0647ed] text-white shadow-sm":"border-white/90 bg-white/75 text-slate-700 hover:bg-white"}`}><span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${choice===i?"border-white bg-white text-[#0647ed]":"border-slate-400 text-slate-400"}`}>{choice===i?"✓":""}</span>{label}</button>)}</div></div>
      <div className="grid gap-3 md:grid-cols-3" role="group" aria-label="Choose a package">{list.map((plan,i)=>{const isSelected=selected===i;return <motion.article key={plan.name} initial={false} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25,delay:reduced?0:i*.045}} className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-[24px] border p-5 sm:p-6 ${isSelected?"border-blue-400 bg-[#0647ed] text-white shadow-[0_12px_28px_-12px_#0647ed75]":i===2?"border-white/90 bg-[#101114] text-white":"border-white/90 bg-white/75 text-[#101828]"}`}>
        {isSelected&&<span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 h-44 w-44 rounded-full border-[32px] border-white/15"/>}<div className="flex min-h-6 items-start justify-between gap-2"><span className={`text-xs font-bold uppercase tracking-wider ${isSelected||i===2?"text-blue-100":"text-blue-900"}`}>{ai?"Tailored solution":"Website package"}</span>{plan.popular&&<span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${isSelected?"bg-white text-blue-800":"bg-blue-100 text-blue-900"}`}>★ Most Popular</span>}</div><h3 className="mt-3 text-2xl font-black leading-tight tracking-tight">{plan.name}</h3><p className={`mt-2 text-sm leading-relaxed ${isSelected||i===2?"text-blue-100":"text-slate-600"}`}>{plan.tagline}</p><p className="mt-4 text-3xl font-black tracking-tight sm:text-4xl"><PriceText text={plan.price} animate/></p><p className={`mt-1 text-xs ${isSelected||i===2?"text-blue-100":"text-slate-600"}`}>{ai?"Tailored quotation":"One-time project fee"}</p><ul className={`mt-4 flex-1 space-y-2 border-t pt-4 text-sm ${isSelected||i===2?"border-white/25":"border-slate-200"}`}>{plan.features.slice(0,3).map(feature=><li key={feature} className="flex gap-2"><span className={isSelected||i===2?"text-blue-200":"text-blue-700"}>✓</span>{feature}</li>)}</ul><button type="button" aria-pressed={isSelected} aria-label={`Select ${plan.name}`} onClick={()=>setChoice(i)} className={`mt-5 min-h-11 w-full rounded-full px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${isSelected?"bg-white text-blue-800":"bg-[#0647ed] text-white hover:bg-blue-700"}`}>{isSelected?"✓ Selected package":"Select package →"}</button>
      </motion.article>})}</div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"><section className={panel} aria-labelledby="pricing-configurator-title"><span className="text-xs font-bold uppercase tracking-widest text-blue-900">Your estimate</span><h2 id="pricing-configurator-title" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Build your package.</h2><AnimatePresence mode="wait" initial={false}><motion.div key={featured.name} initial={reduced?false:{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-10}} transition={{duration:reduced?0:.22,ease:"easeInOut"}} className="mt-4 rounded-2xl border border-white bg-white/70 p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-sm font-bold text-blue-900">{featured.name}</p><p className="mt-1 text-xs text-slate-600">{featured.idealFor}</p></div><span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">{ai?"Custom scope":featured.timeline}</span></div><ul className="mt-4 grid gap-2 sm:grid-cols-2">{featured.features.map(feature=><li key={feature} className="flex items-start gap-2 text-sm text-slate-700"><span className="font-bold text-blue-700">✓</span>{feature}</li>)}</ul></motion.div></AnimatePresence>
      {!ai&&<label className="mt-3 flex cursor-pointer items-start gap-3 rounded-2xl border border-white bg-white/65 p-4"><input type="checkbox" checked={care} onChange={e=>setCare(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#0647ed]"/><span className="min-w-0 flex-1"><span className="block text-sm font-bold">Add Website Care Plan</span><span className="mt-1 block text-xs text-slate-600">Optional ongoing maintenance · <PriceText text="£149" animate/>/month</span></span></label>}
      <div className="mt-4 rounded-2xl border border-white/90 bg-[#a9d1ff]/65 p-4"><p className="text-xs font-bold uppercase tracking-wider text-blue-900">{ai?"Tailored quotation":"Estimated investment"}</p><div className="mt-2 flex flex-wrap items-end justify-between gap-2" aria-live="polite"><div><motion.p key={featured.price} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25}} className="text-3xl font-black tabular-nums sm:text-4xl"><PriceText text={featured.price} animate/></motion.p><p className="mt-1 text-xs text-slate-700">{ai?"Scope, hosting, API usage and ongoing support agreed separately.":"One-time project fee"}</p></div>{!ai&&care&&<div className="rounded-xl bg-white/70 px-3 py-2"><p className="text-xs font-bold text-slate-600">Ongoing care</p><p className="text-xl font-black text-blue-900"><PriceText text="£149" animate/><span className="text-xs font-semibold"> / month</span></p></div>}</div><button type="button" onClick={openCalendly} className={`${primary} mt-4 w-full sm:w-auto`}>{featured.cta} →</button></div>
      </section><PreviewCarousel key={`${ai}-${selected}`} items={previews} ai={ai}/></div>
      <PlanComparison list={list} selected={selected} ai={ai} expanded={expanded} onToggle={()=>setExpanded(v=>!v)} onSelect={setChoice}/>
      {!ai&&<div className="mt-3 flex flex-wrap gap-2">{[...trustPoints.map(t=>t.label),...includedForAll].map(label=><span key={label} className="rounded-full border border-white/90 bg-white/65 px-3 py-2 text-xs font-semibold text-slate-700">✓ {label}</span>)}</div>}
      <CarePlan care={care} ai={ai} onToggle={()=>setCare(v=>!v)}/>
    </div><style>{`#pricing .pulse-heading-reveal{animation:none!important;opacity:1!important;transform:none!important}.wp-price-pulse{animation:wpPricePulse 2s ease-in-out infinite}@keyframes wpPricePulse{0%,100%{opacity:1}50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.wp-price-pulse{animation:none!important}}`}</style>
  </section>;
}
