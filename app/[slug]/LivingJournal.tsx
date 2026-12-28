"use client";

import { AUTO_SLIDE_MS } from "../lib/autoSlide";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Resource } from "./BlogHub";
import s from "./journal.module.css";

const TURN_INTERVAL = AUTO_SLIDE_MS;
const TURN_DURATION = 720;
const wrapIndex = (index: number, direction: number, count: number) => (index + direction + count) % count;
type Turn = { from: number; to: number; direction: 1 | -1 };
const sizes = "(max-width: 720px) 140px, 230px";

function Blueprint({ id }: { id: string }) {
  return <svg viewBox="0 0 150 76" fill="none" className={s.blueprint} aria-hidden="true">
    <path d="M4 17H146M4 38H146M4 59H146M27 4V72M52 4V72M77 4V72M102 4V72M127 4V72" stroke="#beb6e6" strokeWidth=".6" strokeDasharray="2 3"/>
    <g className={s.drawing} stroke="#472ec0" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="100" d="M11 9H139V67H11V9ZM11 18H139M16 13h2m3 0h2m3 0h2M19 26H67V48H19V26ZM19 55h48M19 61h32"/>
      {id === "local-seo" ? <><path pathLength="100" d="M82 30h45m-45 8h32m-32 8h39m-39 8h26"/><circle cx="124" cy="26" r="4"/></> : id === "website-maintenance" ? <path pathLength="100" d="M79 43h12l6-12 8 26 7-15h17M81 61h46"/> : <><path pathLength="100" d="M81 27H131V51H81V27ZM81 27l50 24m0-24L81 51M81 58h28"/><path pathLength="100" d="M119 61h12"/></>}
    </g>
    <rect x="19" y="26" width="48" height="22" rx="2" fill="#b6a8fa" fillOpacity=".3" className={s.drawingFill}/>
    <path d="M5 5h7M5 5v7M145 71h-7m7 0v-7" stroke="#6c55df" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}

function LeftPage({ guide, page }: { guide: Resource; page: number }) {
  return <div className={`${s.pageFace} ${s.leftFace}`}>
    <div className={s.pageMasthead}><span>WebPulse</span><span>Insights</span></div>
    <div className={s.pageCategory}>{guide.category}</div>
    <div className={s.pageTitle}>{guide.title}</div>
    <Blueprint id={guide.id}/>
    <div className={s.pageRules}><i/><i/><i/></div>
    <div className={s.pageNumber}>{String(page).padStart(2,"0")}</div>
  </div>;
}
function RightPage({ guide, page }: { guide: Resource; page: number }) {
  return <div className={`${s.pageFace} ${s.rightFace}`}>
    <div className={s.pageMasthead}><span>Design notes</span><span>{guide.kind}</span></div>
    <div className={s.pageArtwork}>{guide.image&&<Image src={guide.image.src} alt={guide.image.alt} fill sizes={sizes} loading="eager" className={s.artwork}/>}</div>
    <div className={s.imageCaption}>{guide.image?.name ?? guide.title}</div>
    <div className={s.pageRules}><i/><i/><i/></div>
    <div className={s.pageNumber}>{String(page).padStart(2,"0")}</div>
  </div>;
}
function Arrow({ direction }: { direction: 1 | -1 }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16m-7-7 7 7-7 7" transform={direction===-1?"rotate(180 12 12)":undefined}/></svg>;
}

