import Image from "next/image";
import Link from "next/link";
import { reckonProject } from "../lib/liveProjects";

export default function FeaturedLiveProject() {
  return (
    <section id="projects" data-nav-theme="dark" data-static-headings="true" aria-labelledby="featured-live-title" className="bg-wp-surface px-4 py-8 text-wp-ink sm:px-6 sm:py-12">
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 overflow-hidden rounded-[30px] border-4 border-wp-line/90 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised p-4 shadow-[0_22px_55px_-35px_#817b99] sm:rounded-[40px] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:p-10">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-wp-surface/90 px-3 py-2 text-xs font-semibold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Live client project</span>
          <h2 id="featured-live-title" className="mt-4 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">Featured <span className="text-wp-accent">project.</span></h2>
          <h3 className="mt-4 text-xl font-bold">{reckonProject.name}</h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-wp-muted sm:text-base">{reckonProject.detail}</p>
          <div className="mt-5 flex flex-wrap gap-2"><a href={reckonProject.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#5144c9] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Visit live website ↗</a><Link href="/portfolio" className="rounded-full border border-wp-line bg-wp-surface/80 px-5 py-3 text-sm font-bold text-wp-accent transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Explore portfolio →</Link></div>
        </div>
        <Link href="/portfolio" aria-label="Explore the Reckon project in our portfolio" className="group min-w-0 overflow-hidden rounded-2xl border border-wp-line bg-wp-surface/85 p-2 shadow-[0_18px_45px_-20px_#5b4db980] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
          <div className="flex items-center gap-1.5 px-2 py-2"><span className="h-2 w-2 rounded-full bg-wp-line"/><span className="h-2 w-2 rounded-full bg-wp-line"/><span className="h-2 w-2 rounded-full bg-wp-line"/><span className="mx-auto text-xs font-semibold text-wp-muted">reckonak.com</span></div>
          <div className="overflow-hidden rounded-xl"><Image src={reckonProject.cover} alt="Screenshot of Reckon Architecture & Construction’s live homepage" width={1333} height={926} unoptimized className="block h-auto w-full transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"/></div>
        </Link>
      </div>
    </section>
  );
}
