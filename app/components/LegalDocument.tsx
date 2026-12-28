"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Kind = "terms" | "privacy";
type SearchResult = { id: string; label: string; count: number };
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0647ed]";
const sectionId = (title: string) => title.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const normalize = (text: string) => text.trim().replace(/\s+/g, " ");
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Icon({ name, className = "h-4 w-4" }: { name: "search" | "link" | "check" | "print" | "chevron" | "close" | "shield" | "document"; className?: string }) {
  const paths = {
    search: "M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    link: "M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m2 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2",
    check: "m5 12 4 4L19 6",
    print: "M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm10-3h2",
    chevron: "m6 9 6 6 6-6",
    close: "m6 6 12 12M18 6 6 18",
    shield: "M12 3 4 6v6c0 4 3 7 8 9 5-2 8-5 8-9V6l-8-3Zm-4 9 3 3 5-6",
    document: "M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6",
  };
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

// Decorative, original illustrations. All document controls and legal text remain outside the artwork.
function LegalHeroIllustration({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const glass = `${id}-glass`, blue = `${id}-blue`;
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) node.dataset.playing = entry.isIntersecting ? "true" : "false"; }, { rootMargin: "40px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} aria-hidden="true" className="wp-legal-art pointer-events-none relative mx-auto w-full max-w-[370px] min-w-0 select-none">
    <svg viewBox="0 0 360 198" width="360" height="198" fill="none" className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#ffffff" stopOpacity=".97"/><stop offset="1" stopColor="#c1daf8" stopOpacity=".82"/></linearGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#6bb8ff"/><stop offset=".64" stopColor="#236be5"/><stop offset="1" stopColor="#0647ed"/></linearGradient>
      </defs>
      {kind === "privacy" ? <>
        {/* Connected data nodes feeding a protected core; no real data or status is implied. */}
        <path d="M62 49H106Q120 49 120 63V75H143M70 128H106Q120 128 120 114V100H143M222 87H252Q263 87 263 70V61H287M222 115H252Q263 115 263 133V145H287" stroke="#769ccb" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="5 6" opacity=".65"/>
        <path className="wp-art-flow" d="M62 49H106Q120 49 120 63V75H143M70 128H106Q120 128 120 114V100H143M222 87H252Q263 87 263 70V61H287M222 115H252Q263 115 263 133V145H287" stroke="#0647ed" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="9 46"/>
        <g className="wp-art-float wp-art-offset" >
          <rect x="15" y="24" width="66" height="49" rx="12" fill={`url(#${glass})`} stroke="white" strokeWidth="1.6"/>
          <circle cx="32" cy="43" r="6" fill="#5f9de8"/><path d="M44 39h24M44 47h15M26 60h42" stroke="#78a1d0" strokeWidth="3" strokeLinecap="round"/>
          <rect x="24" y="104" width="68" height="47" rx="12" fill={`url(#${glass})`} stroke="white" strokeWidth="1.6"/>
          <path d="M36 119h43M36 128h29M36 137h20" stroke="#82a9d5" strokeWidth="3" strokeLinecap="round"/>
          <circle className="wp-art-indicator" cx="78" cy="137" r="3.5" fill="#0647ed"/>
        </g>
        <g className="wp-art-float wp-art-offset-two">
          <rect x="279" y="37" width="65" height="47" rx="12" fill={`url(#${glass})`} stroke="white" strokeWidth="1.6"/>
          <path d="M292 51h39M292 60h28M292 69h35" stroke="#83a9d3" strokeWidth="3" strokeLinecap="round"/>
          <rect x="281" y="123" width="61" height="45" rx="12" fill={`url(#${glass})`} stroke="white" strokeWidth="1.6"/>
          <circle cx="298" cy="145" r="8" fill="#d1e3fc"/><path d="m294 145 3 3 5-6" stroke="#2d73d9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M312 139h17m-17 9h13" stroke="#83a9d3" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <g className="wp-art-float wp-art-core">
          <rect x="137" y="29" width="105" height="141" rx="22" fill="#93b7ea" opacity=".35" transform="rotate(9 189 99)"/>
          <rect x="124" y="20" width="112" height="152" rx="24" fill={`url(#${glass})`} stroke="white" strokeWidth="1.8"/>
          <rect x="134" y="31" width="92" height="130" rx="18" fill={`url(#${blue})`} stroke="#a6d2ff" strokeWidth="1.2"/>
          <path d="M180 49 150 61v24c0 24 14 39 30 47 16-8 30-23 30-47V61l-30-12Z" fill="white" fillOpacity=".16" stroke="#eaf6ff" strokeWidth="2.8" strokeLinejoin="round"/>
          <path className="wp-art-draw" pathLength="100" d="m164 88 11 12 21-24" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M144 141h72" stroke="#a8d2ff" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round"/>
          <rect className="wp-art-scan" x="142" y="41" width="76" height="2" rx="1" fill="#ddf3ff"/>
          <circle className="wp-art-indicator" cx="180" cy="150" r="3" fill="#fff"/>
        </g>
      </> : <>
        {/* Layered sheets with a drawn signature and a completing checkmark. */}
        <path d="M24 67H90M18 101H78M39 137H100M264 45h59M276 95h65M257 151h68" stroke="#91b2db" strokeWidth="1.8" strokeDasharray="5 7" strokeLinecap="round"/>
        <path className="wp-art-flow" d="M24 67H90M18 101H78M39 137H100M264 45h59M276 95h65M257 151h68" stroke="#4b8ae8" strokeWidth="2.4" strokeDasharray="8 46" strokeLinecap="round"/>
        <g transform="rotate(-13 169 99)"><g className="wp-art-float wp-art-offset">
          <rect x="100" y="30" width="131" height="144" rx="13" fill="#b2d0f4" stroke="white" strokeWidth="1.5"/>
          <path d="M113 48h103M113 57h60" stroke="#e7f2ff" strokeWidth="2.5" strokeLinecap="round"/>
        </g></g>
        <g transform="rotate(11 202 97)"><rect x="137" y="21" width="132" height="150" rx="13" fill="#a1bfeb" fillOpacity=".7" stroke="white" strokeWidth="1.4"/></g>
        <g className="wp-art-float wp-art-core">
          <path d="M123 12h92l30 29v134a10 10 0 0 1-10 10H123a11 11 0 0 1-11-11V23a11 11 0 0 1 11-11Z" fill={`url(#${glass})`} stroke="white" strokeWidth="1.8"/>
          <path d="M215 12v19a10 10 0 0 0 10 10h20" fill="#d0e3fa" stroke="#a5c5e9" strokeWidth="1.3"/>
          <rect x="130" y="32" width="11" height="11" rx="3" fill="#427fe0"/><path d="m133 37 2 2 3-4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M149 37h41M130 54h96" stroke="#1f61c6" strokeWidth="3" strokeLinecap="round" opacity=".7"/>
          <path d="M130 69h94M130 80h78M130 91h94M130 102h65M130 113h84" stroke="#a1bddd" strokeWidth="3" strokeLinecap="round"/>
          <path d="M130 135h94" stroke="#a1bddd" strokeWidth="1.2" strokeDasharray="3 5"/>
          <path className="wp-art-draw" pathLength="100" d="M134 153c8-6 19-18 12-16-7 2-15 23-7 20 6-2 18-16 17-10-1 4-5 12 1 7 7-6 12-14 13-9 0 8 6 6 10 3 5-4 7-7 10-4 4 5 13 1 20-1" stroke="#0c55d6" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M130 164h83" stroke="#9bbce5" strokeWidth="1.4" strokeLinecap="round"/>
          <g className="wp-art-badge">
            <rect x="216" y="125" width="64" height="56" rx="17" fill={`url(#${blue})`} stroke="#d0e9ff" strokeWidth="1.6"/>
            <path className="wp-art-check" pathLength="100" d="m233 153 10 10 20-23" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>
      </>}
    </svg>
  </div>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  const id = sectionId(title);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  async function copyLink() {
    clearTimeout(copyTimer.current);
    try {
      const url = new URL(window.location.href);
      url.hash = id;
      await navigator.clipboard.writeText(url.href);
      setCopyState("copied");
    } catch { setCopyState("error"); }
    copyTimer.current = setTimeout(() => setCopyState("idle"), 2200);
  }
  return <section id={id} tabIndex={-1} data-legal-section={title} className="wp-legal-section border-t border-wp-line py-6 first:border-t-0 sm:py-8">
    <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
      <h2 className="wp-legal-section-title min-w-0 text-xl font-extrabold leading-snug tracking-[-.025em] text-wp-ink sm:text-2xl">{title}</h2>
      <div className="wp-legal-copy relative shrink-0">
        <button type="button" onClick={copyLink} aria-label={`Copy link to ${title}`} title="Copy section link" className={`wp-legal-interactive flex h-9 w-9 items-center justify-center rounded-full border border-wp-line bg-wp-surface/70 text-wp-accent hover:bg-wp-surface ${focus}`}><Icon name={copyState === "copied" ? "check" : "link"}/></button>
        <span role="status" className={copyState === "idle" ? "sr-only" : "absolute right-0 top-full z-10 mt-1 w-max rounded-md bg-[#132b58] px-2 py-1 text-xs text-white"}>{copyState === "copied" ? "Link copied" : copyState === "error" ? "Copy unavailable" : ""}</span>
      </div>
    </div>
    <div className="wp-legal-prose text-[15px] leading-[1.8] text-wp-muted sm:text-base [&_a]:break-words [&_li]:pl-0.5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-wp-ink [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul:last-child]:mb-0">{children}</div>
  </section>;
}

// Build DOM ranges without rewriting React-owned legal text. Whole paragraphs remain readable.
function matchRanges(block: HTMLElement, pattern: RegExp): Range[] {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const parts: { node: Text; start: number; end: number }[] = [];
  let text = "";
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const value = node.textContent ?? "";
    if (!value) continue;
    parts.push({ node: node as Text, start: text.length, end: text.length + value.length });
    text += value;
  }
  const ranges: Range[] = [];
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0, end = start + match[0].length;
    const first = parts.find(part => part.start <= start && part.end > start);
    const last = parts.find(part => part.start < end && part.end >= end);
    if (!first || !last) continue;
    const range = document.createRange();
    range.setStart(first.node, start - first.start);
    range.setEnd(last.node, end - last.start);
    ranges.push(range);
  }
  return ranges;
}

