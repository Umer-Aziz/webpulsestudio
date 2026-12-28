import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insightGuides } from "../lib/insightGuides";
import { seoPages } from "../lib/seoPages";
import Footer from "../components/Footer";
import { PageSchema } from "../components/StructuredData";
import { aiServiceContent } from "../lib/aiServiceContent";
import ExploreDestination from "./ExploreDestination";
import InsightArticle from "./InsightArticle";
import WebsitePlanningGuide from "./WebsitePlanningGuide";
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
  const isPlanningGuide = slug === "website-planning-guide";
  const parent = guide || isPlanningGuide ? { path: "/blog", name: "Insights" } : aiServiceContent[slug] ? { path: "/ai-automation", name: "AI & Automation" } : { path: "/services", name: "Services" };
  const schema = <PageSchema path={"/" + slug} title={p.title} description={feature?.intro ?? p.intro} parent={parent} service={guide || isPlanningGuide ? undefined : { name: p.title, area: city }} article={guide ? { datePublished: guide.datePublished, image: guide.cover.src } : undefined}/>;
  if (isPlanningGuide && feature) return <>{schema}<WebsitePlanningGuide feature={feature} title={p.title}/><Footer/></>;
  if (guide) return <>{schema}<InsightArticle guide={guide}/><Footer/></>;
  if (feature)
    return <>{schema}<ExploreDestination feature={feature} title={p.title} slug={slug}/></>;

  // The separate AI service links retain their existing layout.
  return (
    <>
      {schema}
      <main className="min-h-screen bg-wp-surface px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="font-bold text-wp-accent">
            ← WebPulse Studio
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-widest text-wp-accent">
            WebPulse Studio · UK-based · Worldwide
          </p>
          <h1 className="mt-4 text-4xl font-black text-wp-ink sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-6 text-xl text-wp-muted">{p.intro}</p>
          <section className="mt-10 rounded-3xl border border-wp-line bg-wp-surface p-8">
            <h2 className="text-2xl font-bold">What we would prioritise</h2>
            <p className="mt-4 text-wp-muted">{p.focus}</p>
            {aiServiceContent[slug]?.map(({ heading, body }) => (
              <div key={heading} className="mt-8">
                <h2 className="text-2xl font-bold">{heading}</h2>
                <p className="mt-4 leading-relaxed text-wp-muted">{body}</p>
              </div>
            ))}
            <h2 className="mt-8 text-2xl font-bold">Plan your project</h2>
            <p className="mt-4 text-wp-muted">
              We agree the scope, content and enquiry journey before
              development. AI projects are quoted individually based on scope,
              integrations, hosting and usage.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 font-bold text-white"
            >
              Book a strategy call
            </Link>
          </section>
          <nav
            aria-label="Related services"
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link href="/ai-automation" className="rounded-full border border-wp-line bg-wp-surface px-4 py-2 text-wp-accent">AI &amp; automation overview</Link>
            <Link href="/pricing" className="rounded-full border border-wp-line bg-wp-surface px-4 py-2 text-wp-accent">Pricing and project scope</Link>
            {seoPages
              .filter((x) => x.slug !== slug && !!aiServiceContent[x.slug])
              .map((x) => (
                <Link
                  key={x.slug}
                  href={`/${x.slug}`}
                  className="rounded-full border border-wp-line bg-wp-surface px-4 py-2 text-wp-accent"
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
