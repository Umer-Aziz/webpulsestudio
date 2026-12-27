"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { openCalendly } from "@/app/lib/calendly";

type Category = "Projects" | "Pricing" | "Design" | "Support";
interface FaqItem {
  question: string;
  answer: string;
  category: Category;
  keywords: string;
}

const faqs: FaqItem[] = [
  {
    question: "Do you work with businesses outside the UK?",
    answer: "Yes. We are based in Leeds, UK, and offer web design, AI automation and ongoing support to businesses worldwide. We collaborate remotely, and base prices are in GBP. You can select another currency on our pricing page to view converted estimates.",
    category: "Projects",
    keywords: "international worldwide global overseas abroad remote country countries location outside UK anywhere",
  },
  {
    question: "How quickly can you launch our website?",
    answer: "Most projects launch within 2 to 4 weeks depending on scope, feedback turnaround and required integrations.",
    category: "Projects",
    keywords: "timeline time duration deadline delivery how long",
  },
  {
    question: "Do you offer fixed pricing or hourly billing?",
    answer: "We work with fixed project pricing, so you know your investment up front before any development starts.",
    category: "Pricing",
    keywords: "cost costs price prices budget payment quote fees money",
  },
  {
    question: "Can you redesign our existing website?",
    answer: "Yes. We can refresh your current site, improve user flow and conversion performance, or rebuild it from the ground up.",
    category: "Design",
    keywords: "upgrade rebuild update revamp migration existing website",
  },
  {
    question: "Will my website be mobile friendly and SEO ready?",
    answer: "Absolutely. Every build is mobile-first, fast-loading, and includes SEO foundations like structure, metadata and technical hygiene.",
    category: "Design",
    keywords: "responsive mobile phone tablet desktop google search ranking speed optimisation optimization",
  },
  {
    question: "What happens after launch?",
    answer: "You can choose ongoing support for updates, security checks, backups and performance monitoring, or manage the site in-house.",
    category: "Support",
    keywords: "maintenance care plan help hosting security ongoing updates",
  },
  {
    question: "What do you need from us to get started?",
    answer: "We start with a short strategy call, then gather your goals, services, brand assets and any content you already have.",
    category: "Projects",
    keywords: "process kickoff start getting started requirements content assets consultation booking",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const categories = ["All", "Projects", "Pricing", "Design", "Support"] as const;
type Filter = (typeof categories)[number];
const AUTO_MS = 3000;
const ease = [0.22, 1, 0.36, 1] as const;
const panel = "rounded-[26px] border border-wp-line/90 bg-wp-surface/65 shadow-[0_16px_40px_-30px_#315a90] sm:rounded-[32px]";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_#0647ed30] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wp-accent";

function getMatchingFaqs(query: string, category: Filter) {
  const stopWords = new Set(["a","an","the","i","my","we","our","you","your","is","are","do","does","can","will","to","for","of","and","it","in","how","what","much","about"]);
  const terms = (query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter(term => !stopWords.has(term));
  return faqs.map((faq, index) => ({ faq, index })).filter(({ faq }) => {
    const haystack = `${faq.question} ${faq.answer} ${faq.category} ${faq.keywords}`.toLowerCase();
    return (category === "All" || faq.category === category) && terms.every(term => haystack.includes(term));
  });
}

type Glyph = "search" | "clock" | "wallet" | "shield" | "chat" | "arrow" | "close" | "plus" | "check" | "pulse";
function Icon({ name, className = "h-5 w-5" }: { name: Glyph; className?: string }) {
  const paths: Record<Glyph, string> = {
    search: "M16 16l5 5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    wallet: "M3 7h16a2 2 0 0 1 2 2v11H3a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3h13v3m4 5h-5a2 2 0 0 0 0 4h5m-5-2h.01",
    shield: "m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-4 10 3 3 5-6",
    chat: "M3 4h18v14h-9l-6 4v-4H3V4Zm5 6h8m-8 4h5",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    close: "m6 6 12 12M6 18 18 6",
    plus: "M12 5v14M5 12h14",
    check: "m5 12 5 5L19 7",
    pulse: "M2 12h5l3-7 3 14 3-7h6",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
}

function FeaturedQuestions() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: "some" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const count = faqs.length;
  const running = visible && pageVisible && !paused && !hovered && !reduced;

  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive(index => (index + 1) % count), AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [active, count, running]);

  const select = (index: number) => setActive((index + count) % count);
  const button = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-wp-line/90 bg-wp-surface/85 text-lg font-bold text-wp-ink transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent";
  return (
    <div ref={ref} className={`${panel} min-w-0 overflow-hidden p-3 sm:p-5`} aria-label="Featured question showcase">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
        <p className="text-xs font-bold text-wp-muted">Featured questions</p>
        <span className="flex items-center gap-2 text-xs font-semibold text-wp-accent">
          <i className={`h-2 w-2 rounded-full bg-blue-600 ${running ? "wp-faq-blink" : ""}`}/>
          {reduced ? "Manual preview" : paused ? "Paused" : "Auto showcase"}
        </span>
      </div>
      <div className="relative isolate overflow-hidden rounded-[22px] border border-wp-line/90 bg-wp-raised p-3 sm:p-5"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_0%,#f6fbff_0%,#d2e4f8_42%,#a3c4ee_100%)]"/>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{backgroundImage:"linear-gradient(#8cb2dd35 1px,transparent 1px),linear-gradient(90deg,#8cb2dd35 1px,transparent 1px)",backgroundSize:"25px 25px",maskImage:"radial-gradient(ellipse,#000,transparent 78%)"}}/>
        <div aria-hidden="true" className="pointer-events-none absolute -right-[15%] -top-6 -z-10 h-[50%] w-[78%] rotate-[-13deg] rounded-[30px] border-[3px] border-wp-line/70 bg-white/25 shadow-[0_20px_40px_#244a7430]"/>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-[11%] -left-[18%] -z-10 h-[55%] w-[80%] rotate-12 rounded-[30px] border-[3px] border-wp-line/60 bg-wp-raised/25"/>
        <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5">
          <span className="flex items-center gap-1.5 rounded-full border border-wp-line/90 bg-wp-surface/70 px-2.5 py-1 text-[11px] font-bold text-wp-accent sm:text-xs"><Icon name="pulse" className="h-4 w-4 text-wp-accent"/>WebPulse answers</span>
          <div aria-hidden="true" className="flex items-center gap-1 rounded-full border border-wp-line/90 bg-wp-surface/50 px-3 py-2">{[0,1,2].map(i=><span key={i} style={{animationDelay:`${i*.22}s`}} className={`h-1.5 w-1.5 rounded-full bg-wp-action ${running?"wp-faq-blink":""}`}/>)}</div>
        </div>
        {/* The grid reserves the tallest conversation, so nothing shifts as the preview cycles. */}
        <div className="grid min-h-[225px] sm:min-h-[248px]" aria-live={running ? "off" : "polite"}>
          {faqs.map((faq,i) => (
            <motion.div key={faq.question} initial={false}
              animate={{opacity:i===active?1:0, y:reduced?0:i===active?0:7}}
              transition={{duration:reduced?0:.36,ease}} aria-hidden={i!==active}
              className={`col-start-1 row-start-1 flex flex-col justify-center gap-3 sm:gap-4 ${i===active?"relative z-10":"pointer-events-none"}`}>
              <div className="ml-auto w-[91%] sm:w-[88%]">
                <motion.div animate={running&&i===active?{y:[0,-3,0]}:{y:0}} transition={running&&i===active?{duration:3,repeat:Infinity,ease:"easeInOut"}:{duration:reduced?0:.25}} className="relative isolate rounded-[19px] rounded-br-md border border-wp-line/75 bg-gradient-to-br from-[#1c65f2] to-[#0647ed] px-4 py-4 text-white shadow-[0_12px_30px_-8px_#2356ae85] sm:rounded-[24px] sm:rounded-br-md sm:px-5 sm:py-5">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-gradient-to-br from-white/15 to-transparent"/>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-blue-100">Question · {faq.category}</p>
                  <p className="text-lg font-black leading-snug tracking-[-.02em] sm:text-2xl">{faq.question}</p>
                </motion.div>
              </div>
              <div className="mr-auto w-[96%] sm:w-[92%]">
                <motion.div animate={running&&i===active?{y:[0,3,0]}:{y:0}} transition={running&&i===active?{duration:3,repeat:Infinity,ease:"easeInOut"}:{duration:reduced?0:.25}} className="relative isolate rounded-[19px] rounded-bl-md border border-wp-line bg-wp-surface/95 px-4 py-4 shadow-[0_16px_32px_-13px_#234b8865] sm:rounded-[24px] sm:rounded-bl-md sm:px-5 sm:py-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-wp-accent"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-wp-surface"><Icon name="pulse" className="h-4 w-4 text-wp-accent"/></span>WebPulse Studio<span className="ml-auto flex items-center gap-1 text-[10px] text-wp-muted"><Icon name="check" className="h-3.5 w-3.5 text-wp-accent"/>Answer</span></div>
                  <p className="text-sm leading-relaxed text-wp-muted sm:text-base">{faq.answer}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex gap-1.5 pt-2" aria-label="Choose a featured question">
        {faqs.map((faq,i) => <button key={faq.question} type="button" onClick={()=>select(i)} aria-label={`Show featured question ${i+1}: ${faq.question}`} aria-current={active===i?"step":undefined} className="group min-h-9 flex-1 rounded-full py-3 focus-visible:outline-2 focus-visible:outline-wp-accent"><span className={`relative block h-1.5 overflow-hidden rounded-full ${active===i?"bg-wp-raised":"bg-wp-line/80 group-hover:bg-wp-line"}`}>{active===i&&<span key={running?`playing-${i}`:`paused-${i}`} className={`absolute inset-0 origin-left rounded-full bg-wp-action ${running?"wp-faq-progress":""}`}/>}</span></button>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1">
        <span className="text-2xl font-light tabular-nums">{String(active+1).padStart(2,"0")} <span className="text-xs text-wp-muted">/ {String(count).padStart(2,"0")}</span></span>
        <div className="flex gap-2">
          <button type="button" onClick={()=>select(active-1)} aria-label="Previous featured question" className={button}>←</button>
          {!reduced&&<button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Resume featured questions autoplay":"Pause featured questions autoplay"} className={button}>{paused?"▶":"Ⅱ"}</button>}
          <button type="button" onClick={()=>select(active+1)} aria-label="Next featured question" className={button+" !border-wp-electric !bg-wp-action !text-white hover:!bg-blue-700"}>→</button>
        </div>
      </div>
    </div>
  );
}

function Highlights({ onQuestion }: { onQuestion: (index: number) => void }) {
  const highlights: { icon: Glyph; title: string; label: string; detail: string; index: number; className: string }[] = [
    {icon:"clock",title:"2–4 weeks.",label:"Project delivery",detail:"Typical website delivery, depending on scope and feedback.",index:0,className:"bg-wp-raised md:col-span-4"},
    {icon:"wallet",title:"Fixed pricing.",label:"Clear investment",detail:"Agree your project pricing before development starts.",index:1,className:"bg-wp-surface/85 md:col-span-4"},
    {icon:"shield",title:"Support after launch.",label:"Ongoing care",detail:"Choose updates, security checks, backups and monitoring, or manage your site in-house.",index:4,className:"bg-wp-surface/65 sm:col-span-2 md:col-span-8 md:row-start-2"},
  ];
  return <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-12 md:gap-4 sm:mt-7">
    {highlights.map(item=><button key={item.index} type="button" onClick={()=>onQuestion(item.index)} className={`group relative isolate flex min-w-0 flex-col items-start overflow-hidden rounded-[24px] border border-wp-line/90 p-5 text-left shadow-[0_12px_30px_-24px_#315a90] transition-colors hover:border-wp-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent sm:p-6 ${item.className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-10 -z-10 h-32 w-44 -rotate-12 rounded-[24px] border border-wp-line/70 bg-white/25 transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-1"/>
      <div className="flex w-full items-center justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-wp-line bg-wp-surface/75 text-wp-accent shadow-sm"><Icon name={item.icon} className="h-6 w-6"/></span><span className="flex h-9 w-9 items-center justify-center rounded-full border border-wp-line bg-wp-surface/60 text-wp-accent transition-transform group-hover:translate-x-0.5"><Icon name="arrow" className="h-4 w-4 -rotate-45"/></span></div>
      <p className="mt-4 text-xs font-semibold text-wp-accent">{item.label}</p><p className="mt-1 text-2xl font-black leading-tight tracking-[-.035em] sm:text-3xl">{item.title}</p><p className="mt-2 text-sm leading-relaxed text-wp-muted">{item.detail}</p>
    </button>)}
    <aside className="relative isolate flex min-w-0 flex-col items-start justify-between overflow-hidden rounded-[24px] bg-wp-page p-5 text-white sm:col-span-2 sm:p-6 md:col-span-4 md:col-start-9 md:row-start-1 md:row-span-2 lg:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-32%] top-[-8%] -z-10 h-[65%] w-[100%] -rotate-12 rounded-[24px] border border-wp-line/25 bg-gradient-to-br from-blue-500/25 to-transparent"/>
      <div><span className="flex h-12 w-12 items-center justify-center rounded-xl border border-wp-line/25 bg-[#233959] text-blue-200"><Icon name="chat" className="h-6 w-6"/></span><p className="mt-5 text-2xl font-black leading-tight tracking-[-.03em] sm:text-3xl">Still have questions?</p><p className="mt-3 text-sm leading-relaxed text-slate-300">Every project is different. Let&apos;s talk about what you need and find the right approach for your business.</p></div>
      <div className="mt-6 flex w-full flex-col gap-3"><button type="button" onClick={openCalendly} className={primary+" w-full"}>Book Strategy Call <Icon name="arrow" className="h-4 w-4"/></button><Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 bg-white/5 px-4 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-wp-line">Contact us →</Link></div>
    </aside>
  </div>;
}

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchFocused, setSearchFocused] = useState(false);
  const [jump, setJump] = useState<{ index: number | null } | null>(null);
  const reduced = useReducedMotion();
  const results = getMatchingFaqs(query, category);
  const suggestions = getMatchingFaqs(query, "All").slice(0, 3);

  useEffect(() => {
    if (!jump) return;
    const frame = window.requestAnimationFrame(() => {
      const target = jump.index === null ? document.getElementById("faq-explorer-title") : document.getElementById(`faq-question-${jump.index}`);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({behavior:reduced?"instant":"smooth",block:"start"});
    });
    return () => window.cancelAnimationFrame(frame);
  }, [jump, reduced]);

  const updateQuery = (value: string) => {
    setQuery(value);
    setCategory("All");
  };
  const openQuestion = (index: number) => {
    setQuery("");
    setCategory("All");
    setOpenIndex(index);
    setSearchFocused(false);
    setJump({index});
  };
  const showResults = () => {
    setSearchFocused(false);
    setJump({index:null});
  };

  return (
    <section id="faq" data-nav-theme="dark" data-static-headings="true" className="relative overflow-clip bg-wp-page px-3 pb-16 pt-24 text-wp-ink sm:px-6 lg:pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
      <div className="relative isolate mx-auto max-w-[1440px] rounded-[32px] border-[5px] border-wp-line/90 bg-wp-raised p-4 shadow-[0_30px_80px_-40px_#64748b] sm:rounded-[44px] sm:p-9 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised">
          <div className="absolute -right-[7%] top-6 h-[380px] w-[62%] -rotate-12 rounded-[46px] border border-wp-line/70 bg-gradient-to-br from-wp-surface/55 to-wp-raised/20 shadow-[0_30px_70px_#3469b820]"/>
          <div className="absolute -left-[16%] bottom-[4%] h-[350px] w-[55%] rotate-12 rounded-[40px] border border-wp-line/50 bg-white/20"/>
        </div>
        <div className="grid items-center gap-6 lg:grid-cols-[.88fr_1.12fr] lg:gap-10">
          <header className="relative z-20 min-w-0">
            <span className="inline-flex rounded-full bg-wp-surface/85 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em]">WebPulse Studio / FAQ</span>
            <h1 className="mt-5 text-3xl font-black leading-[1.08] tracking-[-.04em] sm:text-5xl xl:text-6xl">Questions.<span className="mt-1 block text-wp-accent">Answered clearly.</span></h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-wp-muted sm:text-lg">Everything clients usually ask before starting, explained simply so you can move forward with confidence.</p>
            <div className="relative mt-6" onFocus={()=>setSearchFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setSearchFocused(false);}} onKeyDown={e=>{if(e.key==="Escape")setSearchFocused(false);}}>
              <form role="search" onSubmit={e=>{e.preventDefault();showResults();}} className="flex min-h-14 items-center gap-2 rounded-2xl border border-wp-line bg-wp-surface/90 p-2 pl-3 shadow-[0_12px_28px_-18px_#315a90] focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-wp-line sm:pl-4">
                <label htmlFor="faq-hero-search" className="sr-only">Search frequently asked questions</label>
                <Icon name="search" className="h-5 w-5 shrink-0 text-wp-accent"/>
                <input id="faq-hero-search" type="search" value={query} onChange={e=>updateQuery(e.target.value)} placeholder="Search questions..." autoComplete="off" className="min-w-0 flex-1 bg-transparent py-2 text-sm font-medium text-wp-ink outline-none placeholder:text-wp-muted sm:text-base"/>
                {query&&<button type="button" onClick={()=>updateQuery("")} aria-label="Clear search" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-wp-muted hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent"><Icon name="close" className="h-4 w-4"/></button>}
                <button type="submit" aria-label="Show matching questions" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wp-action text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent"><Icon name="arrow"/></button>
              </form>
              {searchFocused&&query.trim()&&<div className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-wp-line bg-wp-surface p-2 shadow-xl" aria-label="Matching questions">
                {suggestions.length? suggestions.map(({faq,index})=><button key={index} type="button" onClick={()=>openQuestion(index)} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent">{faq.question}<Icon name="arrow" className="h-4 w-4 shrink-0 text-wp-accent"/></button>):<p className="px-3 py-3 text-sm text-wp-muted">No matching questions. Try a different search.</p>}
                <button type="button" onClick={showResults} className="w-full rounded-lg border-t border-wp-line px-3 py-2.5 text-left text-xs font-bold text-wp-accent hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent">View all matching answers →</button>
              </div>}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-xs font-semibold text-wp-muted">Popular:</span>{["Pricing","Delivery","SEO","Support"].map(term=><button key={term} type="button" onClick={()=>{updateQuery(term);showResults();}} className="min-h-9 rounded-full border border-wp-line bg-wp-surface/60 px-3 py-1.5 text-xs font-semibold text-wp-accent transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-wp-accent">{term}</button>)}</div>
          </header>
          <FeaturedQuestions/>
        </div>
        <Highlights onQuestion={openQuestion}/>
        <section aria-labelledby="faq-explorer-title" className={`${panel} mt-5 p-4 sm:mt-7 sm:p-7`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 id="faq-explorer-title" tabIndex={-1} className="scroll-mt-28 text-2xl font-black tracking-[-.035em] outline-none sm:text-4xl">Explore all <span className="text-wp-accent">questions.</span></h2><p className="mt-2 text-sm text-wp-muted">Search by keyword or choose a topic.</p></div>
            <div className="flex w-full min-w-0 items-center gap-2 rounded-xl border border-wp-line bg-wp-surface/85 px-3 py-1.5 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-wp-line sm:w-auto sm:min-w-64">
              <Icon name="search" className="h-5 w-5 shrink-0 text-wp-accent"/><label htmlFor="faq-explorer-search" className="sr-only">Filter FAQ questions</label><input id="faq-explorer-search" value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="Search answers..." className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-wp-muted"/>
              {query&&<button type="button" onClick={()=>updateQuery("")} aria-label="Clear FAQ filter" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-wp-muted hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent"><Icon name="close" className="h-4 w-4"/></button>}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-wp-line/50 pb-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
              {categories.map(cat=><button key={cat} type="button" onClick={()=>setCategory(cat)} aria-pressed={category===cat} className={`min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent sm:text-sm ${category===cat?"border-wp-electric bg-wp-action text-white shadow-[0_6px_14px_#0647ed25]":"border-wp-line bg-wp-surface/80 text-wp-muted hover:bg-wp-raised"}`}>{cat}</button>)}
            </div>
            <p aria-live="polite" className="text-xs font-semibold tabular-nums text-wp-muted">{results.length} {results.length===1?"question":"questions"}</p>
          </div>
          <div className="mt-4 grid gap-3">
            {results.map(({faq,index})=>{
              const isOpen = openIndex===index;
              return <article key={faq.question} className={`overflow-hidden rounded-[18px] border transition-colors duration-200 ${isOpen?"border-wp-line bg-wp-raised shadow-[0_8px_22px_-16px_#315a90]":"border-wp-line bg-wp-surface/90 hover:border-wp-line"}`}>
                <div role="heading" aria-level={3}><button id={`faq-question-${index}`} type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={()=>setOpenIndex(previous=>previous===index?null:index)} className="flex min-h-[66px] w-full scroll-mt-28 items-center justify-between gap-3 rounded-[18px] px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-wp-accent sm:px-6">
                  <span className="flex min-w-0 flex-col gap-1"><span className="text-[10px] font-bold uppercase tracking-wider text-wp-accent">{faq.category}</span><span className="text-sm font-bold leading-snug text-wp-ink sm:text-base">{faq.question}</span></span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${isOpen?"border-wp-electric bg-wp-action text-white":"border-wp-line bg-wp-surface text-wp-accent"}`}><Icon name="plus" className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${isOpen?"rotate-45":""}`}/></span>
                </button></div>
                <motion.div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen} initial={false} animate={{height:isOpen?"auto":0,opacity:isOpen?1:0}} transition={{duration:reduced?0:.32,ease}} className="overflow-hidden">
                  <div className="border-t border-wp-line/65 px-4 pb-5 pt-4 sm:px-6"><p className="max-w-3xl text-sm leading-relaxed text-wp-muted sm:text-base">{faq.answer}</p></div>
                </motion.div>
              </article>;
            })}
            {!results.length&&<div className="rounded-2xl border border-wp-line bg-wp-surface/70 p-6 text-center sm:p-9"><Icon name="search" className="mx-auto h-8 w-8 text-wp-accent"/><p className="mt-3 text-lg font-bold">No matching questions.</p><p className="mt-2 text-sm text-wp-muted">Try a different keyword or clear your filters.</p><button type="button" onClick={()=>{setQuery("");setCategory("All");}} className={primary+" mt-4"}>Clear filters</button></div>}
          </div>
        </section>
      </div>
      <style>{`
        @keyframes wpFaqBlink{0%,100%{opacity:1}50%{opacity:.4}}
        @keyframes wpFaqProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        .wp-faq-blink{animation:wpFaqBlink 1.5s ease-in-out infinite}
        .wp-faq-progress{animation:wpFaqProgress 3s linear both}
        @media(prefers-reduced-motion:reduce){.wp-faq-blink,.wp-faq-progress{animation:none!important}}
        #faq input[type=search]::-webkit-search-cancel-button{appearance:none}
      `}</style>
    </section>
  );
}
