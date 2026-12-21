"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type TouchEvent } from "react";
import { siteUrl } from "../lib/navigation";
import type { Feature, Project } from "./showcase";
import ProjectGallery from "./ProjectGallery";
import LivingJournal from "./LivingJournal";
import legacy from "./destination.module.css";
import s from "./blog.module.css";

export type Resource = { id: string; title: string; description: string; category: string; href: string; image?: Project; featured?: boolean; kind: "Guide" | "Service overview" };
const ROTATION_MS = 3000;
const STORAGE_KEY = "webpulse-planner-v1";
const nextIndex = (current: number, delta: number, count: number) => (current + delta + count) % count;
const validDone = (value: unknown, count: number): number[] => Array.isArray(value) ? [...new Set(value.filter((item): item is number => Number.isInteger(item) && item >= 0 && item < count))] : [];
const matchesResource = (resource: Resource, query: string, category: string) => (category === "All" || resource.category === category) && `${resource.title} ${resource.description} ${resource.category} ${resource.kind}`.toLowerCase().includes(query.trim().toLowerCase());

function Icon({ name, className }: { name: "arrow" | "left" | "right" | "pause" | "play" | "search" | "check" | "chevron" | "copy" | "print" | "close"; className?: string }) {
  const paths = { arrow: "M5 19 19 5M7 5h12v12", left: "M20 12H4m7-7-7 7 7 7", right: "M4 12h16m-7-7 7 7-7 7", pause: "M9 5v14M15 5v14", play: "m8 5 12 7-12 7Z", search: "M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z", check: "m5 12 4 4L19 6", chevron: "m6 9 6 6 6-6", copy: "M8 8h13v13H8V8Zm8-3V3H3v13h2", print: "M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm10-3h2", close: "m6 6 12 12M18 6 6 18" };
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

// A decorative original CSS illustration, not a second functional planner.
function KnowledgeArt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) node.dataset.playing = entry.isIntersecting ? "true" : "false"; }, {rootMargin:"32px"});
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={s.knowledge} aria-hidden="true">
    <div className={s.knowledgeLine}/><div className={s.knowledgePacket}/><div className={s.knowledgePacket}/>
    <div className={s.knowledgeIdeas}><span/><i/><i/><i/></div>
    <div className={s.knowledgeBack}/>
    <div className={s.knowledgeSheet}><div className={s.knowledgeHeader}><span/><span/><span/></div><div className={s.knowledgePreview}><b/><i/><i/></div><div className={s.knowledgeRows}><i/><i/><i/></div></div>
    <div className={s.knowledgeCheck}><Icon name="check"/><i/><i/></div>
  </div>;
}

