"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { CurrencyPicker, PriceText, useCurrency } from "./CurrencyProvider";
import { openCalendly } from "@/app/lib/calendly";

const services = ["Website design", "AI & Automation", "Both", "Not sure yet"];
const businessTypes = ["Trades & Construction","Health & Wellness","Restaurant & Hospitality","Professional Services","Retail & E-commerce","Beauty & Hair","Fitness & Sport","Education & Training","Other"];
const webPlans = [{value:"Starter",price:"£499"},{value:"Business",price:"£999"},{value:"Pro",price:"£1,999"}];
const aiPlans = ["Agentic AI","AI Chatbot","RAG Assistant","Workflow Automation","Business Automation","AI Integrations"].map(value=>({value,price:"Custom quote"}));
const aiBundles = ["AI Chatbots & RAG","Agentic AI & Integrations","Business & Workflow Automation"].map(value=>({value,price:"Custom quote"}));
const allPlans = [...webPlans,...aiPlans,...aiBundles,{value:"Not sure",price:"Advise me"}];
const budgets = ["£499–£999","£1,000–£2,000","£2,000+","Not sure yet"];
const timelines = ["As soon as possible","Within a month","In 1–3 months","Just exploring"];
const questions = [
  ["What are we building?","Choose the solution that best fits your business."],
  ["What kind of business do you run?","This helps us tailor the recommendation to your industry."],
  ["Which package feels right?","Choose a starting point, or let us recommend one."],
  ["What’s your estimated budget?","AI projects are quoted individually; this is just a starting point."],
  ["When would you like to launch?","A rough timeline is all we need."],
  ["Tell us about your idea.","What should your website or automation help you achieve?"],
  ["What should we call you?","We’ll use your name when we get in touch."],
  ["Where can we email you?","We’ll send your personalised proposal here."],
  ["Would you like to share a phone number?","Optional — you can skip this question."],
  ["Ready to send your brief?","Review your answers before sending them to our team."],
];
const tips = ["Let’s find the right solution together.","Every business is different.","You can always change your package later.","No pressure — we’ll work with you on scope.","We’ll confirm delivery dates together.","A few sentences are plenty.","Nice to meet you!","Your email is only used to respond to your enquiry.","Prefer email? That’s completely fine.","Everything stays private until you submit."];
const primary="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wp-action px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wp-accent disabled:opacity-50";
const secondary="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-wp-line bg-wp-surface/70 px-5 py-3 text-sm font-bold text-wp-accent hover:bg-wp-raised focus-visible:outline-2 focus-visible:outline-wp-accent disabled:opacity-40";
const inputClass="w-full min-w-0 rounded-xl border border-wp-line bg-wp-page/65 px-4 py-4 text-base text-wp-ink placeholder:text-wp-muted outline-none focus:border-wp-accent focus:ring-2 focus:ring-wp-accent/30";
const ease=[.22,1,.36,1] as const;
const draftKey="wp-project-selections-v2";
type Fields={name:string;email:string;phone:string;businessType:string;plan:string;message:string};
type Status="idle"|"submitting"|"success"|"error";
const blank:Fields={name:"",email:"",phone:"",businessType:"",plan:"",message:""};
const emailValid=(v:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export default function Contact(){
  const {format}=useCurrency();
  const reduced=useReducedMotion();
  const [step,setStep]=useState(0);
  const [direction,setDirection]=useState(1);
  const [service,setService]=useState("");
  const [budget,setBudget]=useState("");
  const [timeline,setTimeline]=useState("");
  const [fields,setFields]=useState<Fields>(blank);
  const [status,setStatus]=useState<Status>("idle");
  const [offer,setOffer]=useState({founding:false,care:false});
  const [ready,setReady]=useState(false);
  const [copy,setCopy]=useState(false);
  const lock=useRef(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const moved=useRef(false);
  const editReturn=useRef(false);
  const selected=allPlans.find(p=>p.value===fields.plan);
  const relevantAi=[...aiPlans,...aiBundles.filter(p=>p.value===fields.plan)];
  const options=service==="Website design"?webPlans:service==="AI & Automation"?relevantAi:[...webPlans,...relevantAi];
  const field=(name:keyof Fields,value:string)=>setFields(prev=>({...prev,[name]:value}));

  useEffect(()=>{
    const id=requestAnimationFrame(()=>{
      let draft:Record<string,unknown>={};
      try{draft=JSON.parse(sessionStorage.getItem(draftKey)||"{}")||{};}catch{}
      const savedService=typeof draft.service==="string"&&services.includes(draft.service)?draft.service:"";
      const savedPlan=allPlans.find(p=>p.value===draft.plan)?.value||"";
      const industry=businessTypes.find(t=>t===draft.businessType)||"";
      setService(savedService);
      setBudget(budgets.find(b=>b===draft.budget)||"");
      setTimeline(timelines.find(t=>t===draft.timeline)||"");
      setFields(prev=>({...prev,businessType:industry,plan:savedPlan}));
      const params=new URLSearchParams(window.location.search);
      const quote=allPlans.find(p=>p.value===params.get("quote"));
      if(quote&&quote.value!=="Not sure"){
        const website=webPlans.some(p=>p.value===quote.value);
        setService(website?"Website design":"AI & Automation");
        setFields(prev=>({...prev,plan:quote.value}));
        setBudget(quote.value==="Starter"?"£499–£999":quote.value==="Business"?"£499–£999":quote.value==="Pro"?"£1,000–£2,000":"Not sure yet");
        setOffer({founding:website&&params.get("founding")==="1",care:website&&params.get("care")==="1"});
      }
      setReady(true);
    });
    return ()=>cancelAnimationFrame(id);
  },[]);
  // Save only non-personal choices for this tab. Names, email and free-text aren't persisted.
  useEffect(()=>{
    if(!ready||status==="success")return;
    try{sessionStorage.setItem(draftKey,JSON.stringify({service,budget,timeline,businessType:fields.businessType,plan:fields.plan}));}catch{}
  },[ready,service,budget,timeline,fields.businessType,fields.plan,status]);

  function go(next:number){
    if(lock.current||next<0||next>=questions.length)return;
    moved.current=true;setDirection(next>step?1:-1);setStep(next);setStatus("idle");
  }
  useEffect(()=>{
    if(!moved.current)return;
    const timer=window.setTimeout(()=>{
      const target=heading.current;
      if(!target)return;
      target.focus({preventScroll:true});
      const bounds=target.getBoundingClientRect();
      if(bounds.top<100||bounds.bottom>window.innerHeight)target.scrollIntoView({behavior:reduced?"instant":"smooth",block:"center"});
    },reduced?0:230);
    return ()=>clearTimeout(timer);
  },[step,reduced,status]);
  const valid=[!!service,!!fields.businessType,!!fields.plan,!!budget,!!timeline,!!fields.message.trim(),!!fields.name.trim(),emailValid(fields.email),true,true][step];
  const complete=!!service&&!!fields.businessType&&!!fields.plan&&!!budget&&!!timeline&&!!fields.message.trim()&&!!fields.name.trim()&&emailValid(fields.email);

  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(lock.current||status==="success"||!valid)return;
    if(step<questions.length-1){if(editReturn.current&&complete){editReturn.current=false;go(9);}else{go(step+1);}return;}
    if(!complete)return;
    lock.current=true;setStatus("submitting");
    const message=[fields.message.trim(),"Preferred launch: "+timeline,offer.founding?"Please check eligibility for the 20% founding client offer.":"",offer.care?"Please include monthly website care.":""].filter(Boolean).join("\n\n");
    try{
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...fields,message,service,budget,website:new FormData(e.currentTarget).get("website")})});
      const data=await response.json();
      if(!response.ok||data.success!==true)throw new Error("Enquiry failed");
      try{sessionStorage.removeItem(draftKey);}catch{}
      moved.current=true;setStatus("success");
    }catch{setStatus("error");}finally{lock.current=false;}
  }
  const choices=(items:{value:string;label?:string;price?:string}[],value:string,onChange:(v:string)=>void)=><div className="relative w-full max-w-2xl">
    <select aria-label={questions[step][0]} required value={value} onChange={event=>onChange(event.target.value)} className={`${inputClass} min-h-14 appearance-none pr-12 cursor-pointer ${value?"":"text-wp-muted"} wp-contact-select`}>
      <option value="" disabled>Select an option</option>
      {items.map(item=><option key={item.value} value={item.value}>{(item.label||item.value)+(item.price?" · "+format(item.price):"")}</option>)}
    </select>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-wp-accent"><path d="m6 9 6 6 6-6"/></svg>
  </div>;
  const review=[["Service",service,0],["Industry",fields.businessType,1],["Package",fields.plan,2],["Budget",format(budget),3],["Launch",timeline,4],["Project",fields.message,5],["Name",fields.name,6],["Email",fields.email,7],["Phone",fields.phone||"Not provided",8]] as const;
  return <section id="contact" data-nav-theme="dark" data-static-headings="true" className="wp-aurora wp-aurora-contact relative isolate overflow-clip px-4 pb-10 pt-24 text-wp-ink sm:px-8 lg:pt-28">
    <div className="mx-auto max-w-[1440px]">
      <header className="relative mx-auto mb-8 flex max-w-[1120px] flex-wrap items-center justify-between gap-4 lg:mb-12">
        <div><h1 className="text-2xl font-medium tracking-[-.035em] sm:text-3xl">Let’s build your next move.</h1><p className="mt-2 text-sm text-wp-muted">A few questions. A proposal tailored to your business.</p></div>
      </header>
      <section id="project-enquiry" aria-label="Interactive project builder" className="relative mx-auto max-w-[1120px]">
        <div className="wp-aurora-orbit" aria-hidden="true" />
        <div className="relative mx-auto">
          <div className="mb-5 flex items-center justify-between gap-4 px-1">
            <div className="flex min-w-0 items-center gap-3">
              <motion.div initial={false} animate={reduced?{}:{y:[0,-3,0]}} transition={{duration:.5,ease}} key={step} className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-wp-line bg-wp-page">
                <Image src="/robot-midnight.webp" alt="" fill sizes="128px" className="object-cover object-[48%_12%] scale-[2.3] origin-[48%_12%]" />
              </motion.div>
              <p className="min-w-0 text-sm text-wp-muted" aria-live="polite">{status==="success"?"Thanks for sharing your idea.":tips[step]}</p>
            </div>
            <span className="shrink-0 text-xs font-medium tabular-nums text-wp-muted">{status==="success"?"Complete":`Question ${step+1} of ${questions.length}`}</span>
          </div>
          <div className="wp-aurora-glass relative">
            <div className="wp-studio-scenery wp-contact-scenery" aria-hidden="true">
              <div className="wp-contact-plates" style={{transform:`translate3d(${step*-4}px,${step*3}px,0) rotate(${step*.8}deg)`}}>
                <i/><i/>
              </div>
              <div className="wp-contact-ribbon-track" style={{transform:`translate3d(${step*-3}px,0,0) rotate(${step*1.5}deg)`}}>
                <i className="wp-contact-ribbon"/>
              </div>
            </div>
            <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Project enquiry progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={status==="success"?questions.length:step+1}><motion.div initial={false} animate={{scaleX:(step+1)/questions.length}} transition={{duration:reduced?0:.4,ease}} className="h-full origin-left rounded-full bg-gradient-to-r from-[#3987ff] to-[#93c5fd]"/></div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-6 sm:px-10 sm:pt-9 lg:px-14">
              <span className="text-xs font-medium uppercase tracking-[.15em] text-wp-muted">Project brief</span>
              {selected&&selected.value!=="Not sure"?<span className="text-sm text-wp-muted">{fields.plan} · <span className="font-semibold text-white"><PriceText text={selected.price} animate/></span></span>:<span className="text-xs text-wp-muted">No obligation</span>}
            </div>
            <form onSubmit={submit} className="relative px-5 pb-6 pt-6 sm:px-10 sm:pb-9 sm:pt-8 lg:px-14">
              <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                {status==="success"?<motion.div key="success" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:reduced?0:.3}} className="grid min-h-[320px] place-content-center gap-4 text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-400/40 bg-emerald-950 text-3xl text-emerald-300">✓</span><h2 ref={heading} tabIndex={-1} className="text-3xl font-black outline-none">Message sent!</h2><p className="text-wp-muted">We aim to reply within one working day with your free quote.</p><button onClick={openCalendly} type="button" className={secondary}>Book a strategy call ↗</button></motion.div>:
                <motion.div key={step} custom={direction} variants={{enter:(d:number)=>({opacity:0,x:reduced?0:d*20}),show:{opacity:1,x:0},exit:(d:number)=>({opacity:0,x:reduced?0:-d*16})}} initial="enter" animate="show" exit="exit" transition={{duration:reduced?0:.2,ease}} className="min-h-[215px] sm:min-h-[250px] lg:min-h-[270px]">
                  <h2 ref={heading} tabIndex={-1} className="max-w-[780px] text-[clamp(2rem,4vw,4rem)] font-medium leading-[1.06] tracking-[-.045em] outline-none">{questions[step][0]}</h2><p className="mb-7 mt-4 max-w-2xl text-sm leading-relaxed text-wp-muted sm:mb-9 sm:text-base">{questions[step][1]}</p>
                  {step===0&&choices(services.map(value=>({value})),service,value=>{setService(value);if(value!==service){const compatible=value==="Both"||value==="Not sure yet"||fields.plan==="Not sure"||(value==="Website design"?webPlans:[...aiPlans,...aiBundles]).some(p=>p.value===fields.plan);if(!compatible)field("plan","");if(value==="AI & Automation")setOffer({founding:false,care:false});}})}
                  {step===1&&choices(businessTypes.map(value=>({value})),fields.businessType,value=>field("businessType",value))}
                  {step===2&&<>{choices([...options,{value:"Not sure",price:"Advise me"}],fields.plan,value=>{field("plan",value);if(!webPlans.some(p=>p.value===value))setOffer({founding:false,care:false});})}<div className="mt-3 max-w-2xl"><CurrencyPicker compact/></div></>}
                  {step===3&&<>{choices(budgets.map(value=>({value,label:format(value)})),budget,setBudget)}<div className="mt-3 max-w-2xl"><CurrencyPicker compact/></div></>}
                  {step===4&&choices(timelines.map(value=>({value})),timeline,setTimeline)}
                  {step===5&&<textarea aria-label="Project details" required maxLength={4600} rows={5} value={fields.message} onChange={e=>field("message",e.target.value)} placeholder={service==="AI & Automation"?"e.g. Automate bookings and connect our CRM…":"e.g. A website that generates more enquiries…"} className={inputClass+" resize-y"}/>}
                  {step===6&&<input aria-label="Full name" required maxLength={150} autoComplete="name" value={fields.name} onChange={e=>field("name",e.target.value)} placeholder="Your full name" className={inputClass}/>}
                  {step===7&&<input aria-label="Email address" required type="email" maxLength={254} autoComplete="email" value={fields.email} onChange={e=>field("email",e.target.value)} placeholder="you@example.com" className={inputClass}/>}
                  {step===8&&<input aria-label="Phone number (optional)" type="tel" maxLength={254} autoComplete="tel" value={fields.phone} onChange={e=>field("phone",e.target.value)} placeholder="+44 …" className={inputClass}/>}
                  {step===9&&<div className="divide-y divide-wp-line/55">{review.map(([label,value,index])=><div key={label} className="grid grid-cols-[70px_minmax(0,1fr)_auto] items-start gap-2 py-2.5 text-sm"><span className="text-wp-muted">{label}</span><span className="whitespace-pre-wrap break-words font-semibold">{value}</span><button type="button" disabled={status==="submitting"} onClick={()=>{editReturn.current=true;go(index);}} aria-label={`Edit ${label}`} className="text-wp-accent underline underline-offset-2">Edit</button></div>)}{(offer.founding||offer.care)&&<p className="py-3 text-sm text-wp-accent">{offer.founding?"20% founding offer requested. ":""}{offer.care?"Monthly website care requested.":""}</p>}</div>}
                </motion.div>}
              </AnimatePresence>
              {status!=="success"&&<><div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-wp-line/70 pt-5"><button type="button" onClick={()=>{editReturn.current=false;go(step-1);}} disabled={step===0||status==="submitting"} className={secondary}>← Back</button><button type="submit" disabled={!ready||!valid||(step===9&&!complete)||status==="submitting"} className={primary}>{status==="submitting"?"Sending…":step===9?"Send my project brief":step===8&&!fields.phone?"Skip for now":"Continue"} <span aria-hidden="true">→</span></button></div>{status==="error"&&<p role="alert" className="mt-4 text-sm text-rose-300">We couldn’t send your enquiry. Please try again or email <a href="mailto:hello@webpulsestudio.co.uk" className="underline">hello@webpulsestudio.co.uk</a>.</p>}</>}
            </form>
          </div>
          <p className="mt-5 text-center text-xs text-wp-muted">Nothing is sent until you submit. No spam. No commitment.</p>
        </div>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-4 px-2 py-6 text-sm text-wp-muted sm:px-4"><div className="flex flex-wrap items-center gap-3"><a className="break-all font-bold text-wp-accent hover:underline" href="mailto:hello@webpulsestudio.co.uk">hello@webpulsestudio.co.uk</a><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText("hello@webpulsestudio.co.uk");setCopy(true);}catch{setCopy(false);}}} className="text-xs underline">{copy?"Copied!":"Copy email"}</button></div><span>Leeds, UK · Worldwide · Reply within one working day</span></div>
      <div className="border-t border-wp-line/70 px-2 pt-5 sm:px-4"><h2 className="text-xl font-black">What happens next?</h2><ol className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-wp-muted">{["Send your enquiry","Discuss requirements","Receive your proposal","Start building"].map((label,i)=><li key={label}><span className="mr-2 font-bold text-wp-accent">0{i+1}</span>{label}</li>)}</ol></div>
    </div>
  </section>;
}
