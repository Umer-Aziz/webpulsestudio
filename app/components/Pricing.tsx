"use client";

import { AUTO_SLIDE_MS } from "../lib/autoSlide";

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
  useEffect(()=>{if(!autoplay)return;const timer=window.setTimeout(()=>{if(!document.hidden)setIndex(v=>(v+1)%items.length);},AUTO_SLIDE_MS);return()=>window.clearTimeout(timer);},[index,autoplay,items.length]);
  function move(e:PointerEvent<HTMLDivElement>){if(reduced||e.pointerType!=="mouse")return;const bounds=e.currentTarget.getBoundingClientRect();rx.set((.5-(e.clientY-bounds.top)/bounds.height)*5);ry.set(((e.clientX-bounds.left)/bounds.width-.5)*5);}
  return <div ref={region} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocused(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}} className="relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-wp-line/90 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised p-4 sm:p-5">
    <div aria-hidden="true" className="pointer-events-none absolute -bottom-[35%] -right-[18%] h-[100%] w-[70%] -rotate-[25deg] rounded-[24px] border border-wp-line/50 bg-gradient-to-br from-wp-surface/45 to-blue-500/20"/>
    <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-widest text-wp-accent">{ai?"AI capability preview":"Design concept preview"}</span><span className="flex items-center gap-2 text-xs font-semibold text-wp-accent"><i className={`h-2 w-2 rounded-full bg-blue-600 ${autoplay?"wp-price-pulse":""}`}/>{autoplay?"Auto showcase":"Preview"}</span></div>
    <div onPointerMove={move} onPointerLeave={()=>{rx.set(0);ry.set(0);}} className="relative flex flex-1 items-center justify-center py-3" style={{perspective:1100}}>
      <motion.div style={{rotateX,rotateY}} className="w-full max-w-[490px] rounded-xl border border-wp-line bg-wp-surface p-1.5 shadow-[0_20px_35px_-15px_#193b687f] sm:p-2"><div className="flex h-6 items-center gap-1.5 px-1.5"><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="mx-auto h-2 w-1/3 rounded-full bg-wp-surface"/></div><div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-wp-page"><AnimatePresence initial={false} mode="sync"><motion.div key={item.src} initial={reduced?false:{opacity:0,x:14}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-14}} transition={{duration:reduced?0:.42,ease:[.22,1,.36,1]}} className="absolute inset-0"><Image src={item.src} alt={`${item.name} illustrative concept`} fill unoptimized sizes="(max-width: 768px) 90vw, 450px" className="object-contain"/></motion.div></AnimatePresence></div></motion.div>
    </div>
    <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-bold text-wp-ink">{item.name}</p><p className="text-xs text-wp-muted">Illustrative concept · {index+1} / {items.length}</p></div><div className="flex gap-1.5"><button type="button" aria-label="Previous preview" onClick={()=>setIndex(v=>(v+items.length-1)%items.length)} className={secondary}>←</button><button type="button" aria-label={reduced?"Autoplay disabled by reduced-motion preference":paused?"Resume previews":"Pause previews"} aria-pressed={paused||!!reduced} disabled={!!reduced} onClick={()=>setPaused(v=>!v)} className={`${secondary} disabled:opacity-50`}>{paused||reduced?"▶":"Ⅱ"}</button><button type="button" aria-label="Next preview" onClick={()=>setIndex(v=>(v+1)%items.length)} className={primary}>→</button></div></div>
    <div className="relative mt-2 flex gap-1.5">{items.map((preview,i)=><button key={preview.src} type="button" aria-label={`Show ${preview.name}`} aria-current={i===index?"true":undefined} onClick={()=>setIndex(i)} className="flex-1 py-2 focus-visible:outline-2 focus-visible:outline-wp-accent"><span className="relative block h-1 overflow-hidden rounded-full bg-wp-surface/75">{i===index&&<motion.span key={`${index}-${autoplay}`} initial={{width:autoplay?"0%":"100%"}} animate={{width:"100%"}} transition={{duration:autoplay?AUTO_SLIDE_MS/1000:0,ease:"linear"}} className="absolute inset-y-0 left-0 rounded-full bg-wp-action"/>}</span></button>)}</div>
  </div>;
}

