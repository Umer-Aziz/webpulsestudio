"use client";

import FooterGuardian from "./FooterGuardian";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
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

function ClosingMessage() {
  return <div className="min-w-0">
    <Link href="/" aria-label="WebPulse Studio home" className={`inline-flex max-w-full items-center gap-2 rounded ${lightFocus}`}>
      <svg aria-hidden="true" width="29" height="18" viewBox="0 0 46 28" fill="none" className="shrink-0"><path d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14" stroke="#3678df" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><path className="wp-footer-heartbeat-signal" pathLength="100" d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14" stroke="#0850ed" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <span className="flex flex-wrap items-center gap-1.5 leading-none"><span className="text-base font-black tracking-tight text-[#132b58]">WebPulse</span><span className="rounded-full border border-blue-200 bg-blue-100/65 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[.1em] text-[#1748a6]">Studio</span></span>
    </Link>
    <p className="mt-5 text-[10px] font-bold uppercase tracking-[.16em] text-[#1748a6]">Your next move</p>
    <h2 className="mt-2 text-[clamp(1.85rem,3vw,2.65rem)] font-black leading-[1.1] tracking-[-.045em] text-[#101828]">Let’s build something <span className="text-[#0647ed]">amazing together.</span></h2>
    <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">A digital studio helping businesses build modern websites, automate workflows and grow online.</p>
    <button type="button" onClick={openCalendly} className={`wp-footer-action mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0647ed] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1848c4] ${lightFocus}`}>Book a Strategy Call <Icon name="arrow"/></button>
  </div>;
}

function Directory({ title, links, pathname }: { title: string; links: readonly {label:string;href:string}[]; pathname:string }) {
  return <nav aria-label={title} className="min-w-0">
    <h3 className="mb-2 text-sm font-extrabold tracking-tight text-[#101828] sm:text-base">{title}</h3>
    <ul className="space-y-0.5">
      {links.map(link => <li key={link.href} className="min-w-0">
        <Link href={link.href} prefetch={false} aria-current={pathname===link.href?"page":undefined} className={`wp-footer-link group inline-flex min-h-9 max-w-full items-center gap-1.5 rounded py-1 text-xs font-medium leading-snug sm:text-sm ${pathname===link.href?"text-[#0647ed] font-bold":"text-slate-600 hover:text-[#1748a6]"} ${lightFocus}`}><span>{link.label}</span><Icon name="arrow" className="h-3 w-3 shrink-0 opacity-40"/></Link>
      </li>)}
    </ul>
  </nav>;
}

