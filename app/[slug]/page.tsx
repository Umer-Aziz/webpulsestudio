import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insightGuides } from "../lib/insightGuides";
import { seoPages } from "../lib/seoPages";
import Footer from "../components/Footer";
import { PageSchema } from "../components/StructuredData";
import { aiServiceContent } from "../lib/aiServiceContent";
import ExploreDestination from "./ExploreDestination";
import { destinationMetadata } from "./destinationMetadata";
import { featureFor } from "./showcase";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoPages.filter(({ slug }) => slug !== "blog").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return destinationMetadata((await params).slug);
}

export default async function Landing({ params }: Props) {
  const { slug } = await params;
  const p = seoPages.find((x) => x.slug === slug);
  if (!p) notFound();
  const feature = featureFor(slug);
  const city = slug.startsWith("web-design-") ? slug.replace("web-design-", "").replace(/^./, c => c.toUpperCase()) : undefined;
  const guide = insightGuides.find(item => item.slug === slug);
  const parent = guide ? { path: "/blog", name: "Insights" } : aiServiceContent[slug] ? { path: "/ai-automation", name: "AI & Automation" } : { path: "/services", name: "Services" };
  const schema = <PageSchema path={"/" + slug} title={p.title} description={feature?.intro ?? p.intro} parent={parent} service={guide ? undefined : { name: p.title, area: city }} article={guide ? { datePublished: guide.datePublished } : undefined}/>;
  if (feature)
    return <>{schema}<ExploreDestination feature={feature} title={p.title} slug={slug}/></>;

  // The separate AI service links retain their existing layout.
  return (
    <>
      {schema}
      <main className="min-h-screen bg-[#f5f9ff] px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="font-bold text-blue-700">
            ← Webpulse Studio
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-widest text-blue-700">
            Webpulse Studio · UK-based · Worldwide
          </p>
          <h1 className="mt-4 text-4xl font-black text-slate-950 sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-6 text-xl text-slate-600">{p.intro}</p>
          <section className="mt-10 rounded-3xl border border-blue-100 bg-white p-8">
            <h2 className="text-2xl font-bold">{guide ? "Practical guide" : "What we would prioritise"}</h2>
            <p className="mt-4 text-slate-600">{p.focus}</p>
            {(guide?.sections ?? aiServiceContent[slug])?.map(({ heading, body }) => (
              <div key={heading} className="mt-8">
                <h2 className="text-2xl font-bold">{heading}</h2>
                <p className="mt-4 leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
            <h2 className="mt-8 text-2xl font-bold">Plan your project</h2>
            <p className="mt-4 text-slate-600">
              We agree the scope, content and enquiry journey before
              development. AI projects are quoted individually based on scope,
              integrations, hosting and usage.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 font-bold text-white"
            >
              Book a strategy call
            </Link>
          </section>
          <nav
            aria-label={guide ? "Related guides and services" : "Related services"}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link href="/ai-automation" className="rounded-full border border-blue-100 bg-white px-4 py-2 text-blue-700">AI &amp; automation overview</Link>
            <Link href="/pricing" className="rounded-full border border-blue-100 bg-white px-4 py-2 text-blue-700">Pricing and project scope</Link>
            {guide && <Link href="/blog" className="rounded-full border border-blue-100 bg-white px-4 py-2 text-blue-700">All insights</Link>}
            {guide ? guide.related.map(item => <Link key={item.href} href={item.href} className="rounded-full border border-blue-100 bg-white px-4 py-2 text-blue-700">{item.label}</Link>) : seoPages
              .filter((x) => x.slug !== slug && !!aiServiceContent[x.slug])
              .map((x) => (
                <Link
                  key={x.slug}
                  href={`/${x.slug}`}
                  className="rounded-full border border-blue-100 bg-white px-4 py-2 text-blue-700"
                >
                  {x.title}
                </Link>
              ))}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
