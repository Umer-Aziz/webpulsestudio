"use client";

import FooterGuardian from "./FooterGuardian";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { openCalendly } from "@/app/lib/calendly";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/app/lib/navigation";

const explorePages = ["/services", "/ai-automation", "/about", "/contact"];

const services = [{label:"Website Design",href:"/services"},{label:"AI & Automation",href:"/ai-automation"},{label:"Website Care Plan",href:"/pricing#care-plan"},{label:"SEO Optimisation",href:"/local-seo"},{label:"Ongoing Maintenance",href:"/website-maintenance"}];

const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/webpulsestudio.co.uk",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/webpulse_studio",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "https://x.com/webpulse_studio",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.9 2h6.5l4.4 6.5L18.9 2ZM17.8 20h1.7L7.4 3.9H5.6Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/webpulsestudio",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const AUTO_MS = 3000;
const ease = [0.22, 1, 0.36, 1] as const;
const glass = "relative isolate min-w-0 overflow-hidden rounded-[24px] border border-[#8fb9ec]/20 bg-gradient-to-br from-[#1c304b]/85 via-[#14243a]/90 to-[#101d30]/95 p-5 shadow-[0_20px_52px_-30px_#0009] sm:rounded-[28px] sm:p-6";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300";
const blueButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#3b82f6] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600 " + focus;

