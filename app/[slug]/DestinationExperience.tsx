"use client";

import { AUTO_SLIDE_MS } from "../lib/autoSlide";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type CSSProperties } from "react";
import type { Project } from "./showcase";
import m from "./LocalSearch.module.css";
import c from "./CareOrbit.module.css";
import f from "./family.module.css";

type Step = { label: string; title: string; description: string; icon: "search" | "web" | "calendar" | "check" | "pin" | "phone" | "shield" | "refresh" | "backup" | "activity" };
const ROTATION_MS = AUTO_SLIDE_MS;
const wrapIndex = (index: number, delta: number, count: number) => (index + delta + count) % count;
const cityArt: Record<string, {name: string; theme: string; focus: string}> = {
  "web-design-leeds": {name:"Leeds",theme:"leeds",focus:"Architecture & professional services"},
  "web-design-sheffield": {name:"Sheffield",theme:"sheffield",focus:"Makers & specialist businesses"},
  "web-design-bradford": {name:"Bradford",theme:"bradford",focus:"Retail & e-commerce"},
  "web-design-york": {name:"York",theme:"york",focus:"Hospitality & independent businesses"},
};
const journeys: Record<string, Step[]> = {
  "websites-for-plumbers": [
    {label:"Discover",title:"Find a local plumber",description:"A clear service area and contact route help customers find the right business.",icon:"search"},
    {label:"Explore",title:"Check services & availability",description:"Show working hours, emergency availability and the work you actually offer.",icon:"web"},
    {label:"Enquire",title:"Request a quote or call",description:"Give urgent calls and planned jobs their own straightforward route.",icon:"phone"},
    {label:"Confirm",title:"Make the next step clear",description:"Explain when the customer can expect a response and what happens next.",icon:"check"},
  ],
  "websites-for-restaurants": [
    {label:"Discover",title:"Find tonight’s menu",description:"Make dishes, prices and opening hours easy to read on a phone.",icon:"search"},
    {label:"Explore",title:"Choose a dinner time",description:"Show the available times and make another date easy to find.",icon:"calendar"},
    {label:"Reserve",title:"Request a table",description:"Connect the reservation journey to the venue’s booking system.",icon:"web"},
    {label:"Confirm",title:"Know the booking details",description:"Show the time, party size, address and how to change a reservation.",icon:"check"},
  ],
  "websites-for-dentists": [
    {label:"Discover",title:"Find a suitable practice",description:"Explain appointment types and whether the practice accepts new patients.",icon:"search"},
    {label:"Explore",title:"Meet the team & understand fees",description:"Provide clear practice information, fee guidance and accessibility details.",icon:"web"},
    {label:"Enquire",title:"Request an appointment",description:"Keep the general enquiry simple, with contact details and preferred times.",icon:"calendar"},
    {label:"Confirm",title:"Understand the next step",description:"Explain when reception will respond and where clinical questions should go.",icon:"check"},
  ],
  "website-maintenance": [
    {label:"Security",title:"Review the security of your site",description:"Check access, updates and the customer journeys that matter to your business.",icon:"shield"},
    {label:"Backups",title:"Review the recovery plan",description:"Confirm who owns backups and when recovery was last tested.",icon:"backup"},
    {label:"Updates",title:"Test changes before release",description:"Check a preview and verify the mobile menu, checkout and enquiry form after updates.",icon:"refresh"},
    {label:"Performance",title:"Keep content and journeys current",description:"Review important pages, time-sensitive offers and links as part of regular care.",icon:"activity"},
  ],
};

