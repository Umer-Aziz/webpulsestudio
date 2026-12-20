"use client";

import FooterGuardian from "./FooterGuardian";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, type PointerEvent } from "react";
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

const emailAddress = "hello@webpulsestudio.co.uk";
const lightFocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";
const darkFocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300";
const glassCard = "wp-f3-card relative isolate min-w-0 overflow-hidden rounded-[22px] border border-white/90 p-4 shadow-[0_16px_36px_-28px_#315a90] sm:rounded-[26px] sm:p-5";

type Glyph = "arrow" | "mail" | "pin" | "copy" | "check";
function Icon({ name, className = "h-4 w-4" }: { name: Glyph; className?: string }) {
  const paths: Record<Glyph, string> = {
    arrow: "M5 19 19 5M6 5h13v13",
    mail: "M3 6h18v12H3V6Zm0 1 9 6 9-6",
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    copy: "M8 8h13v13H8V8Zm8-3V3H3v13h2",
    check: "m5 12 5 5L19 7",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

function trackLight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--wp-f3-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--wp-f3-y", `${event.clientY - bounds.top}px`);
}

function BrandPanel({ reduced }: { reduced: boolean | null }) {
  return <div onPointerMove={reduced ? undefined : trackLight} className={`${glassCard} flex flex-col justify-between border-[#dae4f3]/60 bg-[#101114] text-white md:col-span-2 lg:col-span-5`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-[12%] -top-[30%] -z-10 h-[120%] w-[60%] -rotate-12 rounded-[32px] border border-blue-200/15 bg-gradient-to-br from-[#3b82f6]/30 via-[#274a78]/20 to-transparent"/>
    <div>
      <Link href="/" aria-label="WebPulse Studio home" className={`inline-flex max-w-full items-center gap-2 rounded-lg ${darkFocus}`}>
        <svg aria-hidden="true" width="40" height="24" viewBox="0 0 46 28" fill="none" className="shrink-0"><path d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span className="flex flex-wrap items-center gap-2 leading-none"><span className="text-base font-black tracking-[-.015em] text-white">WebPulse</span><span className="rounded-full border border-[#60a5fa]/35 bg-[#3b82f6]/10 px-2 py-[3px] text-[9px] font-bold uppercase tracking-[.13em] text-blue-200">Studio</span></span>
      </Link>
      <p className="mt-4 text-2xl font-black leading-tight tracking-[-.035em] sm:text-3xl">Have a project <span className="text-[#93c5fd]">in mind?</span></p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">A digital studio helping businesses build modern websites, automate workflows and grow online.</p>
    </div>
    <motion.button type="button" onClick={openCalendly} whileHover={reduced?undefined:{y:-2}} whileTap={reduced?undefined:{scale:.98}} className={`mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#0647ed] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-600 ${darkFocus}`}>Book a Strategy Call <Icon name="arrow"/></motion.button>
  </div>;
}

function DirectoryPanel({ title, links, pathname, blue = false, reduced }: { title: string; links: readonly {label:string;href:string}[]; pathname:string; blue?:boolean; reduced:boolean|null }) {
  return <div onPointerMove={reduced ? undefined : trackLight} className={`${glassCard} text-[#101828] ${blue?"bg-gradient-to-br from-[#cce3fa] to-[#accdf2] lg:col-span-3":"bg-white/80 lg:col-span-4"}`}>
    <h4 className="mb-3 text-lg font-black tracking-tight text-[#101828]">{title}</h4>
    <ul className={`grid grid-cols-2 gap-x-2 gap-y-0.5 ${blue ? "lg:grid-cols-1 xl:grid-cols-2" : ""}`}>
      {links.map(link=><li key={link.href} className="min-w-0"><Link href={link.href} prefetch={false} aria-current={pathname===link.href?"page":undefined} className={`group flex min-h-9 items-center justify-between gap-1 rounded-lg px-1.5 py-1.5 text-xs font-semibold leading-snug transition-colors sm:text-sm ${pathname===link.href?"bg-[#0647ed] text-white":"text-[#334155] hover:bg-white/75 hover:text-[#1748a6]"} ${lightFocus}`}><span>{link.label}</span><Icon name="arrow" className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"/></Link></li>)}
    </ul>
  </div>;
}

function ContactDock({ reduced }: { reduced: boolean | null }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }
  return <div onPointerMove={reduced ? undefined : trackLight} className={`${glassCard} flex flex-wrap items-center justify-between gap-3 bg-white/75 !py-3 md:col-span-2 lg:col-span-12`}>
    <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e4efff] text-[#0647ed]"><Icon name="mail" className="h-5 w-5"/></span>
        <a href={`mailto:${emailAddress}`} className={`min-w-0 break-all rounded text-xs font-bold text-[#1748a6] hover:underline sm:text-sm ${lightFocus}`}>{emailAddress}</a>
        <button type="button" onClick={copyEmail} aria-label={copyState==="copied"?"Email copied":"Copy email address"} className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white/90 text-[#1748a6] transition-colors hover:bg-blue-50 ${lightFocus}`}><Icon name={copyState==="copied"?"check":"copy"}/></button>
        <span role="status" className="text-xs text-slate-600">{copyState==="copied"?"Copied":copyState==="error"?"Use the email link instead.":""}</span>
      </div>
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e4efff] text-[#0647ed]"><Icon name="pin" className="h-5 w-5"/></span>Leeds, Yorkshire, UK</div>
    </div>
    <div className="flex shrink-0 flex-wrap gap-1.5" aria-label="WebPulse social media">
      {social.map(s=><motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} whileHover={reduced?undefined:{y:-2,scale:1.05}} whileTap={reduced?undefined:{scale:.96}} className={`flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4ff] text-[#1748a6] transition-colors hover:border-blue-300 hover:bg-[#0647ed] hover:text-white ${lightFocus}`}>{s.icon}</motion.a>)}
    </div>
  </div>;
}

function transitionColor(pathname: string) {
  if (pathname === "/privacy" || pathname === "/terms") return "#ffffff";
  if (["/portfolio","/pricing","/faq"].includes(pathname)) return "#e9eef5";
  return "#f5f9ff";
}

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const explorePath = explorePages.includes(pathname) ? pathname : "/";
  const quickLinks = [...navLinks, { href: explorePath + "#explore", label: "Resources / Guides" }];
  const reduced = useReducedMotion();
  const bentoRef = useRef<HTMLDivElement>(null);
  const visible = useInView(bentoRef, { once: true, amount: "some" });

  return <footer data-nav-theme="light" data-static-headings="true" className="relative overflow-hidden bg-[#e9eef5]">
    <div data-nav-theme="light" className="relative isolate px-3 pb-5 pt-5 sm:px-6 sm:pb-7 sm:pt-7" style={{background:`linear-gradient(180deg,${transitionColor(pathname)} 0%,#e9eef5 32%,#d6e4f5 100%)`}}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><div className="absolute -right-[8%] -top-[22%] h-[180%] w-[53%] -rotate-12 rounded-[40px] border border-white/65 bg-gradient-to-br from-white/40 to-[#a9c9ee]/25"/></div>
      <div ref={bentoRef} className={`mx-auto grid max-w-[1440px] grid-cols-1 gap-2.5 rounded-[28px] border-[4px] border-white/85 bg-[#dfe9f5]/70 p-3 shadow-[0_20px_52px_-38px_#64748b] md:grid-cols-2 sm:rounded-[34px] sm:p-4 lg:grid-cols-12 lg:gap-3 lg:p-5 ${visible&&!reduced?"wp-f3-revealed":""}`}>
        <BrandPanel reduced={reduced}/>
        <DirectoryPanel title="Explore." links={quickLinks} pathname={pathname} reduced={reduced}/>
        <DirectoryPanel title="Solutions." links={services} pathname={pathname} blue reduced={reduced}/>
        <ContactDock reduced={reduced}/>
      </div>
    </div>
    <div data-nav-theme="dark" className="relative overflow-hidden bg-[#091426]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-9" style={{background:"linear-gradient(180deg,#d6e4f5 0%,#91b5dc 24%,#2e496a 58%,#091426 100%)"}}/>
      <div aria-hidden="true" data-nav-theme="light" className="pointer-events-none absolute inset-x-0 top-0 h-3"/>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-9" style={{backgroundImage:"radial-gradient(ellipse 68% 46% at 10% -12%, rgba(59,130,246,0.16), transparent 62%), radial-gradient(ellipse 52% 42% at 100% 10%, rgba(6,182,212,0.12), transparent 60%)"}}/>
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-7 pt-1 sm:px-6 lg:px-8 lg:pb-8">
        {/* The original newsletter and its peeking 3D robot remain completely unchanged. */}
        <FooterGuardian/>
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 sm:flex-row">
          <p className="text-center text-xs leading-relaxed text-slate-400 sm:text-left">© {year} Webpulse Studio. Trading name of Aurapulse Ltd. Registered in England &amp; Wales.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[{label:"Privacy Policy",href:"/privacy"},{label:"Terms of Service",href:"/terms"}].map(item=><Link key={item.href} href={item.href} className={`inline-flex min-h-10 items-center rounded text-xs text-slate-300 transition-colors hover:text-white ${darkFocus}`}>{item.label}</Link>)}
          </div>
        </div>
      </div>
    </div>
    <style>{`
      .wp-f3-card{transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease;--wp-f3-x:50%;--wp-f3-y:50%}
      .wp-f3-card::before,.wp-f3-card::after{content:"";position:absolute;pointer-events:none;z-index:-1;opacity:0}
      .wp-f3-card::before{inset:0;background:radial-gradient(220px circle at var(--wp-f3-x) var(--wp-f3-y),rgba(255,255,255,.25),transparent 72%);transition:opacity .28s ease}
      .wp-f3-card::after{inset:-20% auto -20% -45%;width:38%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.26),transparent);transform:translateX(0) skewX(-18deg)}
      .wp-f3-revealed>.wp-f3-card::after{animation:wpF3GlassSweep 1.35s cubic-bezier(.2,.65,.35,1) both}
      .wp-f3-revealed>.wp-f3-card:nth-child(2)::after{animation-delay:.11s}
      .wp-f3-revealed>.wp-f3-card:nth-child(3)::after{animation-delay:.22s}
      .wp-f3-revealed>.wp-f3-card:nth-child(4)::after{animation-delay:.33s}
      @keyframes wpF3GlassSweep{0%{opacity:0;transform:translateX(0) skewX(-18deg)}25%{opacity:1}75%{opacity:.8}100%{opacity:0;transform:translateX(440%) skewX(-18deg)}}
      @media(hover:hover) and (pointer:fine){.wp-f3-card:hover{transform:translateY(-2px);box-shadow:0 18px 36px -23px rgba(38,88,145,.38)}.wp-f3-card:hover::before{opacity:1}}
      @media(hover:none){.wp-f3-card:active::before{opacity:.65}}
      @media(prefers-reduced-motion:reduce){.wp-f3-card{transition:none!important;transform:none!important}.wp-f3-card::before,.wp-f3-card::after{animation:none!important;opacity:0!important;transition:none!important}}
    `}</style>
  </footer>;
}
