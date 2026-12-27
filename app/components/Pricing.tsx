"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import QuoteReceipt from "./QuoteReceipt";
import Link from "next/link";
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
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent";
const secondary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-wp-line/90 bg-wp-surface/80 px-4 py-2 text-sm font-bold text-wp-ink shadow-sm transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent";
const panel = "min-w-0 rounded-[24px] border border-wp-line/90 bg-wp-surface/55 p-4 shadow-sm backdrop-blur-xl sm:p-6";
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
  return <div ref={region} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocused(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}} className="relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-wp-line/90 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised p-4 sm:p-5">
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-[35%] -right-[18%] h-[100%] w-[70%] -rotate-[25deg] rounded-[24px] border border-wp-line/50 bg-gradient-to-br from-wp-surface/45 to-blue-500/20"/>
    <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-widest text-wp-accent">{ai?"AI capability preview":"Design concept preview"}</span><span className="flex items-center gap-2 text-xs font-semibold text-wp-accent"><i className={`h-2 w-2 rounded-full bg-blue-600 ${autoplay?"wp-price-pulse":""}`}/>{autoplay?"Auto showcase":"Preview"}</span></div>
    <div onPointerMove={move} onPointerLeave={()=>{rx.set(0);ry.set(0);}} className="relative flex flex-1 items-center justify-center py-3" style={{perspective:1100}}>
      <motion.div style={{rotateX,rotateY}} className="w-full max-w-[490px] rounded-xl border border-wp-line bg-wp-surface p-1.5 shadow-[0_20px_35px_-15px_#193b687f] sm:p-2"><div className="flex h-6 items-center gap-1.5 px-1.5"><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="mx-auto h-2 w-1/3 rounded-full bg-wp-surface"/></div><div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-wp-page"><AnimatePresence initial={false} mode="sync"><motion.div key={item.src} initial={reduced?false:{opacity:0,x:14}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-14}} transition={{duration:reduced?0:.42,ease:[.22,1,.36,1]}} className="absolute inset-0"><Image src={item.src} alt={`${item.name} illustrative concept`} fill unoptimized sizes="(max-width: 768px) 90vw, 450px" className="object-contain"/></motion.div></AnimatePresence></div></motion.div>
    </div>
    <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-bold text-wp-ink">{item.name}</p><p className="text-xs text-wp-muted">Illustrative concept · {index+1} / {items.length}</p></div><div className="flex gap-1.5"><button type="button" aria-label="Previous preview" onClick={()=>setIndex(v=>(v+items.length-1)%items.length)} className={secondary}>←</button><button type="button" aria-label={reduced?"Autoplay disabled by reduced-motion preference":paused?"Resume previews":"Pause previews"} aria-pressed={paused||!!reduced} disabled={!!reduced} onClick={()=>setPaused(v=>!v)} className={`${secondary} disabled:opacity-50`}>{paused||reduced?"▶":"Ⅱ"}</button><button type="button" aria-label="Next preview" onClick={()=>setIndex(v=>(v+1)%items.length)} className={primary}>→</button></div></div>
    <div className="relative mt-2 flex gap-1.5">{items.map((preview,i)=><button key={preview.src} type="button" aria-label={`Show ${preview.name}`} aria-current={i===index?"true":undefined} onClick={()=>setIndex(i)} className="flex-1 py-2 focus-visible:outline-2 focus-visible:outline-wp-accent"><span className="relative block h-1 overflow-hidden rounded-full bg-wp-surface/75">{i===index&&<motion.span key={`${index}-${autoplay}`} initial={{width:autoplay?"0%":"100%"}} animate={{width:"100%"}} transition={{duration:autoplay?3:0,ease:"linear"}} className="absolute inset-y-0 left-0 rounded-full bg-wp-action"/>}</span></button>)}</div>
  </div>;
}