function Icon({name,className}:{name:Step["icon"]|"left"|"right"|"pause"|"play";className?:string}) {
  const paths = {search:"M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",web:"M3 4h18v16H3zM3 8h18M6 6h1m2 0h1M6 12h12M6 16h8",calendar:"M3 6h18v15H3zM7 3v6m10-6v6M3 11h18",check:"m5 12 4 4L19 6",pin:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",phone:"M7 3H4v4c0 8 5 13 13 13h3v-4l-5-2-2 2c-3-1-4-2-5-5l2-2-3-6Z",shield:"M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V6l-8-3Zm-4 9 3 3 5-6",refresh:"M20 7a9 9 0 0 0-15-2L3 8m0-5v5h5m-4 9a9 9 0 0 0 15 2l2-3m0 5v-5h-5",backup:"M4 5c0-3 16-3 16 0v14c0 3-16 3-16 0Zm0 0c0 3 16 3 16 0M4 12c0 3 16 3 16 0",activity:"M3 12h5l3-7 4 14 3-7h3",left:"M20 12H4m7-7-7 7 7 7",right:"M4 12h16m-7-7 7 7-7 7",pause:"M9 5v14M15 5v14",play:"m8 5 12 7-12 7Z"};
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={paths[name]}/></svg>;
}

// The original concept artwork is shown as an illustration, never as a client case study.
function CityScene({ slug, project }: { slug:string; project:Project }) {
  const city=cityArt[slug];
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{const node=root.current;if(!node||!("IntersectionObserver" in window))return;const observer=new IntersectionObserver(([entry])=>{if(entry)node.dataset.playing=entry.isIntersecting?"true":"false";},{rootMargin:"40px"});observer.observe(node);return()=>observer.disconnect();},[]);
  return <div ref={root} className={f.cityScene} data-theme={city.theme}>
    <div className={f.sceneHeader}><span><Icon name="pin"/>{city.name}, Yorkshire</span><span>Concept preview</span></div>
    <div className={f.cityArt} aria-hidden="true">
      <div className={f.cityGrid}/><div className={f.cityConnection}/><i className={f.cityPacket}/><i className={f.cityPacket}/>
      <div className={f.cityForms}>{[0,1,2,3,4].map(i=><i key={i}><b/><b/><b/></i>)}</div>
      <div className={f.cityBrowser}><div className={f.browserBar}><i/><i/><i/><span/></div><div className={f.cityImage}><Image src={project.src} alt={project.alt} fill sizes="(max-width: 700px) 55vw, 28vw" className={f.sceneImage}/></div></div>
      <div className={f.cityMobile}><div className={f.mobileNotch}/><div className={f.cityMobileImage}><Image src={project.src} alt={project.alt} fill sizes="100px" className={f.sceneImage}/></div></div>
    </div><div className={f.cityCaption}><strong>{city.focus}</strong><span>{project.name} · Fictional design concept</span></div>
  </div>;
}

