"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

type FormState = "idle" | "submitting" | "success" | "error";

const businessTypes = [
  "Trades & Construction",
  "Health & Wellness",
  "Restaurant & Hospitality",
  "Professional Services",
  "Retail & E-commerce",
  "Beauty & Hair",
  "Fitness & Sport",
  "Education & Training",
  "Other",
];

const planOptions = [
  { value: "Starter", label: "Starter", price: "£499", color: "#64748b" },
  { value: "Business", label: "Business", price: "£999", color: "#3b82f6" },
  { value: "Pro", label: "Pro", price: "£1,999", color: "#06b6d4" },
  { value: "Agentic AI", label: "Agentic AI", price: "Custom quote", color: "#a78bfa" },
  { value: "AI Chatbot", label: "AI Chatbot", price: "Custom quote", color: "#a78bfa" },
  { value: "RAG Assistant", label: "RAG Assistant", price: "Custom quote", color: "#a78bfa" },
  { value: "Workflow Automation", label: "Workflow Automation", price: "Custom quote", color: "#a78bfa" },
  { value: "Business Automation", label: "Business Automation", price: "Custom quote", color: "#a78bfa" },
  { value: "AI Integrations", label: "AI Integrations", price: "Custom quote", color: "#a78bfa" },
  { value: "Not sure", label: "Not sure", price: "Advise me", color: "#8b5cf6" },
] as const;

