"use client";

import { useState, useRef, useEffect } from "react";

/* ─── Badge data ────────────────────────────────────────────────── */
const badges = [
  {
    id: "location",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    platform: "Yorkshire Studio",
    value: "Leeds, UK",
    sub: "Serving businesses worldwide",
    accent: "#4285F4",
  },
  {
    id: "delivery",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    platform: "Fast Delivery",
    value: "2–4 Weeks",
    sub: "Strategy to launch, fast",
    accent: "#00B67A",
  },
  {
    id: "registered",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M3 21h18M9 8h1m4 0h1M9 12h1m4 0h1M9 16h1m4 0h1
          M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16" />
      </svg>
    ),
    platform: "UK Registered",
    value: "England & Wales",
    sub: "Aurapulse Ltd, trading as Webpulse",
    accent: "#6366f1",
  },
  {
    id: "ssl",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944
          a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9
          c0 5.591 3.824 10.29 9 11.622
          5.176-1.332 9-6.03 9-11.622
          0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    platform: "SSL & GDPR",
    value: "Fully Secured",
    sub: "Your data is protected",
    accent: "#22c55e",
  },
  {
    id: "founding",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
        strokeLinecap="round" strokeLinejoin="round" className="w-full h-full" aria-hidden="true">
        <path d="M13 10l-2 5-2-5m2-7l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    platform: "Founding Offer",
    value: "20% Off",
    sub: "3 client spots remaining",
    accent: "#f59e0b",
  },
];

export default function TrustBar(){
 const [paused,setPaused]=useState(false);
 const viewport=useRef<HTMLDivElement>(null);
 const group=useRef<HTMLDivElement>(null);
 const track=useRef<HTMLDivElement>(null);
 useEffect(()=>{
 const v=viewport.current,g=group.current,t=track.current;if(!v||!g||!t)return;
 const measure=()=>{const width=v.clientWidth;const length=g.offsetWidth;const pitch=length+width/3;t.style.setProperty("--ticker-pitch",pitch+"px");t.style.setProperty("--ticker-gap",width/3+"px");t.style.setProperty("--ticker-duration",pitch/65+"s");};
 measure();const observer=new ResizeObserver(measure);observer.observe(v);observer.observe(g);return ()=>observer.disconnect();
 },[]);
 const labels=["Leeds, UK · Worldwide","2–4 Week Delivery","UK Registered","SSL & GDPR","20% Founding Offer"];
 return <div className="bg-[#060c14] border-y border-white/10 px-4 py-3">
 <div className="mx-auto flex max-w-6xl items-center gap-3">
 <div ref={viewport} className="relative min-w-0 flex-1 overflow-hidden" style={{maskImage:"linear-gradient(to right,transparent,#000 5%,#000 95%,transparent)"}}>
 <div ref={track} className="pulse-feature-ticker pulse-overlap-ticker" data-paused={paused}>
 {[0,1,2,3].map(copy=><div key={copy} ref={copy===0?group:undefined} aria-hidden={copy!==0?true:undefined} className="pulse-overlap-group">
 {badges.map((b,i)=><div key={b.id} className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-slate-200" title={b.sub}><span className="h-4 w-4 shrink-0" style={{color:b.accent}}>{b.icon}</span>{labels[i]}</div>)}</div>)}
 </div></div>
 <button type="button" aria-label={paused?"Resume ticker":"Pause ticker"} onClick={()=>setPaused(v=>!v)} className="pulse-feature-toggle shrink-0 text-xs text-slate-400 hover:text-white">{paused?"▶":"Ⅱ"}</button>
 </div></div>;
}