function JourneyScene({ step, index, project }: {step:Step;index:number;project:Project}) {
  return <div className={f.journeyScene} aria-hidden="true"><div className={f.devicePreview}><div className={f.browserBar}><i/><i/><i/><span/></div><div className={f.deviceImage}><Image src={project.src} alt={project.alt} fill sizes="(max-width: 700px) 65vw, 30vw" className={f.sceneImage}/></div></div><div className={f.journeyRoute}/><div key={index} className={f.journeyCard}><div className={f.sceneIcon}><Icon name={step.icon}/></div><div><span>Illustrative journey</span><strong>{step.label}</strong><div className={f.miniLines}><i/><i/></div></div></div><div className={f.journeyMobile}><div className={f.journeyMobileImage}><Image src={project.src} alt={project.alt} fill sizes="100px" className={f.sceneImage}/></div><span><Icon name={step.icon}/></span></div></div>;
}
function SeoScene() {
  const [run, replay] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setMotionAllowed(motion.matches && !document.hidden);
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: .12 })
      : null;
    if (root.current && observer) observer.observe(root.current);
    else setVisible(true);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (paused || !visible || !motionAllowed) return;
    // The final ripple ends at 4.6s; hold the completed café scene for 3s.
    const timer = window.setTimeout(() => replay(n => n + 1), 4600 + 3000);
    return () => window.clearTimeout(timer);
  }, [run, paused, visible, motionAllowed]);

  return (
    <div ref={root} className={m.scene}
      onPointerMove={e => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--pan", ((e.clientX-box.left)/box.width-.5)*12+"px");
      }}
      onPointerLeave={e => e.currentTarget.style.removeProperty("--pan")}>
      <div className={m.world} aria-hidden="true">
        <Image src="/local/town.webp" alt="Miniature city map illustrating local business discovery" fill priority unoptimized className={m.town}/>
        <div key={run} className={m.sequence}>
          <svg className={m.route} viewBox="0 0 800 500" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 402L212 365L232 342L255 377L285 266L316 390L337 334L360 331L448 315"
              pathLength="1" stroke="white" strokeWidth="13"/>
            <path d="M70 402L212 365L232 342L255 377L285 266L316 390L337 334L360 331L448 315"
              pathLength="1" stroke="#0756ff" strokeWidth="8"/>
            <circle cx="70" cy="402" r="10" fill="#0af" stroke="white" strokeWidth="4"/>
          </svg>
          <div className={m.radar}><i/><i/><i/></div>
          <Image className={m.pin} src="/local/pin.webp" alt="Blue glass WebPulse location pin" width={422} height={606} priority unoptimized/>
          <Image className={m.shop} src="/local/cafe.webp" alt="Miniature coffee shop illustrating a local search result" width={626} height={605} priority unoptimized/>
          <span className={m.query}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0647ed" strokeWidth="2.5">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            Coffee near me
          </span>
        </div>
      </div>
      <button className={m.replay} type="button" onClick={() => replay(n => n+1)} aria-label="Replay local search animation">
        <Icon name="refresh"/>
      </button>
      <button className={m.replay} style={{ left: "calc(4% + 52px)" }} type="button"
        onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Resume automatic local search replay" : "Pause automatic local search replay"}>
        <Icon name={paused ? "play" : "pause"}/>
      </button>
    </div>
  );
}
const careIcons = [
  "M6 10h12a2 2 0 0 1 2 2v8H4v-8a2 2 0 0 1 2-2ZM7 10V7a5 5 0 0 1 10 0v3m-5 4v2",
  "M6 19a5 5 0 0 1-1-9.9 7 7 0 0 1 13.6 1.4A4.25 4.25 0 0 1 18 19Z",
  "M3 10a9 9 0 0 1 15-5l3 3m0-5v5h-5M21 14a9 9 0 0 1-15 5l-3-3m0 5v-5h5",
  "M3 18a10 10 0 1 1 18 0M12 15l5-6M5 12l1 1m6-8v2m7 5-1 1M11 16a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
];
const heartbeat = "M1 40H98l7-8 10 17 13-40 17 64 12-40 7 7h94";