const contactDetails = [
  {
    label: "Email us",
    value: "hello@webpulsestudio.co.uk",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Based in",
    value: "Leeds, Yorkshire, UK",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Average response",
    value: "Within 1 working day",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [step,setStep]=useState(0);
  const [service,setService]=useState("Website design");
  const [budget,setBudget]=useState("Not sure yet");
  const [formState, setFormState] = useState<FormState>("idle");
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    plan: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "ef03e1d9-1fbc-4d4c-ad83-f82f57a270c3",
          subject: `New enquiry from ${fields.name} — ${fields.businessType}`,
          from_name: "Webpulse Studio Contact Form",
          ...fields,
          service, budget,
        }),
      });

      const data = (await res.json()) as { success: boolean };
      setFormState(data.success ? "success" : "error");
    } catch {
      setFormState("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/12 bg-[#211d2c]/70 px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#60a5fa] focus:ring-2 focus:ring-[#3b82f6]/25 transition-all duration-200";

  return (
    <section id="contact" data-nav-theme="dark" className="relative overflow-hidden bg-[#121119] py-16 lg:py-20"><div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-[340px] w-[650px] rotate-[-24deg] rounded-[50%] border-t border-[#c5afe8]/70 bg-gradient-to-b from-[#514367] to-transparent shadow-[0_-10px_45px_rgba(167,139,202,.25)]"/>
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 8% -12%, rgba(167,139,202,0.22), transparent 62%), radial-gradient(ellipse 54% 44% at 102% 10%, rgba(139,92,246,0.12), transparent 58%), radial-gradient(ellipse 44% 38% at 50% 110%, rgba(99,102,241,0.14), transparent 62%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(145deg, rgba(148,163,184,0.04) 0 1px, transparent 1px 22px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <span className="mb-5 inline-flex rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#c5afe8]">
              Let’s work together
            </span>
            <h2 className="mb-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Your next big idea
              <span className="block bg-gradient-to-r from-[#e2d5f4] via-[#c5afe8] to-[#b59adf] bg-clip-text text-transparent">
                starts here.
              </span>
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-white/65">
              Tell us what you need and we&apos;ll reply with a clear, no-pressure proposal
              tailored to your business goals.
            </p>

            {/* Primary CTA — Calendly */}
            <motion.button
              type="button"
              onClick={openCalendly}
              whileHover={{ scale: 1.03, boxShadow: "0 0 32px rgba(59,130,246,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="mb-2 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#c5afe8] hover:bg-[#d4baf1] px-6 py-4 text-sm font-semibold text-[#21192c] transition-colors duration-200 shadow-lg shadow-blue-500/25 cursor-pointer"
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book a Strategy Call — Pick a Time Now
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
            <p className="mb-6 text-center text-xs text-white/30">Free. No commitment. Typically 20 minutes.</p>

            {/* Divider */}
            <div className="mb-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-white/30 text-xs font-medium">or send a project enquiry</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-3.5">
              {contactDetails.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/12 bg-white/[0.045] p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/12 flex items-center justify-center text-[#c5afe8] flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="mb-0.5 text-[11px] uppercase tracking-[0.15em] text-white/45">
                        {item.label}
                      </div>
                      <div className="text-sm font-medium text-white/88">{item.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "No pressure consultation",
                "Clear fixed pricing",
                "Strategic recommendations",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-wide text-white/78"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/14 bg-white/[0.045] p-6 lg:p-8 backdrop-blur-sm shadow-[0_30px_70px_-40px_rgba(2,6,23,0.95)]">
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#c5afe8]">
                    Project Enquiry · Step {step+1} of 3
                  </p>
                  <h3 className="text-lg font-bold text-white">{["What are we building?","What is your estimated budget?","Let’s get to know you."][step]}</h3>
                </div>
                <span className="rounded-full border border-white/14 bg-white/[0.05] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                  No obligation quote
                </span>
              </div>

              <div className="mb-6 flex gap-2" aria-label={"Step "+(step+1)+" of 3"}>{[0,1,2].map(i=><div key={i} className={"h-1.5 flex-1 rounded-full "+(i<=step?"bg-[#c5afe8]":"bg-white/15")}/>)}</div>
              {/* Success state */}
              {formState === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-[#22c55e]/15 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-[#22c55e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-white/50 text-sm">
                    We&apos;ll be in touch within one working day with your free quote.
                  </p>
                </motion.div>
              )}

              {/* Error state */}
              {formState === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-sm text-red-300"
                >
                  Something went wrong — please try again or email us directly at{" "}
                  <span className="font-medium">hello@webpulsestudio.co.uk</span>
                </motion.div>
              )}

              {/* Form */}
              {formState !== "success" && step<2 && <div className="min-h-[280px]"><p className="mb-5 text-sm text-slate-300">{step===0?"Choose the option that best fits your project.":"Choose a starting budget; AI projects are quoted individually."}</p><div className="grid gap-3 sm:grid-cols-2" role="group" aria-label={step===0?"Service":"Budget"}>{(step===0?["Website design","AI & Automation","Both","Not sure yet"]:["£499–£999","£1,000–£2,000","£2,000+","Not sure yet"]).map((v,i)=>{const selected=(step===0?service:budget)===v;return <button key={v} type="button" aria-pressed={selected} onClick={()=>step===0?setService(v):setBudget(v)} className={"flex min-h-[88px] items-center gap-3 rounded-2xl border p-4 text-left text-white "+(selected?"border-[#c5afe8] bg-[#514367]/40":"border-white/20 bg-white/5 hover:bg-white/10")}><span className="text-xl text-[#c5afe8]" aria-hidden="true">{step===0?["▣","✦","▱","?"][i]:"£"}</span><span className="flex-1"><span className="block font-bold">{v}</span>{step===0&&<span className="mt-1 block text-xs text-slate-300">{["A modern, high-performing website","Save time and grow with AI","Website + AI automation","Help me find the right fit"][i]}</span>}</span><span aria-hidden="true" className={"rounded-full border px-1.5 "+(selected?"bg-[#c5afe8] text-slate-900":"border-white/30")}>{selected?"✓":"○"}</span></button>})}</div><div className="mt-8 flex justify-end gap-3">{step>0&&<button type="button" onClick={()=>setStep(step-1)} className="rounded-xl border border-white/20 px-5 py-3 text-white">Back</button>}<button type="button" onClick={()=>setStep(step+1)} className="rounded-xl bg-[#c5afe8] px-8 py-3 font-bold text-[#21192c] hover:bg-[#d4baf1]">Continue →</button></div></div>}
              {formState !== "success" && step===2 && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4"><div className="flex items-center justify-between gap-2 text-sm text-blue-200"><span>{service} · {budget}</span><button type="button" onClick={()=>setStep(1)} className="underline">Back</button></div>
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={fields.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                        placeholder="jane@example.co.uk"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={fields.phone}
                      onChange={handleChange}
                      placeholder="07xxx xxxxxx"
                      className={inputClass}
                    />
                  </div>

                  {/* Business type */}
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                      Business Type *
                    </label>
                    <select
                      name="businessType"
                      required
                      value={fields.businessType}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled className="bg-[#0d1117]">
                        Select your industry
                      </option>
                      {businessTypes.map((bt) => (
                        <option key={bt} value={bt} className="bg-[#0d1117]">
                          {bt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Plan selection */}
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                      Interested In
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {planOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setFields((prev) => ({ ...prev, plan: opt.value }))
                          }
                          className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all duration-200 ${
                            fields.plan === opt.value
                              ? "border-opacity-70 bg-opacity-20 shadow-[0_10px_24px_-18px_rgba(59,130,246,0.8)]"
                              : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                          style={
                            fields.plan === opt.value
                              ? {
                                  borderColor: opt.color,
                                  background: `${opt.color}18`,
                                  color: opt.color,
                                }
                              : {}
                          }
                        >
                          {fields.plan === opt.value && (
                            <div
                                className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full"
                                style={{ background: opt.color }}
                            >
                              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                          <span
                            className="text-sm font-bold mb-0.5"
                            style={{ color: fields.plan === opt.value ? opt.color : "rgba(255,255,255,0.8)" }}
                          >
                            {opt.label}
                          </span>
                          <span className="text-xs" style={{ color: fields.plan === opt.value ? `${opt.color}cc` : "rgba(255,255,255,0.35)" }}>
                            {opt.price}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={fields.message}
                      onChange={handleChange}
                      placeholder="e.g. I run a plumbing business in leeds and need a website to generate more leads..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={formState === "submitting"}
                    whileHover={{ scale: formState === "submitting" ? 1 : 1.02 }}
                    whileTap={{ scale: formState === "submitting" ? 1 : 0.97 }}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e2d5f4] to-[#c5afe8] py-4 text-sm font-semibold text-[#21192c] transition-opacity duration-200 hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {formState === "submitting" ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Get My Free Quote
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </motion.button>

                  <p className="text-white/25 text-xs text-center">
                    No spam. No obligation. We typically reply within one working day.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