function readingProgress(top: number, height: number, viewportHeight: number, offset: number) {
  return Math.round(Math.max(0, Math.min(1, (offset - top) / Math.max(1, height - viewportHeight + offset))) * 100);
}

export default function LegalDocument({ kind, lastUpdated, sections, children }: { kind: Kind; lastUpdated: string; sections: string[]; children: ReactNode }) {
  const articleRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [active, setActive] = useState(sectionId(sections[0] ?? ""));
  const [progress, setProgress] = useState(0);
  const [panelOpen, setPanelOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searching = normalize(query).length > 0;
  const title = kind === "terms" ? "Terms of Service" : "Privacy Policy";

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    const nodes = [...article.querySelectorAll<HTMLElement>("[data-legal-section]")];
    let frame = 0;
    let marked: HTMLElement | undefined;
    const update = () => {
      frame = 0;
      const offset = window.innerWidth < 1024 ? 153 : 106;
      const rect = article.getBoundingClientRect();
      setProgress(readingProgress(rect.top, rect.height, window.innerHeight, offset));
      const section = nodes.reduce<HTMLElement | undefined>((last, node) => node.getBoundingClientRect().top <= offset + 12 ? node : last, nodes[0]);
      if (section && section !== marked) {
        marked?.removeAttribute("data-legal-active");
        section.setAttribute("data-legal-active", "true");
        marked = section;
        setActive(section.id);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(article);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); observer?.disconnect(); marked?.removeAttribute("data-legal-active"); };
  }, [kind]);

  useEffect(() => {
    if (searching) return;
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]');
    if (!list || !link) return;
    const bounds = list.getBoundingClientRect(), item = link.getBoundingClientRect();
    if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
    else if (item.top < bounds.top) list.scrollTop -= bounds.top - item.top;
  }, [active, searching, panelOpen]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    const q = normalize(query);
    const env = window as unknown as { CSS?: { highlights?: { set(name: string, value: unknown): void; delete(name: string): void } }; Highlight?: new (...ranges: Range[]) => unknown };
    const registry = env.CSS?.highlights;
    const highlightCtor = env.Highlight;
    const marked: HTMLElement[] = [];
    const clear = () => { registry?.delete("webpulse-legal-search"); marked.forEach(node => node.removeAttribute("data-legal-match")); };
    if (!q) { setResults([]); return clear; }
    const pattern = new RegExp(q.split(" ").map(escapeRegex).join("\\s+"), "gi");
    const ranges: Range[] = [];
    const grouped = new Map<string, SearchResult>();
    article.querySelectorAll<HTMLElement>("h2, p, li").forEach(block => {
      const matches = matchRanges(block, pattern);
      if (!matches.length) return;
      const owner = block.closest<HTMLElement>("[data-legal-section], [data-legal-extra]");
      if (!owner) return;
      const label = owner.dataset.legalSection ?? owner.dataset.legalExtra ?? owner.id;
      const prev = grouped.get(owner.id);
      grouped.set(owner.id, { id: owner.id, label, count: (prev?.count ?? 0) + matches.length });
      ranges.push(...matches);
      if (!registry || !highlightCtor) { block.setAttribute("data-legal-match", "true"); marked.push(block); }
    });
    if (registry && highlightCtor && ranges.length) registry.set("webpulse-legal-search", new highlightCtor(...ranges));
    setResults([...grouped.values()]);
    return clear;
  }, [query, kind]);

  const totalMatches = results.reduce((sum, result) => sum + result.count, 0);
  const links = searching ? results : sections.map(label => ({ id: sectionId(label), label, count: 0 }));

  return <main data-nav-theme="dark" data-static-headings="true" className="wp-legal-main min-w-0 bg-gradient-to-b from-wp-surface via-wp-surface to-wp-surface px-3 pb-8 pt-24 text-wp-ink sm:px-6 sm:pb-12 sm:pt-28">
    <div className="mx-auto max-w-[1180px]">
      <section className="wp-legal-hero relative isolate overflow-hidden rounded-[25px] border border-wp-line/90 bg-wp-surface/60 p-5 shadow-[0_16px_40px_-34px_#315a90] sm:rounded-[32px] sm:p-8 lg:p-10">
        <div aria-hidden="true" className="wp-legal-ambient pointer-events-none absolute inset-0 -z-10"/>
        <div className="relative grid grid-cols-[minmax(0,1fr)_minmax(92px,34%)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,36%)] sm:gap-5">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-wp-accent">WebPulse / Legal centre</p>
            <h1 className="mt-3 text-[clamp(1.7rem,5.8vw,4.3rem)] font-black leading-[1.05] tracking-[-.05em] text-wp-ink">{kind === "terms" ? <>Terms of <span className="text-wp-accent">Service</span></> : <>Privacy <span className="text-wp-accent">Policy</span></>}</h1>
            <p className="mt-3 text-sm font-medium leading-relaxed text-wp-muted sm:text-base">Last updated: {lastUpdated}</p>
          </div>
          <LegalHeroIllustration kind={kind}/>
        </div>
        <div className="wp-legal-controls wp-legal-hero-rule relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-wp-line pt-4">
          <nav aria-label="Legal documents" className="flex min-w-0 flex-wrap gap-1 rounded-xl bg-wp-surface/75 p-1">
            {([{ kind: "terms", href: "/terms", label: "Terms of Service" }, { kind: "privacy", href: "/privacy", label: "Privacy Policy" }] as const).map(doc => <Link key={doc.kind} href={doc.href} aria-current={kind === doc.kind ? "page" : undefined} className={`wp-legal-interactive rounded-lg px-3 py-2.5 text-xs font-bold sm:text-sm ${kind === doc.kind ? "bg-[#0647ed] text-white shadow-sm" : "text-wp-muted hover:bg-wp-surface hover:text-wp-accent"} ${focus}`}>{doc.label}</Link>)}
          </nav>
          <button type="button" onClick={() => window.print()} className={`wp-legal-interactive inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-wp-accent hover:bg-wp-surface/75 ${focus}`}><Icon name="print"/>Print document</button>
        </div>
      </section>
      <div className="mt-4 grid min-w-0 items-start gap-4 lg:mt-6 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-6">
        <aside className="wp-legal-sidebar sticky top-[84px] z-20 min-w-0 rounded-2xl border border-wp-line/90 bg-wp-surface/95 p-3 shadow-sm backdrop-blur-md lg:top-[96px] lg:p-4" aria-label="Document navigation" onKeyDown={e => { if (e.key === "Escape" && panelOpen) { setPanelOpen(false); mobileToggle.current?.focus(); } }}>
          <button ref={mobileToggle} type="button" aria-expanded={panelOpen} aria-controls="legal-reader-controls" onClick={() => setPanelOpen(v => !v)} className={`mb-2 flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-1 text-left text-sm font-bold text-wp-accent lg:hidden ${focus}`}><span>Contents &amp; search</span><Icon name="chevron" className={`h-4 w-4 transition-transform ${panelOpen ? "rotate-180" : ""}`}/></button>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-wp-muted"><span>Reading progress</span><span className="tabular-nums text-wp-accent">{progress}%</span></div>
          <div role="progressbar" aria-label="Reading progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-wp-raised"><div className="wp-legal-progress h-full origin-left rounded-full bg-[#0647ed]" style={{ transform: `scaleX(${progress / 100})` }}/></div>
          <div id="legal-reader-controls" className={`${panelOpen ? "block" : "hidden"} mt-3 lg:block`}>
            <label htmlFor="legal-search" className="block text-xs font-bold text-wp-muted">Search this document</label>
            <div className="mt-1.5 flex min-w-0 items-center gap-2 rounded-xl border border-wp-line bg-wp-surface px-2.5 focus-within:ring-2 focus-within:ring-wp-line">
              <Icon name="search" className="h-4 w-4 shrink-0 text-wp-accent"/>
              <input ref={searchRef} id="legal-search" type="search" maxLength={120} value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a keyword…" autoComplete="off" className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-wp-ink outline-none placeholder:text-wp-muted lg:text-sm"/>
              {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); searchRef.current?.focus(); }} className={`rounded p-1 text-wp-muted ${focus}`}><Icon name="close"/></button>}
            </div>
            <div className="mt-4 flex items-center justify-between gap-2"><h2 className="text-sm font-extrabold text-wp-ink">{searching ? "Search results" : "On this page"}</h2><span role="status" className="text-[11px] font-medium text-wp-muted">{searching ? `${totalMatches} ${totalMatches === 1 ? "match" : "matches"}` : `${sections.length} sections`}</span></div>
            <div ref={listRef} className="mt-2 max-h-[36dvh] overflow-y-auto overscroll-contain pr-1 lg:max-h-[max(100px,calc(100dvh-285px))]">
              <nav aria-label={searching ? "Search results" : "Table of contents"} className="space-y-0.5">
                {links.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setPanelOpen(false)} aria-current={!searching && active === item.id ? "location" : undefined} className={`wp-legal-toc flex min-h-9 items-center justify-between gap-2 rounded-lg border-l-2 px-2.5 py-2 text-xs leading-snug sm:text-sm ${!searching && active === item.id ? "border-[#0647ed] bg-wp-raised font-bold text-wp-accent" : "border-transparent font-medium text-wp-muted hover:bg-wp-surface hover:text-wp-accent"} ${focus}`}><span className="min-w-0 break-words">{item.label}</span>{searching && <span className="shrink-0 tabular-nums text-xs text-wp-accent">{item.count}</span>}</a>)}
              </nav>
              {searching && !results.length && <p className="px-1 py-2 text-xs leading-relaxed text-wp-muted">No matches. Try a different keyword.</p>}
            </div>
          </div>
        </aside>
        <article ref={articleRef} aria-label={title} className="wp-legal-article min-w-0 rounded-[24px] border border-wp-line bg-wp-surface/95 px-5 py-6 text-[15px] leading-[1.8] text-wp-muted shadow-[0_16px_44px_-40px_#315a90] sm:px-8 sm:py-8 lg:px-10">
          {children}
        </article>
      </div>
    </div>
    <style>{`
      .wp-legal-ambient{background:radial-gradient(ellipse at 87% 10%,rgba(103,162,244,.36),transparent 53%),linear-gradient(135deg,rgba(17,29,50,.6),rgba(23,42,68,.25));animation:wpLegalAmbient 10s ease-in-out 1 both}
      .wp-legal-hero-rule::before{content:"";pointer-events:none;position:absolute;top:-1px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 30%,#83b4fa 50%,transparent 70%);animation:wpLegalRule 2.8s ease-out 1 both}
      .wp-legal-art{filter:drop-shadow(0 12px 12px rgba(24,75,151,.13))}
      .wp-legal-art .wp-art-float{transform-box:fill-box;transform-origin:center;animation:wpArtFloat 6s ease-in-out infinite}
      .wp-legal-art .wp-art-offset{animation-delay:-1.8s}.wp-legal-art .wp-art-offset-two{animation-delay:-3.2s}
      .wp-legal-art .wp-art-flow{animation:wpArtData 6s linear infinite}
      .wp-legal-art .wp-art-indicator{animation:wpArtBlink 3s ease-in-out infinite}
      .wp-legal-art .wp-art-draw,.wp-legal-art .wp-art-check{stroke-dasharray:100;stroke-dashoffset:0;animation:wpArtDraw 6s ease-in-out infinite}
      .wp-legal-art .wp-art-check{animation-delay:1.2s}
      .wp-legal-art .wp-art-scan{animation:wpArtScan 6s ease-in-out infinite}
      .wp-legal-art .wp-art-badge{transform-box:fill-box;transform-origin:center;animation:wpArtConfirm 6s ease-in-out infinite}
      .wp-legal-art[data-playing="false"] *{animation-play-state:paused!important}
      @keyframes wpArtFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
      @keyframes wpArtData{to{stroke-dashoffset:-110}}
      @keyframes wpArtBlink{0%,100%{opacity:.55}50%{opacity:1}}
      @keyframes wpArtDraw{0%,8%{stroke-dashoffset:100;opacity:0}16%{opacity:1}43%,87%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
      @keyframes wpArtScan{0%,8%{transform:translateY(0);opacity:0}20%{opacity:.85}66%{transform:translateY(96px);opacity:.85}78%,100%{transform:translateY(96px);opacity:0}}
      @keyframes wpArtConfirm{0%,25%,100%{transform:scale(1)}48%,67%{transform:scale(1.045)}}
      .wp-legal-main .wp-legal-section,.wp-legal-article [data-legal-extra]{scroll-margin-top:153px}
      .wp-legal-section-title{transition:color .25s ease}
      .wp-legal-section[data-legal-active] .wp-legal-section-title{color:var(--wp-accent)}
      .wp-legal-toc,.wp-legal-interactive{transition:background-color .2s,color .2s,border-color .2s,transform .25s cubic-bezier(.22,1,.36,1)}
      .wp-legal-progress{transition:transform .18s linear}
      .wp-legal-article [data-legal-match]{background:#664c10;color:#fff1bd;border-radius:3px}
      ::highlight(webpulse-legal-search){background:#ffec99;color:#14233c}
      @keyframes wpLegalAmbient{0%{transform:translate3d(2%,0,0) scale(1.03)}100%{transform:translate3d(0,0,0) scale(1)}}
      @keyframes wpLegalRule{from{opacity:0;transform:translateX(-40%)}40%{opacity:.8}to{opacity:0;transform:translateX(40%)}}
      @media(min-width:1024px){.wp-legal-main .wp-legal-section,.wp-legal-article [data-legal-extra]{scroll-margin-top:106px}}
      @media(hover:hover) and (pointer:fine){.wp-legal-interactive:hover{transform:translateY(-1px)}}
      .wp-legal-interactive:active{transform:scale(.98)}
      @media(prefers-reduced-motion:reduce){.wp-legal-main *,.wp-legal-hero-rule::before{animation:none!important;transition:none!important;scroll-behavior:auto!important}.wp-legal-hero-rule::before{opacity:0}.wp-legal-art .wp-art-draw,.wp-legal-art .wp-art-check{opacity:1;stroke-dashoffset:0}.wp-legal-art .wp-art-scan{opacity:0}.wp-legal-interactive:active{transform:none!important}}
      @media print{html:has(.wp-legal-main),body:has(.wp-legal-main){overflow:visible!important;background:white!important}body:has(.wp-legal-main)>:not(.wp-legal-main):not(:has(.wp-legal-main)){display:none!important}.wp-legal-main,.wp-legal-main *{animation:none!important;transition:none!important;box-shadow:none!important;color:#111!important;background:transparent!important;filter:none!important}.wp-legal-main{padding:0!important}.wp-legal-sidebar,.wp-legal-controls,.wp-legal-copy,.wp-legal-art,.wp-legal-ambient{display:none!important}.wp-legal-main .grid{display:block!important}.wp-legal-hero,.wp-legal-article{padding:0!important;border:0!important}.wp-legal-hero h1{font-size:25pt}.wp-legal-section{padding:12pt 0!important;break-inside:auto}.wp-legal-section h2{break-after:avoid}.wp-legal-article{font-size:11pt}.wp-legal-prose{font-size:11pt!important}.wp-legal-article [data-legal-match]{background:transparent!important}::highlight(webpulse-legal-search){background:transparent!important;color:#111!important}}
    `}</style>
  </main>;
}