function PlanComparison({ list,selected,ai,expanded,onToggle,onSelect }: { list:Plan[];selected:number;ai:boolean;expanded:boolean;onToggle:()=>void;onSelect:(index:number)=>void }) {
  const reduced=useReducedMotion();
  return <section className={`${panel} mt-3`} aria-labelledby="pricing-comparison-title"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="pricing-comparison-title" className="text-xl font-black tracking-tight">Compare all package details</h2><p className="mt-1 text-sm text-wp-muted">See the full scope of each option before booking.</p></div><button type="button" aria-expanded={expanded} aria-controls="pricing-comparison" onClick={onToggle} className={secondary}>{expanded?"Hide comparison −":"Compare packages +"}</button></div><AnimatePresence initial={false}>{expanded&&<motion.div id="pricing-comparison" initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:reduced?"auto":0,opacity:0}} transition={{duration:reduced?0:.3,ease:"easeInOut"}} className="overflow-hidden"><div className="mt-5 hidden overflow-x-auto md:block"><table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm"><thead><tr><th scope="col" className="w-[17%] border-b border-wp-line px-3 py-4 text-wp-muted">Package</th>{list.map((p,i)=><th scope="col" key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"rounded-t-xl bg-wp-raised/80":""}`}><span className="block text-lg font-black">{p.name}</span><span className="mt-1 block text-base font-bold text-wp-accent"><PriceText text={p.price} animate/></span>{i===selected&&<span className="mt-1 block text-xs font-semibold text-wp-accent">Selected package</span>}</th>)}</tr></thead><tbody><tr><th scope="row" className="border-b border-wp-line p-3 align-top text-wp-muted">Best for</th>{list.map((p,i)=><td key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}>{p.idealFor}</td>)}</tr><tr><th scope="row" className="border-b border-wp-line p-3 align-top text-wp-muted">Included features</th>{list.map((p,i)=><td key={p.name} className={`border-b border-wp-line p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}><ul className="space-y-2">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="font-bold text-wp-accent">✓</span>{feature}</li>)}</ul></td>)}</tr><tr><th scope="row" className="p-3 align-top text-wp-muted">{ai?"Project scope":"Typical delivery"}</th>{list.map((p,i)=><td key={p.name} className={`p-4 align-top ${i===selected?"bg-wp-raised/80":""}`}>{p.timeline}<div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></td>)}</tr></tbody></table></div><div className="mt-4 grid gap-3 md:hidden">{list.map((p,i)=><article key={p.name} className={`rounded-xl border p-4 ${selected===i?"border-wp-electric bg-wp-raised/70":"border-wp-line bg-wp-surface/70"}`}><h3 className="text-lg font-black">{p.name}</h3><p className="mt-1 font-bold text-wp-accent"><PriceText text={p.price} animate/></p><p className="mt-2 text-sm text-wp-muted">{p.idealFor}</p><ul className="mt-3 space-y-2 text-sm">{p.features.map(feature=><li key={feature} className="flex items-start gap-2"><span className="text-wp-accent">✓</span>{feature}</li>)}</ul><p className="mt-3 text-sm font-semibold">{p.timeline}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" onClick={()=>onSelect(i)} className={secondary}>Select</button><button type="button" onClick={openCalendly} className={primary}>{p.cta}</button></div></article>)}</div></motion.div>}</AnimatePresence></section>;
}

