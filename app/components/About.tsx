import Image from "next/image";
import Link from "next/link";

const priorities = [
  { title: "Thoughtful design", description: "Distinctive, responsive websites designed around your customers." },
  { title: "Practical intelligence", description: "AI and automation that simplify real business workflows." },
  { title: "Reliable delivery", description: "Direct collaboration, clear milestones and ongoing support." },
];

function Blueprint() {
  return (
    <figure className="wp-about-art relative isolate mx-auto aspect-[1.42] w-full max-w-[510px] min-w-0" aria-label="A website concept, shown as a design wireframe and on desktop and mobile">
      <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,#2563eb38_0%,#172a44_42%,transparent_72%)]"/>
      <div aria-hidden="true" className="absolute inset-[4%] -z-10 opacity-50" style={{backgroundImage:"linear-gradient(#69aaff24 1px,transparent 1px),linear-gradient(90deg,#69aaff24 1px,transparent 1px)",backgroundSize:"26px 26px",maskImage:"radial-gradient(ellipse,#000 18%,transparent 76%)"}}/>
      <div aria-hidden="true" className="wp-about-outline absolute left-[8%] top-[12%] h-[63%] w-[77%] -rotate-[8deg] rounded-xl border border-blue-400/55 bg-wp-page/35 shadow-[0_0_30px_#397efa15]">
        <div className="flex h-[15%] items-center gap-1.5 border-b border-blue-400/35 px-[5%]"><i className="h-1.5 w-1.5 rounded-full bg-blue-400"/><i className="h-1.5 w-1.5 rounded-full bg-blue-400/50"/><i className="h-1.5 w-1.5 rounded-full bg-blue-400/25"/></div>
        <div className="grid h-[85%] grid-cols-[.9fr_1.1fr] gap-[6%] p-[6%]">
          <div className="flex flex-col justify-center gap-[10%]"><i className="h-1 w-1/2 rounded bg-blue-400/60"/><i className="h-2 w-full rounded bg-blue-400/35"/><i className="h-2 w-4/5 rounded bg-blue-400/35"/><i className="h-1 w-11/12 rounded bg-blue-400/25"/><i className="h-1 w-3/4 rounded bg-blue-400/25"/></div>
          <div className="relative overflow-hidden rounded-md border border-dashed border-blue-400/50"><i className="absolute left-1/2 top-1/2 h-px w-[145%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-blue-400/45"/><i className="absolute left-1/2 top-1/2 h-px w-[145%] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-blue-400/45"/></div>
        </div>
      </div>
      <div className="wp-about-desktop absolute left-[13%] top-[25%] h-[61%] w-[76%] overflow-hidden rounded-xl border border-[#5686bd] bg-wp-surface shadow-[0_16px_35px_#070e1d90,0_0_23px_#2563eb35] -rotate-[5deg]">
        <div aria-hidden="true" className="flex h-[12%] items-center gap-1.5 border-b border-wp-line/70 px-[4%]"><i className="h-1.5 w-1.5 rounded-full bg-blue-400"/><i className="h-1.5 w-1.5 rounded-full bg-blue-400/40"/><i className="h-1.5 w-1.5 rounded-full bg-wp-line"/><i className="mx-auto h-1 w-1/3 rounded-full bg-wp-line"/></div>
        <div className="relative h-[88%] overflow-hidden"><Image src="/portfolio/advisory.webp" alt="Sterling Advisory fictional consultancy website concept" fill sizes="(max-width: 640px) 80vw, 400px" className="object-cover object-top"/></div>
      </div>
      <div className="wp-about-phone absolute bottom-[5%] right-[3%] h-[59%] w-[24%] rotate-[7deg] overflow-hidden rounded-[18px] border-[3px] border-[#5686bd] bg-wp-page shadow-[0_12px_25px_#070e1d90] sm:rounded-[22px]">
        <div aria-hidden="true" className="mx-auto my-1 h-1 w-1/3 rounded-full bg-wp-line"/>
        <div className="relative h-[84%] overflow-hidden rounded-sm"><Image src="/portfolio/advisory.webp" alt="" fill sizes="125px" className="object-cover object-left-top"/></div>
      </div>
      <div aria-hidden="true" className="absolute bottom-[2%] left-[12%] h-px w-[73%] bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"/>
    </figure>
  );
}

