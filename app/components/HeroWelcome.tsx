"use client";

import { modelAsset } from "../lib/modelAsset";
import {createElement,useEffect,useRef,useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {useCursorGaze} from "./useCursorGaze";
function useViewer(){
 const [ready,setReady]=useState(false);
 useEffect(()=>{let alive=true;if(!customElements.get("model-viewer")&&!document.getElementById("webpulse-model-viewer-script")){const script=document.createElement("script");script.id="webpulse-model-viewer-script";script.type="module";script.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";document.head.appendChild(script)}customElements.whenDefined("model-viewer").then(()=>{if(alive)setReady(true)});return()=>{alive=false}},[]);
 return ready;
}
export function HeroRobot({onReady}:{onReady?:()=>void}){
 const ref=useRef<HTMLDivElement>(null);const ready=useViewer();
 const [loaded,setLoaded]=useState(false);
 const reduced=useReducedMotion();
 useEffect(()=>{if(loaded)onReady?.()},[loaded,onReady]);
 const viewer=useRef<HTMLElement|null>(null);
 useEffect(()=>{if(!ready)return;const el=viewer.current;if(!el)return;const done=()=>setLoaded(true);el.addEventListener("load",done);if((el as HTMLElement & {loaded?:boolean}).loaded)done();return()=>el.removeEventListener("load",done)},[ready]);
 useEffect(()=>{
 if(!loaded||reduced)return;
 const el=viewer.current;if(!el)return;
 // model-viewer 4.4 exposes its Three.js scene through a private symbol.
 type Joint={rotation:{x:number;y:number;z:number}};
 type Scene={getObjectByName?:(name:string)=>Joint|undefined;queueRender?:()=>void};
 const key=Object.getOwnPropertySymbols(el).find(s=>s.description==="scene");
 const scene=key?(el as unknown as Record<symbol,Scene>)[key]:undefined;
 const head=scene?.getObjectByName?.("HeadPivot");
 if(!head){console.warn("WebPulse: HeadPivot unavailable; keeping fixed pose");return;}
 const rest={x:head.rotation.x,y:head.rotation.y,z:head.rotation.z};
 let tx=0,ty=0,frame=0,last=0;
 const clamp=(n:number)=>Math.max(-1,Math.min(1,n));
 // Render only while the head is moving; touch devices need no gaze loop.
 const tick=(now:number)=>{
   frame=0;
   const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;
   const dx=rest.x+ty-head.rotation.x,dy=rest.y+tx-head.rotation.y;
   if(Math.abs(dx)+Math.abs(dy)<.001){head.rotation.x=rest.x+ty;head.rotation.y=rest.y+tx;scene?.queueRender?.();last=0;return;}
   const a=1-Math.exp(-7*dt);head.rotation.y+=dy*a;head.rotation.x+=dx*a;
   scene?.queueRender?.();frame=requestAnimationFrame(tick);
 };
 const schedule=()=>{if(!frame){last=0;frame=requestAnimationFrame(tick)}};
 const move=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;tx=clamp((e.clientX/window.innerWidth-.5)*2)*.20;ty=clamp((e.clientY/window.innerHeight-.5)*2)*.12;schedule()};
 const reset=()=>{tx=0;ty=0;schedule()};
 window.addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",reset);window.addEventListener("blur",reset);
 return()=>{cancelAnimationFrame(frame);window.removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",reset);window.removeEventListener("blur",reset);head.rotation.x=rest.x;head.rotation.y=rest.y;scene?.queueRender?.()};
 },[loaded,reduced]);
 return <div ref={ref} className="absolute inset-0 pointer-events-none" style={{overflow:"visible"}}>
 <div className="pulse-main-robot absolute inset-0">
 {ready&&createElement("model-viewer",{ref:viewer,src:modelAsset("/webpulse-hero-presenting-optimized.glb"),"camera-target":"-0.10m 0.092m -0.070m","min-camera-orbit":"auto auto 0.5m",alt:"WebPulse silver and blue 3D robot","camera-orbit":"-73deg 92deg 2.45m","field-of-view":"18deg","min-field-of-view":"10deg","interpolation-decay":"180","environment-image":"/hero-studio.hdr",exposure:"1.12",loading:"eager",reveal:"auto","interaction-prompt":"none","shadow-intensity":"0",style:{width:"100%",height:"100%",opacity:loaded?1:0,transition:"opacity .6s",pointerEvents:"none"}})}
 </div></div>
}
export default function HeroWelcome({visible}:{visible:boolean}){
 const ref=useRef<HTMLDivElement>(null);const gaze=useCursorGaze(ref,visible);const reduced=useReducedMotion();const ready=useViewer();
 const [show,setShow]=useState(false);
 const src=modelAsset("/ai/robot.glb");
 const welcomeViewer=useRef<HTMLElement & {play?:()=>void;pause?:()=>void;animationName?:string;loaded?:boolean}>(null);
 useEffect(()=>{const el=welcomeViewer.current;if(!el)return;const sync=()=>{const model=(el as unknown as {model?:{materials:{name:string;emissiveFactor:readonly number[];setEmissiveFactor:(v:number[])=>void;setEmissiveStrength?:(v:number)=>void}[]}}).model;for(const m of model?.materials??[]){const e=m.emissiveFactor;if(/cyan|glow|emiss|neon|ring|eye|smile|accent/i.test(m.name)|| (e&&e[2]>.1&&e[1]>.1&&e[0]<e[2]*.6)){m.setEmissiveFactor([0,.48,1]);m.setEmissiveStrength?.(2.2)}}if(visible&&!reduced){el.animationName="Wave";el.play?.()}else el.pause?.()};el.addEventListener("load",sync);if(el.loaded)sync();return()=>{el.removeEventListener("load",sync);el.pause?.()}},[ready,src,visible,reduced]);

 useEffect(()=>{setShow(false)},[visible]);
 return <div className="relative mx-auto w-full max-w-[360px] text-center" ref={ref}>
 <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-blue-500/30 blur-3xl"/><motion.button type="button" aria-label="Say hello to WebPulse" aria-expanded={show} aria-controls="hero-welcome-message" onClick={()=>setShow(v=>!v)} onKeyDown={e=>{if(e.key==="Escape")setShow(false)}} className="relative block h-64 w-full cursor-pointer sm:h-80" initial={false} animate={{opacity:visible?1:0,y:visible?0:12}} transition={{duration:reduced?0:.6}} tabIndex={visible?0:-1}>
 {ready&&src&&createElement("model-viewer",{src,ref:welcomeViewer,autoplay:visible&&!reduced,"animation-name":"Wave",loading:"lazy",alt:"","camera-orbit":gaze.orbit,"interaction-prompt":"none","shadow-intensity":"0",style:{width:"100%",height:"100%",pointerEvents:"none",filter:"drop-shadow(0 0 9px rgba(0,160,255,.45)) drop-shadow(0 0 22px rgba(0,100,255,.22))"}})}
 <span className="sr-only">Say hi</span>
 </motion.button>
 <motion.div id="hero-welcome-message" role="status" aria-live="polite" initial={false} animate={{opacity:show?1:0,y:show?0:6}} transition={{duration:reduced?0:.25}} className="absolute inset-x-0 top-full z-20 mt-2 rounded-xl border border-blue-300/30 bg-slate-900 p-3 text-sm text-white" style={{visibility:show?"visible":"hidden"}}>{show?"Hi! Welcome to WebPulse. Let me show you what we can build together. 👋":""}</motion.div>
 <style>{"model-viewer::part(default-progress-bar){display:none!important}"}</style></div>
}
