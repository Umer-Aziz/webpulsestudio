"use client";
import { MotionLink } from "./MotionLink";
import { HeroRobot } from "./HeroWelcome";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, useInView } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

const HeroLoader = dynamic(() => import("./HeroLoader"), { ssr: false });
const panels = [{slug:"restaurant",name:"Ember & Oak",position:"pulse-panel-one"},{slug:"dental",name:"Aurelia Dental",position:"pulse-panel-two"},{slug:"trades",name:"Northline Plumbing",position:"pulse-panel-three"}];
// A full reload starts a fresh intro. Returning via an internal link skips it.
let introPlayed = false;

export default function Hero(){
 const [startRobot,setStartRobot]=useState(false);
 const [showIntro, setShowIntro] = useState(false);
 useEffect(() => {
   if (introPlayed) {
     const frame = requestAnimationFrame(() => setStartRobot(true));
     return () => cancelAnimationFrame(frame);
   }
   // Next updates the fragment at navigation commit, after the first render.
   const frame = requestAnimationFrame(() => {
     introPlayed = true;
     // The loader belongs to an initial homepage document, not internal navigation.
     const initialNavigation = performance.getEntriesByType("navigation")[0];
     if (initialNavigation && new URL(initialNavigation.name).pathname === "/" && !window.location.hash) setShowIntro(true);
     else setStartRobot(true);
   });
   return () => cancelAnimationFrame(frame);
 }, []);
 const stageRef=useRef<HTMLDivElement>(null);
 const near=useInView(stageRef,{once:true,margin:"160px"});
 const finishIntro=useCallback(()=>{setShowIntro(false);setStartRobot(true)},[]);
 useEffect(()=>{
   if(!showIntro||!near)return;
   const timer=window.setTimeout(()=>setStartRobot(true),1200);
   return ()=>window.clearTimeout(timer);
 },[showIntro,near]);
 const reduced=useReducedMotion();
 const [robotReady,setRobotReady]=useState(false);
 const onRobotReady=useCallback(()=>setRobotReady(true),[]);

 const heroRef=useRef<HTMLElement>(null);
 const visible=useInView(heroRef,{amount:"some",once:false});
 const show=!!reduced||visible;
 const artworkReady=robotReady&&show&&!showIntro;
 const letters=(value:string,offset:number)=>value.split(" ").map((word,w)=><span key={w} style={{display:"inline-block",whiteSpace:"nowrap",color:"inherit",background:"none",WebkitTextFillColor:"inherit"}}>{Array.from(word).map((letter,i)=><span key={i} className="pulse-letter" style={{display:"inline-block",color:"inherit",background:"none",WebkitTextFillColor:"inherit",animationDelay:`${(offset+w*6+i)*25}ms`}}>{letter}</span>)}{w<value.split(" ").length-1?"\u00a0":""}</span>);
 const bx=useMotionValue(0),by=useMotionValue(0),ax=useMotionValue(0),ay=useMotionValue(0);
 const bsx=useSpring(bx,{stiffness:180,damping:18}),bsy=useSpring(by,{stiffness:180,damping:18}),asx=useSpring(ax,{stiffness:180,damping:18}),asy=useSpring(ay,{stiffness:180,damping:18});

 return <section ref={heroRef} id="home" className="pulse-hero" data-inview={visible}>
 <div className="pulse-hero-grid">
 <div className="pulse-copy">
 <span className="pulse-kicker">✦ UK-based web design, AI & automation agency</span>
 <h1 aria-label="Websites That Convert. AI That Works."><span aria-hidden="true" style={{color:"inherit",background:"none",WebkitTextFillColor:"currentColor"}}>{letters("Websites That Convert.",0)}</span>{" "}<span aria-hidden="true" style={{color:"#0647ed",background:"none",WebkitTextFillColor:"currentColor"}}>{letters("AI That Works.",22)}</span></h1>
 <p>We build high-performing websites, intelligent AI agents and business automations for ambitious businesses worldwide.</p>
 <div className="pulse-actions"><motion.button style={reduced?{}:{x:bsx,y:bsy}} onPointerMove={e=>{if(reduced||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();bx.set((e.clientX-r.left-r.width/2)*.12);by.set((e.clientY-r.top-r.height/2)*.18);}} onPointerLeave={()=>{bx.set(0);by.set(0);}} onClick={openCalendly}>Get Your Free Quote ↗</motion.button><MotionLink style={reduced?{}:{x:asx,y:asy}} onPointerMove={e=>{if(reduced||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();ax.set((e.clientX-r.left-r.width/2)*.12);ay.set((e.clientY-r.top-r.height/2)*.18);}} onPointerLeave={()=>{ax.set(0);ay.set(0);}} href="/portfolio">▷ See Our Work</MotionLink></div>
 <div className="pulse-benefits" style={{columnGap:"clamp(12px,2vw,28px)"}}>{[["01","Modern design","Built for your brand"],["02","Higher visibility","SEO-ready foundations"],["03","Smarter operations","AI and automation"]].map(([n,t,d])=><div key={n}><span style={{fontSize:"clamp(24px,2.1vw,36px)"}}>{n}</span><div><strong style={{fontSize:"clamp(14px,1.15vw,20px)"}}>{t}</strong><small style={{fontSize:"clamp(12px,1vw,17px)"}}>{d}</small></div></div>)}</div>
 
 <div className="pulse-note" style={{paddingTop:"clamp(22px,2vw,32px)",fontSize:"clamp(15px,1.2vw,21px)"}}><span>Designed in detail.</span> Built for ambitious businesses worldwide.</div>
 </div>
 <motion.div ref={stageRef} className="pulse-stage" aria-label="Illustrative futuristic robot with fictional website concepts">
 {near && showIntro && <HeroLoader ready={robotReady} onDone={finishIntro}/>}
 <motion.div className="absolute inset-0" initial={reduced?false:{opacity:0,scale:.94,y:20}} animate={{opacity:show&&!showIntro?1:0,scale:show?1:.94,y:show?0:20}} transition={{duration:reduced?0:.85,ease:"easeOut"}}>{startRobot && <HeroRobot onReady={onRobotReady}/>}</motion.div>
 <motion.div className="pulse-orbit" aria-hidden="true" initial={{opacity:0}} animate={{opacity:artworkReady?1:0}} transition={{delay:reduced?0:.45,duration:reduced?0:.5}} style={{visibility:artworkReady?"visible":"hidden"}}/>
 {panels.map((p,i)=><motion.div key={p.slug} className={`pulse-panel ${p.position}`} initial={{opacity:0,scale:.96}} animate={{opacity:artworkReady?1:0,scale:artworkReady?1:.96}} transition={{delay:artworkReady&&!reduced?.65+i*.22:0,duration:reduced?0:.65}}><div className="pulse-panel-float"><Image src={`/portfolio/${p.slug}.webp`} alt={`${p.name} fictional design concept`} width={768} height={512} sizes="(max-width: 900px) 36vw, (max-width: 1600px) 22vw, 352px"/><span>CONCEPT / {p.name}</span></div></motion.div>)}
 <motion.div className="pulse-stage-label" initial={{opacity:0}} animate={{opacity:artworkReady?1:0}} transition={{delay:artworkReady&&!reduced?1.2:0}}>WEBPULSE / DIGITAL EXPERIENCES</motion.div>
 </motion.div></div>
 <Link className="pulse-scroll" href="/portfolio">Explore our work <span aria-hidden="true">→</span></Link>
 </section>;
}