export default function Pricing(){
  const [ai,setAi]=useState(false);
  const [selected,setChoice]=useState(1);
  const [goal,setGoal]=useState<number|null>(null);
  const [expanded,setExpanded]=useState(false);
  const [care,setCare]=useState(false);
  const [founding,setFounding]=useState(false);
  const reduced=useReducedMotion();
  const options=ai?aiGoals:websiteGoals;
  const list:Plan[]=ai?aiPlans:plans;
  const featured=list[selected];
  const previews=(ai?aiPreviews:websitePreviews)[selected];
  const recommendation=goal===null||ai&&goal===3?null:goal===3?2:goal;
  const quote=featured.name;
  function chooseCategory(value:boolean){if(value!==ai){setAi(value);setChoice(1);setGoal(null);setExpanded(false);}}
  function chooseGoal(index:number){setGoal(index);if(!ai||index<3)setChoice(Math.min(index,2));}
  return <section id="pricing" data-static-headings="true" data-nav-theme="dark" className="relative overflow-clip bg-wp-page px-3 pb-8 pt-24 text-wp-ink sm:px-6 lg:pt-28">
    <div className="mx-auto max-w-[1440px]">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-wp-accent">WebPulse Studio / Pricing</p><h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">Build what’s next. <span className="text-wp-accent">Invest smart.</span></h1><p className="mt-2 text-sm text-wp-muted">Discover the right website package or intelligent automation for your business.</p></div>
        <div className="w-full max-w-md"><CurrencyPicker compact/></div>
      </header>
      <div className="wp-section-frame relative isolate overflow-hidden bg-wp-surface p-4 sm:p-7 lg:p-9">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#1d4a8655,transparent_58%),radial-gradient(ellipse_at_bottom_left,#144dc73a,transparent_60%)]"/>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-wp-line bg-wp-page/50 p-1" role="group" aria-label="Pricing category">{["Website packages","AI & automation"].map((label,i)=><button key={label} type="button" aria-pressed={ai===(i===1)} onClick={()=>chooseCategory(i===1)} className={`min-h-11 rounded-xl px-4 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${ai===(i===1)?"bg-wp-action text-white":"text-wp-muted hover:text-wp-ink"}`}>{label}</button>)}</div>
          <button type="button" onClick={openCalendly} className={secondary}>Book a strategy call ↗</button>
        </div>
        <div className="mt-6 border-y border-wp-line/70 py-5">
          <h2 className="text-lg font-black tracking-tight sm:text-xl">{ai?"What would you like to automate?":"What’s your main website goal?"}</h2>
          <p className="mt-1 text-sm text-wp-muted">Choose a goal for a suggested starting package, or explore the options yourself.</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Project goals">{options.map((label,i)=><button key={label} type="button" aria-pressed={goal===i} onClick={()=>chooseGoal(i)} className={`min-h-11 rounded-full border px-4 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${goal===i?"border-wp-accent bg-blue-500/20 text-wp-ink":"border-wp-line bg-wp-page/35 text-wp-muted hover:text-wp-ink"}`}>{goal===i?"✓ ":""}{label}</button>)}</div>
          {goal!==null&&<p aria-live="polite" className="mt-3 text-sm font-semibold text-wp-accent">{recommendation===null?"Tell us about your goals and we’ll suggest a tailored AI solution.":`Suggested starting point: ${list[recommendation].name}. You can choose any package below.`}</p>}
        </div>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,.65fr)_minmax(0,1.65fr)]">
          <div role="group" aria-label="Choose a package" className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {list.map((plan,i)=><button type="button" key={plan.name} aria-pressed={selected===i} onClick={()=>setChoice(i)} className={`relative min-w-0 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${selected===i?"border-wp-accent bg-blue-500/15":"border-wp-line/70 bg-wp-page/30 hover:bg-wp-raised"}`}>
              <span className="flex items-center justify-between gap-2"><span className="font-black leading-tight">{plan.name}</span><span className="text-wp-accent" aria-hidden="true">{selected===i?"✓":"→"}</span></span><span className="mt-1 block text-sm font-bold text-wp-accent"><PriceText text={plan.price} animate/></span>{plan.popular&&<span className="mt-1 block text-xs text-wp-muted">Most popular</span>}
            </button>)}
          </div>
          <div className="min-w-0 overflow-hidden rounded-[24px] border border-wp-line bg-gradient-to-br from-wp-raised via-wp-surface to-wp-page p-4 sm:p-6 lg:p-7">
            <AnimatePresence mode="wait" initial={false}><motion.div key={featured.name} initial={reduced?false:{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-12}} transition={{duration:reduced?0:.2,ease:[.22,1,.36,1]}} className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-wp-accent">{ai?"Tailored solution":"Your selected package"}</p>
                <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{featured.name}</h2>
                <p className="mt-2 text-sm text-wp-muted">{featured.tagline}</p>
                <p className="mt-4 text-4xl font-black tracking-tight text-wp-accent sm:text-5xl"><PriceText text={featured.price} animate/></p>
                <p className="mt-1 text-xs text-wp-muted">{ai?"Scope, hosting, API usage and ongoing support agreed separately.":"One-time project fee · Typical delivery "+featured.timeline}</p>
                <p className="mt-4 text-sm font-semibold">{featured.idealFor}</p>
                <ul className="mt-4 space-y-2 border-t border-wp-line/70 pt-4 text-sm">{featured.features.map(feature=><li key={feature} className="flex gap-2"><span className="shrink-0 font-bold text-wp-accent">✓</span>{feature}</li>)}</ul>
              </div>
              <div className="flex min-w-0 flex-col gap-3"><PreviewCarousel items={previews} ai={ai}/><Link href={{pathname:"/contact",query:{quote,care:!ai&&care?"1":"0",founding:!ai&&founding?"1":"0"},hash:"project-enquiry"}} className={primary+" w-full"}>Build my project ↗</Link>{!ai&&<a href="#testimonials" className={secondary+" w-full"}>Configure quote &amp; add-ons ↓</a>}{ai&&<button type="button" onClick={openCalendly} className={secondary}>{featured.cta} ↗</button>}</div>
            </motion.div></AnimatePresence>
          </div>
        </div>
      </div>
      {!ai&&<QuoteReceipt plans={plans} selected={selected} select={setChoice} care={care} setCare={setCare} founding={founding} setFounding={setFounding}/>}
      {ai&&<p id="testimonials" className="mt-5 scroll-mt-28 px-3 text-sm text-wp-muted">Founding clients get 20% off for an honest review after launch. Limited availability. <Link href="/contact" className="font-semibold text-wp-accent underline">Ask about priority builds ↗</Link></p>}
      <PlanComparison list={list} selected={selected} ai={ai} expanded={expanded} onToggle={()=>setExpanded(v=>!v)} onSelect={setChoice}/>
      {!ai&&<div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 px-3 text-xs font-semibold text-wp-muted">{[...trustPoints.map(t=>t.label),...includedForAll].map(label=><span key={label}>✓ {label}</span>)}</div>}
    </div><style>{`#pricing .pulse-heading-reveal{animation:none!important;opacity:1!important;transform:none!important}.wp-price-pulse{animation:wpPricePulse 2s ease-in-out infinite}@keyframes wpPricePulse{0%,100%{opacity:1}50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.wp-price-pulse{animation:none!important}}`}</style>
  </section>;
}
