"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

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
  return <section id={id} tabIndex={-1} data-legal-section={title} className="wp-legal-section border-t border-[#dbe5f1] py-6 first:border-t-0 sm:py-8">
    <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
      <h2 className="wp-legal-section-title min-w-0 text-xl font-extrabold leading-snug tracking-[-.025em] text-[#14233c] sm:text-2xl">{title}</h2>
      <div className="wp-legal-copy relative shrink-0">
        <button type="button" onClick={copyLink} aria-label={`Copy link to ${title}`} title="Copy section link" className={`wp-legal-interactive flex h-9 w-9 items-center justify-center rounded-full border border-[#dbe5f1] bg-white/70 text-[#1748a6] hover:bg-[#e5efff] ${focus}`}><Icon name={copyState === "copied" ? "check" : "link"}/></button>
        <span role="status" className={copyState === "idle" ? "sr-only" : "absolute right-0 top-full z-10 mt-1 w-max rounded-md bg-[#132b58] px-2 py-1 text-xs text-white"}>{copyState === "copied" ? "Link copied" : copyState === "error" ? "Copy unavailable" : ""}</span>
      </div>
    </div>
    <div className="wp-legal-prose text-[15px] leading-[1.8] text-[#475569] sm:text-base [&_a]:break-words [&_li]:pl-0.5 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-[#13233c] [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul:last-child]:mb-0">{children}</div>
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

  return <main data-nav-theme="light" data-static-headings="true" className="wp-legal-main min-w-0 bg-gradient-to-b from-[#e7effa] via-[#f2f6fb] to-white px-3 pb-8 pt-24 text-[#101828] sm:px-6 sm:pb-12 sm:pt-28">
    <div className="mx-auto max-w-[1180px]">
      <section className="wp-legal-hero relative isolate overflow-hidden rounded-[25px] border border-white/90 bg-white/60 p-5 shadow-[0_16px_40px_-34px_#315a90] sm:rounded-[32px] sm:p-8 lg:p-10">
        <div aria-hidden="true" className="wp-legal-ambient pointer-events-none absolute inset-0 -z-10"/>
        <div className="relative grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-[#1748a6]">WebPulse / Legal centre</p>
            <h1 className="mt-3 text-[clamp(2.1rem,6vw,4.3rem)] font-black leading-[1.05] tracking-[-.05em] text-[#101828]">{kind === "terms" ? <>Terms of <span className="text-[#0647ed]">Service</span></> : <>Privacy <span className="text-[#0647ed]">Policy</span></>}</h1>
            <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">Last updated: {lastUpdated}</p>
          </div>
          <div aria-hidden="true" className="wp-legal-symbol hidden h-24 w-24 items-center justify-center rounded-[24px] border border-white/80 bg-white/50 text-[#2362ce] shadow-[0_12px_30px_-22px_#315a90] sm:flex"><Icon name={kind === "terms" ? "document" : "shield"} className="h-12 w-12"/></div>
        </div>
        <div className="wp-legal-controls wp-legal-hero-rule relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d4e2f2] pt-4">
          <nav aria-label="Legal documents" className="flex min-w-0 flex-wrap gap-1 rounded-xl bg-white/75 p-1">
            {([{ kind: "terms", href: "/terms", label: "Terms of Service" }, { kind: "privacy", href: "/privacy", label: "Privacy Policy" }] as const).map(doc => <Link key={doc.kind} href={doc.href} aria-current={kind === doc.kind ? "page" : undefined} className={`wp-legal-interactive rounded-lg px-3 py-2.5 text-xs font-bold sm:text-sm ${kind === doc.kind ? "bg-[#0647ed] text-white shadow-sm" : "text-slate-600 hover:bg-[#e8f0fd] hover:text-[#1748a6]"} ${focus}`}>{doc.label}</Link>)}
          </nav>
          <button type="button" onClick={() => window.print()} className={`wp-legal-interactive inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#1748a6] hover:bg-white/75 ${focus}`}><Icon name="print"/>Print document</button>
        </div>
      </section>
      <div className="mt-4 grid min-w-0 items-start gap-4 lg:mt-6 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-6">
        <aside className="wp-legal-sidebar sticky top-[84px] z-20 min-w-0 rounded-2xl border border-white/90 bg-[#f5f9ff]/95 p-3 shadow-sm backdrop-blur-md lg:top-[96px] lg:p-4" aria-label="Document navigation" onKeyDown={e => { if (e.key === "Escape" && panelOpen) { setPanelOpen(false); mobileToggle.current?.focus(); } }}>
          <button ref={mobileToggle} type="button" aria-expanded={panelOpen} aria-controls="legal-reader-controls" onClick={() => setPanelOpen(v => !v)} className={`mb-2 flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-1 text-left text-sm font-bold text-[#1748a6] lg:hidden ${focus}`}><span>Contents &amp; search</span><Icon name="chevron" className={`h-4 w-4 transition-transform ${panelOpen ? "rotate-180" : ""}`}/></button>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600"><span>Reading progress</span><span className="tabular-nums text-[#1748a6]">{progress}%</span></div>
          <div role="progressbar" aria-label="Reading progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#dce6f4]"><div className="wp-legal-progress h-full origin-left rounded-full bg-[#0647ed]" style={{ transform: `scaleX(${progress / 100})` }}/></div>
          <div id="legal-reader-controls" className={`${panelOpen ? "block" : "hidden"} mt-3 lg:block`}>
            <label htmlFor="legal-search" className="block text-xs font-bold text-slate-700">Search this document</label>
            <div className="mt-1.5 flex min-w-0 items-center gap-2 rounded-xl border border-[#cbdcf0] bg-white px-2.5 focus-within:ring-2 focus-within:ring-blue-300">
              <Icon name="search" className="h-4 w-4 shrink-0 text-[#1748a6]"/>
              <input ref={searchRef} id="legal-search" type="search" maxLength={120} value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a keyword…" autoComplete="off" className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-500 lg:text-sm"/>
              {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); searchRef.current?.focus(); }} className={`rounded p-1 text-slate-500 ${focus}`}><Icon name="close"/></button>}
            </div>
            <div className="mt-4 flex items-center justify-between gap-2"><h2 className="text-sm font-extrabold text-[#14233c]">{searching ? "Search results" : "On this page"}</h2><span role="status" className="text-[11px] font-medium text-slate-500">{searching ? `${totalMatches} ${totalMatches === 1 ? "match" : "matches"}` : `${sections.length} sections`}</span></div>
            <div ref={listRef} className="mt-2 max-h-[36dvh] overflow-y-auto overscroll-contain pr-1 lg:max-h-[max(100px,calc(100dvh-285px))]">
              <nav aria-label={searching ? "Search results" : "Table of contents"} className="space-y-0.5">
                {links.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setPanelOpen(false)} aria-current={!searching && active === item.id ? "location" : undefined} className={`wp-legal-toc flex min-h-9 items-center justify-between gap-2 rounded-lg border-l-2 px-2.5 py-2 text-xs leading-snug sm:text-sm ${!searching && active === item.id ? "border-[#0647ed] bg-[#e1ecff] font-bold text-[#1748a6]" : "border-transparent font-medium text-slate-600 hover:bg-[#eaf1fc] hover:text-[#1748a6]"} ${focus}`}><span className="min-w-0 break-words">{item.label}</span>{searching && <span className="shrink-0 tabular-nums text-xs text-[#1748a6]">{item.count}</span>}</a>)}
              </nav>
              {searching && !results.length && <p className="px-1 py-2 text-xs leading-relaxed text-slate-600">No matches. Try a different keyword.</p>}
            </div>
          </div>
        </aside>
        <article ref={articleRef} aria-label={title} className="wp-legal-article min-w-0 rounded-[24px] border border-white bg-white/95 px-5 py-6 text-[15px] leading-[1.8] text-[#475569] shadow-[0_16px_44px_-40px_#315a90] sm:px-8 sm:py-8 lg:px-10">
          {children}
        </article>
      </div>
    </div>
    <style>{`
      .wp-legal-ambient{background:radial-gradient(ellipse at 87% 10%,rgba(103,162,244,.36),transparent 53%),linear-gradient(135deg,rgba(255,255,255,.8),rgba(199,220,246,.4));animation:wpLegalAmbient 10s ease-in-out 1 both}
      .wp-legal-hero-rule::before{content:"";pointer-events:none;position:absolute;top:-1px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 30%,#83b4fa 50%,transparent 70%);animation:wpLegalRule 2.8s ease-out 1 both}
      .wp-legal-symbol{animation:wpLegalSymbol .75s cubic-bezier(.22,1,.36,1) both}
      .wp-legal-main .wp-legal-section,.wp-legal-article [data-legal-extra]{scroll-margin-top:153px}
      .wp-legal-section-title{transition:color .25s ease}
      .wp-legal-section[data-legal-active] .wp-legal-section-title{color:#1748a6}
      .wp-legal-toc,.wp-legal-interactive{transition:background-color .2s,color .2s,border-color .2s,transform .25s cubic-bezier(.22,1,.36,1)}
      .wp-legal-progress{transition:transform .18s linear}
      .wp-legal-article [data-legal-match]{background:#fff1bd;border-radius:3px}
      ::highlight(webpulse-legal-search){background:#ffec99;color:#14233c}
      @keyframes wpLegalAmbient{0%{transform:translate3d(2%,0,0) scale(1.03)}100%{transform:translate3d(0,0,0) scale(1)}}
      @keyframes wpLegalRule{from{opacity:0;transform:translateX(-40%)}40%{opacity:.8}to{opacity:0;transform:translateX(40%)}}
      @keyframes wpLegalSymbol{from{opacity:.2;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
      @media(min-width:1024px){.wp-legal-main .wp-legal-section,.wp-legal-article [data-legal-extra]{scroll-margin-top:106px}}
      @media(hover:hover) and (pointer:fine){.wp-legal-interactive:hover{transform:translateY(-1px)}}
      .wp-legal-interactive:active{transform:scale(.98)}
      @media(prefers-reduced-motion:reduce){.wp-legal-main *,.wp-legal-hero-rule::before{animation:none!important;transition:none!important;scroll-behavior:auto!important}.wp-legal-hero-rule::before{opacity:0}.wp-legal-interactive:active{transform:none!important}}
      @media print{html:has(.wp-legal-main),body:has(.wp-legal-main){overflow:visible!important;background:white!important}body:has(.wp-legal-main)>:not(.wp-legal-main):not(:has(.wp-legal-main)){display:none!important}.wp-legal-main,.wp-legal-main *{animation:none!important;transition:none!important;box-shadow:none!important;color:#111!important;background:transparent!important;filter:none!important}.wp-legal-main{padding:0!important}.wp-legal-sidebar,.wp-legal-controls,.wp-legal-copy,.wp-legal-symbol,.wp-legal-ambient{display:none!important}.wp-legal-main .grid{display:block!important}.wp-legal-hero,.wp-legal-article{padding:0!important;border:0!important}.wp-legal-hero h1{font-size:25pt}.wp-legal-section{padding:12pt 0!important;break-inside:auto}.wp-legal-section h2{break-after:avoid}.wp-legal-article{font-size:11pt}.wp-legal-prose{font-size:11pt!important}.wp-legal-article [data-legal-match]{background:transparent!important}::highlight(webpulse-legal-search){background:transparent!important;color:#111!important}}
    `}</style>
  </main>;
}