function PlanComparison({ list,selected,ai,expanded,onToggle,onSelect }: { list:Plan[];selected:number;ai:boolean;expanded:boolean;onToggle:()=>void;onSelect:(index:number)=>void }) {
  const reduced=useReducedMotion();
  return <section className={`${panel} mt-3`} aria-labelledby="pricing-comparison-title"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="pricing-comparison-title" className="text-xl font-black tracking-tight">Compare all package details</h2><p className="mt-1 text-sm text-wp-muted">See the full scope of each option before booking.</p></div><button type="button" aria-expanded={expanded} aria-controls="pricing-comparison" onClick={onToggle} className={secondary}>{expanded?"Hide comparison −":"Compare packages +"}</button></div><AnimatePresence initial={false}>{expanded&&<motion.div id="pricing-comparison" initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:reduced?"auto":0,opacity:0}} transition={{duration:reduced?0:.3,ease:"easeInOut"}} className="overflow-hidden"><div className="mt-5 hidden overflow-x-auto md:block"><table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm"><thead><tr><th scope="col" className="w-[17%] border-b border-wp-line px-3 py-4 text-wp-muted">Package</th>{list.map((p,i)=><th scope="col" key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"rounded-t-xl bg-wp-raised/80":""}`}><span className="block text-lg font-black">{p.name}</span><span className="mt-1 block text-base font-bold text-wp-accent"><PriceText text={p.price} animate/></span>{i===selected&&<span className="mt-1 block text-xs font-semibold text-wp-accent">Selected package</span>}</th>)}</tr></thead><tbody><tr><th scope="row" className="border-b border-wp-line p-3 align-top text-wp-muted">Best for</th>{list.map((p,i)=><td key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}>{p.idealFor}</td>)}</tr><tr><th scope="row" className="border-b border-wp-line p-3 align-top text-wp-muted">Included features</th>{list.map((p,i)=><td key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}><ul className="space-y-2">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="font-bold text-wp-accent">✓</span>{feature}</li>)}</ul></td>)}</tr><tr><th scope="row" className="p-3 align-top text-wp-muted">{ai?"Project scope":"Typical delivery"}</th>{list.map((p,i)=><td key={p.name} className={`p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}>{p.timeline}<div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></td>)}</tr></tbody></table></div><div className="mt-4 grid gap-3 md:hidden">{list.map((p,i)=><article key={p.name} className={`rounded-xl border p-4 ${selected===i?"border-wp-electric bg-wp-raised/70":"border-wp-line bg-wp-surface/70"}`}><h3 className="text-lg font-black">{p.name}</h3><p className="mt-1 font-bold text-wp-accent"><PriceText text={p.price} animate/></p><p className="mt-2 text-sm text-wp-muted">{p.idealFor}</p><ul className="mt-3 space-y-2 text-sm">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="text-wp-accent">✓</span>{feature}</li>)}</ul><p className="mt-3 text-sm font-semibold">{p.timeline}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></article>)}</div></motion.div>}</AnimatePresence></section>;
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
  return <section id="pricing" data-static-headings="true" data-nav-theme="dark" className="relative overflow-clip bg-wp-page px-3 pb-8 pt-24 text-wp-ink sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      {/* The modular illustration runs independently; package selection only sets its starting configuration. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised">
        <div className="absolute right-0 top-0 h-[340px] w-[55%] bg-[radial-gradient(ellipse_at_top_right,#172a4470,transparent_72%)]"/>
        <ModularCubes key={`${ai}-${selected}`} selected={selected} care={!ai&&care}/>
        <div className="absolute left-[27%] top-[42%] h-[300px] w-[85%] -rotate-12 rounded-[32px] border border-wp-line/45 bg-gradient-to-br from-wp-surface/55 to-wp-raised/25 shadow-[0_30px_70px_#3469b820]"/>
      </div>
      <header className="relative mb-7 max-w-4xl"><span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.2em]">WebPulse Studio / Packages &amp; solutions</span><h1 className="mt-6 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl lg:text-5xl xl:text-6xl">Website Packages.<span className="block text-wp-accent">Intelligent Automations.</span></h1><p className="mt-4 max-w-2xl text-sm leading-relaxed text-wp-muted sm:text-base">Choose a package, or tell us your goals and we’ll recommend the right fit.</p></header>
      <div className="relative mb-4 max-w-2xl"><CurrencyPicker /></div>
      <div className="mb-4 inline-grid w-full max-w-xl grid-cols-2 gap-1 rounded-2xl border border-wp-line/90 bg-wp-surface/55 p-1.5 shadow-sm" role="group" aria-label="Pricing category">{["Website Packages","AI & Automation"].map((label,i)=><button key={label} type="button" aria-pressed={ai===(i===1)} onClick={()=>chooseCategory(i===1)} className={`min-h-11 rounded-xl px-2 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${ai===(i===1)?"bg-wp-action text-white shadow-sm":"text-wp-muted hover:bg-wp-surface/80"}`}>{label}</button>)}</div>
      <div className="mb-3 min-w-0 rounded-[24px] border border-wp-line/90 bg-wp-surface p-4 shadow-sm sm:p-6"><div><h2 className="text-xl font-black tracking-tight sm:text-2xl">{ai?"What would you like to automate?":"What do you need from your website?"}</h2><p className="mt-1 text-sm text-wp-muted">Select your main goal to find the best starting point.</p></div><div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Project goals">{options.map((label,i)=><button key={label} type="button" aria-pressed={choice===i} onClick={()=>{setChoice(i);setExpanded(false);}} className={`flex min-h-12 items-center gap-2 rounded-xl border p-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${choice===i?"border-wp-electric bg-wp-action text-white shadow-sm":"border-wp-line/90 bg-wp-surface/75 text-wp-muted hover:bg-wp-surface"}`}><span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${choice===i?"border-wp-line bg-wp-surface text-wp-accent":"border-slate-400 text-slate-400"}`}>{choice===i?"✓":""}</span>{label}</button>)}</div></div>
      <div className="grid gap-3 md:grid-cols-3" role="group" aria-label="Choose a package">{list.map((plan,i)=>{const isSelected=selected===i;return <motion.article key={plan.name} initial={false} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25,delay:reduced?0:i*.045}} className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-[24px] border p-5 sm:p-6 ${isSelected?"border-blue-400 bg-wp-action text-white shadow-[0_12px_28px_-12px_#0647ed75]":i===2?"border-wp-line/90 bg-wp-page text-white":"border-wp-line/90 bg-wp-surface/75 text-wp-ink"}`}>
        {isSelected&&<span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 -z-10 h-44 w-44 rounded-full border-[32px] border-white/15"/>}<div className="flex min-h-6 items-start justify-between gap-2"><span className={`text-xs font-bold uppercase tracking-wider ${isSelected||i===2?"text-blue-100":"text-wp-accent"}`}>{ai?"Tailored solution":"Website package"}</span>{plan.popular&&<span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${isSelected?"bg-wp-surface text-wp-accent":"bg-wp-raised text-wp-accent"}`}>★ Most Popular</span>}</div><h3 className="mt-3 text-2xl font-black leading-tight tracking-tight">{plan.name}</h3><p className={`mt-2 text-sm leading-relaxed ${isSelected||i===2?"text-blue-100":"text-wp-muted"}`}>{plan.tagline}</p><p className="mt-4 text-3xl font-black tracking-tight sm:text-4xl"><PriceText text={plan.price} animate/></p><p className={`mt-1 text-xs ${isSelected||i===2?"text-blue-100":"text-wp-muted"}`}>{ai?"Tailored quotation":"One-time project fee"}</p><ul className={`mt-4 flex-1 space-y-2 border-t pt-4 text-sm ${isSelected||i===2?"border-white/25":"border-wp-line"}`}>{plan.features.slice(0,3).map(feature=><li key={feature} className="flex gap-2"><span className={isSelected||i===2?"text-blue-200":"text-wp-accent"}>✓</span>{feature}</li>)}</ul><button type="button" aria-pressed={isSelected} aria-label={`Select ${plan.name}`} onClick={()=>setChoice(i)} className={`mt-5 min-h-11 w-full rounded-full px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${isSelected?"bg-wp-surface text-wp-accent":"bg-wp-action text-white hover:bg-blue-700"}`}>{isSelected?"✓ Selected package":"Select package →"}</button>
      </motion.article>})}</div>
      {!ai && <QuoteReceipt plans={plans} selected={selected} select={setChoice} care={care} setCare={setCare} />}
      <details key={ai ? "ai" : "web"} open={ai} className="mt-3">
        <summary className="cursor-pointer rounded-2xl bg-wp-surface/85 px-5 py-4 text-sm font-bold text-wp-accent">
          {featured.name} · Package details and examples
        </summary>
      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"><section className={panel} aria-labelledby="package-details-title"><span className="text-xs font-bold uppercase tracking-widest text-wp-accent">Your estimate</span><h2 id="package-details-title" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{featured.name}</h2><AnimatePresence mode="wait" initial={false}><motion.div key={featured.name} initial={reduced?false:{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-10}} transition={{duration:reduced?0:.22,ease:"easeInOut"}} className="mt-4 rounded-2xl border border-wp-line bg-wp-surface/70 p-4"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-sm font-bold text-wp-accent">{featured.name}</p><p className="mt-1 text-xs text-wp-muted">{featured.idealFor}</p></div><span className="rounded-full bg-wp-raised px-3 py-1 text-xs font-bold text-wp-accent">{ai?"Custom scope":featured.timeline}</span></div><ul className="mt-4 grid gap-2 sm:grid-cols-2">{featured.features.map(feature=><li key={feature} className="flex items-start gap-2 text-sm text-wp-muted"><span className="font-bold text-wp-accent">✓</span>{feature}</li>)}</ul></motion.div></AnimatePresence> 

      {ai && <div className="mt-4 rounded-2xl border border-wp-line/90 bg-wp-raised/65 p-4"><p className="text-xs font-bold uppercase tracking-wider text-wp-accent">{ai?"Tailored quotation":"Estimated investment"}</p><div className="mt-2 flex flex-wrap items-end justify-between gap-2" aria-live="polite"><div><motion.p key={featured.price} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.25}} className="text-3xl font-black tabular-nums sm:text-4xl"><PriceText text={featured.price} animate/></motion.p><p className="mt-1 text-xs text-wp-muted">{ai?"Scope, hosting, API usage and ongoing support agreed separately.":"One-time project fee"}</p></div></div><button type="button" onClick={openCalendly} className={`${primary} mt-4 w-full sm:w-auto`}>{featured.cta} →</button></div>}
      </section><PreviewCarousel key={`${ai}-${selected}`} items={previews} ai={ai}/></div>
      </details>
      {ai && <div id="testimonials" className="mt-4 scroll-mt-28 text-sm text-wp-muted">
        Founding clients get 20% off for an honest review after launch. Limited availability.{" "}
        <Link href="/contact" className="font-semibold text-wp-accent underline">Ask about priority builds ↗</Link>
      </div>}
      <PlanComparison list={list} selected={selected} ai={ai} expanded={expanded} onToggle={()=>setExpanded(v=>!v)} onSelect={setChoice}/>
      {!ai&&<div className="mt-3 flex flex-wrap gap-2">{[...trustPoints.map(t=>t.label),...includedForAll].map(label=><span key={label} className="rounded-full border border-wp-line/90 bg-wp-surface/65 px-3 py-2 text-xs font-semibold text-wp-muted">✓ {label}</span>)}</div>}

    </div><style>{`#pricing .pulse-heading-reveal{animation:none!important;opacity:1!important;transform:none!important}.wp-price-pulse{animation:wpPricePulse 2s ease-in-out infinite}@keyframes wpPricePulse{0%,100%{opacity:1}50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.wp-price-pulse{animation:none!important}}`}</style>
  </section>;
}