export default function LivingJournal({ guides }: { guides: Resource[] }) {
  const count = guides.length;
  const root = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const turning = useRef(false);
  const [index,setIndex] = useState(0);
  const [turn,setTurn] = useState<Turn|null>(null);
  const [paused,setPaused] = useState(false);
  const [focused,setFocused] = useState(false);
  const [visible,setVisible] = useState(false);
  const [motion,setMotion] = useState(false);
  const [pageVisible,setPageVisible] = useState(true);
  const [clock,setClock] = useState(0);
  const playing=motion&&pageVisible&&visible&&!paused&&!focused&&count>1;
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync=()=>setMotion(preference.matches);
    const syncPage=()=>setPageVisible(!document.hidden);
    sync();syncPage();preference.addEventListener("change",sync);document.addEventListener("visibilitychange",syncPage);
    const observer="IntersectionObserver" in window?new IntersectionObserver(([entry])=>{if(entry)setVisible(entry.isIntersecting);},{threshold:.15}):null;
    if(root.current&&observer)observer.observe(root.current);else setVisible(true);
    return()=>{observer?.disconnect();preference.removeEventListener("change",sync);document.removeEventListener("visibilitychange",syncPage);};
  },[]);
  const begin=useCallback((direction:1|-1)=>{
    if(count<2||turning.current)return;
    const from=indexRef.current,to=wrapIndex(from,direction,count);
    if(!motion){indexRef.current=to;setIndex(to);return;}
    turning.current=true;setTurn({from,to,direction});
  },[count,motion]);
  useEffect(()=>{
    if(!playing)return;
    // Fixed start-to-start cadence, rather than adding the page animation to the rotation interval.
    const interval=window.setInterval(()=>begin(1),TURN_INTERVAL);
    return()=>window.clearInterval(interval);
  },[playing,begin,clock]);
  useEffect(()=>{
    if(!turn)return;
    const complete=()=>{indexRef.current=turn.to;setIndex(turn.to);setTurn(null);turning.current=false;};
    const timeout=window.setTimeout(complete,motion?TURN_DURATION:0);
    return()=>window.clearTimeout(timeout);
  },[turn,motion]);
  const manual=(direction:1|-1)=>{if(turning.current)return;begin(direction);setClock(n=>n+1);};
  const keys=(event:KeyboardEvent<HTMLDivElement>)=>{if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();manual(event.key==="ArrowLeft"?-1:1);}};
  if(!count)return null;
  const leftIndex=turn?.direction===-1?turn.to:index;
  const rightIndex=turn?.direction===1?turn.to:index;
  return <div ref={root} className={s.journal} data-visible={visible&&pageVisible} role="region" aria-label="Living journal guide preview" aria-roledescription="carousel" onKeyDown={keys}>
    <div className={s.stage} aria-hidden="true">
      <div className={s.shadow}/>
      <div className={s.book}>
        <div className={s.cover}/><div className={s.pageStack}/>
        <div className={`${s.basePage} ${s.leftBase}`}><LeftPage key={leftIndex} guide={guides[leftIndex]} page={leftIndex*2+1}/></div>
        <div className={`${s.basePage} ${s.rightBase}`}>
          {guides.map((guide,i)=><div key={guide.id} className={s.artLayer} data-active={rightIndex===i}><RightPage guide={guide} page={i*2+2}/></div>)}
        </div>
        <div className={s.spine}/>
        {turn&&<div key={`${turn.from}-${turn.to}-${turn.direction}`} className={s.leaf} data-direction={turn.direction===1?"forward":"backward"}>
          <div className={s.front}>{turn.direction===1?<RightPage guide={guides[turn.from]} page={turn.from*2+2}/>:<LeftPage guide={guides[turn.from]} page={turn.from*2+1}/>}</div>
          <div className={s.back}>{turn.direction===1?<LeftPage guide={guides[turn.to]} page={turn.to*2+1}/>:<RightPage guide={guides[turn.to]} page={turn.to*2+2}/>}</div>
        </div>}
      </div>
    </div>
    <div className={s.controls}>
      <div className={s.caption} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocused(true);}} onBlurCapture={()=>setFocused(false)}>
        <span aria-live={playing?"off":"polite"}>{String(index+1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span>
        <Link href={guides[index].href} prefetch={false} className={s.guideLink}>{guides[index].title}</Link>
      </div>
      <div className={s.buttons}>
        <button type="button" onClick={()=>manual(-1)} aria-label="Previous journal spread" aria-disabled={!!turn}><Arrow direction={-1}/></button>
        <button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play journal page turns":"Pause journal page turns"} aria-pressed={paused}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paused?"m8 5 12 7-12 7Z":"M9 5v14M15 5v14"}/></svg></button>
        <button type="button" onClick={()=>manual(1)} aria-label="Next journal spread" aria-disabled={!!turn}><Arrow direction={1}/></button>
      </div>
    </div>
  </div>;
}