function Featured({ resources }: { resources: Resource[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const count = resources.length;
  const playing = allowed && visible && !paused && !keyboardFocus && count > 1;
  const step = (by: number) => setIndex(i => nextIndex(i, by, count));
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setAllowed(motion.matches && !document.hidden);
    sync(); motion.addEventListener("change", sync); document.addEventListener("visibilitychange", sync);
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: .12 }) : null;
    if (root.current && observer) observer.observe(root.current); else setVisible(true);
    return () => { observer?.disconnect(); motion.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex(i => nextIndex(i, 1, count)), ROTATION_MS);
    return () => clearTimeout(timer);
  }, [playing, index, count]);
  function keyNav(event: KeyboardEvent<HTMLDivElement>) { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); step(event.key === "ArrowRight" ? 1 : -1); } }
  function touchEnd(event: TouchEvent<HTMLDivElement>) { const start = touch.current; touch.current = null; if (!start) return; const point = event.changedTouches[0]; if (!point) return; const dx = point.clientX-start.x, dy=point.clientY-start.y; if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) step(dx<0?1:-1); }
  if (!count) return null;
  return <div ref={root} className={s.showcase} role="region" aria-roledescription="carousel" aria-label="Featured guides" onKeyDown={keyNav}>
    <div className={s.showcaseHeader}><h2>Featured guides</h2><span className={s.live}><i data-playing={playing} />{playing?"Auto showcase":paused?"Paused":"Featured collection"}</span></div>
    <div className={s.slides} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setKeyboardFocus(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setKeyboardFocus(false);}} onTouchStart={e=>{const p=e.touches[0]; touch.current=p?{x:p.clientX,y:p.clientY}:null;}} onTouchEnd={touchEnd} onTouchCancel={()=>{touch.current=null;}}>
      {resources.map((item,i)=><div key={item.id} className={s.slide} data-active={index===i} inert={index!==i} aria-hidden={index!==i} role="group" aria-roledescription="slide" aria-label={`${i+1} of ${count}`}>
        <div className={s.featureImage}>{item.image&&<Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 720px) 92vw, 55vw" loading={i===0?"eager":"lazy"} className={s.featurePicture}/>}</div>
        <div className={s.featureCopy}><span>{item.category} · {item.kind}</span><h3>{item.title}</h3><p>{item.description}</p><Link href={item.href} prefetch={false} className={s.featureLink}>{item.id==="blog"?"Use the planning guide":"Explore the guide"}<Icon name="arrow"/></Link></div>
      </div>)}
    </div>
    <div className={s.showcaseFooter}><div className={s.segments} aria-label="Choose a featured guide">{resources.map((item,i)=><button key={item.id} type="button" aria-label={`Show ${item.title}`} aria-current={index===i?"true":undefined} onClick={()=>setIndex(i)} className={s.segment} data-active={index===i}><i key={index===i?`${i}-active`:`${i}-idle`} data-playing={index===i&&playing}/></button>)}</div><div className={s.controls}><span className={s.count} aria-live={playing?"off":"polite"}>{String(index+1).padStart(2,"0")}<small> / {String(count).padStart(2,"0")}</small></span><button type="button" aria-label="Previous guide" onClick={()=>step(-1)}><Icon name="left"/></button><button type="button" aria-label={paused?"Play featured guides":"Pause featured guides"} aria-pressed={paused} onClick={()=>setPaused(!paused)}><Icon name={paused?"play":"pause"}/></button><button type="button" aria-label="Next guide" onClick={()=>step(1)} className={s.next}><Icon name="right"/></button></div></div>
  </div>;
}

function Planner({ feature, title }: { feature: Feature; title: string }) {
  const [done, setDone] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number[]>([0]);
  const [status, setStatus] = useState<"idle"|"copied"|"select">("idle");
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);
  const count = feature.notes.length;
  useEffect(()=>{try{const raw=window.localStorage.getItem(STORAGE_KEY);if(raw){setDone(validDone(JSON.parse(raw),count));setSaved(true);}}catch{/* Private browsing or corrupt storage must not disable the checklist. */}},[count]);
  const text = [title, ...feature.notes.map(([name,tip],i)=>(done.includes(i)?"[x] ":"[ ] ")+name+"\n"+tip),siteUrl+"/blog"].join("\n\n");
  function update(next: number[]) { setDone(next); setStatus("idle"); if(next.length===count&&done.length!==count)setBurst(n=>n+1); try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));setSaved(true);}catch{setSaved(false);} }
  async function copy(){try{await navigator.clipboard.writeText(text);setStatus("copied");}catch{setStatus("select");}}
  return <section id="checklist" data-blog-planner className={s.planner} data-nav-theme="light">
    <div className={s.plannerIntro}><span className={s.eyebrow}>Website planning guide</span><h2>{feature.heading}</h2><p>{feature.lead}</p><p>{feature.intro}</p><Link className={s.textLink} href="/contact">Discuss your project <Icon name="arrow"/></Link></div>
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

