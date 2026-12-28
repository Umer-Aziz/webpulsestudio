"use client";

import Link from "next/link";
import { useState } from "react";
import { useCurrency } from "./CurrencyProvider";
import { openCalendly } from "@/app/lib/calendly";

const benefits = [
  "Monthly security scans and hardening",
  "Daily automated cloud backups",
  "Performance monitoring and monthly report",
  "Plugin and software updates",
  "Priority support with fixes within 24 hours",
  "Minor content edits",
];

export default function QuoteReceipt({ plans, selected, care, setCare, founding: controlledFounding, setFounding: onFounding }: {
  plans: { name: string; price: string }[];
  selected: number;
  select: (index: number) => void;
  care: boolean;
  setCare: (checked: boolean) => void;
  founding?: boolean;
  setFounding?: (checked: boolean) => void;
}) {
  const [localFounding, setLocalFounding] = useState(false);
  const founding = controlledFounding ?? localFounding;
  const setFounding = onFounding ?? setLocalFounding;
  const { currency, rates } = useCurrency();
  const plan = plans[selected];
  const gbp = Number(plan.price.replace(/[£,]/g, ""));
  const local = currency;
  const rate = local === "GBP" ? 1 : rates[local]!.rate;
  // Round in display units so the printed lines always reconcile.
  const units = local === "GBP" ? 100 : 1;
  const base = Math.round(gbp * rate * units);
  const discount = founding ? Math.round(base * 0.2) : 0;
  const total = base - discount;
  const money = (value: number) => {
    const digits = value % units ? 2 : 0;
    const number = (value / units).toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return (local === "GBP" ? "£" : local + " ") + number;
  };
  const monthly = money(Math.round(149 * rate * units));
  const query = { quote: plan.name, founding: founding ? "1" : "0", care: care ? "1" : "0" };

  return (
    <section id="testimonials" className="mt-7 scroll-mt-28 border-t border-wp-line/85 pt-6" aria-labelledby="pricing-configurator-title">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] lg:gap-12">
        <div>
          <h2 id="pricing-configurator-title" className="text-xl font-medium tracking-tight">Personalise your quote</h2>
          <div className="mt-4 divide-y divide-white/10">
            <label className="flex cursor-pointer items-start gap-3 py-3">
              <input type="checkbox" checked={founding} onChange={e=>setFounding(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#3987ff]"/>
              <span><strong className="block text-sm font-medium">Founding client discount · 20%</strong><span className="mt-1 block text-xs leading-relaxed text-wp-muted">For an honest review after launch. Limited places · Priority build if approved.</span></span>
            </label>
            <div id="care-plan" className="scroll-mt-28 py-3">
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" checked={care} onChange={e=>setCare(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#3987ff]"/>
                <span><strong className="block text-sm font-medium">Website care · {monthly}/mo</strong><span className="mt-1 block text-xs leading-relaxed text-wp-muted">Daily backups, updates and support. Cancel with 30 days’ written notice.</span></span>
              </label>
              <details className="ml-8 mt-2 text-xs text-wp-muted"><summary className="cursor-pointer text-wp-accent">See all 6 benefits</summary><ul className="mt-3 list-disc space-y-1 pl-4">{benefits.map(item=><li key={item}>{item}</li>)}</ul><button type="button" onClick={openCalendly} className="mt-3 text-wp-accent underline">Book standalone care ↗</button></details>
            </div>
          </div>
        </div>
        <div className="min-w-0 lg:border-l lg:border-wp-line/70 lg:pl-10" aria-live="polite" aria-atomic="true">
          <p className="text-sm text-wp-muted">Estimated one-time investment</p>
          <p key={total} className="wp-currency-value mt-2 text-[clamp(2.7rem,5vw,4.4rem)] font-medium leading-none tracking-[-.05em] text-white">{money(total)}</p>
          <p className="mt-3 text-sm text-wp-muted">{plan.name} build · {founding?"Includes "+money(discount)+" conditional discount":"Base price "+money(base)}</p>
          {care&&<p className="mt-2 text-sm text-wp-accent">+ {monthly}/mo website care</p>}
          <p className="mt-2 text-xs text-wp-muted">{local==="GBP"?"Illustrative quote · Scope confirmed together":"Approximate conversion · Billed in GBP"}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3"><Link className="inline-flex min-h-12 items-center justify-center rounded-full bg-wp-action px-6 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wp-accent" href={{pathname:"/contact",query,hash:"project-enquiry"}}>Build my project ↗</Link><button type="button" onClick={openCalendly} className="min-h-11 text-sm text-wp-accent hover:underline">Book a call ↗</button></div>
        </div>
      </div>
    </section>
  );
}
