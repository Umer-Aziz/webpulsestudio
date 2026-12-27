"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { forwardRef, useEffect, useRef, useState, type PointerEvent } from "react";
import { concepts } from "../lib/concepts";
import { reckonProject } from "../lib/liveProjects";

type Project = { name: string; category: string; slug: string; detail: string; goals: string[]; liveUrl?: string; galleryUrl?: string; gallery?: string };
const projects: Project[] = [
  reckonProject,
  { name: "Peak Fitness", category: "Fitness", slug: "fitness", detail: "Bold membership and training concept.", goals: ["Membership enquiries", "Training discovery", "Clear calls to action"] },
  { name: "Yorkshire Homes", category: "Real Estate", slug: "property", detail: "Premium property discovery and enquiry experience.", goals: ["Property discovery", "Trust-led presentation", "Qualified enquiries"] },
  { name: "Velora Fashion", category: "E-commerce", slug: "fashion", detail: "Editorial fashion storefront and collection discovery.", goals: ["Collection discovery", "Editorial presentation", "Shopping journeys"] },
  { name: "CloudSync", category: "Technology", slug: "saas", detail: "Product-led SaaS landing page with a clear trial journey.", goals: ["Product education", "Trial discovery", "Feature clarity"] },
  { name: "Aurelia Dental", category: "Health & Wellness", slug: "dental", detail: "Premium patient experience, treatment discovery and appointment enquiries.", goals: ["Treatment discovery", "Patient confidence", "Appointment enquiries"] },
  { name: "Northline Plumbing", category: "Trades", slug: "trades", detail: "Mobile-first emergency enquiries and clear service coverage.", goals: ["Urgent enquiries", "Service coverage", "Mobile-first contact"] },
  { name: "Ember & Oak", category: "Restaurants", slug: "restaurant", detail: "Editorial menu presentation and a direct reservation journey.", goals: ["Menu discovery", "Brand atmosphere", "Reservation enquiries"] },
  { name: "Sterling Advisory", category: "Professional Services", slug: "advisory", detail: "Trust-led consultancy positioning and consultation requests.", goals: ["Credibility", "Service discovery", "Consultation requests"] },
];
const categories = ["All", "Live projects", ...Array.from(new Set(projects.map(p => p.category)))];
const duration = 3000;
const baseButton = "inline-flex min-h-11 items-center justify-center rounded-full border border-wp-line/90 bg-wp-surface/80 px-4 py-2 text-sm font-bold text-wp-ink shadow-sm transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const primaryButton = "inline-flex min-h-11 items-center justify-center rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_6px_20px_#0647ed36] transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
const imagePath = (project: Project) => `/portfolio/${project.slug}.webp`;
function dimensions(project: Project) { return project.slug === "reckon" ? [1333, 926] : project.slug === "dental" ? [1619, 971] : ["property", "saas"].includes(project.slug) ? [1536, 1024] : [1672, 941]; }

function ProjectImage({ project, className = "", eager = false }: { project: Project; className?: string; eager?: boolean }) {
  const [width, height] = dimensions(project);
  return <Image src={imagePath(project)} alt={`${project.name} ${project.liveUrl ? "live website screenshot" : "website design concept"}`} width={width} height={height} unoptimized loading={eager ? "eager" : "lazy"} className={`block w-full h-auto ${className}`} />;
}

