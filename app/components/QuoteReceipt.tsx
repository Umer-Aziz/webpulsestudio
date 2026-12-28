"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useCurrency } from "./CurrencyProvider";
import { openCalendly } from "@/app/lib/calendly";
import s from "./QuoteReceipt.module.css";

const benefits = [
  "Monthly security scans and hardening",
  "Daily automated cloud backups",
  "Performance monitoring and monthly report",
  "Plugin and software updates",
  "Priority support with fixes within 24 hours",
  "Minor content edits",
];

const pulse = "M0 39H120 Q126 39 130 29 T143 42 L149 52 160 5 171 73 180 34 Q184 27 190 39 H440";

function Amount({ text }: { text: string }) {
  return <span className={s.amount}><span key={text}>{text}</span></span>;
}

export default function QuoteReceipt({ plans, selected, select, care, setCare, founding: controlledFounding, setFounding: onFounding }: {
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
  const region = useRef<HTMLElement>(null);
  const printed = useInView(region, { once: true, amount: "some" });
  const reduced = useReducedMotion();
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
    <section ref={region} id="testimonials" className={s.wrap} aria-labelledby="pricing-configurator-title">
      <div className={s.form}>
        <p className={s.eyebrow}>01　 /　 WebPulse Studio</p>
        <h2 id="pricing-configurator-title">Build your quote</h2>
        <label className={s.plan}>Website package
          <select value={selected} onChange={e => select(Number(e.target.value))}>
            {plans.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}
          </select>
        </label>
        <label className={s.option}>
          <input type="checkbox" checked={founding} onChange={e => setFounding(e.target.checked)} />
          <span><strong>Founding client discount</strong>
            20% off for an honest review after launch.
            <small>Limited places · Priority build if approved.</small>
          </span>
        </label>
        <div id="care-plan" className={s.care}>
          <label className={s.option}>
            <input type="checkbox" checked={care} onChange={e => setCare(e.target.checked)} />
            <span><strong>Website care · {monthly}/mo</strong>
              Daily backups, updates and support.
              <small>Cancel with 30 days’ written notice.</small>
            </span>
          </label>
          <details>
            <summary>See all 6 benefits</summary>
            <ul>{benefits.map(item => <li key={item}>{item}</li>)}</ul>
            <button type="button" onClick={openCalendly}>Book standalone care ↗</button>
          </details>
        </div>
        <div className={s.actions}>
          <Link href={{ pathname: "/contact", query, hash: "project-enquiry" }}>Request quote ↗</Link>
          <button type="button" onClick={openCalendly}>Book strategy call ↗</button>
        </div>
      </div>
      <div className={s.desk} onPointerMove={e => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--tilt", ((e.clientX - rect.left) / rect.width - .5) * 8 + "deg");
      }} onPointerLeave={e => e.currentTarget.style.removeProperty("--tilt")}>
        <div className={s.shadow} data-printed={printed}>
          <div className={s.paper}>
            <svg viewBox="0 0 440 78" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" aria-hidden="true">
              <path d={pulse} /><path d={pulse} className={s.glint} pathLength="100" />
            </svg>
            <div className={s.print} aria-live="polite" aria-atomic="true">
              <h3>WEBPULSE　 /　 ESTIMATE</h3>
              <div>{plan.name} build <Amount text={money(base)} /></div>
              <div>Founding offer <Amount text={founding ? "−" + money(base - total) : "—"} /></div>
              <div className={s.total}>One-time total <Amount text={money(total)} /></div>
              <div>Monthly care <Amount text={care ? monthly + "/mo" : "—"} /></div>
              <p>{local === "GBP" ? "Illustrative quote" : "Approximate conversion · Billed in GBP"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
