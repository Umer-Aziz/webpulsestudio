"use client";

import FooterGuardian from "./FooterGuardian";
import { motion } from "framer-motion";
import { openCalendly } from "@/app/lib/calendly";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/app/lib/navigation";

const explorePages = ["/services", "/ai-automation", "/about", "/contact"];

const services = [{label:"Website Design",href:"/services"},{label:"AI & Automation",href:"/ai-automation"},{label:"Website Care Plan",href:"/pricing#care-plan"},{label:"SEO Optimisation",href:"/local-seo"},{label:"Ongoing Maintenance",href:"/website-maintenance"}];

const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/webpulsestudio.co.uk",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  // {
  //   label: "Instagram",
  //   href: "/#",
  //   icon: (
  //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  //       <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  //     </svg>
  //   ),
  // },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/webpulsestudio",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const explorePath = explorePages.includes(pathname) ? pathname : "/";
  const quickLinks = [
    ...navLinks,
    { href: explorePath + "#explore", label: "Resources / Guides" },
  ];

  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#091426]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden"><div className="absolute -top-20 left-[-10%] h-36 w-[120%] rounded-[50%] bg-gradient-to-b from-[#f5f9ff] via-[#dbeafe] to-[#91b9e8] opacity-90"/><div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent to-[#091426]"/></div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 68% 46% at 10% -12%, rgba(59,130,246,0.16), transparent 62%), radial-gradient(ellipse 52% 42% at 100% 10%, rgba(6,182,212,0.12), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(140deg, rgba(148,163,184,0.035) 0 1px, transparent 1px 22px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-14 lg:pt-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <Link href="/" className="group mb-4 inline-flex items-center gap-3">
              <div className="relative">
                <svg width="40" height="24" viewBox="0 0 46 28" fill="none">
                  <path
                    className="pulse-path"
                    d="M2,14 L10,14 L13,4 L16.5,24 L19,10 L22,19 L25,14 L44,14"
                    stroke="#3b82f6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="flex items-center gap-2 leading-none">
                <span className="bg-gradient-to-r from-white via-[#e0f2fe] to-[#93c5fd] bg-clip-text text-[1.02rem] font-black tracking-[-0.015em] text-transparent">
                  WebPulse
                </span>
                <span className="rounded-full border border-[#60a5fa]/35 bg-[#3b82f6]/10 px-1.5 py-[2px] text-[0.48rem] font-bold uppercase tracking-[0.16em] text-[#bfdbfe] transition-all duration-300 group-hover:border-[#93c5fd]/60 group-hover:bg-[#3b82f6]/20 group-hover:text-[#dbeafe]">
                  Studio
                </span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              A digital studio helping businesses build modern websites, automate workflows and grow online.
            </p>

            <div className="mt-4 flex gap-2.5">
              {social.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.06, y: -1 }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-white/55 transition-colors duration-200 hover:border-[#60a5fa]/50 hover:bg-[#3b82f6]/16 hover:text-[#dbeafe]"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    prefetch={false}
                    href={link.href}
                    className="text-sm text-white/62 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link prefetch={false} href={s.href} className="text-sm text-slate-300 hover:text-white">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">
              Contact
            </h4>
            <div className="space-y-3.5">
              <a
                href="mailto:hello@webpulsestudio.co.uk"
                className="block text-sm text-white/62 transition-colors duration-200 hover:text-white"
              >
                hello@webpulsestudio.co.uk
              </a>
              <p className="text-sm text-white/58">Leeds, Yorkshire, UK</p>

              <motion.button
                type="button"
                onClick={openCalendly}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#3b82f6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#2563eb] cursor-pointer"
              >
                Book a Strategy Call →
              </motion.button>
            </div>
          </div>
        </div>

        <FooterGuardian />
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row">
          <p className="text-center text-xs text-white/60 sm:text-left">
            © {year} Webpulse Studio. Trading name of Aurapulse Ltd. Registered in England &amp; Wales.
          </p>

          <div className="flex gap-5">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs text-white/35 transition-colors duration-200 hover:text-white/70"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