function FeaturedFrame({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 25 }), rotateY = useSpring(ry, { stiffness: 180, damping: 25 });
  function move(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rx.set((.5 - (event.clientY - bounds.top) / bounds.height) * 5);
    ry.set(((event.clientX - bounds.left) / bounds.width - .5) * 5);
  }
  return <div className="relative min-w-0 overflow-hidden rounded-[22px] border border-wp-line/90 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised p-3 sm:p-6 lg:p-8" style={{ perspective: 1100 }}>
    <div aria-hidden="true" className="absolute -bottom-[40%] -right-[18%] h-[105%] w-[70%] -rotate-[18deg] rounded-[24px] border border-wp-line/65 bg-gradient-to-br from-wp-surface/45 to-blue-500/20 shadow-[0_20px_40px_#0647ed20]" />
    <motion.button type="button" aria-label={`Explore ${project.name}`} onClick={onOpen} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }} style={{ rotateX, rotateY }} className="relative block w-full rounded-xl border border-wp-line/95 bg-wp-surface p-1.5 text-left shadow-[0_24px_40px_-15px_#17375d75] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:rounded-2xl sm:p-2">
      <div className="flex h-7 items-center gap-1.5 px-2 text-wp-muted"><span className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="h-1.5 w-1.5 rounded-full bg-wp-line"/><span className="mx-auto rounded-full bg-wp-surface px-4 py-0.5 text-[9px] font-semibold">{project.name} · {project.liveUrl ? "live website" : "design concept"}</span></div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-wp-page sm:rounded-xl">
        <AnimatePresence initial={false} mode="sync"><motion.div key={project.slug} initial={reduced ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduced ? 0 : -16 }} transition={{ duration: reduced ? 0 : .42, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 flex items-center justify-center"><ProjectImage project={project} eager className="!h-full !w-full object-contain" /></motion.div></AnimatePresence>
      </div>
    </motion.button>
  </div>;
}

const ProjectTile = forwardRef<HTMLElement, { project: Project; onOpen: () => void }>(function ProjectTile({ project, onOpen }, ref) {
  const reduced = useReducedMotion();
  return <motion.article ref={ref} layout={reduced ? false : "position"} initial={reduced ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduced ? 1 : .97 }} transition={{ duration: reduced ? 0 : .28 }} className="group relative min-w-0 overflow-hidden rounded-[22px] border border-wp-line/90 bg-wp-surface/65 shadow-sm backdrop-blur-lg md:col-span-1 [&:nth-child(5n+1)]:md:col-span-2 [&:nth-child(5n)]:md:col-span-2">
    <button type="button" onClick={onOpen} aria-label={`Explore ${project.name}`} className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-blue-600">
      <div className="relative mx-3 mt-3 aspect-[2.25] overflow-hidden rounded-xl bg-wp-surface sm:mx-4 sm:mt-4">
        <ProjectImage project={project} className="wp-project-pan absolute left-0 top-0 min-h-full object-cover object-top" />
        <span className="absolute bottom-2 right-2 rounded-full bg-wp-page/90 px-3 py-1.5 text-xs font-semibold text-white transition-transform group-hover:-translate-y-1">Explore ↗</span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5"><span className="text-xs font-bold text-wp-accent">{project.category}{project.liveUrl && <span className="ml-2 rounded-full bg-emerald-950 px-2 py-0.5 text-emerald-300">Live project</span>}</span><h3 className="mt-1 text-xl font-bold tracking-tight text-wp-ink">{project.name}</h3><p className="mt-2 text-sm leading-relaxed text-wp-muted">{project.detail}</p></div>
    </button>
  </motion.article>;
});

