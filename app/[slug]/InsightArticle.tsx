import Image from "next/image";
import Link from "next/link";
import type { InsightGuide } from "../lib/insightGuides";
import { insightGuides } from "../lib/insightGuides";
import GuideChecklist from "./GuideChecklist";
import s from "./insight-article.module.css";

const options = [
  { name: "Chatbot", purpose: "Answer questions", example: "FAQs and customer enquiries", boundary: "Approved information and human handoff" },
  { name: "AI agent", purpose: "Plan and act", example: "Lead qualification across connected systems", boundary: "Tool permissions and approval gates" },
  { name: "Workflow", purpose: "Follow agreed rules", example: "CRM updates and automated reminders", boundary: "Defined triggers, validation and retries" },
];

export default function InsightArticle({ guide }: { guide: InsightGuide }) {
  const readiness = guide.slug === "ai-automation-readiness-checklist";
  const next = insightGuides.find(item => item.slug !== guide.slug);
  return (
    <main className={s.page} data-static-headings="true" data-nav-theme="light">
      <article className={s.wrap}>
        <header className={s.hero}>
          <div className={s.heroCopy}>
            <nav aria-label="Breadcrumb" className={s.breadcrumb}><Link href="/blog">Insights</Link><span aria-hidden="true">/</span><span>AI &amp; automation</span></nav>
            <h1>{guide.heroTitle[0]} <span>{guide.heroTitle[1]}</span></h1>
            <p className={s.intro}>{guide.intro}</p>
            <div className={s.meta}><span>WebPulse Studio</span><span aria-hidden="true">·</span><time dateTime={guide.datePublished}>21 Dec 2026</time><span aria-hidden="true">·</span><span>{guide.readingNote}</span></div>
            <div className={s.actions}><a href={readiness ? "#checklist" : "#comparison"} className={s.primary}>{readiness ? "Start the checklist" : "Compare the options"} <span aria-hidden="true">↓</span></a><a href="#guide-content" className={s.textLink}>Read the full guide <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className={s.heroVisual}>
            <Image
              src={guide.cover.src}
              alt={guide.cover.alt}
              width={707}
              height={702}
              sizes="(max-width: 600px) 90vw, (max-width: 840px) 72vw, (max-width: 1500px) 44vw, 610px"
              loading="eager"
              fetchPriority="high"
              className={s.heroArtwork}
            />
          </div>
        </header>

        <section className={s.summary} aria-labelledby="bottom-line">
          <div><h2 id="bottom-line">The bottom line.</h2><p>{guide.focus}</p></div>
          <Link href={readiness ? "#checklist" : "#comparison"} className={s.textLink}>{readiness ? "Use the checklist" : "Compare the options"} <span aria-hidden="true">↓</span></Link>
        </section>

        {!readiness && <section id="comparison" className={s.comparison} aria-labelledby="comparison-heading">
          <div className={s.sectionHead}><h2 id="comparison-heading">Three tools. <span>Three different jobs.</span></h2><p>Choose by the outcome, not the label.</p></div>
          <div className={s.compareGrid}>{options.map(option => <div key={option.name} className={s.compareItem}><h3>{option.name}</h3><strong>{option.purpose}</strong><p>{option.example}</p><div><small>Keep control with</small><p>{option.boundary}</p></div></div>)}</div>
        </section>}

        <div id="guide-content" className={s.reading}>
          <aside className={s.toc}><h2>In this guide</h2><nav aria-label="Article contents">{guide.sections.map((section, i) => <a key={section.heading} href={`#guide-step-${i+1}`}>{section.heading} <span aria-hidden="true">↗</span></a>)}{readiness && <a href="#checklist">Your readiness checklist <span aria-hidden="true">↗</span></a>}</nav><Link href="/blog" className={s.textLink}>← All insights</Link></aside>
          <div className={s.prose}>
            {guide.sections.map((section, i) => <section key={section.heading} id={`guide-step-${i+1}`} className={s.chapter}><h2>{section.heading}<span>.</span></h2><p>{section.body}</p><div className={s.example}><strong>In practice</strong><p>{section.example}</p></div><p className={s.action}><strong>Next step:</strong> {section.action}</p></section>)}
          </div>
        </div>
        {readiness && <section className={s.checklist} id="checklist" aria-labelledby="checklist-title"><div className={s.checkIntro}><h2 id="checklist-title">Your readiness <span>checklist.</span></h2><p>Tick the four decisions when they are agreed, then copy your checklist to share with your team.</p></div><GuideChecklist slug={guide.slug} title={guide.title} notes={guide.sections.map(section => [section.heading, section.action])}/></section>}
        <aside className={s.invite} data-nav-theme="dark"><div><h2>Make the next step practical.</h2><p>We scope AI agents, chatbots and automation around your process, integrations and usage. Bring us the task you want to improve.</p></div><Link href="/contact" className={s.primary}>Discuss your project <span aria-hidden="true">↗</span></Link></aside>
        <section className={s.related} aria-labelledby="related-title"><div className={s.sectionHead}><h2 id="related-title">Keep exploring<span>.</span></h2><Link className={s.textLink} href="/blog">All insights ↗</Link></div>
          <div className={s.relatedGrid}>{next && <Link href={`/${next.slug}`} className={s.nextGuide}><div className={s.nextImage}><Image src={next.cover.src} alt={next.cover.alt} fill sizes="(max-width: 700px) 92vw, 38vw" className={s.cover}/></div><div><small>Related guide</small><h3>{next.title}</h3><span aria-hidden="true">↗</span></div></Link>}<nav aria-label="Related services" className={s.relatedLinks}>{guide.related.filter(item => !insightGuides.some(article => item.href === "/"+article.slug)).map(item => <Link key={item.href} href={item.href}>{item.label} <span aria-hidden="true">↗</span></Link>)}<Link href="/ai-automation">AI &amp; automation overview <span aria-hidden="true">↗</span></Link></nav></div>
        </section>
      </article>
    </main>
  );
}
