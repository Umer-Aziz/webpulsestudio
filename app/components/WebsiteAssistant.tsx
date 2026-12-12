"use client";
import {createElement,useEffect,useRef,useState} from "react";
import {motion,useReducedMotion} from "framer-motion";
import {useCursorGaze} from "./useCursorGaze";
import {openCalendly} from "@/app/lib/calendly";
type Answer={text:string;href?:string;label?:string};
const topics:{question:string;match:RegExp;answer:Answer}[]=[
{question:"What services do you offer?",match:/service|offer|what do you do|web design|website design/i,answer:{text:"We build custom, mobile-first websites, improve SEO and create AI chatbots, agents and workflow automations for businesses.",href:"/#services",label:"Explore services"}},
{question:"How much does a website cost?",match:/price|cost|budget|package|starter|business plan|pro plan|how much/i,answer:{text:"Starter is £499, Business £999 and Pro £1,999 as one-time project fees. AI solutions are individually quoted. We agree the scope before building.",href:"/#pricing",label:"Compare packages"}},
{question:"What can AI automate?",match:/ai|automat|chatbot|rag|crm|agent/i,answer:{text:"We offer AI chatbots with knowledge retrieval, connected AI agents and automation for CRM, onboarding, reporting and repetitive tasks. Pricing depends on your needs.",href:"/#ai-automation",label:"Explore AI solutions"}},
{question:"What is the Website Care Plan?",match:/care plan|maintenance|monthly|support|backup/i,answer:{text:"Our optional Website Care Plan costs £149 per month and covers ongoing maintenance, security, backups and performance monitoring. Cancel with 30 days’ written notice.",href:"/#pricing",label:"View care plan"}},
{question:"How do I subscribe?",match:/newsletter|subscri|email update/i,answer:{text:"Enter your email in the Let's stay in touch card, tick the consent checkbox and confirm using the email we send. You can unsubscribe anytime.",href:"/#newsletter",label:"Go to newsletter"}},
{question:"How long does a project take?",match:/how long|timeline|delivery|launch|weeks/i,answer:{text:"Most website projects launch in 2–4 weeks, depending on scope, feedback and integrations.",href:"/#faq",label:"Read FAQs"}},
{question:"How can I contact you?",match:/contact|human|quote|help|email|talk|book|call/i,answer:{text:"You can request a free quote using our project enquiry form or email hello@webpulsestudio.co.uk. We typically reply within one working day.",href:"/#contact",label:"Contact our team"}},
{question:"Can you redesign my website?",match:/redesign|existing|rebuild/i,answer:{text:"Yes. We can refresh your existing website, improve user flow or rebuild it from the ground up.",href:"/#services",label:"Explore web design"}}
];
type Message={role:"user"|"assistant";text:string;href?:string;label?:string};
const greeting:Message={role:"assistant",text:"Hi! I’m your WebPulse website guide. Ask about our services, pricing or newsletter, or choose a question below."};
export default function WebsiteAssistant(){
const [open,setOpen]=useState(false),[ready,setReady]=useState(false),[input,setInput]=useState("");
const [messages,setMessages]=useState<Message[]>([greeting]);
const launcher=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null),scroll=useRef<HTMLDivElement>(null);
const gazeRef=useRef<HTMLDivElement>(null);const gaze=useCursorGaze(gazeRef,true);const reduced=useReducedMotion();
useEffect(()=>{let alive=true;let timer:number;const init=()=>{if(!alive)return;if(!customElements.get("model-viewer")&&!document.getElementById("webpulse-model-viewer-script")){const s=document.createElement("script");s.id="webpulse-model-viewer-script";s.type="module";s.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";document.head.appendChild(s)}customElements.whenDefined("model-viewer").then(()=>{if(alive)setReady(true)})};timer=window.setTimeout(init,0);return()=>{alive=false;clearTimeout(timer)}},[]);
useEffect(()=>{if(open){close.current?.focus()}},[open]);
useEffect(()=>{if(open&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[messages,open]);
function dismiss(){setOpen(false);launcher.current?.focus()}
function ask(value:string){const q=value.trim().slice(0,300);if(!q)return;const exact=topics.find(t=>t.question===q);const found=exact||topics.find(t=>t.match.test(q));const answer=found?.answer||{text:"I’m a website guide and don’t have an answer to that yet. Our team can help with your specific question.",href:"/#contact",label:"Ask our team"};setMessages(m=>[...m.slice(-38),{role:"user",text:q},{role:"assistant",...answer}]);setInput("")}
return <aside aria-label="WebPulse website assistant" className="fixed right-3 sm:right-5 z-50 flex flex-col items-end gap-2" style={{bottom:"calc(76px + env(safe-area-inset-bottom, 0px))"}} onKeyDown={e=>{if(e.key==="Escape"&&open)dismiss()}}>
{open&&<section id="webpulse-assistant-chat" role="dialog" aria-label="WebPulse assistant chat" className="flex w-[min(340px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0d1728] text-white shadow-2xl" style={{height:"min(440px, calc(100dvh - 170px))"}}>
<header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#14233a] px-4 py-3"><div><p className="text-sm font-bold">WebPulse Assistant</p><p className="text-xs text-cyan-300">Website guide</p></div><button ref={close} type="button" onClick={dismiss} aria-label="Close assistant" className="h-9 w-9 rounded-lg text-xl hover:bg-white/10">×</button></header>
<div ref={scroll} role="log" aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3">
{messages.map((m,i)=><div key={i} className={"max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed "+(m.role==="user"?"ml-auto bg-blue-700 text-white":"mr-auto bg-[#1a2a40] text-slate-100")}><p>{m.text}</p>{m.href&&<a onClick={dismiss} href={m.href} className="mt-2 block text-xs font-semibold text-cyan-300 underline">{m.label} →</a>}</div>)}
{messages.length===1&&<div className="flex flex-wrap gap-1.5">{topics.map(t=><button type="button" key={t.question} onClick={()=>ask(t.question)} className="rounded-lg border border-blue-300/25 px-2 py-1.5 text-xs text-blue-100 hover:bg-blue-500/20">{t.question}</button>)}</div>}
</div><div className="flex shrink-0 gap-2 border-t border-white/10 px-3 py-2"><button type="button" onClick={()=>{setMessages([greeting]);setInput("")}} className="text-xs text-slate-300 underline">Suggested questions</button><button type="button" onClick={()=>{dismiss();openCalendly()}} className="ml-auto text-xs font-semibold text-cyan-300">Book a call ↗</button></div>
<form className="flex shrink-0 gap-2 px-3 pb-3" onSubmit={e=>{e.preventDefault();ask(input)}}><input aria-label="Ask a question" value={input} onChange={e=>setInput(e.target.value)} maxLength={300} placeholder="Ask about WebPulse…" className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-[#091426] px-3 py-2 text-base text-white placeholder:text-slate-400"/><button type="submit" disabled={!input.trim()} aria-label="Send question" className="w-10 rounded-lg bg-blue-600 text-xl disabled:opacity-40">→</button></form></section>}
<button ref={launcher} type="button" aria-label={open?"Close WebPulse assistant":"Open WebPulse assistant"} aria-expanded={open} aria-controls={open?"webpulse-assistant-chat":undefined} onClick={()=>open?dismiss():setOpen(true)} className="relative flex h-[88px] w-[80px] flex-col items-center justify-end rounded-2xl bg-transparent pb-1 focus-visible:ring-2 focus-visible:ring-cyan-300 sm:h-[98px] sm:w-[88px]">
<motion.div ref={gazeRef} animate={reduced?{}:{y:[0,-5,0]}} transition={{duration:3,repeat:reduced?0:Infinity}} className="absolute inset-x-0 top-0 h-[calc(100%-17px)] pointer-events-none">
{ready&&createElement("model-viewer",{src:"/ai/ai-premium-companion.glb",alt:"WebPulse robot","camera-orbit":gaze.orbit,"interaction-prompt":"none","shadow-intensity":"0",loading:"eager",reveal:"auto",className:"webpulse-assistant-model",style:{width:"100%",height:"100%",pointerEvents:"none",background:"transparent"}})}
</motion.div>
<span className="relative rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-cyan-100">{open?"Close":"Ask me"}</span></button><style>{".webpulse-assistant-model::part(default-progress-bar){display:none!important}"}</style></aside>
}

// Deployment retry after repository visibility update.
