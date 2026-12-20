"use client";
import Link from "next/link";
import {useCurrency} from "./CurrencyProvider";

import { modelAsset } from "../lib/modelAsset";
import {createElement,useEffect,useRef,useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {useCursorGaze} from "./useCursorGaze";
import {openCalendly} from "@/app/lib/calendly";
type Answer={text:string;href?:string;label?:string};
const topics:{question:string;match:RegExp;answer:Answer}[]=[
{question:"Do you work with international clients?",match:/\b(?:worldwide|international|overseas|abroad|global|remote|countries|country)\b|(?:outside|only|based in|work in|serve).{0,35}\b(?:uk|united kingdom)\b|\b(?:uk|united kingdom)\b.{0,20}only|where are you based|where do you (?:operate|work)/i,answer:{text:"Yes! We are based in Leeds, UK, and offer web design, AI automation and ongoing support to businesses worldwide. Our team collaborates remotely. Base prices are in GBP; the pricing page offers other currencies as estimates.",href:"/contact",label:"Discuss your project"}},
{question:"What services do you offer?",match:/service|offer|what do you do|web design|website design/i,answer:{text:"We build custom, mobile-first websites, improve SEO and create AI chatbots, agents and workflow automations for businesses worldwide.",href:"/services",label:"Explore services"}},
{question:"How much does a website cost?",match:/price|cost|budget|package|starter|business plan|pro plan|how much/i,answer:{text:"Starter is £499, Business £999 and Pro £1,999 as one-time project fees. AI solutions are individually quoted. We agree the scope before building.",href:"/pricing",label:"Compare packages"}},
{question:"What can AI automate?",match:/ai|automat|chatbot|rag|crm|agent/i,answer:{text:"We offer AI chatbots with knowledge retrieval, connected AI agents and automation for CRM, onboarding, reporting and repetitive tasks. Pricing depends on your needs.",href:"/ai-automation",label:"Explore AI solutions"}},
{question:"What is the Website Care Plan?",match:/care plan|maintenance|monthly|support|backup/i,answer:{text:"Our optional Website Care Plan costs £149 per month and covers ongoing maintenance, security, backups and performance monitoring. Cancel with 30 days’ written notice.",href:"/pricing#care-plan",label:"View care plan"}},
{question:"How do I subscribe?",match:/newsletter|subscri|email update/i,answer:{text:"Enter your email in the Let's stay in touch card, tick the consent checkbox and confirm using the email we send. You can unsubscribe anytime.",href:"/contact#newsletter",label:"Go to newsletter"}},
{question:"How long does a project take?",match:/how long|timeline|delivery|launch|weeks/i,answer:{text:"Most website projects launch in 2–4 weeks, depending on scope, feedback and integrations.",href:"/faq",label:"Read FAQs"}},
{question:"How can I contact you?",match:/contact|human|quote|help|email|talk|book|call/i,answer:{text:"You can request a free quote using our project enquiry form or email hello@webpulsestudio.co.uk. We typically reply within one working day.",href:"/contact",label:"Contact our team"}},
{question:"Can you redesign my website?",match:/redesign|existing|rebuild/i,answer:{text:"Yes. We can refresh your existing website, improve user flow or rebuild it from the ground up.",href:"/services",label:"Explore web design"}}
];
type Message={role:"user"|"assistant";text:string;href?:string;label?:string};
const greeting:Message={role:"assistant",text:"Hi! I’m your WebPulse website guide. Ask about our services, pricing or newsletter, or choose a question below."};
// Hide just before the shared site footer enters the viewport, not on nested card footers.
function footerApproaching(footer: Pick<DOMRect, "top" | "bottom"> | undefined, viewportTop: number, viewportHeight: number) {
 return !!footer && footer.bottom > viewportTop && footer.top <= viewportTop + viewportHeight + 24;
}
export default function WebsiteAssistant(){
const {format,currency}=useCurrency();
const [open,setOpen]=useState(false),[ready,setReady]=useState(false),[input,setInput]=useState("");
const [visible,setVisible]=useState(false),[dark,setDark]=useState(false),[room,setRoom]=useState(320);
const [messages,setMessages]=useState<Message[]>([greeting]);
const launcher=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null),scroll=useRef<HTMLDivElement>(null);
const gazeRef=useRef<HTMLDivElement>(null);const gaze=useCursorGaze(gazeRef,visible);const reduced=useReducedMotion();
useEffect(()=>{
 let frame=0;
 const update=()=>{
 const loading=!!document.querySelector('[data-webpulse-loader]')||!!Array.from(document.querySelectorAll('[role="status"]')).find(el=>el.textContent?.includes("Preparing your experience"));
 const header=document.querySelector<HTMLElement>("[data-adaptive-nav]");
 const viewport=window.visualViewport;
 const height=viewport?.height??window.innerHeight;
 const footer=document.querySelector<HTMLElement>("footer[data-nav-theme][data-static-headings]");
 const hideForFooter=footerApproaching(footer?.getBoundingClientRect(),viewport?.offsetTop??0,height);
 setVisible(!loading&&!hideForFooter);
 if(hideForFooter){setOpen(false);return}
 const side=window.innerWidth>=640;
 const bottom=side?(launcher.current?.getBoundingClientRect().bottom||height-76):(launcher.current?.getBoundingClientRect().top||height-180);
 setRoom(Math.max(0,Math.floor(Math.min(bottom,height-(side?76:180))-Math.max(12,header?.getBoundingClientRect().bottom??0)-20)));
 const y=Math.max(0,Math.min(window.innerHeight-1,launcher.current?.getBoundingClientRect().top??window.innerHeight-120));
 const x=window.innerWidth-30;
 const hero=document.getElementById("home")?.getBoundingClientRect();
 if(hero&&hero.top<=y&&hero.bottom>y){setDark(false);return}
 const matches=Array.from(document.querySelectorAll<HTMLElement>("main section, main > div, footer, [data-nav-theme]")).filter(el=>{const r=el.getBoundingClientRect();return r.top<=y&&r.bottom>y&&r.left<=x&&r.right>x});
 const section=matches.reduce<HTMLElement|undefined>((best,el)=>!best||best.contains(el)?el:best,undefined);
 let node:HTMLElement|null=section??null;
 while(node){if(node.id==="home"||node.classList.contains("pulse-hero")){setDark(false);return}if(node.dataset.navTheme){setDark(node.dataset.navTheme==="dark");return}const color=getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);if(color&&color.length>=3&&(color[3]??1)>.1){setDark(color[0]*.2126+color[1]*.7152+color[2]*.0722<128);return}node=node.parentElement}
 setDark(header?.dataset.theme==="dark");
 };
 const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)};
 const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true});
 const resize=new ResizeObserver(schedule);const header=document.querySelector("[data-adaptive-nav]");if(header)resize.observe(header);resize.observe(document.body);
 window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);window.visualViewport?.addEventListener("resize",schedule);window.visualViewport?.addEventListener("scroll",schedule);schedule();
 return()=>{observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);window.visualViewport?.removeEventListener("resize",schedule);window.visualViewport?.removeEventListener("scroll",schedule)};
},[]);
useEffect(()=>{let alive=true;const init=()=>{if(!alive)return;if(!customElements.get("model-viewer")&&!document.getElementById("webpulse-model-viewer-script")){const s=document.createElement("script");s.id="webpulse-model-viewer-script";s.type="module";s.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";document.head.appendChild(s)}customElements.whenDefined("model-viewer").then(()=>{if(alive)setReady(true)})};const timer=window.setTimeout(init,0);return()=>{alive=false;clearTimeout(timer)}},[]);
useEffect(()=>{if(open){close.current?.focus()}},[open]);
useEffect(()=>{if(open&&scroll.current)scroll.current.scrollTop=messages.length===1?0:scroll.current.scrollHeight},[messages,open]);
function dismiss(){setOpen(false);launcher.current?.focus()}
function ask(value:string){const q=value.trim().slice(0,300);if(!q)return;const exact=topics.find(t=>t.question===q);const found=exact||topics.find(t=>t.match.test(q));const answer=found?.answer||{text:"I’m a website guide and don’t have an answer to that yet. Our team can help with your specific question.",href:"/contact",label:"Ask our team"};setMessages(m=>[...m.slice(-38),{role:"user",text:q},{role:"assistant",...answer}]);setInput("")}
return <aside data-assistant-theme={dark?"dark":"light"} hidden={!visible} aria-label="WebPulse website assistant" className="fixed right-3 sm:right-5 z-40 flex flex-col sm:flex-row items-end gap-3" style={{bottom:"calc(76px + env(safe-area-inset-bottom, 0px))",display:visible?"flex":"none"}} onKeyDown={e=>{if(e.key==="Escape"&&open)dismiss()}}>
{open&&room>=150&&<section id="webpulse-assistant-chat" role="dialog" aria-label="WebPulse assistant chat" className="flex w-[min(340px,calc(100vw-24px))] sm:w-[min(340px,calc(100vw-140px))] flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0d1728] text-white shadow-2xl" style={{height:Math.min(440,room)}}>
<header className="assistant-header flex shrink-0 items-center justify-between border-b border-white/10 bg-[#14233a] px-4 py-3"><div><p className="text-sm font-bold">WebPulse Assistant</p><p className="text-xs text-cyan-300">Website guide</p></div><button ref={close} type="button" onClick={dismiss} aria-label="Close assistant" className="h-9 w-9 rounded-lg text-xl hover:bg-white/10">×</button></header>
<div ref={scroll} role="log" aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3">
{messages.map((m,i)=><div key={i} className={(m.role==="assistant"?"assistant-reply ":"")+"max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed "+(m.role==="user"?"ml-auto bg-blue-700 text-white":"mr-auto bg-[#1a2a40] text-slate-100")}><p>{m.role==="assistant"?format(m.text):m.text}</p>{m.role==="assistant"&&currency!=="GBP"&&m.text.includes("£")&&<p className="mt-1 text-xs text-slate-300">Converted estimates · final billing in GBP.</p>}{m.href&&<Link onClick={dismiss} href={m.href} className="mt-2 block text-xs font-semibold text-cyan-300 underline">{m.label} →</Link>}</div>)}
{messages.length===1&&<div className="flex flex-wrap gap-1.5">{topics.map(t=><button type="button" key={t.question} onClick={()=>ask(t.question)} className="assistant-question rounded-lg border border-blue-300/25 px-2 py-1.5 text-xs text-blue-100 hover:bg-blue-500/20">{t.question}</button>)}</div>}
</div><div className="flex shrink-0 gap-2 border-t border-white/10 px-3 py-2"><button type="button" onClick={()=>{setMessages([greeting]);setInput("")}} className="text-xs text-slate-300 underline">Suggested questions</button><button type="button" onClick={()=>{dismiss();openCalendly()}} className="ml-auto text-xs font-semibold text-cyan-300">Book a call ↗</button></div>
<form className="flex shrink-0 gap-2 px-3 pb-3" onSubmit={e=>{e.preventDefault();ask(input)}}><input aria-label="Ask a question" value={input} onChange={e=>setInput(e.target.value)} maxLength={300} placeholder="Ask about WebPulse…" className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-[#091426] px-3 py-2 text-base text-white placeholder:text-slate-400"/><button type="submit" disabled={!input.trim()} aria-label="Send question" className="w-10 rounded-lg bg-blue-600 text-xl disabled:opacity-40">→</button></form></section>}
<button ref={launcher} type="button" aria-label={open?"Close WebPulse assistant":"Open WebPulse assistant"} aria-expanded={open} aria-controls={open?"webpulse-assistant-chat":undefined} onClick={()=>open?dismiss():setOpen(true)} className="relative shrink-0 flex h-[88px] w-[80px] flex-col items-center justify-end rounded-2xl bg-transparent pb-1 focus-visible:ring-2 focus-visible:ring-cyan-300 sm:h-[98px] sm:w-[88px]">
<motion.div ref={gazeRef} animate={reduced?{}:{y:[0,-5,0]}} transition={{duration:3,repeat:reduced?0:Infinity}} className="absolute inset-x-0 top-0 h-[calc(100%-17px)] pointer-events-none">
{ready&&visible&&createElement("model-viewer",{src:modelAsset("/ai/ai-premium-companion.glb"),alt:"WebPulse robot","camera-orbit":gaze.orbit,"interaction-prompt":"none","shadow-intensity":"0",loading:"eager",reveal:"auto",className:"webpulse-assistant-model",style:{width:"100%",height:"100%",pointerEvents:"none",background:"transparent"}})}
</motion.div>
<span className="assistant-label relative rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-cyan-100">{open?"Close":"Ask me"}</span></button><style>{".webpulse-assistant-model::part(default-progress-bar){display:none!important} [data-assistant-theme=light] #webpulse-assistant-chat{background:#fff;color:#0f172a;border-color:#bfd7ef;box-shadow:0 12px 40px #16365b26} [data-assistant-theme=light] .assistant-header{background:#edf5ff;border-color:#dbeafe} [data-assistant-theme=light] .assistant-reply{background:#edf4fc;color:#172b45} [data-assistant-theme=light] .assistant-question{background:#fff;color:#1748a6;border-color:#c5d9ef} [data-assistant-theme=light] .assistant-question:hover{background:#e0edff} [data-assistant-theme=light] #webpulse-assistant-chat input{background:#f5f9ff;color:#0f172a;border-color:#b9cee5} [data-assistant-theme=light] #webpulse-assistant-chat input::placeholder{color:#64748b} [data-assistant-theme=light] #webpulse-assistant-chat .text-cyan-300{color:#1555ad} [data-assistant-theme=light] #webpulse-assistant-chat .text-slate-300{color:#475569} [data-assistant-theme=light] .assistant-label{background:#fff;color:#1748a6;box-shadow:0 2px 10px #16365b26}"}</style></aside>
}

// Deployment retry after repository visibility update.
