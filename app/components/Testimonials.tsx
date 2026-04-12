"use client";

import { motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
  initials: string;
  avatarColor: string;
  outcome: string;
}

const testimonials = [
  {
    name: "Sarah Thompson",
    role: "Director",
    company: "Fresh Start Physio",
    location: "Leeds",
    quote:
      "Webpulse Studio completely transformed our online presence. Within six weeks of launch we'd tripled our enquiry volume and our Google rating climbed to 4.9 stars. The process was so easy — they just got on with it.",
    rating: 5,
    initials: "ST",
    avatarColor: "#3b82f6",
    outcome: "Result: 3x enquiry growth in six weeks",
  },
  {
    name: "Mike Henderson",
    role: "Owner",
    company: "Henderson's Plumbing",
    location: "Bradford",
    quote:
      "I was spending a fortune on leaflets and getting nowt for it. Since Webpulse built my site I'm on page one of Google for 'emergency plumber Bradford' and my phone hasn't stopped. Best money I've ever spent on the business.",
    rating: 5,
    initials: "MH",
    avatarColor: "#06b6d4",
    outcome: "Result: Consistent page-one rankings for local searches",
  },
  {
    name: "Emma Clarke",
    role: "Head Chef & Co-owner",
    company: "The Rustic Fork",
    location: "Harrogate",
    quote:
      "We opened The Rustic Fork during a tough time for hospitality. Webpulse gave us a site that felt genuinely premium — our online bookings went up 89% and we were featured in the local press. Couldn't recommend them more highly.",
    rating: 5,
    initials: "EC",
    avatarColor: "#f97316",
    outcome: "Result: 89% increase in online bookings",
  },
] satisfies Testimonial[];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#f59e0b]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#f5f9ff] py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 76% 56% at 0% -16%, rgba(59,130,246,0.12), transparent 62%), radial-gradient(ellipse 48% 42% at 100% 8%, rgba(6,182,212,0.08), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(15,23,42,0.02) 0 1px, transparent 1px 20px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex rounded-full border border-[#bfdbfe] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb] shadow-sm">
            Client Stories
          </span>
          <h2 className="mb-5 text-3xl sm:text-4xl lg:text-5xl font-black text-[#020617] leading-tight">
            Trusted by Yorkshire
            <span className="block bg-gradient-to-r from-[#2563eb] via-[#0891b2] to-[#6366f1] bg-clip-text text-transparent">
              Business Owners
            </span>
          </h2>
          <p className="text-[#475569] text-lg max-w-2xl mx-auto">
            Honest feedback from clients who wanted a better website and a clearer route to consistent enquiries.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#dbe5f5] bg-white p-6 lg:p-7 transition-shadow duration-300 hover:shadow-[0_24px_55px_-36px_rgba(15,23,42,0.45)] ${
                i === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className="absolute left-0 right-0 top-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, ${t.avatarColor}, transparent 75%)`,
                }}
              />

              <div className="flex items-center justify-between mb-5">
                <Stars count={t.rating} />
                <span
                  className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                  style={{
                    color: t.avatarColor,
                    background: `${t.avatarColor}14`,
                    border: `1px solid ${t.avatarColor}35`,
                  }}
                >
                  {t.company}
                </span>
              </div>

              <p className={`text-[#334155] leading-relaxed flex-1 mb-5 ${i === 0 ? "text-base" : "text-sm"}`}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div
                className="mb-5 rounded-xl border px-3 py-2 text-xs font-semibold"
                style={{
                  color: t.avatarColor,
                  background: `${t.avatarColor}12`,
                  borderColor: `${t.avatarColor}30`,
                }}
              >
                {t.outcome}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#eef2f8]">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
                  style={{ background: t.avatarColor }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-[#0f172a] font-semibold text-sm">{t.name}</div>
                  <div className="text-[#64748b] text-xs">
                    {t.role} · {t.company}, {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 rounded-2xl border border-[#dbe7ff] bg-white px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm"
        >
          <p className="text-[#475569] text-center sm:text-left">
            Join <span className="font-bold text-[#0f172a]">50+ Yorkshire businesses</span> already growing online with WebPulse Studio.
          </p>
          <motion.button
            type="button"
            onClick={openCalendly}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1e293b] cursor-pointer"
          >
            Book Strategy Call
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M17 7H8m9 0v9" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
