"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
const ease = [0.22, 1, 0.36, 1] as const;
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_#5144c930] transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wp-accent";

function getMatchingFaqs(query: string, category: Filter) {
  const stopWords = new Set(["a","an","the","i","my","we","our","you","your","is","are","do","does","can","will","to","for","of","and","it","in","how","what","much","about"]);
  const terms = (query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter(term => !stopWords.has(term));
  return faqs.map((faq, index) => ({ faq, index })).filter(({ faq }) => {
    const haystack = `${faq.question} ${faq.answer} ${faq.category} ${faq.keywords}`.toLowerCase();
    return (category === "All" || faq.category === category) && terms.every(term => haystack.includes(term));
  });
}

type Glyph = "search" | "arrow" | "close" | "plus";
function Icon({ name, className = "h-5 w-5" }: { name: Glyph; className?: string }) {
  const paths: Record<Glyph, string> = {
    search: "M16 16l5 5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    close: "m6 6 12 12M6 18 18 6",
    plus: "M12 5v14M5 12h14",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]}/></svg>;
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

  function updateQuery(value: string) {
    setQuery(value);
    setCategory("All");
  }
  function openQuestion(index: number) {
    setQuery("");
    setCategory("All");
    setOpenIndex(index);
    setSearchFocused(false);
    setJump({index});
  }
  function showResults() {
    setSearchFocused(false);
    setJump({index:null});
  }

  return (
    <section id="faq" data-nav-theme="dark" data-static-headings="true" className="relative bg-wp-page px-3 pb-12 pt-24 text-wp-ink sm:px-6 lg:pt-28 lg:pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
      <div className="mx-auto max-w-[1440px]">
        <header className="wp-section-frame relative isolate bg-wp-raised px-5 py-5 sm:px-7 sm:py-6 lg:px-9 lg:py-7">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_88%_35%,#34296e80,transparent_60%),linear-gradient(135deg,#16142b,#242047)]"/>
          <div className="grid items-center gap-5 lg:grid-cols-[1.25fr_.75fr] lg:gap-8">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[.19em] text-wp-accent">WebPulse Studio / FAQ</p>
              <h1 className="mt-2 text-[clamp(1.8rem,3vw,2.85rem)] font-black leading-[1.12] tracking-[-.035em]">Questions. <span className="text-wp-accent">Answered clearly.</span></h1>
              <p className="mt-3 text-sm leading-relaxed text-wp-muted sm:text-base">Straightforward answers about working with WebPulse Studio.</p>
            </div>
            <div className="relative z-20 w-full min-w-0 lg:max-w-[440px] lg:justify-self-end" onFocus={()=>setSearchFocused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setSearchFocused(false);}} onKeyDown={e=>{if(e.key==="Escape")setSearchFocused(false);}}>
              <label htmlFor="faq-hero-search" className="mb-2 block text-sm font-semibold text-wp-ink">Find an answer</label>
              <form role="search" onSubmit={e=>{e.preventDefault();showResults();}} className="flex min-h-14 items-center gap-2 rounded-2xl border border-wp-line bg-wp-surface/90 p-2 pl-3 focus-within:border-wp-accent focus-within:ring-2 focus-within:ring-wp-line sm:pl-4">
                <Icon name="search" className="h-5 w-5 shrink-0 text-wp-accent"/>
                <input id="faq-hero-search" type="search" value={query} onChange={e=>updateQuery(e.target.value)} placeholder="Search questions..." autoComplete="off" className="min-w-0 flex-1 bg-transparent py-2 text-sm font-medium text-wp-ink outline-none placeholder:text-wp-muted sm:text-base"/>
                {query&&<button type="button" onClick={()=>updateQuery("")} aria-label="Clear search" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-wp-muted hover:bg-wp-raised"><Icon name="close" className="h-4 w-4"/></button>}
                <button type="submit" aria-label="Show matching questions" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wp-action text-white hover:bg-indigo-700"><Icon name="arrow"/></button>
              </form>
              {searchFocused&&query.trim()&&<div className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-wp-line bg-wp-surface p-2 shadow-xl" aria-label="Matching questions">
                {suggestions.length?suggestions.map(({faq,index})=><button key={index} type="button" onClick={()=>openQuestion(index)} className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-wp-raised">{faq.question}<Icon name="arrow" className="h-4 w-4 shrink-0 text-wp-accent"/></button>):<p className="px-3 py-3 text-sm text-wp-muted">No matching questions. Try a different search.</p>}
                <button type="button" onClick={showResults} className="w-full rounded-lg border-t border-wp-line px-3 py-2.5 text-left text-xs font-bold text-wp-accent hover:bg-wp-raised">View all matching answers →</button>
              </div>}
            </div>
          </div>
        </header>

        <div className="px-3 sm:px-8 lg:px-12">
          <section aria-labelledby="faq-explorer-title" className="py-9 sm:py-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="faq-explorer-title" tabIndex={-1} className="scroll-mt-28 text-3xl font-black tracking-[-.035em] outline-none sm:text-4xl">Frequently asked <span className="text-wp-accent">questions.</span></h2>
              <p aria-live="polite" className="text-sm font-medium tabular-nums text-wp-muted">{results.length} {results.length===1?"question":"questions"}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-b border-wp-line/80" role="group" aria-label="FAQ categories">
              {categories.map(cat=><button key={cat} type="button" onClick={()=>setCategory(cat)} aria-pressed={category===cat} className={`min-h-11 border-b-2 px-1 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent ${category===cat?"border-wp-accent text-wp-accent":"border-transparent text-wp-muted hover:text-wp-ink"}`}>{cat}</button>)}
            </div>
            <div>
              {results.map(({faq,index})=>{
                const isOpen = openIndex===index;
                return <article key={faq.question} className="border-b border-wp-line/70">
                  <h3><button id={`faq-question-${index}`} type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={()=>setOpenIndex(previous=>previous===index?null:index)} className="group flex min-h-[66px] w-full scroll-mt-28 items-center justify-between gap-4 py-4 text-left transition-colors hover:text-wp-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent sm:py-5">
                    <span className={`min-w-0 text-base font-bold leading-snug sm:text-lg ${isOpen?"text-wp-accent":"text-wp-ink group-hover:text-wp-accent"}`}>{faq.question}</span>
                    <Icon name="plus" className={`h-5 w-5 shrink-0 text-wp-accent transition-transform duration-200 motion-reduce:transition-none ${isOpen?"rotate-45":""}`}/>
                  </button></h3>
                  <motion.div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen} initial={false} animate={{height:isOpen?"auto":0,opacity:isOpen?1:0}} transition={{duration:reduced?0:.32,ease}} className="overflow-hidden">
                    <p className="max-w-3xl pb-5 pr-7 text-sm leading-relaxed text-wp-muted sm:text-base">{faq.answer}</p>
                  </motion.div>
                </article>;
              })}
              {!results.length&&<div className="py-10"><p className="text-lg font-bold">No matching questions.</p><p className="mt-2 text-sm text-wp-muted">Try a different keyword or clear your filters.</p><button type="button" onClick={()=>{updateQuery("");}} className="mt-4 min-h-11 font-bold text-wp-accent underline underline-offset-4">Clear filters</button></div>}
            </div>
          </section>
          <section aria-labelledby="faq-contact" className="flex flex-col items-start justify-between gap-5 border-t border-wp-line/70 pt-8 sm:flex-row sm:items-center">
            <div><h2 id="faq-contact" className="text-2xl font-black tracking-tight sm:text-3xl">Still have questions?</h2><p className="mt-2 text-sm text-wp-muted sm:text-base">Let&apos;s talk about what your business needs.</p></div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-wp-accent transition-colors hover:text-white">Contact us <span aria-hidden="true">↗</span></Link>
              <button type="button" onClick={openCalendly} className={primary}>Book Strategy Call <Icon name="arrow" className="h-4 w-4"/></button>
            </div>
          </section>
        </div>
      </div>
      <style>{`#faq input[type=search]::-webkit-search-cancel-button{appearance:none}`}</style>
    </section>
  );
}
