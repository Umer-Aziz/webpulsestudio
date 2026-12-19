"use client";
import Link from "next/link";
import CompanionRail from "./CompanionRail";
import AIWorkflow from "./AIWorkflow";
import CompanionRobot from "./CompanionRobot";

import {motion,useReducedMotion} from "framer-motion";
import {openCalendly} from "@/app/lib/calendly";
const services=[
["01","Agentic AI Solutions","AI agents that plan and execute multi-step tasks with configurable human approvals.","Tool-using agents","Task orchestration","Human oversight","#a78bfa"],
["02","AI Chatbots","Help customers find answers, qualify enquiries and book appointments.","Website and messaging assistants","Lead qualification","Human handoff","#c4b5fd"],
["03","RAG Knowledge Assistants","Search your business documents and generate answers grounded in retrieved sources.","PDF and knowledge base search","Source citations","Access controls","#818cf8"],
["04","Workflow Automation","Connect your apps and automate repetitive tasks across your existing systems.","CRM and email workflows","Scheduled tasks","Error handling","#5eead4"],
["05","Business Process Automation","Streamline onboarding, reporting, sales and administrative operations.","Approval workflows","Operations dashboards","Reporting automation","#fdba74"],
["06","Custom AI Integrations","Add AI capabilities to your existing websites, applications and business tools.","API integrations","Custom AI applications","Secure data connections","#93c5fd"]
];
export default function AIServices(){
const reduced=useReducedMotion();
return <section id="ai-automation" data-nav-theme="dark" className="relative scroll-mt-24 overflow-hidden bg-[#10101e] pt-28 pb-14 text-white lg:pt-32 lg:pb-20">
<div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 50% 0%,#36205a88,transparent 55%)"}}/>
<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div className="mx-auto mb-10 grid max-w-5xl items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(240px,340px)] lg:gap-6">
<header className="mx-auto max-w-3xl text-center lg:mb-0 lg:text-left"><span className="inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-200">AI &amp; Intelligent Automation</span><h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">Beyond Websites.<span className="block bg-gradient-to-r from-violet-300 to-indigo-200 bg-clip-text text-transparent">Build Smarter Businesses.</span></h1><p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">Intelligent agents, connected systems and practical automations designed around your business.</p></header>
<CompanionRobot />
</div>
<CompanionRail kind="ai"><div className="grid gap-5 md:grid-cols-2">{services.map(([id,title,desc,a,b,c,color],i)=><motion.article key={id} initial={reduced?false:{opacity:.65,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.08}} transition={{duration:reduced?0:.35,delay:reduced?0:(i%2)*.04}} whileHover={reduced?{}:{y:-4}} className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/[.045] transition-colors hover:border-violet-400/50">
<div className="absolute inset-x-0 top-0 h-px" style={{background:color}}/>
<figure className="m-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]"><img src={`/ai/${id}.webp`} alt={title+" concept interface"} width={1648} height={928} loading={i<2?"eager":"lazy"} decoding="async" className="block aspect-video w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"/><figcaption className="px-3 py-2 text-xs text-slate-300">Illustrative concept · sample data</figcaption></figure>
<div className="flex flex-1 flex-col p-5 pt-2 sm:p-6 sm:pt-3"><span className="text-xs font-bold tracking-widest" style={{color}}>AI / {id}</span><h3 className="mt-2 text-2xl font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-300">{desc}</p><ul className="mt-4 space-y-2 text-sm text-slate-200">{[a,b,c].map(x=><li key={x} className="flex gap-2"><span style={{color}} aria-hidden="true">✓</span>{x}</li>)}</ul><Link href={"/"+["agentic-ai","ai-chatbots","rag-knowledge-assistants","workflow-automation","business-process-automation","custom-ai-integrations"][i]} className="mt-4 self-start text-sm font-semibold text-violet-200 hover:underline">Explore this service →</Link>{id==="03"&&<details className="mt-4 text-sm text-violet-200"><summary className="cursor-pointer">View alternative concept</summary><img src="/ai/07.webp" alt="Alternative light knowledge assistant concept" width={1648} height={928} loading="lazy" className="mt-3 w-full rounded-xl"/></details>}</div></motion.article>)}</div></CompanionRail>
<AIWorkflow />
<div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-violet-400/25 bg-violet-400/10 p-6 sm:flex-row sm:items-center"><div><h3 className="text-xl font-bold text-white">What could your business automate?</h3><p className="mt-2 text-sm text-slate-300">Tailored project quotations based on your requirements, integrations and ongoing usage.</p></div><button type="button" onClick={openCalendly} className="shrink-0 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white hover:bg-violet-500">Book an AI Strategy Call →</button></div>
</div></section>
}
