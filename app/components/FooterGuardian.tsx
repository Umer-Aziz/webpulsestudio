"use client";

import { modelAsset } from "../lib/modelAsset";
import {createElement,useEffect,useRef,useState} from "react";
import {useInView,useReducedMotion} from "framer-motion";
import {openCalendly} from "@/app/lib/calendly";
export default function FooterGuardian(){
 const ref=useRef<HTMLDivElement>(null);
 const visible=useInView(ref,{amount:.2});
 const reduced=useReducedMotion();
 const [ready,setReady]=useState(false);
 const [email,setEmail]=useState("");
 const [consent,setConsent]=useState(false);
 const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle");
 const [message,setMessage]=useState("");
 async function subscribe(e:React.FormEvent<HTMLFormElement>){
 e.preventDefault();if(status==="loading"||!consent)return;setStatus("loading");setMessage("");
 try{const r=await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,consent,website:new FormData(e.currentTarget).get("website")})});const data=await r.json();if(!r.ok)throw new Error(data.error||"Please try again.");setStatus("success");setMessage("Check your inbox to confirm your subscription.");setEmail("");setConsent(false)}catch(err){setStatus("error");setMessage(err instanceof Error?err.message:"Please try again.")}
 }
 const viewer=useRef<(HTMLElement & {loaded?:boolean;play?:()=>void;pause?:()=>void;currentTime?:number})|null>(null);
 useEffect(()=>{let alive=true;if(!customElements.get("model-viewer")&&!document.getElementById("webpulse-model-viewer-script")){const script=document.createElement("script");script.id="webpulse-model-viewer-script";script.type="module";script.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";document.head.appendChild(script)}customElements.whenDefined("model-viewer").then(()=>{if(alive)setReady(true)});return()=>{alive=false}},[]);
 useEffect(()=>{const el=viewer.current;if(!el)return;const sync=()=>{if(visible&&!reduced)el.play?.();else {el.pause?.();if(reduced)el.currentTime=2.2}};el.addEventListener("load",sync);if(el.loaded)sync();return()=>{el.removeEventListener("load",sync);el.pause?.()}},[ready,visible,reduced]);
 return <div ref={ref} data-nav-theme="dark" className="relative mx-auto mt-10 grid max-w-5xl items-end gap-8 py-4 md:grid-cols-[1fr_1fr] md:gap-12">
 <div className="text-left md:pb-0"><p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Your next move</p><h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">Let's build something amazing together.</h3><p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">Thanks for exploring WebPulse. From websites to intelligent automation, we're ready to help.</p><button type="button" onClick={openCalendly} className="mt-5 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500">Book Strategy Call →</button></div>
 <div id="newsletter" className="relative mx-auto w-full max-w-[390px] pt-[112px] text-center">
 <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-36 w-60 -translate-x-1/2 rounded-full bg-blue-500/20 blur-2xl"/>
 <div className="pointer-events-none absolute left-1/2 top-0 z-20 h-[124px] w-[220px] -translate-x-1/2 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_90.32%,85%_90.32%,85%_94%,76%_94%,76%_90.32%,24%_90.32%,24%_94%,15%_94%,15%_90.32%,0_90.32%)]">
 {ready&&createElement("model-viewer",{ref:viewer,loading:"lazy",src:modelAsset("/ai/robot4_no_card_neon.glb"),alt:"WebPulse robot peeking over the contact card",autoplay:visible&&!reduced,"animation-name":"Peek","camera-orbit":"0deg 90deg 5m","camera-target":"0m 0.72m 0.7m","field-of-view":"24deg","interaction-prompt":"none","shadow-intensity":"0",exposure:"0.95",className:"footer-guardian-model",style:{width:"100%",height:"100%",background:"transparent",pointerEvents:"none",filter:"drop-shadow(0 0 3px rgba(0,180,255,.35))"}})}
 </div>
 <div className="relative rounded-[2rem] border border-cyan-300/30 border-t-cyan-300 bg-gradient-to-b from-[#0d1c32] to-[#091426] px-6 pb-6 pt-7 shadow-[0_-8px_28px_-10px_rgba(0,180,255,.65)]">
 <h3 className="text-xl font-bold text-white">Let's stay in touch</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Get updates, insights and useful resources from WebPulse.</p>
 <form className="mt-4" onSubmit={subscribe}>
 <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
 <div className="flex overflow-hidden rounded-xl border border-blue-400/40 bg-[#091426]"><input type="email" required maxLength={254} aria-label="Your email address" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:ring-1 focus:ring-cyan-300"/><button type="submit" disabled={status==="loading"||!consent} aria-label="Subscribe to updates" className="shrink-0 rounded-lg bg-blue-500 px-4 text-xl text-white hover:bg-blue-400 disabled:opacity-50">{status==="loading"?"…":"→"}</button></div>
 <label className="mt-3 flex items-start gap-2 text-left text-xs text-slate-300"><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-0.5 accent-blue-500"/><span>I agree to receive WebPulse email updates. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy policy</a>.</span></label>
 <p role="status" aria-live="polite" className={"mt-2 text-xs "+(status==="error"?"text-rose-300":"text-cyan-200")}>{message}</p></form>
 </div></div><style>{".footer-guardian-model::part(default-progress-bar){display:none!important}"}</style></div>
}