function ResourceCollection({ resources }: { resources: Resource[] }) {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
  const categories=["All",...new Set(resources.map(item=>item.category))];
  const filtered=resources.filter(item=>matchesResource(item,query,category));
  return <section id="resources" className={s.collection} data-nav-theme="light"><div className={s.collectionHeader}><div><span className={s.eyebrow}>Guides & resources</span><h2>Explore the collection.</h2></div><label className={s.search}><Icon name="search"/><input aria-label="Search resources" type="search" placeholder="Search resources…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label="Clear resource search"><Icon name="close"/></button>}</label></div>
    <div className={s.filterRow}><div className={s.filters} aria-label="Resource category">{categories.map(item=><button key={item} type="button" aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div><span role="status">{filtered.length} {filtered.length===1?"resource":"resources"}</span></div>
    <div className={s.resourceGrid}>{filtered.map((item,i)=><Link key={item.id} href={item.href} prefetch={false} className={s.resource} data-wide={i===0&&filtered.length>2} data-service={!item.image}><div className={s.resourceVisual}>{item.image?<Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 35vw" className={s.resourceImage}/>:<KnowledgeArt/>}</div><div className={s.resourceCopy}><span>{item.category} · {item.kind}</span><h3>{item.title}</h3><p>{item.description}</p><Icon name="arrow"/></div></Link>)}</div>
    {!filtered.length&&<div className={s.noResults}><h3>No matching resources</h3><p>Try a different search or category.</p><button type="button" className={s.secondary} onClick={()=>{setQuery("");setCategory("All");}}>Show all resources</button></div>}
    <Link href="/#explore" className={s.textLink}>Explore all WebPulse services <Icon name="arrow"/></Link>
  </section>;
}

import { PriceText } from "../components/CurrencyProvider";

export default function BlogHub({ feature,title,resources,projects }: {feature:Feature;title:string;resources:Resource[];projects:Project[]}) {
  return <main data-blog-hub data-static-headings="true" data-nav-theme="light" className={s.hub}><div className={s.wrap}>
    <section className={s.hero} data-nav-theme="light"><div className={s.heroIntro}><div><span className={s.eyebrow}>WebPulse / Insights & resources</span><h1>Ideas worth <span>building on.</span></h1><p>Practical guidance for small businesses planning a new website, improving their online presence and growing digitally.</p><div className={s.heroActions}><Link href="#checklist" className={s.primary}>Use the checklist <Icon name="arrow"/></Link><Link href="#resources" className={s.textLink}>Explore resources <Icon name="arrow"/></Link></div></div><LivingJournal guides={resources.filter(item=>item.kind==="Guide" && item.image && item.featured !== false)}/></div><Featured resources={resources.filter(item=>item.kind==="Guide" && item.image && item.featured !== false)}/></section>
    <Planner feature={feature} title={title}/>
    <section className={s.examples} data-nav-theme="light"><div className={s.examplesIntro}><span className={s.eyebrow}>Design references</span><h2>See ideas take shape.</h2><p>Browse three fictional website concepts for your planning inspiration. Open a design to explore the details.</p></div><div className={`${legacy.page} ${s.gallery}`}><ProjectGallery projects={projects}/></div></section>
    <ResourceCollection resources={resources}/>
    <aside className={s.invite} data-nav-theme="dark"><div><h2>What are you planning?</h2><p>Website packages start at <PriceText text="£499"/>. We quote separately for specialist work.</p></div><div><Link href="/pricing" className={s.inviteLink}>View packages <Icon name="arrow"/></Link><Link href="/contact" className={s.primary}>Get a quote <Icon name="arrow"/></Link></div></aside>
  </div><style>{`@media print{body:has([data-blog-hub])> :not([data-blog-hub]):not(:has([data-blog-hub])){display:none!important}[data-blog-hub]{padding:0!important;background:white!important;color:#111!important}[data-blog-hub]>div> :not([data-blog-planner]){display:none!important}[data-blog-planner]{display:block!important;background:white!important;color:#111!important;border:0!important;padding:0!important}[data-blog-planner] button,[data-blog-planner] a{display:none!important}[data-blog-planner] p[hidden]{display:block!important}}`}</style></main>;
}