export default function About() {
  return (
    <section id="about" data-nav-theme="dark" data-static-headings="true" className="relative bg-wp-page px-3 pb-12 pt-24 text-wp-ink sm:px-6 lg:pt-28 lg:pb-16">
      <div className="mx-auto max-w-[1440px]">
        {/* One glass surface, with the remaining editorial sections left open. */}
        <div className="wp-section-frame relative isolate overflow-hidden bg-wp-raised px-5 py-8 sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_88%_35%,#23477480,transparent_60%),linear-gradient(135deg,#111d32,#172a44)]"/>
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <header className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[.19em] text-wp-accent">WebPulse Studio / About us</p>
              <h1 className="mt-4 text-[clamp(2.5rem,5.2vw,5rem)] font-black leading-[1.02] tracking-[-.045em]">Built in Leeds.<span className="mt-1 block text-wp-accent">Working worldwide.</span></h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-wp-muted sm:text-xl">We create thoughtful digital experiences that help businesses grow with confidence.</p>
              <Link href="/portfolio" className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-wp-accent transition-colors hover:text-white">Explore our work <span aria-hidden="true">↗</span></Link>
            </header>
            <Blueprint/>
          </div>
        </div>

        <div className="px-3 sm:px-8 lg:px-12">
          <section id="about-story" aria-labelledby="about-story-heading" className="grid gap-4 border-b border-wp-line/70 py-9 sm:py-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-12">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-wp-accent">Who we are</p><h2 id="about-story-heading" className="mt-3 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">Independent by design.</h2></div>
            <p className="max-w-xl text-base leading-relaxed text-wp-muted sm:text-lg">WebPulse Studio, a trading name of Aurapulse Ltd, is an independent digital studio based in Leeds, UK. We work directly with businesses worldwide, combining web design, development and AI automation with a clear, collaborative approach.</p>
          </section>

          <section aria-labelledby="about-founder" className="grid items-start gap-4 border-b border-wp-line/70 py-9 sm:py-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-wp-accent">Meet the founder</p><h2 id="about-founder" className="mt-3 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">Umer Aziz.</h2></div>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Image src="/founder-umer-aziz.webp" alt="Illustrated profile of Umer Aziz" width={144} height={144} className="h-28 w-28 shrink-0 rounded-2xl border border-wp-line object-cover sm:h-36 sm:w-36"/>
              <div className="max-w-xl">
                <p className="text-base font-semibold text-wp-ink">Founder · Software Engineer &amp; Web Developer</p>
                <p className="mt-2 text-sm leading-relaxed text-wp-muted sm:text-base">MSc Cybersecurity · BSc Software Engineering. Bringing together web development, AI and a security-conscious approach to building practical digital solutions.</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-wp-accent">
                  <a href="https://www.linkedin.com/in/umer-aziz-b13b841b2/" target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-1 hover:underline">LinkedIn <span aria-hidden="true">↗</span></a>
                  <a href="https://github.com/Umer-Aziz" target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-1 hover:underline">GitHub <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="about-values" className="border-b border-wp-line/70 py-9 sm:py-12">
            <h2 id="about-values" className="text-3xl font-black tracking-[-.035em] sm:text-4xl">What makes us <span className="text-wp-accent">different.</span></h2>
            <div className="mt-6 grid divide-y divide-wp-line/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {priorities.map((item) => <div key={item.title} className="py-4 first:pt-0 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0"><h3 className="text-xl font-black tracking-tight">{item.title}</h3><p className="mt-2 max-w-xs text-sm leading-relaxed text-wp-muted sm:text-base">{item.description}</p></div>)}
            </div>
          </section>

          <section aria-labelledby="about-contact" className="flex flex-col items-start justify-between gap-5 pt-9 sm:flex-row sm:items-center sm:pt-12">
            <div><h2 id="about-contact" className="text-2xl font-black tracking-tight sm:text-3xl">Let&apos;s build something that lasts.</h2><p className="mt-2 text-sm text-wp-muted sm:text-base">Tell us what you&apos;re working towards.</p></div>
            <Link href="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-wp-action px-5 py-3 text-sm font-bold text-white shadow-[0_8px_22px_#0647ed30] transition-colors hover:bg-blue-700">Start a conversation <span aria-hidden="true">↗</span></Link>
          </section>
        </div>
      </div>
      <style>{`
        @keyframes wpAboutOutline { from {clip-path:inset(0 100% 0 0);opacity:.35} to{clip-path:inset(0);opacity:1} }
        @keyframes wpAboutDevice { from {opacity:0;translate:0 12px} to{opacity:1;translate:0 0} }
        .wp-about-outline{animation:wpAboutOutline .85s cubic-bezier(.22,1,.36,1) both}
        .wp-about-desktop{animation:wpAboutDevice .85s .18s cubic-bezier(.22,1,.36,1) both}
        .wp-about-phone{animation:wpAboutDevice .85s .38s cubic-bezier(.22,1,.36,1) both}
        @media(prefers-reduced-motion:reduce){.wp-about-outline,.wp-about-desktop,.wp-about-phone{animation:none!important}}
      `}</style>
    </section>
  );
}
