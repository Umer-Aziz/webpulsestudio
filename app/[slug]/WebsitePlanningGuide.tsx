"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { siteUrl } from "../lib/navigation";
import type { Feature } from "./showcase";
import s from "./blog.module.css";

const STORAGE_KEY = "webpulse-planner-v1";
const validDone = (value: unknown, count: number): number[] => Array.isArray(value) ? [...new Set(value.filter((item): item is number => Number.isInteger(item) && item >= 0 && item < count))] : [];
function Icon({ name, className }: { name: "arrow" | "left" | "right" | "pause" | "play" | "search" | "check" | "chevron" | "copy" | "print" | "close"; className?: string }) {
  const paths = { arrow: "M5 19 19 5M7 5h12v12", left: "M20 12H4m7-7-7 7 7 7", right: "M4 12h16m-7-7 7 7-7 7", pause: "M9 5v14M15 5v14", play: "m8 5 12 7-12 7Z", search: "M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z", check: "m5 12 4 4L19 6", chevron: "m6 9 6 6 6-6", copy: "M8 8h13v13H8V8Zm8-3V3H3v13h2", print: "M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm10-3h2", close: "m6 6 12 12M18 6 6 18" };
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

function Planner({ feature, title }: { feature: Feature; title: string }) {
  const [done, setDone] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number[]>([0]);
  const [status, setStatus] = useState<"idle"|"copied"|"select">("idle");
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);
  const count = feature.notes.length;
  useEffect(()=>{try{const raw=window.localStorage.getItem(STORAGE_KEY);if(raw){setDone(validDone(JSON.parse(raw),count));setSaved(true);}}catch{/* Private browsing or corrupt storage must not disable the checklist. */}},[count]);
  const text = [title, ...feature.notes.map(([name,tip],i)=>(done.includes(i)?"[x] ":"[ ] ")+name+"\n"+tip),siteUrl+"/website-planning-guide"].join("\n\n");
  function update(next: number[]) { setDone(next); setStatus("idle"); if(next.length===count&&done.length!==count)setBurst(n=>n+1); try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));setSaved(true);}catch{setSaved(false);} }
  async function copy(){try{await navigator.clipboard.writeText(text);setStatus("copied");}catch{setStatus("select");}}
  return <section id="checklist" data-blog-planner className={s.planner} data-nav-theme="dark">
    <div className={s.plannerIntro}><span className={s.eyebrow}>Website planning guide</span><h1 className="mt-2 mb-3 text-[clamp(1.9rem,3.5vw,3rem)]">{feature.heading}</h1><p>{feature.lead}</p><p>{feature.intro}</p><Link className={s.textLink} href="/contact">Discuss your project <Icon name="arrow"/></Link></div>
    <div className={s.plannerPanel}><div className={s.plannerTop}><div><h3>Build your project brief</h3><span aria-live="polite">{done.length} of {count} decisions completed</span></div><strong>{Math.round(done.length/count*100)}%</strong></div>
      <div className={s.plannerTrack} role="progressbar" aria-label="Planning progress" aria-valuenow={Math.round(done.length/count*100)} aria-valuemin={0} aria-valuemax={100}><i style={{width:`${done.length/count*100}%`}}/></div>
      {burst>0&&done.length===count&&<div key={burst} aria-hidden="true" className={s.confetti}>{Array.from({length:14},(_,i)=><i key={i} style={{"--x":`${(i-6.5)*23}px`,"--y":`${-20-(i%4)*19}px`,"--r":`${i*41}deg`,"--delay":`${(i%3)*40}ms`} as CSSProperties}/>)}</div>}
      <div className={s.taskList}>{feature.notes.map(([name,tip],i)=>{const isDone=done.includes(i),open=expanded.includes(i);return <div key={name} className={s.task} data-done={isDone}><div className={s.taskRow}><label><input type="checkbox" checked={isDone} onChange={e=>update(e.target.checked?[...done,i]:done.filter(n=>n!==i))}/><span>{name}</span></label><button type="button" aria-label={`${open?"Hide":"Show"} guidance for ${name}`} aria-expanded={open} aria-controls={`planner-tip-${i}`} onClick={()=>setExpanded(v=>v.includes(i)?v.filter(n=>n!==i):[...v,i])}><Icon name="chevron"/></button></div><p className={s.tip} id={`planner-tip-${i}`} hidden={!open}>{tip}</p></div>;})}</div>
      <div className={s.plannerActions}><button type="button" className={s.primary} onClick={copy}><Icon name={status==="copied"?"check":"copy"}/>{status==="copied"?"Copied":"Copy checklist"}</button><button type="button" className={s.secondary} onClick={()=>window.print()}><Icon name="print"/>Print brief</button><button type="button" className={s.reset} onClick={()=>update([])} disabled={!done.length}>Reset</button></div>
      <p className={s.status} role="status">{done.length===count?"Your brief is ready to share.":saved?"Progress saved on this device.":"Tick each decision as you complete it."}</p>
      {status==="select"&&<label className={s.fallback}>Select the text below to copy your brief.<textarea value={text} readOnly rows={5} onFocus={e=>e.currentTarget.select()}/></label>}
    </div>
  </section>;
}

export default function WebsitePlanningGuide({feature,title}:{feature:Feature;title:string}) {
  return <main data-planning-guide data-static-headings="true" data-nav-theme="dark" className={s.hub}><div className={s.wrap}>
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-wp-muted"><Link href="/blog" className={s.textLink}>← Insights</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
    <Planner feature={feature} title={title}/>
  </div><style>{`@media print{
    body:has([data-planning-guide])> :not([data-planning-guide]):not(:has([data-planning-guide])){display:none!important}
    [data-planning-guide]{padding:0!important;background:white!important;color:#111!important;--muted:#333;--ink:#111}
    [data-planning-guide]>div> :not([data-blog-planner]){display:none!important}
    [data-blog-planner]{display:block!important;background:white!important;color:#111!important;border:0!important;padding:0!important;box-shadow:none!important}
    [data-blog-planner] *{background:transparent!important;color:#111!important;box-shadow:none!important}
    [data-blog-planner] button,[data-blog-planner] a{display:none!important}
    [data-blog-planner] p[hidden]{display:block!important}
  }`}</style></main>;
}
