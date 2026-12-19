"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

interface Plan {
  name: string;
  price: string;
  tagline: string;
  idealFor: string;
  timeline: string;
  features: string[];
  cta: string;
  popular: boolean;
  popularLabel?: string;
}

interface TrustPoint {
  label: string;
}

const plans = [
  {
    name: "Starter",
    price: "£499",
    tagline: "Launch fast with a polished online presence",
    idealFor: "Solo founders and early-stage local businesses",
    timeline: "2 weeks",
    features: [
      "5-page custom website",
      "Mobile responsive design",
      "Contact form setup",
      "Basic on-page SEO",
      "Google Analytics",
      "1 month free support",
      "Launch quality assurance checklist",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
  {
    name: "Business",
    price: "£999",
    tagline: "Best-value package for serious growth",
    idealFor: "Established businesses ready to scale enquiries",
    timeline: "3 weeks",
    features: [
      "Up to 10-page custom website",
      "Premium bespoke design",
      "Booking / enquiry system",
      "Advanced SEO & keyword strategy",
      "Google Business Profile setup",
      "Speed & performance optimisation",
      "3 months free support",
      "Conversion-focused content guidance",
    ],
    cta: "Book Strategy Call",
    popular: true,
    popularLabel: "Most Popular",
  },
  {
    name: "Pro",
    price: "£1,999",
    tagline: "Full performance package for ambitious brands",
    idealFor: "Teams needing deeper integrations and flexibility",
    timeline: "4 weeks",
    features: [
      "Up to 15 standard pages (larger projects quoted separately)",
      "Custom functionality & integrations",
      "E-commerce ready",
      "Premium SEO package",
      "Priority build queue",
      "CMS training session",
      "6 months free support",
      "Advanced analytics and attribution setup",
    ],
    cta: "Book Strategy Call",
    popular: false,
  },
] satisfies Plan[];

const trustPoints: TrustPoint[] = [
  { label: "Fixed one-time project fees" },
  { label: "Clear scope before build starts" },
  { label: "No hidden charges or surprise add-ons" },
];

const includedForAll = [
  "Mobile-first responsive build",
  "Speed optimization baseline",
  "On-page SEO foundations",
  "Analytics and tracking setup",
];

export default function Pricing() {
  const [ai,setAi]=useState(false);
  const [choice,setChoice]=useState(1);
  const [expanded,setExpanded]=useState(false);
  const options=ai?["Answer customer questions","Connect AI to business tools","Automate repetitive tasks","Not sure yet"]:["Build a professional online presence","Generate more enquiries or bookings","Sell products or services online","Integrate tools (CRM, email, etc.)"];
  const aiPlans=[
    {name:"AI Chatbots & RAG",price:"Custom quote",tagline:"Customer support and knowledge retrieval",features:["Customer support","Document retrieval","Source citations"],timeline:"Scope agreed together",idealFor:"Businesses needing intelligent customer assistance",cta:"Discuss your project",popular:false},
    {name:"Agentic AI & Integrations",price:"Custom quote",tagline:"Connected applications and intelligent agents",features:["Tool-using agents","Human approvals","Connected applications"],timeline:"Scope agreed together",idealFor:"Businesses connecting AI to existing tools",cta:"Discuss your project",popular:false},
    {name:"Business & Workflow Automation",price:"Custom quote",tagline:"Streamline repetitive business tasks",features:["CRM workflows","Onboarding","Reporting","Repetitive task automation"],timeline:"Scope agreed together",idealFor:"Businesses streamlining operations",cta:"Discuss your project",popular:false}
  ];
  const list:Plan[]=ai?aiPlans:plans;
  const selected=choice===3?(ai?1:2):choice;
  const featured=list[selected];
  const images=ai?["/ai/02.webp","/ai/01.webp","/ai/04.webp"]:["/portfolio/advisory.webp","/portfolio/saas.webp","/portfolio/fashion.webp"];
  return <section id="pricing" data-nav-theme="dark" className="relative overflow-hidden bg-[#121119] pt-28 pb-16 text-[#f1eff6] lg:pt-32 lg:pb-24">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 90% 0%,#39304b 0%,transparent 35%)"}}/>
    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
      <header className="mb-9 text-center">
        <span className="inline-block rounded-full border border-[#51465f] px-5 py-2 text-xs font-bold tracking-[.16em] text-[#cdbbe9]">PACKAGES &amp; SOLUTIONS</span>
        <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">Website Packages &amp; AI Automations</h1>
        <p className="mt-3 text-base text-[#bbb7c7] sm:text-lg">Choose a package, or tell us your goals and we’ll recommend the right fit.</p>
        <div className="mx-auto mt-7 grid max-w-xl grid-cols-2 rounded-full border border-[#484151] bg-[#1c1a25] p-1" role="group" aria-label="Pricing category">{["Website Packages","AI & Automation"].map((label,i)=><button key={label} type="button" aria-pressed={ai===(i===1)} onClick={()=>{setAi(i===1);setChoice(1);setExpanded(false)}} className={"rounded-full px-3 py-3 text-sm font-bold transition-colors "+(ai===(i===1)?"bg-gradient-to-r from-[#f0eaf7] to-[#c5b1e6] text-[#18141f]":"text-[#cdbbe9] hover:bg-white/5")}>{label}</button>)}</div>
      </header>
      <div className="grid gap-4 lg:grid-cols-[.8fr_2.2fr]">
        <aside className="relative overflow-hidden rounded-3xl border border-[#51495f] bg-[#1b1924] p-6 lg:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-10 h-44 w-[130%] rounded-[50%] bg-[#756091]/40 blur-xl"/>
          <div className="relative"><p className="text-xs font-bold tracking-[.15em] text-[#cdbbe9]">FIND YOUR FIT</p><h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">{ai?"What would you like to automate?":"What do you need from your website?"}</h3><p className="mt-4 text-sm leading-relaxed text-[#bbb7c7]">Select your main goal and we’ll highlight the best starting point.</p>
          <div className="mt-6 grid gap-2" role="group" aria-label="Project goals">{options.map((label,i)=><button key={label} type="button" aria-pressed={choice===i} onClick={()=>{setChoice(i);setExpanded(false)}} className={"flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors "+(choice===i?"border-[#c8afea] bg-[#3b304c]":"border-[#494354] bg-[#201e29] hover:bg-[#302a3c]")}><span aria-hidden="true" className={"flex h-5 w-5 shrink-0 items-center justify-center rounded border "+(choice===i?"border-[#d1b9ef] bg-[#d1b9ef] text-[#241b32]":"border-[#777083]")}>{choice===i?"✓":""}</span>{label}</button>)}</div></div>
        </aside>
        <div className="grid min-w-0 gap-4">
          <motion.article key={featured.name} initial={{opacity:.65}} animate={{opacity:1}} className="relative grid min-w-0 gap-5 overflow-hidden rounded-3xl border border-[#817091] bg-[#211d2c] p-6 xl:grid-cols-[1fr_1.05fr_1fr]" style={{backgroundImage:"radial-gradient(ellipse at 55% 10%,#514367 0%,transparent 65%)"}}>
            <div className="relative z-10 flex flex-col items-start"><span className="rounded-full bg-[#d4baf1] px-3 py-1 text-xs font-bold text-[#21192c]">{featured.popular?"★ Most Popular":"Suggested for you"}</span><h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{featured.name}</h3><p className="mt-2 text-sm leading-relaxed text-[#c6c1d0]">{featured.tagline}</p><p className="mt-4 text-4xl font-black">{featured.price}</p><p className="mt-1 text-xs text-[#c6c1d0]">{ai?"Tailored quotation":"One-time project fee"}</p><button type="button" onClick={openCalendly} className="mt-5 rounded-xl bg-[#f1edf6] px-4 py-3 text-sm font-bold text-[#21192c] hover:bg-white">{featured.cta} →</button></div>
            <div className="relative flex min-h-[150px] items-center justify-center" style={{perspective:800}}><div className="w-full max-w-[330px]" style={{transform:"rotateY(-18deg) rotateZ(-8deg)"}}><div className="overflow-hidden rounded-lg border-[6px] border-[#111116] bg-black shadow-2xl"><img src={images[selected]} alt="Illustrative project concept" className="aspect-[16/10] w-full object-cover"/></div><div className="mx-auto h-2 w-[110%] -translate-x-[4.5%] rounded-b-xl bg-gradient-to-b from-[#aaa6b2] to-[#393640]"/></div></div>
            <div className="relative z-10"><ul className="grid gap-2.5">{featured.features.map(feature=><li key={feature} className="flex items-start gap-2 text-xs leading-relaxed sm:text-sm"><span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#57456f] text-[#e5d7f6]">✓</span>{feature}</li>)}</ul><p className="mt-3 text-xs text-[#c6c1d0]">{ai?"Scope, hosting, API usage and ongoing support agreed separately.":"Typical delivery: "+featured.timeline}</p></div>
          </motion.article>
          <div className="grid gap-4 sm:grid-cols-2">{list.map((p,i)=>i===selected?null:<article key={p.name} className="relative min-h-[190px] overflow-hidden rounded-3xl border border-[#51495f] bg-[#1c1a25] p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-[18%] top-[20%] w-[65%] opacity-60" style={{transform:"perspective(600px) rotateY(-20deg) rotateZ(-12deg)"}}><div className="overflow-hidden rounded-xl border-[5px] border-[#101016] shadow-2xl"><img src={images[i]} alt="" className="aspect-video w-full object-cover"/></div></div>
            <div className="relative z-10 max-w-[68%]"><h3 className="text-2xl font-bold">{p.name}</h3><p className="mt-2 text-sm text-[#c6c1d0]">{p.tagline}</p><p className="mt-4 text-3xl font-black">{p.price}</p><p className="mt-1 text-xs text-[#c6c1d0]">{ai?"Tailored quotation":"One-time project fee"}</p></div><button type="button" aria-label={"Explore "+p.name} onClick={()=>{setChoice(i);setExpanded(false)}} className="absolute bottom-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#9b8cae] bg-[#24202e] text-xl hover:bg-[#514367]">→</button>
          </article>)}</div>
        </div>
      </div>
      <div className="my-7"><button type="button" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)} className="rounded-xl border border-[#51495f] px-5 py-3 text-sm font-semibold text-[#e2d5f4]">{expanded?"Hide":"Compare"} all package details {expanded?"−":"+"}</button>{expanded&&<div className="mt-4 grid gap-4 md:grid-cols-3">{list.map(p=><article key={p.name} className="rounded-2xl border border-[#51495f] p-5"><h3 className="text-xl font-bold">{p.name}</h3><p className="mt-2 text-sm text-[#c6c1d0]">{p.idealFor}</p><ul className="mt-4 space-y-2 text-sm">{p.features.map(x=><li key={x}>✓ {x}</li>)}</ul><p className="mt-4 text-sm">{p.timeline}</p><button type="button" onClick={openCalendly} className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#21192c]">{p.cta}</button></article>)}</div>}</div>
      {!ai&&<div className="mb-7 flex flex-wrap gap-3 text-xs text-[#c6c1d0]">{[...trustPoints.map(t=>t.label),...includedForAll].map(t=><span key={t} className="rounded-full border border-[#51495f] px-3 py-2">{t}</span>)}</div>}
      {/* Anchor outside the animated card so the entrance offset never obscures it. */}
      <div id="care-plan" className={ai ? "scroll-mt-24 hidden target:block" : "scroll-mt-24"}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          data-nav-theme="dark" className="relative overflow-hidden rounded-3xl border border-[#51495f] bg-[#211d2c]"
        >
          {/* Atmosphere glows */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 75% 65% at 0% 50%, rgba(167,139,202,0.18), transparent 58%), radial-gradient(ellipse 55% 55% at 100% 50%, rgba(197,175,232,0.12), transparent 58%)",
            }}
          />
          {/* Top accent line */}
          <div
            className="absolute left-0 right-0 top-0 h-[2px]"
            style={{
              background: "linear-gradient(90deg, #a78bca 0%, #c5afe8 50%, transparent 100%)",
            }}
          />

          <div className="relative z-10 p-7 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

              {/* ── Left: copy + features ── */}
              <div className="flex-1">
                {/* Status badges */}
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#a78bca]/30 bg-[#a78bca]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#cdbbe9]">
                    Optional Add-On
                  </span>
                  <span className="rounded-full border border-[#22c55e]/25 bg-[#22c55e]/10 px-3 py-1 text-[11px] font-bold text-[#4ade80]">
                    ✓ No lock-in · Cancel with 30 days’ written notice
                  </span>
                </div>

                <h3 className="mb-1 text-2xl font-black leading-tight text-white lg:text-3xl">
                  Website Care Plan
                </h3>
                <p className="mb-4 text-xl font-bold text-[#cdbbe9]">£149 / month</p>

                <p className="mb-7 max-w-xl text-sm leading-relaxed text-white/60">
                  Your website is your 24/7 sales asset — don&apos;t let it go stale or go down.
                  We handle every maintenance task every month so you can focus on running your
                  business, not managing hosting panels.
                </p>

                {/* Features grid — outcome-focused copy */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    "Monthly security scans & hardening",
                    "Daily automated cloud backups",
                    "Performance monitoring & monthly report",
                    "Plugin & software updates handled",
                    "Priority support — fixes within 24 hrs",
                    "Minor content edits included",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#a78bca]/18">
                        <svg className="h-3 w-3 text-[#cdbbe9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-sm text-white/75">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Right: price card + CTA ── */}
              <div className="lg:w-60 shrink-0">
                <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                    Monthly Fee
                  </p>
                  <p className="text-5xl font-black text-white">£149</p>
                  <p className="mt-1 text-sm text-white/35">per month</p>
                  <div className="my-4 h-px bg-white/10" />
                  <p className="text-[11px] leading-relaxed text-white/45">
                    Add to any package or start as a standalone service after launch.
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={openCalendly}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(167,139,202,0.25)" }}
                  whileTap={{ scale: 0.97 }}
                  className="mb-2 w-full cursor-pointer rounded-xl bg-[#c5afe8] px-6 py-3.5 text-center text-sm font-semibold text-[#21192c] transition-colors duration-200 hover:bg-[#d4baf1]"
                >
                  Add Care Plan →
                </motion.button>
                <p className="text-center text-xs text-white/28">
                  Cancel with 30 days’ written notice
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>;
}
