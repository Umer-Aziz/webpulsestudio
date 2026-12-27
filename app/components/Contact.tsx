"use client";

import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CurrencyPicker, PriceText, useCurrency } from "./CurrencyProvider";
import { openCalendly } from "@/app/lib/calendly";

type FormState = "idle" | "submitting" | "success" | "error";

const businessTypes = [
  "Trades & Construction",
  "Health & Wellness",
  "Restaurant & Hospitality",
  "Professional Services",
  "Retail & E-commerce",
  "Beauty & Hair",
  "Fitness & Sport",
  "Education & Training",
  "Other",
];

const planOptions = [
  { value: "Starter", label: "Starter", price: "£499" },
  { value: "Business", label: "Business", price: "£999" },
  { value: "Pro", label: "Pro", price: "£1,999" },
  { value: "Agentic AI", label: "Agentic AI", price: "Custom quote" },
  { value: "AI Chatbot", label: "AI Chatbot", price: "Custom quote" },
  { value: "RAG Assistant", label: "RAG Assistant", price: "Custom quote" },
  { value: "Workflow Automation", label: "Workflow Automation", price: "Custom quote" },
  { value: "Business Automation", label: "Business Automation", price: "Custom quote" },
  { value: "AI Integrations", label: "AI Integrations", price: "Custom quote" },
  { value: "Not sure", label: "Not sure", price: "Advise me" },
] as const;