function ContactLine() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }
  return <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3">
    <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
      <div className="flex min-w-0 max-w-full items-center gap-2">
        <Icon name="mail" className="h-4 w-4 shrink-0 text-[#1748a6]"/>
        <a href={`mailto:${emailAddress}`} className={`min-w-0 break-all rounded text-xs font-bold text-[#1748a6] hover:underline sm:text-sm ${lightFocus}`}>{emailAddress}</a>
        <div className="relative shrink-0">
          <button type="button" onClick={copyEmail} aria-label={copyState==="copied"?"Email copied":"Copy email address"} className={`wp-footer-action flex h-10 w-10 items-center justify-center rounded-full text-[#1748a6] hover:bg-white/75 ${lightFocus}`}><Icon name={copyState==="copied"?"check":"copy"}/></button>
          <span role="status" className={copyState==="idle"?"sr-only":"absolute bottom-full right-0 z-10 mb-1 w-max max-w-[180px] rounded-md bg-[#132b58] px-2 py-1 text-xs text-white shadow"}>{copyState==="copied"?"Copied":copyState==="error"?"Use the email link instead.":""}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm"><Icon name="pin" className="h-4 w-4 shrink-0 text-[#1748a6]"/>Leeds, Yorkshire, UK · Serving worldwide</div>
    </div>
    <div className="flex flex-wrap gap-1" aria-label="WebPulse social media">
      {social.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`wp-footer-action flex h-11 w-11 items-center justify-center rounded-full text-[#1748a6] hover:bg-white/85 hover:text-[#0647ed] ${lightFocus}`}>{s.icon}</a>)}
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
  const surfaceRef = useRef<HTMLDivElement>(null);
  const inView = useInView(surfaceRef, { amount: "some" });

  return <footer data-nav-theme="light" data-static-headings="true" className="relative overflow-hidden px-2 py-4 sm:px-6 sm:py-6" style={{background:`linear-gradient(180deg,${transitionColor(pathname)},#e5edf7)`}}>
    <div ref={surfaceRef} className={`wp-editorial-footer relative isolate mx-auto max-w-[1440px] min-w-0 overflow-hidden rounded-[24px] border border-white/95 bg-[#edf3fa] px-4 pb-2 pt-5 shadow-[0_16px_44px_-35px_#315a90] sm:rounded-[30px] sm:px-7 sm:pt-7 lg:px-8 ${inView?"wp-editorial-visible":""}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/75 via-transparent to-[#c6dcf4]/65"/>
      <div aria-hidden="true" className="wp-footer-ambient pointer-events-none absolute -z-10"/>
      <div className="grid min-w-0 items-start gap-x-7 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)] xl:grid-cols-[minmax(0,1.08fr)_minmax(0,.95fr)_minmax(0,1fr)] xl:items-center">
        <ClosingMessage/>
        <div className="grid min-w-0 grid-cols-2 gap-4 border-t border-slate-300/65 pt-4 md:border-t-0 md:pt-0 xl:border-l xl:pl-6">
          <Directory title="Explore" links={quickLinks} pathname={pathname}/>
          <Directory title="Solutions" links={services} pathname={pathname}/>
        </div>
        <div className="relative min-w-0 md:col-start-2 md:row-start-1 md:row-span-2 md:self-center xl:col-start-auto xl:row-start-auto xl:row-span-1">
          <FooterGuardian/>
        </div>
      </div>
      <div aria-hidden="true" className="wp-footer-rule relative mt-5 h-px overflow-hidden bg-[#b7c9df]/75"><span className="wp-footer-light absolute inset-0"/></div>
      <ContactLine/>
      <div className="flex flex-col items-start justify-between gap-1 border-t border-slate-300/60 py-2.5 sm:flex-row sm:items-center sm:gap-3">
        <p className="text-[11px] leading-relaxed text-slate-600">© {year} Webpulse Studio. Trading name of Aurapulse Ltd. Registered in England &amp; Wales.</p>
        <div className="flex shrink-0 flex-wrap gap-4">
          {[{label:"Privacy Policy",href:"/privacy"},{label:"Terms of Service",href:"/terms"}].map(item => <Link key={item.href} href={item.href} className={`wp-footer-link inline-flex min-h-9 items-center rounded text-xs text-slate-600 hover:text-[#1748a6] ${lightFocus}`}>{item.label}</Link>)}
        </div>
      </div>
    </div>
    <style>{`
      .wp-footer-ambient{inset:0;background:radial-gradient(ellipse at 88% 24%,rgba(67,133,219,.30),transparent 43%),radial-gradient(ellipse at 32% 0%,rgba(195,222,255,.46),transparent 47%);transform-origin:75% 35%;animation:wpFooterAmbient 14s ease-in-out infinite alternate paused}
      .wp-footer-light{background:linear-gradient(90deg,transparent 37%,rgba(48,110,213,.65) 48%,rgba(255,255,255,.9) 50%,rgba(48,110,213,.65) 52%,transparent 63%);animation:wpFooterLight 9s ease-in-out infinite paused;transform:translateX(-65%)}
      .wp-footer-heartbeat-signal{stroke-dasharray:28 100;stroke-dashoffset:28;opacity:0;filter:drop-shadow(0 0 2px #60a5fa);animation:wpFooterHeartbeat 3s linear infinite paused}
      .wp-editorial-visible .wp-footer-ambient,.wp-editorial-visible .wp-footer-light,.wp-editorial-visible .wp-footer-heartbeat-signal{animation-play-state:running}
      @keyframes wpFooterHeartbeat{0%{stroke-dashoffset:28;opacity:0}8%{opacity:1}55%{stroke-dashoffset:-100;opacity:1}62%,100%{stroke-dashoffset:-100;opacity:0}}
      .wp-footer-action{transition:transform .28s cubic-bezier(.22,1,.36,1),background-color .25s,color .25s,box-shadow .25s}
      .wp-footer-link{transition:color .22s ease;text-underline-offset:4px}
      .wp-footer-link svg{transition:transform .25s cubic-bezier(.22,1,.36,1),opacity .25s ease}
      @keyframes wpFooterAmbient{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-2%,1%,0) scale(1.08)}}
      @keyframes wpFooterLight{0%,10%{transform:translateX(-65%)}75%,100%{transform:translateX(65%)}}
      @media(hover:hover) and (pointer:fine){.wp-footer-action:hover{transform:translateY(-2px);box-shadow:0 9px 18px -11px rgba(25,78,164,.4)}.wp-footer-link:hover span{text-decoration:underline;text-decoration-color:#60a5fa}.wp-footer-link:hover svg{transform:translate(2px,-2px);opacity:1}}
      .wp-footer-action:active{transform:scale(.97)}
      @media(prefers-reduced-motion:reduce){.wp-footer-heartbeat-signal{animation:none!important;opacity:0!important}.wp-footer-ambient,.wp-footer-light{animation:none!important;transform:none!important}.wp-footer-action,.wp-footer-link,.wp-footer-link svg{transition:none!important;transform:none!important}}
    `}</style>
  </footer>;
}
