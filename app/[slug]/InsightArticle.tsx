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
            <div className={s.actions}><a href="#guide-content" className={s.primary}>Read the guide <span aria-hidden="true">↓</span></a><Link href="/ai-automation" className={s.textLink}>Explore AI services <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className={s.heroVisual}>
            <svg className={s.liveScene} viewBox="0 0 690 684" role="img" aria-label={guide.cover.alt}>
<defs>
<linearGradient id="ig-bg" x2="0" y2="1"><stop stopColor="#dce9f5"/><stop offset=".72" stopColor="#f1f8ff"/><stop offset="1" stopColor="#a9cbed"/></linearGradient>
<linearGradient id="ig-glass" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".95"/><stop offset=".32" stopColor="#a8d8ff" stopOpacity=".65"/><stop offset=".7" stopColor="#edf8ff" stopOpacity=".85"/><stop offset="1" stopColor="#4388c8"/></linearGradient>
<radialGradient id="ig-blue" cx=".35" cy=".25" r=".85"><stop stopColor="#e2ffff"/><stop offset=".25" stopColor="#58b8ff"/><stop offset=".65" stopColor="#0755bd"/><stop offset="1" stopColor="#092c75"/></radialGradient>
<radialGradient id="ig-floor"><stop stopColor="#287fc5" stopOpacity=".42"/><stop offset="1" stopColor="#287fc5" stopOpacity="0"/></radialGradient>
<filter id="ig-shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#17569a" floodOpacity=".28"/></filter>
<filter id="ig-neon" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="690" height="684" fill="url(#ig-bg)"/>
<ellipse cx="345" cy="526" rx="310" ry="68" fill="url(#ig-floor)" className={s.floorPulse}/>
{readiness ? <>
<g className={s.shieldFloat} filter="url(#ig-shadow)"><path d="M47 225 Q104 220 145 183 Q186 220 243 225 L235 307 Q222 367 145 407 Q68 367 55 307Z" fill="url(#ig-glass)" stroke="#e9faff" strokeWidth="6"/><path d="M145 201V388" stroke="#fff" strokeOpacity=".65" strokeWidth="3"/></g>
<g className={s.panelFloat} filter="url(#ig-shadow)"><rect x="181" y="110" width="290" height="360" rx="24" fill="url(#ig-glass)" stroke="#fff" strokeWidth="5"/>{[0,1,2,3].map(i=><g key={i} transform={`translate(210 ${151+i*76})`}><rect width="49" height="49" rx="11" fill="#e6f4ff" stroke="#8dbbe5" strokeWidth="2"/><path className={s.liveCheck} style={{animationDelay:`${i*.65}s`}} d="M12 24 L22 34 L39 14" fill="none" stroke="#0754b6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><rect x="63" y="5" width="165" height="39" rx="10" fill="#fff" fillOpacity=".28" stroke="#fff"/></g>)}</g>
<g className={s.chartFloat} filter="url(#ig-shadow)"><rect x="491" y="180" width="160" height="165" rx="17" fill="url(#ig-glass)" stroke="#fff" strokeWidth="4"/>{[40,65,92,119].map((h,i)=><rect key={i} className={s.liveBar} style={{animationDelay:`${i*.2}s`}} x={510+i*32} y={320-h} width="22" height={h} rx="3" fill="url(#ig-blue)"/>)}</g>
<g className={s.liveRing} filter="url(#ig-shadow)"><circle cx="522" cy="431" r="91" fill="none" stroke="url(#ig-glass)" strokeWidth="35"/><circle cx="522" cy="431" r="91" fill="none" stroke="url(#ig-blue)" strokeWidth="35" strokeDasharray="310 572" strokeLinecap="round"/><circle cx="522" cy="431" r="108" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2"/></g>
<path d="M0 551 H120 L133 538 L146 563 L165 490 L183 585 L200 535 L216 556 L232 545 L247 551 L260 527 L276 557 L292 551 H690" fill="none" stroke="#b3efff" strokeWidth="4" filter="url(#ig-neon)"/><path className={s.liveSignal} d="M0 551 H120 L133 538 L146 563 L165 490 L183 585 L200 535 L216 556 L232 545 L247 551 L260 527 L276 557 L292 551 H690" fill="none" stroke="#fff" strokeWidth="5" filter="url(#ig-neon)"/>
</> : <>
<g fill="none" stroke="#a3eaff" strokeWidth="4" filter="url(#ig-neon)">{["M220 330 C260 330 270 340 325 340","M400 315 C490 315 490 210 560 210","M400 340 H560","M400 365 C490 365 490 470 560 470"].map((d,i)=><g key={d}><path d={d}/><path d={d} className={s.liveSignal} stroke="#fff" style={{animationDelay:`${i*.35}s`}}/></g>)}</g>
<g className={s.bubbleFloat} filter="url(#ig-shadow)"><path d="M39 315 C39 207 236 199 248 315 C255 391 193 424 120 414 L71 449 L84 402 Q39 380 39 315Z" fill="url(#ig-blue)" stroke="#bdeeff" strokeWidth="6"/><path d="M58 296 Q82 230 157 240" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round"/>{[103,145,187].map((x,i)=><circle key={x} className={s.chatDot} style={{animationDelay:`${i*.25}s`}} cx={x} cy="326" r="13" fill="#eaffff" filter="url(#ig-neon)"/>)}</g>
<g className={s.crystalFloat}><g className={s.crystalTurn} filter="url(#ig-shadow)"><path d="M350 218 L429 265 L458 344 L411 421 L350 452 L274 405 L246 329 L280 264Z" fill="url(#ig-blue)" stroke="#a8e6ff" strokeWidth="3"/>{[[350,218,429,265],[429,265,458,344],[458,344,411,421],[411,421,350,452],[350,452,274,405],[274,405,246,329],[246,329,280,264],[280,264,350,218]].map((p,i)=><path key={i} d={`M350 335 L${p[0]} ${p[1]} L${p[2]} ${p[3]}Z`} fill={i%2?"#0757b9":"#9be7ff"} fillOpacity={i%2?.45:.35} stroke="#bceaff" strokeOpacity=".65"/>)}<circle className={s.chatDot} cx="350" cy="335" r="19" fill="#eaffff" filter="url(#ig-neon)"/></g></g>
{[210,340,470].map((y,i)=><g key={y} transform={`translate(552 ${y-42})`}><g className={s.iconFloat} style={{animationDelay:`${i*.65}s`}} filter="url(#ig-shadow)"><rect width="91" height="84" rx="17" fill="url(#ig-glass)" stroke="#fff" strokeWidth="3"/><g fill="none" stroke="#0754b6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{i===0?<><rect x="23" y="24" width="45" height="39" rx="5"/><path d="M23 36H68 M33 18V29 M58 18V29 M34 46H39 M49 46H54 M34 55H39 M49 55H54"/></>:i===1?<><rect x="21" y="25" width="49" height="35" rx="4"/><path d="M22 28L45 46L69 28"/></>:<path d="M24 42L39 57L68 26" strokeWidth="8"/>}</g></g></g>)}
</>}
</svg>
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