type Glyph = "web" | "spark" | "shield" | "mail" | "pin" | "copy" | "check" | "arrow" | "pulse";
function Icon({name,className="h-5 w-5"}:{name:Glyph;className?:string}) {
  const paths:Record<Glyph,string>={
    web:"M3 4h18v16H3V4Zm0 5h18M6 6.5h.01M9 6.5h.01M6 12h5v5H6v-5Zm8 0h4m-4 3h4",
    spark:"m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z",
    shield:"m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-4 10 3 3 5-6",
    mail:"M3 6h18v12H3V6Zm0 1 9 6 9-6",
    pin:"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    copy:"M8 8h13v13H8V8Zm8-3V3H3v13h2",
    check:"m5 12 5 5L19 7",
    arrow:"M5 12h14m-6-6 6 6-6 6",
    pulse:"M2 12h5l3-7 3 14 3-7h6",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

const previews:{title:string;description:string;icon:Glyph}[]=[
  {title:"Design.",description:"Modern, responsive websites shaped around your customers.",icon:"web"},
  {title:"Automate.",description:"Connect your business systems and simplify everyday workflows.",icon:"spark"},
  {title:"Maintain.",description:"Keep your website secure, updated and performing.",icon:"shield"},
];

function ServicePreview({paused,onToggle,reduced,pageVisible}:{paused:boolean;onToggle:()=>void;reduced:boolean|null;pageVisible:boolean}) {
  const ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{amount:"some"});
  const [active,setActive]=useState(0);
  const [hovered,setHovered]=useState(false);
  const running=visible&&pageVisible&&!paused&&!hovered&&!reduced;
  useEffect(()=>{
    if(!running)return;
    const timer=window.setTimeout(()=>setActive(i=>(i+1)%previews.length),AUTO_MS);
    return ()=>window.clearTimeout(timer);
  },[active,running]);
  const choose=(index:number)=>setActive((index+previews.length)%previews.length);
  const button="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/10 text-base font-semibold text-white transition-colors hover:bg-white/20 "+focus;
  return <div ref={ref} aria-label="WebPulse capabilities preview" className="relative isolate mt-5 overflow-hidden rounded-[20px] border border-blue-200/20 bg-[#0b1a2f]/85 p-3 sm:mt-6 sm:p-4">
    <div aria-hidden="true" className="pointer-events-none absolute -right-[26%] -top-[36%] -z-10 h-[120%] w-[85%] -rotate-12 rounded-[24px] border border-blue-200/15 bg-gradient-to-br from-blue-500/20 to-transparent"/>
    <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-blue-200"><span>What we do</span><span className="flex items-center gap-1.5 text-[10px] text-blue-200/90"><i className={`h-1.5 w-1.5 rounded-full bg-[#8fc3ff] ${running?"wp-footer-blink":""}`}/>{reduced?"Manual preview":paused?"Paused":"Auto preview"}</span></div>
    <div className="grid min-h-[90px]" onPointerEnter={e=>{if(e.pointerType==="mouse")setHovered(true);}} onPointerLeave={()=>setHovered(false)} aria-live={running?"off":"polite"}>
      {previews.map((item,i)=><motion.div key={item.title} initial={false} animate={{opacity:i===active?1:0,y:reduced?0:i===active?0:5}} transition={{duration:reduced?0:.34,ease}} aria-hidden={i!==active} className="col-start-1 row-start-1 flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200/25 bg-[#25446b] text-[#b6d8ff] sm:h-14 sm:w-14"><Icon name={item.icon} className="h-6 w-6 sm:h-7 sm:w-7"/></span>
        <div className="min-w-0"><p className="text-xl font-black tracking-tight text-white sm:text-2xl">{item.title}</p><p className="mt-1 text-xs leading-relaxed text-slate-300">{item.description}</p></div>
      </motion.div>)}
    </div>
    <div className="flex gap-1.5" aria-label="Choose capability preview">{previews.map((item,i)=><button key={item.title} type="button" onClick={()=>choose(i)} aria-label={`Show ${item.title}`} aria-current={i===active?"step":undefined} className="group min-h-9 flex-1 rounded-full py-3 focus-visible:outline-2 focus-visible:outline-blue-300"><span className={`relative block h-1.5 overflow-hidden rounded-full ${i===active?"bg-blue-300/35":"bg-white/15 group-hover:bg-white/30"}`}>{i===active&&<span key={running?`play-${i}`:`hold-${i}`} className={`absolute inset-0 origin-left rounded-full bg-[#8fc3ff] ${running?"wp-footer-progress":""}`}/>}</span></button>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-lg font-light tabular-nums text-white">{String(active+1).padStart(2,"0")} <span className="text-xs text-slate-400">/ 03</span></span>
      <div className="flex gap-1.5">
        <button type="button" className={button} aria-label="Previous footer preview" onClick={()=>choose(active-1)}>←</button>
        {!reduced&&<button type="button" className={button} onClick={onToggle} aria-label={paused?"Resume footer preview and heartbeat":"Pause footer preview and heartbeat"}>{paused?"▶":"Ⅱ"}</button>}
        <button type="button" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#3b82f6] text-base font-bold text-white hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300" aria-label="Next footer preview" onClick={()=>choose(active+1)}>→</button>
      </div>
    </div>
  </div>;
}

function BrandCard({paused,onToggle,reduced,pageVisible}:{paused:boolean;onToggle:()=>void;reduced:boolean|null;pageVisible:boolean}) {
  return <div className={`${glass} flex flex-col justify-between md:col-span-2 lg:col-span-5 lg:row-span-2 lg:p-8`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-[25%] -top-[24%] -z-10 h-[60%] w-[85%] -rotate-12 rounded-[40px] border border-blue-200/20 bg-gradient-to-br from-[#3b82f6]/25 to-transparent"/>
    <div>
      <Link href="/" aria-label="WebPulse Studio home" className={`group inline-flex max-w-full items-center gap-2 rounded-lg sm:gap-3 ${focus}`}>
        <svg width="46" height="28" viewBox="0 0 46 28" fill="none" aria-hidden="true" className="shrink-0"><path d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="flex flex-wrap items-center gap-2 leading-none"><span className="bg-gradient-to-r from-white via-[#e0f2fe] to-[#93c5fd] bg-clip-text text-lg font-black tracking-[-0.015em] text-transparent sm:text-xl">WebPulse</span><span className="rounded-full border border-[#60a5fa]/35 bg-[#3b82f6]/10 px-2 py-[3px] text-[9px] font-bold uppercase tracking-[0.13em] text-[#bfdbfe]">Studio</span></span>
      </Link>
      <p className="mt-5 text-3xl font-black leading-[1.06] tracking-[-.04em] text-white sm:text-4xl">Build better.<span className="mt-1 block text-[#93c5fd]">Grow smarter.</span></p>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300">A digital studio helping businesses build modern websites, automate workflows and grow online.</p>
      <div className="mt-5 flex flex-wrap gap-2.5" aria-label="WebPulse social media">
        {social.map(s=><motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} whileHover={reduced?undefined:{y:-2,scale:1.05}} whileTap={reduced?undefined:{scale:.96}} className={`flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200/20 bg-white/5 text-blue-200 transition-colors duration-200 hover:border-[#60a5fa]/65 hover:bg-blue-500/20 hover:text-white ${focus}`}>{s.icon}</motion.a>)}
      </div>
    </div>
    <ServicePreview paused={paused} onToggle={onToggle} reduced={reduced} pageVisible={pageVisible}/>
  </div>;
}

function LinkCard({title,links,pathname,extraClass=""}:{title:string;links:readonly {label:string;href:string}[];pathname:string;extraClass?:string}) {
  return <div className={`${glass} ${extraClass}`}>
    <h4 className="mb-3 text-base font-bold tracking-tight text-white">{title}</h4>
    <ul className="grid gap-0.5">
      {links.map(link=><li key={link.href}><Link prefetch={false} href={link.href} aria-current={pathname===link.href?"page":undefined} className={`group flex min-h-9 items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm leading-snug transition-colors hover:bg-white/5 hover:text-white ${pathname===link.href?"bg-[#30517a]/65 font-bold text-[#dbeafe]":"text-slate-300"} ${focus}`}><span className="min-w-0">{link.label}</span><span aria-hidden="true" className="shrink-0 text-blue-300/60 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-100"><Icon name="arrow" className="h-3.5 w-3.5"/></span></Link></li>)}
    </ul>
  </div>;
}

function ContactCard({reduced}:{reduced:boolean|null}) {
  const [copyState,setCopyState]=useState<"idle"|"copied"|"error">("idle");
  async function copyEmail(){try{await navigator.clipboard.writeText("hello@webpulsestudio.co.uk");setCopyState("copied");}catch{setCopyState("error");}}
  return <div className={`${glass} flex flex-col gap-4 bg-gradient-to-br from-[#203f67]/95 to-[#14243d] sm:flex-row sm:items-center sm:justify-between md:col-span-2 lg:col-span-7`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-48 w-64 rotate-12 rounded-[36px] border border-blue-200/20 bg-gradient-to-br from-blue-400/20 to-transparent"/>
    <div className="min-w-0">
      <h4 className="text-base font-bold text-white">Get in touch</h4>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Icon name="mail" className="h-5 w-5 shrink-0 text-[#93c5fd]"/>
        <a href="mailto:hello@webpulsestudio.co.uk" className={`min-w-0 break-all rounded text-sm font-semibold text-[#e0edff] hover:underline ${focus}`}>hello@webpulsestudio.co.uk</a>
        <button type="button" onClick={copyEmail} aria-label={copyState==="copied"?"Email copied":"Copy email address"} className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200/20 bg-white/5 text-blue-200 hover:bg-white/10 ${focus}`}><Icon name={copyState==="copied"?"check":"copy"} className="h-4 w-4"/></button>
        <span role="status" className="text-xs text-blue-200">{copyState==="copied"?"Copied":copyState==="error"?"Copy unavailable — use the email link.":""}</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-sm text-slate-300"><Icon name="pin" className="h-5 w-5 shrink-0 text-[#93c5fd]"/>Leeds, Yorkshire, UK</div>
    </div>
    <motion.button type="button" onClick={openCalendly} whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.97}} className={blueButton+" shrink-0 self-start sm:self-center"}>Book a Strategy Call <Icon name="arrow" className="h-4 w-4"/></motion.button>
  </div>;
}

function HeartbeatSignature({paused,reduced,pageVisible}:{paused:boolean;reduced:boolean|null;pageVisible:boolean}) {
  const ref=useRef<HTMLDivElement>(null);
  const visible=useInView(ref,{amount:"some"});
  const gradientId=useId().replace(/:/g,"");
  const running=visible&&pageVisible&&!paused&&!reduced;
  const path="M0 40 H330 L348 30 L363 50 L380 40 H438 L459 18 L478 72 L500 6 L524 65 L545 40 H600 L618 30 L633 50 L650 40 H1000";
  return <div ref={ref} aria-hidden="true" className="relative mt-9 overflow-hidden rounded-[24px] border border-[#93c5fd]/15 bg-gradient-to-b from-[#132842]/80 to-[#0b192c] px-3 pb-4 pt-3 text-center sm:mt-12 sm:rounded-[32px] sm:px-8 sm:pb-7 sm:pt-5">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#3b82f628,transparent_70%)]"/>
    <div className="pointer-events-none absolute inset-0 opacity-45" style={{backgroundImage:"linear-gradient(#91b9f014 1px,transparent 1px),linear-gradient(90deg,#91b9f014 1px,transparent 1px)",backgroundSize:"24px 24px",maskImage:"radial-gradient(ellipse,#000,transparent 90%)"}}/>
    <svg viewBox="0 0 1000 80" className="relative mx-auto block h-auto w-full max-w-5xl" fill="none" aria-hidden="true">
      <defs><linearGradient id={gradientId}><stop offset="0%" stopColor="#3b82f6" stopOpacity="0"/><stop offset="25%" stopColor="#3b82f6" stopOpacity=".6"/><stop offset="50%" stopColor="#93c5fd"/><stop offset="75%" stopColor="#3b82f6" stopOpacity=".6"/><stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/></linearGradient></defs>
      <path d={path} stroke={`url(#${gradientId})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={path} stroke="#60a5fa" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" pathLength="100" strokeDasharray="9 91" className={`wp-footer-heartbeat ${running?"wp-footer-running":""}`} style={{filter:"drop-shadow(0 0 4px #60a5fa)"}}/>
    </svg>
    <div className="relative mx-auto mt-0 w-fit max-w-full overflow-hidden">
      <p className="whitespace-nowrap bg-gradient-to-b from-white via-[#b7d1f5] to-[#527bad] bg-clip-text font-black leading-[1.03] tracking-[-.07em] text-transparent text-[clamp(2.5rem,10vw,8.5rem)]">WebPulse</p>
      <div className={`wp-footer-sweep pointer-events-none absolute inset-y-0 -left-[45%] w-[35%] skew-x-[-19deg] bg-gradient-to-r from-transparent via-white/12 to-transparent ${running?"wp-footer-running":""}`}/>
    </div>
    <p className="relative mt-1 text-[9px] font-bold uppercase tracking-[.46em] text-blue-200 sm:mt-2 sm:text-xs">Studio</p>
  </div>;
}

function transitionColor(pathname:string) {
  if(pathname==="/privacy"||pathname==="/terms")return "#ffffff";
  if(["/portfolio","/pricing","/faq"].includes(pathname))return "#e9eef5";
  return "#f5f9ff";
}

export default function Footer() {
  const year=new Date().getFullYear();
  const pathname=usePathname();
  const explorePath=explorePages.includes(pathname)?pathname:"/";
  const quickLinks=[...navLinks,{href:explorePath+"#explore",label:"Resources / Guides"}];
  const reduced=useReducedMotion();
  const [paused,setPaused]=useState(false);
  const [pageVisible,setPageVisible]=useState(true);
  useEffect(()=>{
    const sync=()=>setPageVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange",sync);
    return ()=>document.removeEventListener("visibilitychange",sync);
  },[]);

  return <footer data-nav-theme="dark" data-static-headings="true" className="relative overflow-hidden bg-[#091426]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24" style={{background:`linear-gradient(180deg,${transitionColor(pathname)} 0%,#b9cde5 24%,#56739a 50%,#172c46 76%,#091426 100%)`}}/>
    <div aria-hidden="true" data-nav-theme="light" className="pointer-events-none absolute inset-x-0 top-0 h-8"/>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-24" style={{backgroundImage:"radial-gradient(ellipse 65% 38% at 10% 0%,rgba(59,130,246,.13),transparent 65%),radial-gradient(ellipse 60% 45% at 100% 45%,rgba(56,112,190,.12),transparent 65%)"}}/>
    <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-14 lg:pt-24">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        <BrandCard paused={paused} onToggle={()=>setPaused(p=>!p)} reduced={reduced} pageVisible={pageVisible}/>
        <LinkCard title="Quick Links" links={quickLinks} pathname={pathname} extraClass="lg:col-span-4"/>
        <LinkCard title="Services" links={services} pathname={pathname} extraClass="lg:col-span-3"/>
        <ContactCard reduced={reduced}/>
      </div>

      {/* Preserve the original robot, exact card positioning, newsletter form and animation. */}
      <FooterGuardian />

      <HeartbeatSignature paused={paused} reduced={reduced} pageVisible={pageVisible}/>
      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row">
        <p className="text-center text-xs leading-relaxed text-slate-400 sm:text-left">© {year} Webpulse Studio. Trading name of Aurapulse Ltd. Registered in England &amp; Wales.</p>
        <div className="flex flex-wrap justify-center gap-5">
          {[{label:"Privacy Policy",href:"/privacy"},{label:"Terms of Service",href:"/terms"}].map(item=><Link key={item.href} href={item.href} className={`inline-flex min-h-11 items-center rounded text-xs font-medium text-slate-300 transition-colors hover:text-white ${focus}`}>{item.label}</Link>)}
        </div>
      </div>
    </div>
    <style>{`
      @keyframes wpFooterBlink{0%,100%{opacity:1}50%{opacity:.42}}
      @keyframes wpFooterProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
      @keyframes wpFooterHeartbeat{0%{stroke-dashoffset:100;opacity:0}12%{opacity:1}88%{opacity:1}100%{stroke-dashoffset:0;opacity:0}}
      @keyframes wpFooterSweep{0%,12%{transform:translateX(0) skewX(-19deg);opacity:0}25%{opacity:.65}75%{opacity:.65}90%,100%{transform:translateX(440%) skewX(-19deg);opacity:0}}
      .wp-footer-blink{animation:wpFooterBlink 1.5s ease-in-out infinite}
      .wp-footer-progress{animation:wpFooterProgress 3s linear both}
      .wp-footer-heartbeat,.wp-footer-sweep{opacity:0}
      .wp-footer-heartbeat.wp-footer-running{animation:wpFooterHeartbeat 3s linear infinite}
      .wp-footer-sweep.wp-footer-running{animation:wpFooterSweep 6s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){.wp-footer-blink,.wp-footer-progress,.wp-footer-heartbeat,.wp-footer-sweep{animation:none!important}.wp-footer-heartbeat,.wp-footer-sweep{opacity:0!important}}
    `}</style>
  </footer>;
}
