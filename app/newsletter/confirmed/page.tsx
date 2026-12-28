import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Newsletter confirmation", alternates: { canonical: "https://www.webpulsestudio.co.uk/newsletter/confirmed" }, robots: { index: false, follow: false } };
export default function NewsletterConfirmed(){
 return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-wp-page px-5 py-24 text-white">
 <div aria-hidden="true" className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[100px]"/>
 <section className="relative w-full max-w-lg rounded-[2rem] border border-violet-300/25 bg-[#18142d] p-8 text-center shadow-[0_0_50px_rgba(47,18,237,.12)] sm:p-12">
 <p className="text-sm font-bold tracking-widest text-indigo-300">WEBPULSE STUDIO</p>
 <svg aria-hidden="true" viewBox="0 0 180 130" className="mx-auto my-6 h-32 w-44" fill="none"><rect x="30" y="12" width="120" height="104" rx="48" fill="#f2f1f9"/><rect x="42" y="25" width="96" height="77" rx="35" fill="#100e1b"/><g stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" style={{filter:"drop-shadow(0 0 5px #22d3ee)"}}><path d="M58 60 Q68 43 78 60 M102 60 Q112 43 122 60 M77 76 Q90 90 103 76"/><path d="M151 17l7-12 M160 28l13-6 M164 40h12"/></g></svg>
 <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">Newsletter confirmation</p>
 <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Thanks for staying connected!</h1>
 <p className="mt-4 leading-relaxed text-slate-300">If you have just confirmed your subscription, welcome to WebPulse. Look out for website design insights, AI automation updates and practical resources to help your business grow.</p>
 <Link href="/" className="mt-8 inline-block rounded-full bg-indigo-600 px-7 py-3 font-semibold text-white hover:bg-indigo-500">Back to WebPulse →</Link>
 <p className="mt-6 text-xs text-slate-400">You can unsubscribe anytime using the link in our emails.</p>
 </section></main>
}