function CareScene() {
  const steps = journeys["website-maintenance"];
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const detail = active === null ? null : steps[active];

  return (
    <div className={c.scene} role="group" aria-label="Website care tips"
      onKeyDown={e => { if (e.key === "Escape") setActive(null); }}>
      <div className={c.stage} data-paused={paused}>
        <Image src="/care/pulse-shield.webp" alt="Glass WebPulse shield symbolising website protection" width={960} height={960}
          className={c.crystal} priority unoptimized draggable={false} />
        <svg className={c.pulse} viewBox="0 0 260 82" aria-hidden="true" fill="none"
          strokeLinejoin="round" strokeLinecap="round">
          <path d={heartbeat} stroke="#00defb" strokeWidth="6" />
          <path d={heartbeat} stroke="white" strokeWidth="3" />
          <path className={c.signal} d={heartbeat} stroke="white" strokeWidth="5" pathLength="100" />
        </svg>
        <div className={c.track}>
          <div className={c.orbit}>
            {steps.map((item, i) => (
              <button type="button" key={item.label} className={c.node}
                aria-label={item.label} aria-controls="care-tip" aria-pressed={active === i}
                onPointerEnter={e => { if (e.pointerType === "mouse") setActive(i); }}
                onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setActive(i); }}
                onClick={() => setActive(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
                  strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                  <path d={careIcons[i]} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
      <button type="button" className={c.motion} onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Play orbit" : "Pause orbit"}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M6 3v18l15-9Z" : "M6 4h4v16H6ZM14 4h4v16h-4Z"} />
        </svg>
      </button>
      <div id="care-tip" className={c.tip} aria-live="polite" aria-atomic="true">
        {detail ? <><strong>{detail.label} · </strong>{detail.description}</> : "Select an icon for a maintenance tip."}
      </div>
    </div>
  );
}
function InteractiveScene({slug,project}: {slug:string;project:Project}) {
  const steps=journeys[slug];
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[visible,setVisible]=useState(false),[allowed,setAllowed]=useState(false),[focus,setFocus]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const playing=allowed&&visible&&!paused&&!focus;
  const step=steps[index];
  useEffect(()=>{const motion=window.matchMedia("(prefers-reduced-motion: no-preference)");const sync=()=>setAllowed(motion.matches&&!document.hidden);sync();motion.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);const observer="IntersectionObserver" in window?new IntersectionObserver(([entry])=>setVisible(!!entry?.isIntersecting),{threshold:.12}):null;if(root.current&&observer)observer.observe(root.current);else setVisible(true);return()=>{observer?.disconnect();motion.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync);};},[]);
  useEffect(()=>{if(!playing)return;const timer=window.setTimeout(()=>setIndex(i=>wrapIndex(i,1,steps.length)),ROTATION_MS);return()=>clearTimeout(timer);},[playing,index,steps.length]);
  const move=(delta:number)=>setIndex(i=>wrapIndex(i,delta,steps.length));
  const keyNav=(e:KeyboardEvent<HTMLDivElement>)=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}};

  return <div ref={root} style={{"--auto-slide-duration": `${ROTATION_MS}ms`} as CSSProperties} className={f.interactive} data-playing={playing} role="region" aria-label="Illustrative customer journey" aria-roledescription="carousel" onKeyDown={keyNav} onFocusCapture={e=>{if(e.target.matches(":focus-visible"))setFocus(true);}} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false);}}>
    <div className={f.sceneHeader}><span>Customer journey</span><span>Illustrative demo</span></div>
    <JourneyScene step={step} index={index} project={project}/>
    <div className={f.stepCopy}><div className={f.stepTextStack}>{steps.map((item,i)=><div key={item.label} data-active={i===index} aria-hidden={i!==index} className={f.stepText}><h3>{item.title}</h3><p>{item.description}</p></div>)}</div></div>
    <div className={f.stepTabs} aria-label="Choose a step">{steps.map((item,i)=><button type="button" key={item.label} aria-pressed={index===i} onClick={()=>setIndex(i)}><span>{item.label}</span><i key={i===index?`${i}-active`:`${i}-idle`} data-running={playing&&i===index}/></button>)}</div>
    <div className={f.sceneControls}><span aria-live={playing?"off":"polite"}>{String(index+1).padStart(2,"0")} / {String(steps.length).padStart(2,"0")}</span><div><button type="button" onClick={()=>move(-1)} aria-label="Previous step"><Icon name="left"/></button><button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play steps":"Pause steps"} aria-pressed={paused}><Icon name={paused?"play":"pause"}/></button><button type="button" onClick={()=>move(1)} aria-label="Next step"><Icon name="right"/></button></div></div>
  </div>;
}
export default function DestinationExperience({slug,project}: {slug:string;project:Project}) {
  if(slug==="local-seo") return <SeoScene />;
  if(slug==="website-maintenance") return <CareScene />;
  if(cityArt[slug])return <CityScene slug={slug} project={project}/>;
  if(journeys[slug])return <InteractiveScene slug={slug} project={project}/>;
  return null;
}