function ProjectExplorer({ project, onClose, onNavigate }: { project: Project; onClose: () => void; onNavigate: (direction: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<"artwork" | "desktop" | "tablet" | "mobile">("artwork");
  const [available, setAvailable] = useState(800);
  const reduced = useReducedMotion();
  const concept = concepts.find(p => p.slug === project.slug);
  useEffect(() => { const el = dialog.current; if (el && !el.open) el.showModal(); const overflow = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = overflow; if (el?.open) el.close(); }; }, []);
  useEffect(() => { const el = frame.current; if (!el) return; const update = () => { const style = getComputedStyle(el); setAvailable(Math.max(1, el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight))); }; const observer = new ResizeObserver(update); observer.observe(el); update(); return () => observer.disconnect(); }, [device]);
  useEffect(() => { if (scroll.current) scroll.current.scrollTop = 0; }, [project.slug, device]);
  const width = device === "desktop" ? 1120 : device === "tablet" ? 768 : 390;
  const height = device === "desktop" ? 720 : device === "tablet" ? 850 : 780;
  const scale = Math.min(1, available / width);
  return <dialog ref={dialog} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby="wp-project-explorer-title" className="fixed inset-0 m-auto max-h-[94dvh] w-[min(96vw,1240px)] max-w-none overflow-hidden rounded-[24px] border border-wp-line bg-wp-surface text-wp-ink shadow-2xl backdrop:bg-wp-page/75 backdrop:backdrop-blur-sm">
    <div className="flex max-h-[92dvh] flex-col overflow-hidden" onClick={event => event.stopPropagation()}>
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-wp-line bg-wp-surface/80 p-3 sm:p-5"><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-wider text-wp-accent">{project.liveUrl ? "Live project" : "Concept explorer"} · {project.category}</p><h2 id="wp-project-explorer-title" className="mt-0.5 text-xl font-black sm:text-2xl">{project.name}</h2></div><button type="button" autoFocus onClick={onClose} aria-label="Close project explorer" className={`${baseButton} shrink-0`}>✕</button></header>
      <div ref={scroll} className="min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-5">
        {!project.liveUrl && <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Project preview type">{([['artwork','Original design'],['desktop','Desktop'],['tablet','Tablet'],['mobile','Mobile']] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={device === value} onClick={() => setDevice(value)} className={device === value ? primaryButton : baseButton}>{label}</button>)}</div>}
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
          <div ref={frame} className="min-w-0 rounded-2xl bg-wp-raised p-0.5 sm:p-2">
            {project.liveUrl ? <div className="space-y-3 p-2"><div className="overflow-hidden rounded-xl border border-wp-line/90 bg-wp-surface"><p className="px-3 py-2 text-xs font-bold text-wp-muted">Homepage</p><ProjectImage project={project} eager /></div>{project.gallery && <div className="overflow-hidden rounded-xl border border-wp-line/90 bg-wp-surface"><p className="px-3 py-2 text-xs font-bold text-wp-muted">Projects page</p><Image src={project.gallery} alt="Reckon live project gallery screenshot" width={1333} height={926} unoptimized className="block h-auto w-full"/></div>}<p className="px-2 py-1 text-xs text-wp-muted">Screenshots of the published website. Visit the live site to explore its interactive features.</p></div> : <><AnimatePresence mode="wait" initial={false}><motion.div key={`${project.slug}-${device}`} initial={reduced ? false : {opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.18}}>
              {device === "artwork" ? <div className="max-h-[65dvh] overflow-auto rounded-xl bg-wp-page overscroll-contain"><ProjectImage project={project} eager /></div> : <div className="mx-auto max-w-full overflow-hidden rounded-xl border border-wp-line bg-wp-surface" style={{ width: width * scale, height: height * scale }}><iframe title={`${project.name} ${device} responsive demo`} src={`/concepts/${project.slug}`} loading="lazy" style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left", border:0 }} /></div>}
            </motion.div></AnimatePresence>
            <p className="px-2 py-2 text-xs text-wp-muted">{device === "artwork" ? "Original concept artwork. Scroll if the image extends beyond the preview." : "Interactive responsive concept demo; separate from the original design artwork."}</p></>}
          </div>
          <aside className="rounded-2xl border border-wp-line bg-wp-surface/75 p-4"><h3 className="text-lg font-bold">Design rationale</h3><p className="mt-2 text-sm leading-relaxed text-wp-muted">{project.detail} {concept?.description}</p><h4 className="mt-5 text-sm font-bold">Intended objectives</h4><ul className="mt-2 space-y-2 text-sm text-wp-muted">{project.goals.map(goal => <li key={goal}>✓ {goal}</li>)}</ul><p className="mt-4 text-xs text-wp-muted">{project.liveUrl ? "Published client website. Screenshots show the actual design; no performance outcomes are claimed." : "Independent fictional brand concept. Objectives and interface figures are illustrative, not measured client outcomes."}</p><div className="mt-4 flex flex-col gap-2">{project.liveUrl ? <><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>Visit live website ↗</a>{project.galleryUrl && <a href={project.galleryUrl} target="_blank" rel="noopener noreferrer" className={baseButton}>View live project gallery ↗</a>}</> : <><Link href={`/concepts/${project.slug}`} target="_blank" rel="noopener noreferrer" className={primaryButton}>Open responsive demo ↗</Link><a href={imagePath(project)} target="_blank" rel="noopener noreferrer" className={baseButton}>Full-resolution design ↗</a></>}</div></aside>
        </div>
      </div>
      <footer className="flex shrink-0 justify-between gap-2 border-t border-wp-line bg-wp-surface/80 p-3 sm:px-5"><button type="button" className={baseButton} onClick={() => onNavigate(-1)}>← Previous project</button><button type="button" className={primaryButton} onClick={() => onNavigate(1)}>Next project →</button></footer>
    </div>
  </dialog>;
}

export default function ConceptCarousel() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [category, setCategory] = useState("All");
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [explorer, setExplorer] = useState<number | null>(null);
  const hero = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const visible = useInView(hero, { amount: "some" });
  const autoplay = visible && pageVisible && !paused && !focused && !ctaHovered && !reduced && explorer === null;
  const current = projects[active];
  const next = [1, 2].map(offset => projects[(active + offset) % projects.length]);
  const filtered = projects.filter(project => category === "All" || (category === "Live projects" ? !!project.liveUrl : project.category === category));
  useEffect(() => { const sync = () => setPageVisible(!document.hidden); sync(); document.addEventListener("visibilitychange", sync); return () => document.removeEventListener("visibilitychange", sync); }, []);
  useEffect(() => { if (!autoplay) return; const timer = window.setTimeout(() => { if (!document.hidden) setActive(index => (index + 1) % projects.length); }, duration); return () => window.clearTimeout(timer); }, [autoplay, active]);
  function select(index: number) { setActive((index + projects.length) % projects.length); }
  function open(project: Project) { opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; setExplorer(projects.indexOf(project)); }
  function close() { setExplorer(null); requestAnimationFrame(() => opener.current?.focus()); }

  return <>
    <div ref={hero} onFocusCapture={event => { if (event.target.matches(":focus-visible")) setFocused(true); }} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <div className="min-w-0 rounded-[26px] border border-wp-line/90 bg-wp-surface/50 p-3 backdrop-blur-xl sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1"><span className="text-xs font-bold uppercase tracking-widest text-wp-muted">Featured project</span><span className="flex items-center gap-2 text-xs font-semibold text-wp-accent"><span className={`h-2 w-2 rounded-full bg-wp-action ${autoplay ? "wp-portfolio-pulse" : ""}`} />{autoplay ? "Auto showcase" : "Project showcase"}</span></div>
        <FeaturedFrame project={current} onOpen={() => open(current)} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1"><div className="flex items-center gap-2"><span className="text-3xl font-light tabular-nums">{String(active + 1).padStart(2, "0")}<small className="text-sm text-wp-muted"> / {String(projects.length).padStart(2, "0")}</small></span></div><div className="flex flex-wrap gap-1.5"><button type="button" aria-label="Previous project" onClick={() => select(active - 1)} className={baseButton}>←</button><button type="button" aria-label={reduced ? "Autoplay disabled by reduced-motion preference" : paused ? "Resume autoplay" : "Pause autoplay"} aria-pressed={paused || !!reduced} disabled={!!reduced} onClick={() => setPaused(value => !value)} className={`${baseButton} disabled:opacity-50`}>{paused || reduced ? "▶" : "Ⅱ"}</button><button type="button" aria-label="Next project" onClick={() => select(active + 1)} className={primaryButton}>→</button></div></div>
        <div className="mt-3 flex gap-1.5" aria-label="Select featured project">{projects.map((project, index) => <button key={project.slug} type="button" aria-label={`Show ${project.name}`} aria-current={active === index ? "true" : undefined} onClick={() => select(index)} className="group flex-1 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"><span className={`relative block h-1 overflow-hidden rounded-full ${active === index ? "bg-wp-raised" : "bg-wp-line/65 group-hover:bg-wp-line"}`}>{active === index && <motion.span key={`${active}-${autoplay}`} className="absolute inset-y-0 left-0 rounded-full bg-wp-action" initial={{width: autoplay ? "0%" : "100%"}} animate={{width:"100%"}} transition={{duration:autoplay?duration/1000:0,ease:"linear"}} />}</span></button>)}</div>
      </div>
      <div className="flex min-w-0 flex-col gap-3"><div className="flex flex-1 flex-col rounded-[26px] border border-wp-line/90 bg-wp-raised/65 p-5 backdrop-blur-xl sm:p-7"><span className="text-xs font-bold uppercase tracking-widest text-wp-accent">Project overview</span><div className="min-h-[190px] flex-1 overflow-hidden"><AnimatePresence mode="wait" initial={false}><motion.div key={current.slug} initial={reduced ? false : { opacity:0,x:12 }} animate={{opacity:1,x:0}} exit={{opacity:0,x:reduced?0:-12}} transition={{duration:reduced?0:.23,ease:"easeInOut"}}><div className="mt-4 text-xs font-semibold text-wp-accent">{current.category} · {current.liveUrl ? "Live client project" : "Concept project"}</div><h2 className="mt-2 text-3xl font-black tracking-[-.04em] sm:text-4xl">{current.name}</h2><p className="mt-3 text-sm leading-relaxed text-wp-muted">{current.detail}</p><ul className="mt-4 flex flex-wrap gap-1.5">{current.goals.map(goal => <li key={goal} className="rounded-full bg-wp-surface/60 px-3 py-1 text-xs font-semibold text-wp-muted">{goal}</li>)}</ul></motion.div></AnimatePresence></div><button type="button" onPointerEnter={event => { if(event.pointerType === "mouse") setCtaHovered(true); }} onPointerLeave={() => setCtaHovered(false)} onClick={() => open(current)} className={`${primaryButton} mt-4 self-start`}>Explore project ↗</button>{current.liveUrl && <a href={current.liveUrl} target="_blank" rel="noopener noreferrer" className={`${baseButton} mt-2 self-start`}>Visit live website ↗</a>}</div>
      <div className="grid grid-cols-2 gap-2 rounded-[24px] border border-wp-line/90 bg-wp-page p-3 text-white sm:p-4"><p className="col-span-2 px-1 text-xs font-bold uppercase tracking-widest text-blue-200">Up next</p>{next.map((project, index) => <button key={index} type="button" aria-label={`Feature ${project.name}`} onClick={() => select(projects.indexOf(project))} className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-white/10 p-1.5 text-left transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-wp-line"><motion.div key={project.slug} initial={reduced?false:{opacity:0,x:8}} animate={{opacity:1,x:0}} transition={{duration:reduced?0:.32}}><div className="aspect-[16/9] overflow-hidden rounded-lg bg-slate-800"><ProjectImage project={project} className="!h-full object-cover object-top" /></div><span className="block px-1 py-2 text-xs font-semibold leading-snug">{project.name} ↗</span></motion.div></button>)}</div></div>
    </div>
    <p className="mt-4 text-xs leading-relaxed text-wp-muted">Live client projects are labelled throughout the collection. Independent design concepts are fictional brands, not commissioned client work; their figures and interface details are illustrative.</p>
    <section data-static-headings="true" className="mt-10 rounded-[28px] border border-wp-line/90 bg-wp-surface/95 p-3 sm:p-6 lg:p-8" aria-labelledby="portfolio-gallery-title">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 id="portfolio-gallery-title" className="text-2xl font-black tracking-[-.035em] sm:text-3xl">Explore the collection.</h2><p className="mt-1 text-sm text-wp-muted">Different industries, different visual identities.</p></div><span aria-live="polite" className="text-xs font-semibold text-wp-muted">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</span></div>
      <div className="my-5 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by industry">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? primaryButton : baseButton}>{item}</button>)}</div>
      <LayoutGroup><motion.div layout={reduced?false:true} className="grid min-w-0 gap-3 md:grid-cols-3"><AnimatePresence initial={false} mode="popLayout">{filtered.map(project => <ProjectTile key={project.slug} project={project} onOpen={() => open(project)} />)}</AnimatePresence></motion.div></LayoutGroup>
    </section>
    {explorer !== null && <ProjectExplorer project={projects[explorer]} onClose={close} onNavigate={direction => setExplorer(index => index === null ? null : (index + direction + projects.length) % projects.length)} />}
    <style>{`
      #portfolio-gallery-title.pulse-heading-reveal{animation:none!important;opacity:1!important;transform:none!important}
      .wp-portfolio-pulse{animation:wpPortfolioPulse 2.2s ease-in-out infinite}
      @keyframes wpPortfolioPulse{0%,100%{opacity:1}50%{opacity:.35}}
      @media(hover:hover) and (pointer:fine){.wp-project-pan{transition:transform 1.3s cubic-bezier(.2,.7,.2,1);}.group:hover .wp-project-pan{transform:translateY(-18%) scale(1.03);}}
      @media(prefers-reduced-motion:reduce){.wp-portfolio-pulse{animation:none!important}.wp-project-pan{transition:none!important;transform:none!important}}
    `}</style>
  </>;
}
