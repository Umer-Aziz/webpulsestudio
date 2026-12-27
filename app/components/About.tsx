"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";
import { MotionLink } from "./MotionLink";

const AUTO_MS = 3000;
const ease = [0.22, 1, 0.36, 1] as const;
const surface = "rounded-[26px] border border-wp-line/90 bg-wp-surface/65 shadow-[0_12px_35px_-24px_#33557b] sm:rounded-[32px]";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_#0647ed30] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wp-accent";

type Glyph = "pin" | "bolt" | "people" | "eye" | "target" | "chat" | "design" | "code" | "rocket" | "grow" | "check" | "layers";
function Icon({ name, className = "h-6 w-6" }: { name: Glyph; className?: string }) {
  const paths: Record<Glyph, string> = {
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    bolt: "m13 2-9 12h7l-1 8 10-12h-8l1-8Z",
    people: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2M20 4a3 3 0 0 1 0 6M22 17v-2a4 4 0 0 0-2-3",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    target: "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 8-8m-4 0h4v4",
    chat: "M3 5h18v12H9l-6 4V5Zm4 5h10M7 13h6",
    design: "m4 20 4-1 12-12-3-3L5 16l-1 4Zm10-13 3 3M4 4h7M4 4v7",
    code: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18",
    rocket: "M12 16 8 12c1-5 5-9 13-9 0 8-4 12-9 13Zm-4-4H4l-2 5 6-1m4 0v4l5-2v-4M5 19l-2 2m13-12h.01",
    grow: "M3 19V5m0 14h18M6 15l5-5 4 3 6-8m-5 0h5v5",
    check: "m5 12 5 5L19 7",
    layers: "m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

function useCycle(count: number, ref: RefObject<HTMLDivElement | null>) {
  const visible = useInView(ref, { amount: "some" });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const running = visible && pageVisible && !paused && !hovered && !focused && !reduced;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [index, count, running]);
  return {
    index, reduced, running, paused, setHovered, setFocused,
    select: (next: number) => setIndex((next + count) % count),
    toggle: () => setPaused(p => !p),
  };
}
type Cycle = ReturnType<typeof useCycle>;

function Controls({ cycle, count, label, dark = false }: { cycle: Cycle; count: number; label: string; dark?: boolean }) {
  const base = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  const neutral = dark ? "bg-white/10 text-white hover:bg-white/20 focus-visible:outline-wp-line" : "bg-wp-surface/85 text-wp-ink hover:bg-wp-surface focus-visible:outline-wp-accent";
  return <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-baseline gap-1 tabular-nums"><span className="text-2xl font-light">{String(cycle.index + 1).padStart(2, "0")}</span><span className={dark ? "text-xs text-slate-400" : "text-xs text-wp-muted"}>/ {String(count).padStart(2, "0")}</span></div>
    <div className="flex gap-2">
      <button type="button" className={base+" "+neutral} aria-label={`Previous ${label}`} onClick={() => cycle.select(cycle.index - 1)}>←</button>
      {!cycle.reduced && <button type="button" className={base+" "+neutral} aria-label={cycle.paused ? `Resume ${label} autoplay` : `Pause ${label} autoplay`} onClick={cycle.toggle}>{cycle.paused ? "▶" : "Ⅱ"}</button>}
      <button type="button" className={base+" bg-wp-action text-white hover:bg-blue-700 focus-visible:outline-blue-400"} aria-label={`Next ${label}`} onClick={() => cycle.select(cycle.index + 1)}>→</button>
    </div>
  </div>;
}

function Progress({ cycle, labels, dark = false }: { cycle: Cycle; labels: string[]; dark?: boolean }) {
  return <div className="flex gap-1.5" aria-label="Select preview">{labels.map((label, i) => <button key={label} type="button" onClick={() => cycle.select(i)} aria-label={`Show ${label}`} aria-current={i === cycle.index ? "step" : undefined} className="group min-h-9 flex-1 rounded-full py-3 focus-visible:outline-2 focus-visible:outline-blue-500"><span className={`relative block h-1.5 overflow-hidden rounded-full ${i === cycle.index ? dark ? "bg-blue-300/35" : "bg-wp-raised" : dark ? "bg-white/15 group-hover:bg-white/30" : "bg-wp-line/75 group-hover:bg-wp-line"}`}>{i === cycle.index && <span key={cycle.running ? `play-${i}` : `hold-${i}`} className={`absolute inset-0 origin-left rounded-full ${dark ? "bg-wp-raised" : "bg-wp-action"} ${cycle.running ? "wp-about-progress" : ""}`}/>}</span></button>)}</div>;
}

const blueprintSteps = [
  { title: "Structure", caption: "A clear foundation for the customer journey." },
  { title: "Visual design", caption: "Typography, imagery and a distinctive identity." },
  { title: "Development", caption: "Responsive layouts built around real devices." },
  { title: "Automation", caption: "Connect enquiries and business workflows." },
  { title: "Ready to launch", caption: "A complete digital experience, built to grow." },
];

function Wireframe() {
  return <div className="h-full overflow-hidden rounded-xl border border-wp-line bg-wp-surface shadow-[0_18px_35px_-12px_#1c4b8a65]">
    <div className="flex h-[15%] items-center gap-1.5 border-b border-wp-line bg-wp-surface/70 px-3"><i className="h-1.5 w-1.5 rounded-full bg-blue-400"/><i className="h-1.5 w-1.5 rounded-full bg-blue-300"/><i className="h-1.5 w-1.5 rounded-full bg-wp-raised"/><span className="mx-auto h-1.5 w-1/3 rounded bg-wp-raised"/></div>
    <div className="grid h-[85%] grid-cols-[1fr_1fr] gap-3 p-3 sm:p-4">
      <div className="flex flex-col justify-center gap-2"><span className="h-2 w-2/5 rounded bg-blue-300"/><span className="h-3 w-full rounded bg-wp-raised"/><span className="h-3 w-4/5 rounded bg-wp-raised"/><span className="h-1.5 w-full rounded bg-wp-raised"/><span className="h-1.5 w-3/4 rounded bg-wp-raised"/><span className="mt-1 h-4 w-3/5 rounded-full bg-[#4e90df]"/></div>
      <div className="relative overflow-hidden rounded-md border border-dashed border-blue-400 bg-wp-raised/70"><span className="absolute left-1/2 top-1/2 h-px w-[145%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-blue-300"/><span className="absolute left-1/2 top-1/2 h-px w-[145%] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-blue-300"/></div>
    </div>
  </div>;
}

function Blueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useCycle(blueprintSteps.length, ref);
  const active = cycle.index;
  const complete = active === 4;
  const duration = cycle.reduced ? 0 : .66;
  const layer = (index: number, x: number, y: number) => ({
    x: complete ? x * .35 : x,
    y: complete ? y * .45 : y,
    opacity: active >= index ? 1 : .13,
    scale: active >= index ? 1 : .94,
  });
  return <div ref={ref} className={`${surface} min-w-0 overflow-hidden p-3 sm:p-5`} aria-label="Animated digital blueprint">
    <div className="flex items-center justify-between gap-2 px-1 pb-3 text-xs font-bold"><span className="text-wp-muted">Digital blueprint</span><span className="flex items-center gap-2 text-wp-accent"><i className={`h-2 w-2 rounded-full bg-blue-600 ${cycle.running ? "wp-about-pulse" : ""}`}/>{complete ? "Assembled" : "Building"}</span></div>
    <div className="relative isolate aspect-[1.15] overflow-hidden rounded-[20px] border border-wp-line/90 bg-wp-raised sm:aspect-[1.26]" onPointerEnter={e => {if (e.pointerType === "mouse") cycle.setHovered(true);}} onPointerLeave={() => cycle.setHovered(false)} aria-hidden="true">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_52%_40%,#f6fbff_0%,#d4e5f8_42%,#88acd9_100%)]"/>
      <div className="absolute inset-0 -z-10 opacity-50" style={{backgroundImage:"linear-gradient(#6c9dd132 1px,transparent 1px),linear-gradient(90deg,#6c9dd132 1px,transparent 1px)",backgroundSize:"22px 22px",maskImage:"radial-gradient(ellipse,#000 22%,transparent 78%)"}}/>
      <div className="absolute bottom-[11%] left-[11%] right-[10%] h-[28%] -rotate-[9deg] skew-x-[-17deg] rounded-[24px] border border-blue-500/35 bg-gradient-to-br from-wp-surface/80 to-[#6c98cf]/30 shadow-[0_24px_35px_-10px_#234b8845]"/>
      <motion.div initial={false} animate={layer(0,-16,34)} transition={{duration,ease}} className="absolute left-[11%] top-[29%] h-[49%] w-[73%]"><div className="h-full -rotate-[9deg] skew-y-[5deg]"><Wireframe/></div></motion.div>
      <motion.div initial={false} animate={layer(1,4,-18)} transition={{duration,ease}} className="absolute left-[16%] top-[25%] h-[49%] w-[73%]">
        <div className="h-full overflow-hidden rounded-xl border-[3px] border-wp-line bg-wp-surface shadow-[0_22px_40px_-7px_#1a396c80] -rotate-[9deg] skew-y-[5deg]">
          <div className="flex h-[13%] items-center gap-1.5 bg-wp-surface px-2"><i className="h-1.5 w-1.5 rounded-full bg-blue-300"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="mx-auto h-1.5 w-1/3 rounded bg-wp-surface"/></div>
          <div className="relative h-[87%] overflow-hidden"><Image src="/portfolio/advisory.webp" alt="Sterling Advisory fictional consultancy website concept on desktop" fill unoptimized sizes="(max-width: 640px) 270px, 510px" className="object-cover object-top"/></div>
        </div>
      </motion.div>
      <motion.div initial={false} animate={layer(2,8,5)} transition={{duration,ease}} className="absolute bottom-[12%] right-[7%] h-[46%] w-[23%]">
        <div className="h-full rotate-6 overflow-hidden rounded-[13px] border-[4px] border-[#14233b] bg-wp-surface shadow-[0_10px_24px_#172d5550] sm:rounded-[20px]">
          <div className="mx-auto my-1 h-1 w-1/3 rounded-full bg-wp-line"/><div className="relative h-[72%] overflow-hidden rounded-sm"><Image src="/portfolio/advisory.webp" alt="Sterling Advisory website concept on a mobile device" fill unoptimized sizes="120px" className="object-cover object-left"/></div><div className="mx-1 mt-2 h-1 w-3/4 rounded bg-blue-300"/><div className="mx-1 mt-1 h-1 w-1/2 rounded bg-wp-surface"/>
        </div>
      </motion.div>
      <motion.div initial={false} animate={layer(3,-7,-7)} transition={{duration,ease}} className="absolute left-[5%] top-[9%] w-[43%] rounded-xl border border-wp-line/90 bg-wp-surface/95 p-2 shadow-[0_12px_30px_#315a9750] sm:p-3">
        <div className="flex items-center gap-2 text-[10px] font-bold text-wp-accent sm:text-xs"><Icon name="bolt" className="h-4 w-4"/><span>Lead workflow</span></div><div className="mt-2 flex items-center justify-between gap-1"><span className="rounded bg-wp-raised p-1 text-wp-accent"><Icon name="chat" className="h-4 w-4"/></span><span className={`h-px flex-1 bg-blue-400 ${cycle.running && active >= 3 ? "wp-about-signal" : ""}`}/><span className="rounded bg-wp-raised p-1 text-wp-accent"><Icon name="bolt" className="h-4 w-4"/></span><span className="h-px flex-1 bg-blue-400"/><span className="rounded bg-emerald-950 p-1 text-emerald-300"><Icon name="check" className="h-4 w-4"/></span></div>
      </motion.div>
      <motion.div initial={false} animate={{opacity:complete?1:0,scale:complete?1:.9}} transition={{duration,ease}} className="absolute right-[5%] top-[6%] flex items-center gap-1.5 rounded-full border border-wp-line bg-wp-surface px-2 py-1.5 text-[10px] font-bold text-emerald-300 shadow-md sm:px-3 sm:text-xs"><Icon name="check" className="h-3.5 w-3.5"/>Ready to launch</motion.div>
      <div className="absolute bottom-2 left-3 text-[9px] font-medium text-wp-accent sm:bottom-3 sm:text-xs">Illustrative design concept</div>
    </div>
    <div className="grid min-h-[78px] items-center px-1 pt-3 sm:min-h-[85px]" aria-live={cycle.running ? "off" : "polite"}>{blueprintSteps.map((step,i)=><motion.div key={step.title} initial={false} animate={{opacity:i===active?1:0,y:cycle.reduced?0:i===active?0:5}} transition={{duration:cycle.reduced?0:.3}} aria-hidden={i!==active} className="col-start-1 row-start-1"><p role="heading" aria-level={2} className="text-lg font-black tracking-tight sm:text-xl">{step.title}</p><p className="mt-1 text-xs leading-relaxed text-wp-muted sm:text-sm">{step.caption}</p></motion.div>)}</div>
    <Progress cycle={cycle} labels={blueprintSteps.map(s=>s.title)}/>
    <Controls cycle={cycle} count={blueprintSteps.length} label="blueprint"/>
  </div>;
}

