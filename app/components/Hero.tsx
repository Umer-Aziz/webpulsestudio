"use client";
import { MotionLink } from "./MotionLink";
import { PriceText } from "./CurrencyProvider";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion, useInView } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

const panels = [{slug:"restaurant",name:"Ember & Oak",position:"pulse-panel-one"},{slug:"dental",name:"Aurelia Dental",position:"pulse-panel-two"},{slug:"trades",name:"Northline Plumbing",position:"pulse-panel-three"}];
export default function Hero(){
 const reduced=useReducedMotion();
 const heroRef=useRef<HTMLElement>(null);
 const visible=useInView(heroRef,{amount:"some",once:false});
 const bx=useMotionValue(0),by=useMotionValue(0),ax=useMotionValue(0),ay=useMotionValue(0);
 const bsx=useSpring(bx,{stiffness:180,damping:18}),bsy=useSpring(by,{stiffness:180,damping:18}),asx=useSpring(ax,{stiffness:180,damping:18}),asy=useSpring(ay,{stiffness:180,damping:18});

 return <section ref={heroRef} id="home" className="pulse-hero pulse-static-hero" data-inview={visible}>
 <div className="pulse-hero-grid">
 <div className="pulse-copy">
 <span className="pulse-kicker">✦ UK-based web design, AI & automation agency</span>
 <h1><span className="pulse-heading-primary">Websites + AI agents.</span><span className="pulse-heading-accent">For businesses worldwide.</span></h1>
 <p>Fast, professional websites from <strong><PriceText text="£499"/></strong>. Add an AI agent to answer enquiries and manage bookings while you sleep.</p>
 <div className="pulse-actions"><motion.button style={reduced?{}:{x:bsx,y:bsy}} onPointerMove={e=>{if(reduced||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();bx.set((e.clientX-r.left-r.width/2)*.12);by.set((e.clientY-r.top-r.height/2)*.18);}} onPointerLeave={()=>{bx.set(0);by.set(0);}} onClick={openCalendly}>Get Your Free Quote ↗</motion.button><MotionLink style={reduced?{}:{x:asx,y:asy}} onPointerMove={e=>{if(reduced||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();ax.set((e.clientX-r.left-r.width/2)*.12);ay.set((e.clientY-r.top-r.height/2)*.18);}} onPointerLeave={()=>{ax.set(0);ay.set(0);}} href="/portfolio">▷ See Our Work</MotionLink></div>
 <div className="pulse-benefits" style={{columnGap:"clamp(12px,2vw,28px)"}}>{[["01","Modern design","Built for your brand"],["02","Higher visibility","SEO-ready foundations"],["03","Smarter operations","AI and automation"]].map(([n,t,d])=><div key={n}><span style={{fontSize:"clamp(24px,2.1vw,36px)"}}>{n}</span><div><strong style={{fontSize:"clamp(14px,1.15vw,20px)"}}>{t}</strong><small style={{fontSize:"clamp(12px,1vw,17px)"}}>{d}</small></div></div>)}</div>
 
 <div className="pulse-note" style={{paddingTop:"clamp(22px,2vw,32px)",fontSize:"clamp(15px,1.2vw,21px)"}}><span>Designed in detail.</span> Built for ambitious businesses worldwide.</div>
 </div>
 <div className="pulse-stage">
 <Image src="/robot-midnight.webp" alt="Futuristic silver and blue WebPulse robot presenting digital experiences" fill preload sizes="(max-width: 900px) 92vw, 54vw" unoptimized className="pulse-robot"/>
 {panels.map(p=><div key={p.slug} className={`pulse-panel ${p.position}`}><div className="pulse-panel-float"><Image src={`/portfolio/${p.slug}.webp`} alt={`${p.name} fictional design concept`} width={768} height={512} sizes="(max-width: 900px) 36vw, (max-width: 1600px) 22vw, 352px"/><span>CONCEPT / {p.name}</span></div></div>)}
 <div className="pulse-stage-label">WEBPULSE / DIGITAL EXPERIENCES</div>
 </div></div>
 <Link className="pulse-scroll" href="/portfolio">Explore our work <span aria-hidden="true">→</span></Link>
 </section>;
}
