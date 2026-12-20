import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl } from "../lib/navigation";
import { seoPages } from "../lib/seoPages";
import Footer from "../components/Footer";
import ExploreDestination from "./ExploreDestination";
import BlogDestination from "./BlogDestination";
import { featureFor, projectFor } from "./showcase";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = seoPages.find((x) => x.slug === slug);
  if (!page) return {};
  const feature = featureFor(slug);
  const url = siteUrl + "/" + page.slug;
  const description = feature?.intro ?? page.intro;
  const images = feature ? [projectFor(feature.gallery[0]).src] : undefined;
  return {
    title: page.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description,
      url,
      ...(images && { images }),
    },
    ...(images && {
      twitter: {
        card: "summary_large_image",
        title: page.title,
        description,
        images,
      },
    }),
  };
}

export default async function Landing({ params }: Props) {
  const { slug } = await params;
  const p = seoPages.find((x) => x.slug === slug);
  if (!p) notFound();
  const feature = featureFor(slug);
  if (slug === "blog" && feature)
    return <BlogDestination feature={feature} title={p.title} />;
  if (feature)
    return <ExploreDestination feature={feature} title={p.title} slug={slug} />;

  // The separate AI service links retain their existing layout.
  return (
    <>
      <main className="min-h-screen bg-[#f5f9ff] px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <Link href="/" className="font-bold text-blue-700">
            ← Webpulse Studio
          </Link>
          <p className="mt-12 text-sm font-bold uppercase tracking-widest text-blue-700">
            Webpulse Studio · UK
          </p>
          <h1 className="mt-4 text-4xl font-black text-slate-950 sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-6 text-xl text-slate-600">{p.intro}</p>
          <section className="mt-10 rounded-3xl border border-blue-100 bg-white p-8">
            <h2 className="text-2xl font-bold">What we would prioritise</h2>
            <p className="mt-4 text-slate-600">{p.focus}</p>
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
            aria-label="Related services"
            className="mt-10 flex flex-wrap gap-3"
          >
            {seoPages
              .filter((x) => x.slug !== slug)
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