const locations = [
  { name:"Leeds", x:51, y:47, href:"/web-design-leeds", title:"Our Leeds base", text:"A Yorkshire studio, partnering with businesses worldwide." },
  { name:"Bradford", x:21, y:46, href:"/web-design-bradford", title:"Supporting Bradford", text:"Modern web design for growing local businesses." },
  { name:"York", x:77, y:21, href:"/web-design-york", title:"Supporting York", text:"Digital experiences shaped around your customers." },
  { name:"Sheffield", x:54, y:79, href:"/web-design-sheffield", title:"Supporting Sheffield", text:"Websites and practical digital solutions for local teams." },
];

function Yorkshire() {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useCycle(locations.length, ref);
  const current = locations[cycle.index];
  const hub = locations[0];
  return <div ref={ref} className="min-w-0 rounded-[26px] border border-wp-line/90 bg-wp-raised p-4 sm:rounded-[32px] sm:p-6">
    <div className="flex items-center gap-2 text-wp-accent"><Icon name="pin" className="h-5 w-5"/><h2 className="text-lg font-black">Rooted in Yorkshire.</h2></div>
    <div className="relative isolate mt-4 aspect-[1.55] overflow-hidden rounded-2xl border border-wp-line/80 bg-wp-raised" onPointerEnter={e=>{if(e.pointerType==="mouse")cycle.setHovered(true);}} onPointerLeave={()=>cycle.setHovered(false)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-65" style={{backgroundImage:"repeating-linear-gradient(31deg,transparent 0 27px,#8dadcf55 28px 29px,transparent 30px 48px),repeating-linear-gradient(118deg,transparent 0 42px,#8dadcf55 43px 44px,transparent 45px 65px)",maskImage:"linear-gradient(120deg,#000,transparent 95%)"}}/>
      <div aria-hidden="true" className="absolute -left-[10%] top-[12%] h-[46%] w-[68%] -rotate-12 rounded-[46%] border-[3px] border-wp-line/90 bg-wp-raised/55"/><div aria-hidden="true" className="absolute -right-[8%] bottom-[4%] h-[37%] w-[58%] rotate-12 rounded-[42%] border-[3px] border-wp-line/90 bg-wp-raised/70"/>
      {locations.slice(1).map(city=>{const dx=city.x-hub.x,dy=city.y-hub.y;const selected=city.name===current.name;return <div key={city.name} className="absolute inset-0" aria-hidden="true"><div className={`absolute h-[2px] origin-left rounded-full transition-colors duration-300 ${selected||cycle.index===0?"bg-wp-action":"bg-wp-raised/70"}`} style={{left:hub.x+"%",top:hub.y+"%",width:Math.hypot(dx,dy/1.55)+"%",transform:`rotate(${Math.atan2(dy/1.55,dx)*180/Math.PI}deg)`}}/><div className="absolute h-[2px] origin-left" style={{left:hub.x+"%",top:hub.y+"%",width:Math.hypot(dx,dy/1.55)+"%",transform:`rotate(${Math.atan2(dy/1.55,dx)*180/Math.PI}deg)`}}><div className="relative h-full w-full"><motion.div initial={false} animate={cycle.running&&(selected||cycle.index===0)?{x:["0%","100%"],opacity:[0,1,1,0]}:{x:"0%",opacity:0}} transition={cycle.running&&(selected||cycle.index===0)?{duration:2,repeat:Infinity,ease:"linear"}:{duration:0}} className="absolute inset-0"><i className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600 shadow-[0_0_9px_#2563eb]"/></motion.div></div></div></div>})}
      {locations.map((city,i)=><button key={city.name} type="button" aria-pressed={i===cycle.index} onClick={()=>cycle.select(i)} onFocus={()=>cycle.setFocused(true)} onBlur={()=>cycle.setFocused(false)} style={{left:city.x+"%",top:city.y+"%"}} className="absolute z-10 flex min-h-11 -translate-x-1/2 -translate-y-[11px] flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-lg px-1 text-[10px] font-bold focus-visible:outline-2 focus-visible:outline-wp-accent sm:text-xs"><span className={`h-3.5 w-3.5 rounded-full border-2 border-wp-line shadow-[0_2px_9px_#1d4ed86b] transition-colors ${i===cycle.index?"bg-wp-action ring-4 ring-blue-500/25":"bg-wp-raised"} ${i===cycle.index&&cycle.running?"wp-about-pulse":""}`}/><span className={`rounded-full px-2 py-0.5 shadow-sm transition-colors ${i===cycle.index?"bg-wp-action text-white":"bg-wp-surface/90 text-wp-accent"}`}>{city.name}</span></button>)}
      <span className="absolute bottom-1.5 left-2 text-[9px] font-medium text-wp-muted">Illustrative service-area map · not to scale</span>
    </div>
    <div className="mt-3 grid min-h-[78px]" aria-live={cycle.running?"off":"polite"}>{locations.map((city,i)=><motion.div key={city.name} initial={false} animate={{opacity:cycle.index===i?1:0}} transition={{duration:cycle.reduced?0:.3}} aria-hidden={cycle.index!==i} className="col-start-1 row-start-1"><p role="heading" aria-level={3} className="text-base font-bold">{city.title}</p><p className="mt-1 text-xs leading-relaxed text-wp-muted sm:text-sm">{city.text}</p></motion.div>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-2"><MotionLink href={current.href} onFocus={()=>cycle.setFocused(true)} onBlur={()=>cycle.setFocused(false)} onPointerEnter={e=>{if(e.pointerType==="mouse")cycle.setHovered(true);}} onPointerLeave={()=>cycle.setHovered(false)} className="rounded-sm text-xs font-bold text-wp-accent underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-wp-accent">Explore web design in {current.name} →</MotionLink>{!cycle.reduced&&<button type="button" onClick={cycle.toggle} aria-label={cycle.paused?"Resume location autoplay":"Pause location autoplay"} className="flex h-11 w-11 items-center justify-center rounded-full bg-wp-surface/80 font-bold text-wp-accent focus-visible:outline-2 focus-visible:outline-wp-accent">{cycle.paused?"▶":"Ⅱ"}</button>}</div>
  </div>;
}

const values: {icon:Glyph;title:string;caption:string;detail:string;tags:string[]}[] = [
  {icon:"pin",title:"Global reach.",caption:"Leeds, Yorkshire",detail:"A UK-based team you can reach directly, wherever your business operates.",tags:["Yorkshire roots","Worldwide reach"]},
  {icon:"bolt",title:"Strong work, delivered promptly.",caption:"2–4 weeks typical delivery",detail:"A streamlined build process that gets you live quickly without compromising quality.",tags:["Clear milestones","Efficient delivery"]},
  {icon:"people",title:"Direct collaboration.",caption:"Personal service",detail:"Work directly with the specialist building your website, from first conversation to launch.",tags:["Direct access","No handoffs"]},
  {icon:"eye",title:"A transparent process.",caption:"Clarity at every step",detail:"You know what we are building, when it will be delivered and how each decision supports your growth.",tags:["Clear communication","Practical decisions"]},
  {icon:"target",title:"Built around outcomes.",caption:"Results focused",detail:"Stronger first impressions, better search visibility and qualified enquiries shape our approach.",tags:["Search visibility","Customer journeys"]},
];
function Values() {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useCycle(values.length, ref);
  return <div ref={ref} className={`${surface} mt-5 grid gap-3 p-4 sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:gap-6`}>
    <div><h2 className="text-2xl font-black tracking-[-.035em] sm:text-3xl">What makes us <span className="text-wp-accent">different.</span></h2><p className="mt-2 text-sm text-wp-muted">Straightforward collaboration. Thoughtful design. Practical outcomes.</p><div className="mt-5 grid gap-2">{values.map((v,i)=><button type="button" key={v.title} aria-pressed={cycle.index===i} onClick={()=>cycle.select(i)} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-wp-accent ${cycle.index===i?"border-wp-electric bg-wp-action text-white shadow-md":"border-wp-line bg-wp-surface/85 text-wp-muted hover:bg-wp-raised"}`}><Icon name={v.icon} className="h-5 w-5 shrink-0"/><span className="flex-1">{v.caption}</span><span aria-hidden="true">{cycle.index===i?"●":"→"}</span></button>)}</div></div>
    <div className="min-w-0 rounded-[22px] border border-wp-line/90 bg-gradient-to-br from-wp-raised to-wp-raised p-4 sm:p-6">
      <div onPointerEnter={e=>{if(e.pointerType==="mouse")cycle.setHovered(true);}} onPointerLeave={()=>cycle.setHovered(false)} className="grid min-h-[240px] content-center sm:min-h-[280px]" aria-live={cycle.running?"off":"polite"}>{values.map((v,i)=><motion.div key={v.title} initial={false} animate={{opacity:cycle.index===i?1:0,y:cycle.reduced?0:cycle.index===i?0:7}} transition={{duration:cycle.reduced?0:.38,ease}} aria-hidden={cycle.index!==i} className="col-start-1 row-start-1 flex flex-col justify-center"><div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-wp-line/90 bg-wp-surface/70 text-wp-accent shadow-lg sm:h-16 sm:w-16"><Icon name={v.icon} className="h-8 w-8"/></div><p role="heading" aria-level={3} className="text-2xl font-black leading-tight tracking-[-.035em] sm:text-4xl">{v.title}</p><p className="mt-3 text-sm leading-relaxed text-wp-muted sm:text-base">{v.detail}</p><div className="mt-4 flex flex-wrap gap-1.5">{v.tags.map(t=><span key={t} className="rounded-full border border-wp-line/80 bg-wp-surface/55 px-3 py-1 text-xs font-semibold text-wp-accent">{t}</span>)}</div></motion.div>)}</div>
      <div className="mt-3 border-t border-[#7299c5]/35 pt-3"><Progress cycle={cycle} labels={values.map(v=>v.caption)}/><Controls cycle={cycle} count={values.length} label="studio values"/></div>
    </div>
  </div>;
}

const journey: {icon:Glyph;name:string;description:string;deliverable:string}[] = [
  {icon:"chat",name:"Discover",description:"Understand your business, customers and goals.",deliverable:"Project direction"},
  {icon:"design",name:"Design",description:"Shape a distinctive visual identity and clear customer journeys.",deliverable:"Design concept"},
  {icon:"code",name:"Build",description:"Develop a responsive website and connect the tools you need.",deliverable:"Working experience"},
  {icon:"rocket",name:"Launch",description:"Review, test and prepare your website to go live.",deliverable:"Launch-ready website"},
  {icon:"grow",name:"Grow",description:"Support and improve your digital presence over time.",deliverable:"Next-step plan"},
];

function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const cycle = useCycle(journey.length, ref);
  return <section data-nav-theme="dark" aria-labelledby="about-journey" className="mt-5 rounded-[26px] bg-wp-page p-4 text-white sm:rounded-[32px] sm:p-8">
    <div ref={ref}>
      <header className="flex flex-wrap items-end justify-between gap-4"><div><h2 id="about-journey" className="text-3xl font-black tracking-[-.035em] sm:text-4xl">From conversation <span className="text-[#8fc3ff]">to creation.</span></h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">See how we take your project from the initial conversation to launch and ongoing growth.</p></div><span className="flex items-center gap-2 text-xs font-semibold text-blue-200"><i className={`h-2 w-2 rounded-full bg-wp-raised ${cycle.running?"wp-about-pulse":""}`}/>Project journey</span></header>
      <div className="mt-7 grid gap-4 lg:grid-cols-[1.25fr_.75fr] lg:items-stretch">
        <div className="relative grid gap-2 sm:grid-cols-5 sm:gap-3" aria-label="Project stages">
          <div aria-hidden="true" className="absolute bottom-8 left-[25px] top-8 w-0.5 bg-[#415b7b] sm:bottom-auto sm:left-[10%] sm:right-[10%] sm:top-[30px] sm:h-0.5 sm:w-auto"><motion.div initial={false} animate={{scaleY:cycle.index/4,scaleX:cycle.index/4}} transition={{duration:cycle.reduced?0:.55,ease}} className="absolute inset-0 origin-top-left bg-wp-raised sm:hidden"/><motion.div initial={false} animate={{scaleX:cycle.index/4}} transition={{duration:cycle.reduced?0:.55,ease}} className="absolute inset-0 hidden origin-left bg-wp-raised sm:block"/></div>
          {journey.map((stage,i)=><button key={stage.name} type="button" aria-current={i===cycle.index?"step":undefined} onClick={()=>cycle.select(i)} className="relative z-10 flex min-h-[54px] items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-wp-line sm:flex-col sm:gap-2 sm:text-center"><span className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 ${i===cycle.index?"border-wp-line bg-wp-action text-white shadow-[0_0_20px_#4786f55e]":i<cycle.index?"border-[#5379aa] bg-[#25466b] text-blue-200":"border-[#34465e] bg-[#192536] text-slate-300"}`}><Icon name={stage.icon}/></span><span className="text-sm font-bold">{stage.name}</span></button>)}
        </div>
        <div className="min-w-0 rounded-2xl border border-white/15 bg-[#17253a] p-4 sm:p-5">
          <div onPointerEnter={e=>{if(e.pointerType==="mouse")cycle.setHovered(true);}} onPointerLeave={()=>cycle.setHovered(false)} className="grid min-h-[122px]" aria-live={cycle.running?"off":"polite"}>{journey.map((stage,i)=><motion.div key={stage.name} initial={false} animate={{opacity:cycle.index===i?1:0,y:cycle.reduced?0:cycle.index===i?0:5}} transition={{duration:cycle.reduced?0:.35,ease}} aria-hidden={cycle.index!==i} className="col-start-1 row-start-1"><p role="heading" aria-level={3} className="text-2xl font-bold">{stage.name}</p><p className="mt-2 text-sm leading-relaxed text-slate-300">{stage.description}</p><div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-200"><Icon name="check" className="h-4 w-4"/>{stage.deliverable}</div></motion.div>)}</div>
          <Progress cycle={cycle} labels={journey.map(s=>s.name)} dark/><Controls cycle={cycle} count={journey.length} label="journey" dark/>
        </div>
      </div>
    </div>
  </section>;
}

const stats = [{value:"2–4",suffix:" weeks",label:"Typical delivery"},{value:"Direct",label:"Specialist collaboration"},{value:"Leeds",label:"Yorkshire-based studio"},{value:"Founding",label:"First clients open now"}];

export default function About() {
  const reduced=useReducedMotion();
  return <section id="about" data-nav-theme="dark" data-static-headings="true" className="relative overflow-clip bg-wp-page px-3 pb-16 pt-24 text-wp-ink sm:px-6 lg:pt-28">
    <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised"><div className="absolute -right-[12%] top-12 h-[430px] w-[65%] -rotate-12 rounded-[46px] border border-wp-line/60 bg-gradient-to-br from-wp-surface/55 to-wp-raised/20 shadow-[0_30px_70px_#3469b820]"/><div className="absolute -left-32 top-[45%] h-[300px] w-[55%] rotate-12 rounded-[50px] border border-wp-line/40 bg-white/20"/></div>
      <div className="grid items-center gap-6 lg:grid-cols-[.94fr_1.06fr] lg:gap-10">
        <header className="min-w-0"><span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em]">WebPulse Studio / About us</span><h1 className="mt-5 text-3xl font-black leading-[1.08] tracking-[-.04em] sm:text-5xl xl:text-6xl">Built in Leeds.<span className="mt-1 block text-wp-accent">Building for businesses worldwide.</span></h1><p className="mt-5 max-w-xl text-sm leading-relaxed text-wp-muted sm:text-lg">We combine strategy, design and development to build websites that help businesses look credible, rank better and convert more enquiries.</p><div className="mt-5 flex flex-wrap gap-2">{["UK-based team","Transparent process","Results focused"].map(t=><span key={t} className="rounded-full border border-wp-line bg-wp-surface/60 px-3 py-1.5 text-xs font-semibold text-wp-muted">{t}</span>)}</div><div className="mt-6 flex flex-wrap gap-2"><MotionLink href="/contact" whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.97}} className={primary}>Let&apos;s talk <span aria-hidden="true">→</span></MotionLink><MotionLink href="/portfolio" className="inline-flex min-h-11 items-center rounded-full border border-wp-line bg-wp-surface/80 px-5 py-3 text-sm font-bold text-wp-accent hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-wp-accent">Explore our work</MotionLink></div></header>
        <Blueprint/>
      </div>
      <section aria-labelledby="about-story" className="mt-5 grid gap-4 sm:mt-7 lg:grid-cols-[1.1fr_.9fr]">
        <div className={`${surface} flex min-w-0 flex-col justify-between p-5 sm:p-8`}><div><h2 id="about-story" className="text-3xl font-black tracking-[-.035em] sm:text-4xl">Independent studio.<span className="block text-wp-accent">Ambitious ideas.</span></h2><p className="mt-4 max-w-2xl text-sm leading-relaxed text-wp-muted sm:text-base">WebPulse Studio, a trading name of Aurapulse Ltd, builds bespoke websites, AI agents and business automation for businesses in Yorkshire and worldwide. We focus on better search visibility, qualified enquiries and smarter operations.</p><p className="mt-3 max-w-2xl text-sm leading-relaxed text-wp-muted sm:text-base">Our process is direct and transparent. You always know what we are building, when it will be delivered, and how each decision supports your growth.</p></div><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-wp-line bg-wp-raised p-4"><Icon name="people" className="mb-3 h-7 w-7 text-wp-accent"/><h3 className="font-bold">Direct access</h3><p className="mt-1 text-xs leading-relaxed text-wp-muted">No outsourcing or faceless handoffs.</p></div><div className="rounded-2xl bg-[#142238] p-4 text-white"><Icon name="bolt" className="mb-3 h-7 w-7 text-blue-200"/><h3 className="font-bold">2–4 weeks</h3><p className="mt-1 text-xs leading-relaxed text-slate-300">Typical website delivery.</p></div></div></div>
        <Yorkshire/>
      </section>
      <Values/>
      <Journey/>
      <div className={`${surface} mt-5 p-4 sm:p-6`}><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map((stat,i)=><motion.div key={stat.label} initial={reduced?false:{opacity:.7,y:7}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:reduced?0:.45,delay:reduced?0:i*.07,ease}} className="min-w-0 rounded-xl border border-wp-line/80 bg-wp-surface/50 p-3 sm:p-5"><p className="text-xl font-black tracking-tight text-wp-accent sm:text-3xl">{stat.value}<span className="text-base sm:text-xl">{stat.suffix}</span></p><p className="mt-1 text-xs leading-relaxed text-wp-muted">{stat.label}</p></motion.div>)}</div></div>
      <div className={`${surface} mt-5 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7`}><div><h2 className="text-2xl font-black tracking-tight">Let&apos;s build something that lasts.</h2><p className="mt-2 text-sm text-wp-muted">Welcoming new clients worldwide. Tell us what you&apos;re working towards.</p></div><MotionLink href="/contact" whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.97}} className={primary+" shrink-0"}>Start a conversation →</MotionLink></div>
    </div>
    <style>{`
      @keyframes wpAboutPulse{0%,100%{opacity:1}50%{opacity:.42}}
      @keyframes wpAboutProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
      @keyframes wpAboutSignal{0%,100%{opacity:.45}50%{opacity:1}}
      .wp-about-pulse{animation:wpAboutPulse 1.8s ease-in-out infinite}
      .wp-about-progress{animation:wpAboutProgress 3s linear both}
      .wp-about-signal{animation:wpAboutSignal 1.3s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){.wp-about-pulse,.wp-about-progress,.wp-about-signal{animation:none!important}}
    `}</style>
  </section>;
}
