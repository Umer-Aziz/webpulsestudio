import Link from "next/link";
import { seoPages } from "@/app/lib/seoPages";

export default function ExploreWebPulse({
  currentSection,
}: {
  currentSection?: "services" | "ai-automation";
}) {
  return (
    <section
      id="explore"
      data-nav-theme="light"
      data-static-headings="true"
      data-tour="Explore WebPulse|Explore our local services and practical guides."
      className="relative overflow-hidden bg-[#f5f9ff] px-4 py-10 text-slate-900 sm:px-8 lg:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 0% 100%,#dbeafe,transparent 55%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1440px] items-stretch gap-6 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
        <div className="lg:pr-5">
          <p className="inline-block rounded-full border border-blue-300/30 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">
            ● Explore WebPulse
          </p>
          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
            Find the right{" "}
            <span className="block text-[#60a5fa]">digital solution.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Explore web design, AI automation, industry expertise and
            practical resources for your next project.
          </p>
        </div>
        {[
          {
            title: "Web Design",
            icon: "▣",
            description: "Modern websites for businesses across Yorkshire.",
            href: currentSection === "services" ? "#services" : "/services",
            slugs: [
              "web-design-leeds",
              "web-design-sheffield",
              "web-design-bradford",
              "web-design-york",
            ],
          },
          {
            title: "AI Automation",
            icon: "◇",
            description: "Save time and connect your business systems.",
            href: currentSection === "ai-automation" ? "#ai-automation" : "/ai-automation",
            slugs: [],
          },
          {
            title: "Guides & Resources",
            icon: "▤",
            description: "Practical resources and industry expertise.",
            href: "/blog",
            slugs: [
              "websites-for-plumbers",
              "websites-for-restaurants",
              "websites-for-dentists",
              "local-seo",
              "website-maintenance",
              "blog",
            ],
          },
        ].map((group) => (
          <article
            key={group.title}
            className="relative isolate overflow-hidden rounded-2xl border border-[#c7ddf5] bg-white p-5 transition-colors hover:border-blue-400/70"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 100% 100%,#dbeafe,transparent 65%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 -z-10 h-28 w-52 -rotate-12 rounded-[50%] bg-gradient-to-b from-blue-300/70 to-blue-100/20"
            />
            <span aria-hidden="true" className="text-3xl text-blue-600">
              {group.icon}
            </span>
            <h3 className="mt-3 text-xl font-bold">{group.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{group.description}</p>
            <Link
              href={group.href}
              aria-label={"Explore " + group.title}
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/50 text-xl hover:bg-blue-100"
            >
              →
            </Link>
            {group.slugs.length > 0 && (
              <div className="mt-4 divide-y divide-blue-100">
                {seoPages
                  .filter((p) => group.slugs.includes(p.slug))
                  .map((p) => (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      className="flex items-center justify-between gap-2 py-2 text-xs font-medium text-blue-700 hover:text-blue-900"
                    >
                      {p.title}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