type Glyph = "web" | "spark" | "layers" | "question" | "calendar" | "mail" | "pin" | "clock" | "arrow" | "check" | "copy" | "file" | "send" | "chat" | "rocket" | "pulse";
function Icon({ name, className = "h-5 w-5" }: { name: Glyph; className?: string }) {
  const paths: Record<Glyph, string> = {
    web:"M3 4h18v16H3V4Zm0 5h18M6 6.5h.01M9 6.5h.01M6 12h5v5H6v-5Zm8 0h4m-4 3h4",
    spark:"m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z",
    layers:"m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5",
    question:"M9.1 9a3 3 0 1 1 4.5 2.6c-1.2.7-1.6 1.4-1.6 2.4m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
    calendar:"M8 3v4m8-4v4M3 10h18M3 5h18v16H3V5Zm5 9h2m4 0h2m-8 4h2",
    mail:"M3 6h18v12H3V6Zm0 1 9 6 9-6",
    pin:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    clock:"M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    arrow:"M5 12h14m-6-6 6 6-6 6",
    check:"m5 12 5 5L19 7",
    copy:"M8 8h13v13H8V8Zm8-3V3H3v13h2",
    file:"M5 3h10l4 4v14H5V3Zm10 0v5h4M8 12h8m-8 4h8",
    send:"m2 3 20 9-20 9 4-9-4-9Zm4 9h16",
    chat:"M3 4h18v14h-9l-6 4v-4H3V4Zm5 6h8m-8 4h5",
    rocket:"M12 16 8 12c1-5 5-9 13-9 0 8-4 12-9 13Zm-4-4H4l-2 5 6-1m4 0v4l5-2v-4M5 19l-2 2m13-12h.01",
    pulse:"M2 12h5l3-7 3 14 3-7h6",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

const services: {value:string;description:string;icon:Glyph}[] = [
  {value:"Website design",description:"A modern, high-performing website",icon:"web"},
  {value:"AI & Automation",description:"Save time and grow with AI",icon:"spark"},
  {value:"Both",description:"Website + AI automation",icon:"layers"},
  {value:"Not sure yet",description:"Help me find the right fit",icon:"question"},
];
const budgets = ["£499–£999","£1,000–£2,000","£2,000+","Not sure yet"];
const titles = ["What are we building?","What is your estimated budget?","Let’s get to know you."];
const stepNames = ["Project","Budget","Your details"];
const AUTO_MS = 3000;
const ease = [0.22,1,0.36,1] as const;
const surface = "rounded-[26px] border border-wp-line/90 bg-wp-surface/70 shadow-[0_16px_40px_-28px_#315a90] sm:rounded-[32px]";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_#0647ed30] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wp-accent disabled:cursor-not-allowed disabled:opacity-60";
const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-wp-line bg-wp-surface/85 px-5 py-3 text-sm font-bold text-wp-accent transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent disabled:cursor-not-allowed disabled:opacity-60";
const inputClass = "w-full min-w-0 rounded-xl border border-wp-line bg-wp-surface px-3.5 py-3 text-sm text-wp-ink placeholder:text-wp-muted outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-wp-line disabled:opacity-70";
const labelClass = "mb-1.5 block text-xs font-bold text-wp-muted";
type Fields = {name:string;email:string;phone:string;businessType:string;plan:string;message:string};

function usePreview(count:number, ref:RefObject<HTMLDivElement|null>) {
  const visible = useInView(ref,{amount:"some"});
  const reduced = useReducedMotion();
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const [hovered,setHovered] = useState(false);
  const [pageVisible,setPageVisible] = useState(true);
  useEffect(()=>{
    const sync=()=>setPageVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange",sync);
    return ()=>document.removeEventListener("visibilitychange",sync);
  },[]);
  const running=visible&&pageVisible&&!paused&&!hovered&&!reduced;
  useEffect(()=>{
    if(!running)return;
    const timer=window.setTimeout(()=>setIndex(i=>(i+1)%count),AUTO_MS);
    return ()=>window.clearTimeout(timer);
  },[running,count,index]);
  return {index,paused,running,reduced,setHovered,select:(next:number)=>setIndex((next+count)%count),toggle:()=>setPaused(p=>!p)};
}
type Preview = ReturnType<typeof usePreview>;

function PreviewControls({preview,labels,label,dark=false}:{preview:Preview;labels:string[];label:string;dark?:boolean}) {
  const neutral=dark?"bg-white/10 text-white hover:bg-white/20 focus-visible:outline-wp-line":"border border-wp-line bg-wp-surface/90 text-wp-ink hover:bg-wp-surface focus-visible:outline-wp-accent";
  const button="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  return <>
    <div className="flex gap-1.5" aria-label={`Select ${label} stage`}>{labels.map((name,i)=><button key={name} type="button" onClick={()=>preview.select(i)} aria-label={`Show ${name}`} aria-current={preview.index===i?"step":undefined} className="group min-h-9 flex-1 rounded-full py-3 focus-visible:outline-2 focus-visible:outline-blue-500"><span className={`relative block h-1.5 overflow-hidden rounded-full ${preview.index===i?dark?"bg-blue-300/35":"bg-wp-raised":dark?"bg-white/15 group-hover:bg-white/30":"bg-wp-line/80 group-hover:bg-wp-line"}`}>{preview.index===i&&<span key={preview.running?`play-${i}`:`hold-${i}`} className={`absolute inset-0 origin-left rounded-full ${dark?"bg-wp-raised":"bg-wp-action"} ${preview.running?"wp-contact-progress":""}`}/>}</span></button>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-2xl font-light tabular-nums">{String(preview.index+1).padStart(2,"0")} <span className={`text-xs ${dark?"text-slate-400":"text-wp-muted"}`}>/ {String(labels.length).padStart(2,"0")}</span></span>
      <div className="flex gap-2">
        <button type="button" aria-label={`Previous ${label} stage`} onClick={()=>preview.select(preview.index-1)} className={button+" "+neutral}>←</button>
        {!preview.reduced&&<button type="button" aria-label={preview.paused?`Resume ${label} autoplay`:`Pause ${label} autoplay`} onClick={preview.toggle} className={button+" "+neutral}>{preview.paused?"▶":"Ⅱ"}</button>}
        <button type="button" aria-label={`Next ${label} stage`} onClick={()=>preview.select(preview.index+1)} className={button+" bg-wp-action text-white hover:bg-blue-700 focus-visible:outline-blue-400"}>→</button>
      </div>
    </div>
  </>;
}

const envelopeStages=[
  {title:"Start with an idea.",description:"Tell us what you want to build."},
  {title:"Shape your project brief.",description:"Choose your service and starting budget."},
  {title:"Send your enquiry.",description:"Share your details when you are ready."},
  {title:"Plan the next step.",description:"We aim to respond within one working day."},
];

function EnvelopeArt({stage,reduced,playing=false,confirmed=false}:{stage:number;reduced:boolean|null;playing?:boolean;confirmed?:boolean}) {
  const sealed=stage>=2;
  const complete=stage===3;
  const duration=reduced?0:.7;
  return <div aria-hidden="true" className="relative isolate aspect-[1.36] min-w-0 overflow-hidden rounded-[20px] border border-wp-line/85 bg-wp-raised">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_35%_15%,#f9fcff_0%,#d4e7fb_40%,#91b8e7_100%)]"/>
    <div className="absolute inset-0 -z-10 opacity-60" style={{backgroundImage:"linear-gradient(#8cb2dd32 1px,transparent 1px),linear-gradient(90deg,#8cb2dd32 1px,transparent 1px)",backgroundSize:"22px 22px",maskImage:"radial-gradient(ellipse,#000,transparent 80%)"}}/>
    <div className="absolute -bottom-[12%] -left-[15%] -z-10 h-[45%] w-[85%] -rotate-12 rounded-[32px] border border-wp-line/75 bg-gradient-to-br from-wp-surface/75 to-blue-300/20 shadow-[0_24px_50px_#315a9040]"/>
    <div className="absolute -right-[12%] -top-[19%] -z-10 h-[65%] w-[58%] rotate-12 rounded-[32px] border-2 border-wp-line/75 bg-white/30"/>
    <div className="absolute bottom-[13%] left-[15%] right-[14%] h-[19%] -rotate-6 rounded-[50%] bg-[#214f86]/20 blur-2xl"/>
    <motion.div initial={false} animate={{x:complete?"-7%":sealed?"6%":"0%",y:sealed?"2%":"5%",rotate:complete?-8:-5,scale:complete?.87:1}} transition={{duration,ease}} className="absolute left-[15%] top-[36%] h-[49%] w-[70%]">
      <div className="absolute inset-0 rounded-[13px] border-2 border-wp-line/90 bg-gradient-to-br from-wp-surface to-wp-raised shadow-[0_22px_45px_-11px_#214c8d80] sm:rounded-[21px]"/>
      <div className="absolute inset-[1px] rounded-[12px] bg-wp-raised opacity-60 sm:rounded-[20px]" style={{clipPath:"polygon(0 0,100% 0,50% 65%)"}}/>
      <motion.div initial={false} animate={{y:stage===0?"-64%":stage===1?"-38%":sealed?"-2%":"-64%",opacity:sealed?.35:1,scale:stage===0?1:stage===1?.98:.94}} transition={{duration,ease}} className="absolute left-[9%] top-[4%] h-[88%] w-[82%] rounded-xl border border-wp-line bg-gradient-to-br from-wp-surface to-wp-surface p-2.5 shadow-[0_8px_25px_#1d468d44] sm:rounded-2xl sm:p-4">
        <div className="flex items-center justify-between gap-1"><span className="flex items-center gap-1 text-[9px] font-bold text-wp-accent sm:text-xs"><Icon name="pulse" className="h-4 w-4 text-wp-accent"/>Project brief</span><span className="rounded-full bg-wp-raised px-1.5 py-0.5 text-[8px] font-semibold text-wp-accent sm:text-[10px]">WebPulse</span></div>
        <div className="mt-2 h-1.5 w-3/5 rounded bg-blue-300 sm:mt-3 sm:h-2"/><div className="mt-1.5 h-1 w-4/5 rounded bg-wp-line"/><div className="mt-1.5 h-1 w-2/3 rounded bg-wp-surface"/>
        <div className="mt-2 flex gap-1.5">{[0,1,2].map(i=><span key={i} className={`h-4 flex-1 rounded border border-wp-line/80 transition-colors duration-500 sm:h-6 ${stage>=1?"bg-wp-raised":"bg-wp-surface"}`}/>)}</div>
      </motion.div>
      <div className="absolute inset-[1px] z-10 rounded-[12px] bg-gradient-to-br from-wp-surface/85 via-wp-raised to-wp-raised sm:rounded-[20px]" style={{clipPath:"polygon(0 0,53% 60%,0 100%)"}}/>
      <div className="absolute inset-[1px] z-10 rounded-[12px] bg-gradient-to-bl from-wp-surface/90 via-wp-raised to-wp-raised sm:rounded-[20px]" style={{clipPath:"polygon(100% 0,47% 60%,100% 100%)"}}/>
      <div className="absolute inset-[1px] z-10 rounded-[12px] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised sm:rounded-[20px]" style={{clipPath:"polygon(0 100%,50% 36%,100% 100%)"}}/>
      <motion.div initial={false} animate={{rotateX:sealed?0:170,opacity:sealed?1:.72}} transition={{duration,ease}} style={{transformOrigin:"top center",clipPath:"polygon(0 0,100% 0,50% 75%)"}} className="absolute inset-[1px] z-20 rounded-t-[12px] bg-gradient-to-b from-wp-surface via-wp-raised to-wp-raised sm:rounded-t-[20px]"/>
      <motion.div initial={false} animate={{scale:sealed?1:.85,opacity:sealed?1:0}} transition={{duration:reduced?0:.3,delay:reduced?0:sealed?.28:0}} className="absolute left-1/2 top-[54%] z-30 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-wp-line bg-wp-action text-white shadow-[0_5px_14px_#215ed061] sm:h-12 sm:w-12"><Icon name="pulse" className="h-5 w-5 sm:h-6 sm:w-6"/></motion.div>
    </motion.div>
    <motion.div initial={false} animate={{opacity:stage===2?1:0,x:stage===2?0:-12}} transition={{duration,ease}} className="absolute right-[6%] top-[14%] flex items-center gap-1.5 rounded-full border border-wp-line bg-wp-surface/80 px-3 py-1.5 text-[10px] font-bold text-wp-accent shadow-md sm:text-xs"><Icon name="send" className="h-4 w-4"/><span>{confirmed?"Enquiry sent":"Enquiry preview"}</span><i className={`h-1.5 w-1.5 rounded-full bg-blue-600 ${playing?"wp-contact-pulse":""}`}/></motion.div>
    <motion.div initial={false} animate={{opacity:complete?1:0,scale:complete?1:.9,y:complete?0:6}} transition={{duration:reduced?0:.4,ease,delay:reduced?0:complete?.18:0}} className="absolute right-[5%] top-[12%] rounded-xl border border-wp-line bg-wp-surface/90 p-2.5 shadow-[0_12px_30px_#315a9050] sm:p-3"><div className="flex items-center gap-2"><span className={`flex h-8 w-8 items-center justify-center rounded-full ${confirmed?"bg-emerald-950 text-emerald-300":"bg-wp-raised text-wp-accent"}`}><Icon name={confirmed?"check":"chat"} className="h-5 w-5"/></span><span className="text-xs font-bold text-wp-accent">{confirmed?"Message sent":"Next steps"}</span></div></motion.div>
    {!confirmed&&<span className="absolute bottom-2 left-3 text-[9px] font-medium text-wp-accent sm:text-xs">Illustrative enquiry journey · no message sent</span>}
  </div>;
}

function SuccessEnvelope({reduced}:{reduced:boolean|null}) {
  const [stage,setStage]=useState(1);
  useEffect(()=>{
    if(reduced)return;
    const close=window.setTimeout(()=>setStage(2),220);
    const deliver=window.setTimeout(()=>setStage(3),1050);
    return ()=>{window.clearTimeout(close);window.clearTimeout(deliver);};
  },[reduced]);
  return <EnvelopeArt stage={reduced?3:stage} reduced={reduced} confirmed/>;
}

function EnvelopePreview() {
  const ref=useRef<HTMLDivElement>(null);
  const preview=usePreview(envelopeStages.length,ref);
  return <div ref={ref} className={`${surface} min-w-0 p-3 sm:p-5`} aria-label="Illustrative enquiry preview">
    <div className="flex items-center justify-between gap-2 px-1 pb-3 text-xs font-bold"><span className="text-wp-muted">Your next project</span><span className="flex items-center gap-2 text-wp-accent"><i className={`h-2 w-2 rounded-full bg-blue-600 ${preview.running?"wp-contact-pulse":""}`}/>{preview.reduced?"Manual preview":preview.paused?"Paused":"Auto preview"}</span></div>
    <div onPointerEnter={e=>{if(e.pointerType==="mouse")preview.setHovered(true);}} onPointerLeave={()=>preview.setHovered(false)}><EnvelopeArt stage={preview.index} reduced={preview.reduced} playing={preview.running}/></div>
    <div className="grid min-h-[76px] items-center px-1 pt-3" aria-live={preview.running?"off":"polite"}>{envelopeStages.map((stage,i)=><motion.div key={stage.title} initial={false} animate={{opacity:i===preview.index?1:0,y:preview.reduced?0:i===preview.index?0:5}} transition={{duration:preview.reduced?0:.3,ease}} aria-hidden={i!==preview.index} className="col-start-1 row-start-1"><p role="heading" aria-level={2} className="text-lg font-black tracking-tight sm:text-xl">{stage.title}</p><p className="mt-1 text-xs leading-relaxed text-wp-muted sm:text-sm">{stage.description}</p></motion.div>)}</div>
    <PreviewControls preview={preview} labels={envelopeStages.map(s=>s.title)} label="enquiry preview"/>
  </div>;
}

function ContactCards() {
  const [copyState,setCopyState]=useState<"idle"|"copied"|"error">("idle");
  const copyEmail=async()=>{try{await navigator.clipboard.writeText("hello@webpulsestudio.co.uk");setCopyState("copied");}catch{setCopyState("error");}};
  return <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:mt-7 lg:grid-cols-[1.3fr_.85fr_.85fr]">
    <div className="min-w-0 rounded-[24px] border border-wp-line bg-wp-surface/75 p-5 sm:p-6">
      <div className="flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wp-raised text-wp-accent"><Icon name="mail" className="h-6 w-6"/></span><p className="text-sm font-bold text-wp-muted">Email us</p></div>
      <a href="mailto:hello@webpulsestudio.co.uk" className="mt-4 block break-all text-sm font-black text-wp-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-wp-accent sm:text-base">hello@webpulsestudio.co.uk</a>
      <button type="button" onClick={copyEmail} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-wp-line bg-wp-surface px-3 text-xs font-bold text-wp-accent hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent"><Icon name={copyState==="copied"?"check":"copy"} className="h-4 w-4"/>{copyState==="copied"?"Copied":"Copy email"}</button><span aria-live="polite" className="ml-2 text-xs text-wp-muted">{copyState==="error"?"Copy unavailable — use the email link.":""}</span>
    </div>
    <div className="relative isolate overflow-hidden rounded-[24px] bg-wp-page p-5 text-white sm:p-6"><div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 h-40 w-44 rotate-12 rounded-3xl border border-wp-line/25 bg-gradient-to-br from-blue-500/30 to-transparent"/><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-wp-line/20 bg-[#243959] text-blue-200"><Icon name="clock" className="h-6 w-6"/></span><p className="mt-4 text-xs font-semibold text-blue-200">Average response</p><p className="mt-1 text-2xl font-black tracking-tight">1 working day.</p></div>
    <div className="min-w-0 rounded-[24px] border border-wp-line bg-wp-raised p-5 sm:col-span-2 sm:p-6 lg:col-span-1"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-wp-line bg-wp-surface/75 text-wp-accent"><Icon name="pin" className="h-6 w-6"/></span><p className="mt-4 text-xs font-semibold text-wp-accent">Based in</p><p className="mt-1 text-2xl font-black tracking-tight">Leeds, Yorkshire, UK.</p><p className="mt-1 text-sm text-wp-muted">Serving businesses worldwide.</p></div>
  </div>;
}

const journey:{name:string;description:string;icon:Glyph}[]=[
  {name:"Send your enquiry",description:"Tell us about your business and project goals.",icon:"send"},
  {name:"Let’s discuss",description:"Understand your requirements and the right approach.",icon:"chat"},
  {name:"Get your proposal",description:"Receive a tailored project recommendation.",icon:"file"},
  {name:"Start building",description:"Move forward when you are ready.",icon:"rocket"},
];
function ContactJourney() {
  const ref=useRef<HTMLDivElement>(null);
  const preview=usePreview(journey.length,ref);
  return <section data-nav-theme="dark" aria-labelledby="contact-journey-title" className="mt-5 rounded-[26px] bg-wp-page p-4 text-white sm:mt-7 sm:rounded-[32px] sm:p-8">
    <div ref={ref}>
      <header className="flex flex-wrap items-end justify-between gap-3"><div><h2 id="contact-journey-title" className="text-3xl font-black tracking-[-.035em] sm:text-4xl">From hello <span className="text-[#8fc3ff]">to launch.</span></h2><p className="mt-2 text-sm text-slate-300">What happens after you get in touch.</p></div><span className="flex items-center gap-2 text-xs font-semibold text-blue-200"><i className={`h-2 w-2 rounded-full bg-blue-300 ${preview.running?"wp-contact-pulse":""}`}/>Project journey</span></header>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_.8fr] lg:gap-6">
        <div className="relative grid gap-3 sm:grid-cols-4">
          <div aria-hidden="true" className="absolute bottom-7 left-[25px] top-6 w-0.5 bg-[#415b7b] sm:bottom-auto sm:left-[12.5%] sm:right-[12.5%] sm:top-[26px] sm:h-0.5 sm:w-auto"><motion.div initial={false} animate={{scaleY:preview.index/3}} transition={{duration:preview.reduced?0:.55,ease}} className="absolute inset-0 origin-top bg-wp-raised sm:hidden"/><motion.div initial={false} animate={{scaleX:preview.index/3}} transition={{duration:preview.reduced?0:.55,ease}} className="absolute inset-0 hidden origin-left bg-wp-raised sm:block"/></div>
          {journey.map((stage,i)=><button key={stage.name} type="button" onClick={()=>preview.select(i)} aria-current={i===preview.index?"step":undefined} className="relative z-10 flex min-h-14 items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-wp-line sm:flex-col sm:gap-2 sm:text-center"><span className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 ${i===preview.index?"border-wp-line bg-wp-action text-white shadow-[0_0_20px_#4786f55e]":i<preview.index?"border-[#5379aa] bg-[#25466b] text-blue-200":"border-[#34465e] bg-[#192536] text-slate-300"}`}><Icon name={stage.icon} className="h-6 w-6"/></span><span className="text-sm font-bold">{stage.name}</span></button>)}
        </div>
        <div className="min-w-0 rounded-2xl border border-white/15 bg-[#17253a] p-4 sm:p-5">
          <div className="grid min-h-[100px]" onPointerEnter={e=>{if(e.pointerType==="mouse")preview.setHovered(true);}} onPointerLeave={()=>preview.setHovered(false)} aria-live={preview.running?"off":"polite"}>{journey.map((stage,i)=><motion.div key={stage.name} initial={false} animate={{opacity:i===preview.index?1:0,y:preview.reduced?0:i===preview.index?0:5}} transition={{duration:preview.reduced?0:.3,ease}} aria-hidden={i!==preview.index} className="col-start-1 row-start-1"><p role="heading" aria-level={3} className="text-2xl font-bold">{stage.name}</p><p className="mt-2 text-sm leading-relaxed text-slate-300">{stage.description}</p></motion.div>)}</div>
          <PreviewControls preview={preview} labels={journey.map(s=>s.name)} label="contact journey" dark/>
        </div>
      </div>
    </div>
  </section>;
}

export default function Contact() {
  const {currency,format}=useCurrency();
  const [step,setStep]=useState(0);
  const [service,setService]=useState("Website design");
  const [budget,setBudget]=useState("Not sure yet");
  const [formState,setFormState]=useState<FormState>("idle");
  const [fields,setFields]=useState<Fields>({name:"",email:"",phone:"",businessType:"",plan:"",message:""});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get("quote");
    if (!plan || !["Starter", "Business", "Pro"].includes(plan)) return;
    const message = [
      "Please send me a website quote.",
      params.get("founding") === "1" ? "Please check my eligibility for the 20% founding client offer." : "",
      params.get("care") === "1" ? "Please include monthly website care." : "",
    ].filter(Boolean).join(" ");
    const frame = requestAnimationFrame(() => {
      setFields(prev => ({ ...prev, plan: prev.plan || plan, message: prev.message || message }));
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const submitLock=useRef(false);
  const stepTitle=useRef<HTMLParagraphElement>(null);
  const successRef=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();

  const handleChange=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>{
    setFields(prev=>({...prev,[e.target.name]:e.target.value}));
  };
  const goTo=(next:number)=>{
    if(submitLock.current||formState==="success")return;
    setStep(Math.max(0,Math.min(2,next)));
    if(formState==="error")setFormState("idle");
    window.requestAnimationFrame(()=>{
      const title=stepTitle.current;
      if(!title)return;
      title.focus({preventScroll:true});
      const rect=title.getBoundingClientRect();
      if(rect.top<100||rect.bottom>window.innerHeight)title.scrollIntoView({behavior:reduced?"instant":"smooth",block:"start"});
    });
  };
  const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(submitLock.current||formState==="success")return;
    const payload={website:new FormData(e.currentTarget).get("website"),...fields,service,budget};
    submitLock.current=true;
    setFormState("submitting");
    try {
      const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const data=(await res.json()) as {success:boolean};
      setFormState(res.ok&&data.success===true?"success":"error");
    } catch {setFormState("error");}
    finally {submitLock.current=false;}
  };

  useEffect(()=>{
    if(formState!=="success")return;
    // Wait for the outgoing form animation before focusing the confirmation.
    const timer=window.setTimeout(()=>{
      const target=successRef.current;
      if(!target)return;
      target.focus({preventScroll:true});
      target.scrollIntoView({behavior:reduced?"instant":"smooth",block:"nearest"});
    },reduced?0:330);
    return ()=>window.clearTimeout(timer);
  },[formState,reduced]);

  const submitting=formState==="submitting";
  const completed=formState==="success";
  const selectedPlan=planOptions.find(plan=>plan.value===fields.plan);
  const reduceDuration=reduced?0:.26;

  return <section id="contact" data-nav-theme="dark" data-static-headings="true" className="relative overflow-clip bg-wp-page px-3 pb-16 pt-24 text-wp-ink sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised"><div className="absolute -right-[12%] top-10 h-[400px] w-[60%] -rotate-12 rounded-[46px] border border-wp-line/65 bg-gradient-to-br from-wp-surface/55 to-wp-raised/20 shadow-[0_30px_70px_#3469b820]"/><div className="absolute -left-[13%] top-[54%] h-[300px] w-[55%] rotate-12 rounded-[40px] border border-wp-line/50 bg-white/20"/></div>
      <div className="grid items-center gap-6 lg:grid-cols-[.94fr_1.06fr] lg:gap-10">
        <header className="min-w-0">
          <span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em]">WebPulse Studio / Contact</span>
          <h1 className="mt-5 text-3xl font-black leading-[1.08] tracking-[-.04em] sm:text-5xl xl:text-6xl">Your next big idea.<span className="mt-1 block text-wp-accent">Starts here.</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-wp-muted sm:text-lg">Tell us what you need and we&apos;ll reply with a clear, no-pressure proposal tailored to your business goals.</p>
          <div className="relative isolate mt-6 overflow-hidden rounded-[24px] border border-wp-line bg-wp-raised p-4 sm:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 -z-10 h-40 w-44 -rotate-12 rounded-[24px] border border-wp-line/70 bg-white/30"/>
            <div className="flex items-start gap-3"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-wp-line bg-wp-surface/80 text-wp-accent"><Icon name="calendar" className="h-6 w-6"/></span><div><p className="text-xl font-black tracking-tight sm:text-2xl">Let&apos;s talk strategy.</p><p className="mt-1 text-xs leading-relaxed text-wp-muted sm:text-sm">Free consultation. No commitment. Clear recommendations.</p></div></div>
            <div className="mt-4 flex flex-wrap gap-2"><motion.button type="button" onClick={openCalendly} whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.98}} className={primary}>Book a Strategy Call <Icon name="arrow" className="h-4 w-4"/></motion.button><a href="#project-enquiry" className={secondary}>Send an enquiry</a></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">{["No pressure consultation","Clear fixed pricing","Strategic recommendations"].map(item=><span key={item} className="rounded-full border border-wp-line bg-wp-surface/65 px-3 py-1.5 text-xs font-semibold text-wp-muted">{item}</span>)}</div>
        </header>
        <EnvelopePreview/>
      </div>
      <ContactCards/>
      <section id="project-enquiry" aria-labelledby="project-enquiry-title" className="mt-5 scroll-mt-28 sm:mt-7">
        <div className="mb-4"><h2 id="project-enquiry-title" className="text-2xl font-black tracking-[-.035em] sm:text-4xl">Build your <span className="text-wp-accent">project brief.</span></h2><p className="mt-2 text-sm text-wp-muted">Tell us what you have in mind, in three simple steps.</p></div>
        <div className="mb-4 max-w-2xl"><CurrencyPicker compact /></div>
        <div className="grid items-start gap-4 lg:grid-cols-[1.35fr_.65fr] lg:gap-5">
          <div className={`${surface} min-w-0 p-4 sm:p-7`}>
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold text-wp-accent">{completed?"Enquiry received":`Project enquiry · Step ${step+1} of 3`}</p><span className="rounded-full border border-wp-line bg-wp-surface/75 px-3 py-1.5 text-xs font-semibold text-wp-muted">No obligation quote</span></div>
            <div className="mt-4 grid grid-cols-3 gap-2" aria-label="Enquiry progress">{stepNames.map((name,i)=><div key={name}><div className="relative h-1.5 overflow-hidden rounded-full bg-wp-line/80"><motion.span initial={false} animate={{scaleX:i<=step||completed?1:0}} transition={{duration:reduced?0:.36,ease}} className="absolute inset-0 origin-left rounded-full bg-wp-action"/></div><p aria-current={i===step&&!completed?"step":undefined} className={`mt-2 text-[10px] font-bold sm:text-xs ${i<=step||completed?"text-wp-accent":"text-wp-muted"}`}>{name}</p></div>)}</div>
            {!completed&&<p ref={stepTitle} tabIndex={-1} role="heading" aria-level={3} className="mt-6 scroll-mt-28 text-2xl font-black tracking-[-.035em] outline-none sm:text-3xl">{titles[step]}</p>}
            {!completed&&<p className="mt-2 text-sm text-wp-muted">{step===0?"Choose the option that best fits your project.":step===1?"Choose a starting budget; AI projects are quoted individually.":"Tell us a little about your business and your project."}</p>}
            {!completed&&step>0&&<div className="mt-3 flex flex-wrap gap-1.5 lg:hidden"><span className="rounded-full bg-wp-raised px-2.5 py-1 text-xs font-bold text-wp-accent">{service}</span><span className="rounded-full bg-wp-raised px-2.5 py-1 text-xs font-bold text-wp-accent">{format(budget)}</span>{fields.plan&&<span className="rounded-full bg-wp-raised px-2.5 py-1 text-xs font-bold text-wp-accent">{fields.plan}</span>}</div>}
            <AnimatePresence initial={false} mode="wait">
              {completed?<motion.div key="success" initial={reduced?false:{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduceDuration,ease}} ref={successRef} tabIndex={-1} role="status" className="mt-6 scroll-mt-28 text-center outline-none">
                <div className="mx-auto max-w-[320px]"><SuccessEnvelope reduced={reduced}/></div>
                <div className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-950 text-emerald-300"><Icon name="check" className="h-8 w-8"/></div>
                <p role="heading" aria-level={3} className="mt-3 text-2xl font-black">Message sent!</p><p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-wp-muted">We&apos;ll be in touch within one working day with your free quote.</p>
              </motion.div>:step<2?<motion.div key={step} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-4}} transition={{duration:reduceDuration,ease}} className="mt-5 min-h-[220px]">
                <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label={step===0?"Service":"Budget"}>
                  {(step===0?services:budgets.map(value=>({value,description:value==="Not sure yet"?"Help me decide":"",icon:"file" as Glyph}))).map(option=>{
                    const selected=(step===0?service:budget)===option.value;
                    return <button key={option.value} type="button" aria-pressed={selected} onClick={()=>step===0?setService(option.value):setBudget(option.value)} className={`group flex min-h-[90px] min-w-0 items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent sm:p-4 ${selected?"border-wp-electric bg-wp-raised shadow-[0_8px_20px_-15px_#0647ed]":"border-wp-line bg-wp-surface/90 hover:border-wp-line hover:bg-wp-raised"}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-wp-line ${selected?"bg-wp-action text-white":"bg-wp-surface text-wp-accent"}`}>{step===0?<Icon name={option.icon}/>:<span className={currency==="GBP"?"text-lg font-bold":"text-xs font-bold"}>{currency==="GBP"?"£":currency}</span>}</span>
                      <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-wp-ink">{step===0?option.value:format(option.value)}</span>{option.description&&<span className="mt-1 block text-xs leading-relaxed text-wp-muted">{option.description}</span>}</span>
                      <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${selected?"border-wp-electric bg-wp-action text-white":"border-wp-line bg-wp-surface"}`}>{selected&&<Icon name="check" className="h-3.5 w-3.5"/>}</span>
                    </button>;
                  })}
                </div>
                <div className="mt-6 flex flex-wrap justify-end gap-2">{step>0&&<button type="button" onClick={()=>goTo(step-1)} className={secondary}>← Back</button>}<button type="button" onClick={()=>goTo(step+1)} className={primary}>Continue <Icon name="arrow" className="h-4 w-4"/></button></div>
              </motion.div>:<motion.form key="details" onSubmit={handleSubmit} initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduceDuration,ease}} className="mt-5">
                <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
                {formState==="error"&&<div role="alert" className="mb-4 rounded-xl border border-red-200 bg-rose-950 p-3 text-sm leading-relaxed text-rose-300">Something went wrong — please try again or email us at <a href="mailto:hello@webpulsestudio.co.uk" className="break-all font-bold underline">hello@webpulsestudio.co.uk</a>.</div>}
                <fieldset disabled={submitting} className="grid min-w-0 gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div><label htmlFor="contact-name" className={labelClass}>Full name *</label><input id="contact-name" type="text" name="name" required maxLength={150} autoComplete="name" value={fields.name} onChange={handleChange} placeholder="Jane Smith" className={inputClass}/></div>
                    <div><label htmlFor="contact-email" className={labelClass}>Email address *</label><input id="contact-email" type="email" name="email" required maxLength={254} autoComplete="email" value={fields.email} onChange={handleChange} placeholder="jane@example.com" className={inputClass}/></div>
                  </div>
                  <div><label htmlFor="contact-phone" className={labelClass}>Phone number</label><input id="contact-phone" type="tel" name="phone" autoComplete="tel" maxLength={254} value={fields.phone} onChange={handleChange} placeholder="07xxx xxxxxx" className={inputClass}/></div>
                  <div><label htmlFor="contact-industry" className={labelClass}>Business type *</label><select id="contact-industry" name="businessType" required value={fields.businessType} onChange={handleChange} className={inputClass+" cursor-pointer"}><option value="" disabled>Select your industry</option>{businessTypes.map(type=><option key={type} value={type}>{type}</option>)}</select></div>
                  <div><p id="contact-plan-label" className={labelClass}>Interested in <span className="font-normal text-wp-muted">(optional)</span></p><div role="group" aria-labelledby="contact-plan-label" className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">{planOptions.map(opt=><button key={opt.value} type="button" aria-pressed={fields.plan===opt.value} onClick={()=>setFields(prev=>({...prev,plan:opt.value}))} className={`relative min-h-[78px] min-w-0 rounded-xl border p-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent ${fields.plan===opt.value?"border-wp-electric bg-wp-raised text-wp-accent":"border-wp-line bg-wp-surface/90 text-wp-muted hover:border-wp-line"}`}><span className="block text-xs font-bold leading-snug sm:text-sm">{opt.label}</span><span className="mt-1 block text-[11px] leading-tight text-wp-muted"><PriceText text={opt.price}/></span>{fields.plan===opt.value&&<span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-wp-action text-white"><Icon name="check" className="h-2.5 w-2.5"/></span>}</button>)}</div></div>
                  <div><label htmlFor="contact-message" className={labelClass}>Tell us about your project *</label><textarea id="contact-message" name="message" required maxLength={5000} rows={4} value={fields.message} onChange={handleChange} placeholder="e.g. I run a plumbing business and need a website to generate more leads..." className={inputClass+" resize-y"}/><p className="mt-1 text-right text-xs tabular-nums text-wp-muted">{fields.message.length}/5000</p></div>
                  <div className="flex flex-wrap items-center gap-2"><button type="button" onClick={()=>goTo(1)} className={secondary}>← Back</button><button type="submit" disabled={submitting} className={primary+" flex-1"}>{submitting?<><span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-wp-line/40 border-t-wp-line motion-safe:animate-spin"/>Sending…</>:<>Get My Free Quote <Icon name="arrow" className="h-4 w-4"/></>}</button></div>
                </fieldset>
                <p aria-live="polite" className="mt-3 text-center text-xs leading-relaxed text-wp-muted">{submitting?"Submitting your project enquiry…":"No spam. No obligation. We typically reply within one working day."}</p>
              </motion.form>}
            </AnimatePresence>
          </div>
          <aside className="min-w-0 lg:sticky lg:top-28" aria-label="Live project brief">
            <div className="rounded-[26px] border border-wp-line bg-wp-raised p-4 sm:rounded-[32px] sm:p-6">
              <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 text-sm font-bold text-wp-accent"><Icon name="file" className="h-5 w-5"/>Your project brief</span><span className="rounded-full bg-wp-surface/80 px-2.5 py-1 text-[10px] font-bold text-wp-accent">{completed?"Submitted":submitting?"Sending":"Draft"}</span></div>
              <div className="mt-4 rounded-2xl border border-wp-line bg-wp-surface/85 p-4 shadow-[0_10px_24px_-18px_#315a90]">
                <p className="text-xs font-medium text-wp-muted">Selected service</p><p className="mt-1 break-words text-lg font-black text-wp-ink">{service}</p>
                <div className="my-3 h-px bg-wp-raised"/><p className="text-xs font-medium text-wp-muted">Estimated budget</p><p className="mt-1 text-lg font-black text-wp-ink">{format(budget)}</p>
                <div className="my-3 h-px bg-wp-raised"/><p className="text-xs font-medium text-wp-muted">Package preference</p><p className="mt-1 break-words text-sm font-bold text-wp-ink">{selectedPlan?`${selectedPlan.label} · ${format(selectedPlan.price)}`:"Not selected"}</p>
                {fields.businessType&&<><div className="my-3 h-px bg-wp-raised"/><p className="text-xs font-medium text-wp-muted">Industry</p><p className="mt-1 break-words text-sm font-bold text-wp-ink">{fields.businessType}</p></>}
              </div>
              <div className="mt-4 space-y-2">{stepNames.map((name,i)=><div key={name} className="flex items-center gap-2 text-xs font-semibold text-wp-accent"><span className={`flex h-5 w-5 items-center justify-center rounded-full border ${i<step||completed?"border-wp-electric bg-wp-action text-white":i===step?"border-wp-electric bg-wp-surface text-wp-accent":"border-wp-line bg-wp-surface/40 text-wp-muted"}`}>{i<step||completed?<Icon name="check" className="h-3 w-3"/>:i+1}</span>{name}<span className="ml-auto font-medium">{i<step||completed?"Complete":i===step?"In progress":"Pending"}</span></div>)}</div>
              <p className="mt-4 text-xs leading-relaxed text-wp-muted">{completed?"Your enquiry has been submitted.":"Your brief updates as you choose. Nothing is sent until you submit your enquiry."}</p>
            </div>
          </aside>
        </div>
      </section>
      <ContactJourney/>
    </div>
    <style>{`
      @keyframes wpContactPulse{0%,100%{opacity:1}50%{opacity:.4}}
      @keyframes wpContactProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
      .wp-contact-pulse{animation:wpContactPulse 1.5s ease-in-out infinite}
      .wp-contact-progress{animation:wpContactProgress 3s linear both}
      @media(prefers-reduced-motion:reduce){.wp-contact-pulse,.wp-contact-progress{animation:none!important}}
    `}</style>
  </section>;
}
