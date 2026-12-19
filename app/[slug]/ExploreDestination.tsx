import SectionMotion from "../components/SectionMotion";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { seoPages } from "../lib/seoPages";
import { featureFor, projectFor, type Feature } from "./showcase";
import ProjectGallery from "./ProjectGallery";
import GuideChecklist from "./GuideChecklist";
import s from "./destination.module.css";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={down ? "M12 3v17m-7-7 7 7 7-7" : "M5 19 19 5M6 5h13v13"} />
    </svg>
  );
}

function Related({ feature }: { feature: Feature }) {
  const city = feature.kind === "city";
  return (
    <section
      className={s.related}
      data-nav-theme="light"
      aria-labelledby="related-title"
    >
      <div className={s.wrap}>
        <div className={s.relatedHead}>
          <h2 id="related-title">
            {city ? "Elsewhere in Yorkshire" : "More from the studio"}
            <span>.</span>
          </h2>
          <Link className={s.textLink} href="/#explore">
            Explore WebPulse <Arrow />
          </Link>
        </div>
        <div className={s.relatedGrid}>
          {feature.related.map((slug) => {
            const page = seoPages.find((p) => p.slug === slug);
            const next = featureFor(slug);
            if (!page || !next) return null;
            const image = projectFor(next.gallery[0]);
            return (
              <Link
                href={"/" + slug}
                key={slug}
                prefetch={false}
                className={s.relatedLink}
              >
                <div className={s.thumbnail}>
                  <Image
                    src={image.src}
                    width={1122}
                    height={1402}
                    sizes="(max-width: 680px) 92vw, (max-width: 1220px) 32vw, 395px"
                    alt=""
                  />
                </div>
                <div>
                  <span>{page.title}</span>
                  <Arrow />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ExploreDestination({
  feature,
  title,
  slug,
}: {
  feature: Feature;
  title: string;
  slug: string;
}) {
  const city = feature.kind === "city";
  const care = slug === "website-maintenance";
  return (
    <>
      <Navbar />
      <main className={s.page}>
        <SectionMotion key={slug} />
        <section
          data-nav-theme="light"
          className={s.hero}
        >
          <div className={s.wrap + " " + s.heroGrid}>
            <div className={s.copy}>
              <div>
                <div className={s.eyebrow}>
                  <Link href="/#explore">Explore WebPulse</Link>
                  <span aria-hidden="true">/</span>
                  {feature.category}
                </div>
                <h1>
                  {feature.title[0]} <span>{feature.title[1]}.</span>
                </h1>
              </div>
              <p>{feature.intro}</p>
              <div className={s.actions}>
                {city ? (
                  <>
                    <Link href="/contact" className={s.primary}>
                      Start a project <Arrow />
                    </Link>
                    <a className={s.textLink} href="#approach">
                      Our approach <Arrow down />
                    </a>
                  </>
                ) : (
                  <>
                    <a href="#checklist" className={s.primary}>
                      Use the checklist <Arrow down />
                    </a>
                    <Link className={s.textLink} href="/contact">
                      Talk to us <Arrow />
                    </Link>
                  </>
                )}
              </div>
            </div>
            <ProjectGallery
              key={slug}
              projects={feature.gallery.map(projectFor)}
            />
          </div>
        </section>

        <section
          id={city ? "approach" : "checklist"}
          className={s.article}
          data-nav-theme="light"
        >
          <div className={s.wrap + " " + s.split}>
            <div className={s.lead}>
              <div className={s.kicker}>
                {city ? "Our approach" : "Practical checklist"}
              </div>
              <h2>{feature.heading}</h2>
              <p>{feature.lead}</p>
              <Link
                href={
                  care ? "/pricing#care-plan" : city ? "/portfolio" : "/contact"
                }
                className={s.textLink}
              >
                {care
                  ? "View the care plan"
                  : city
                    ? "Explore our portfolio"
                    : "Discuss your project"}{" "}
                <Arrow />
              </Link>
            </div>
            {city ? (
              <div className={s.notes}>
                {feature.notes.map(([heading, body], i) => (
                  <details key={heading} open={i === 0}>
                    <summary>
                      <span aria-hidden="true">0{i + 1}</span>
                      {heading}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        width="21"
                        height="21"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M4 12h16" />
                        <path d="M12 4v16" />
                      </svg>
                    </summary>
                    <p>{body}</p>
                  </details>
                ))}
              </div>
            ) : (
              <GuideChecklist
                key={slug}
                slug={slug}
                notes={feature.notes}
                title={title}
              />
            )}
          </div>
        </section>

        <aside className={s.invite} data-nav-theme="dark">
          <div className={s.wrap}>
            <div>
              <h2>
                {care ? "Need a hand after launch?" : "What are you planning?"}
              </h2>
              <p>
                {care
                  ? "Monthly care plans can be cancelled with 30 days’ written notice."
                  : "Website packages start at £499. We quote separately for specialist work."}
              </p>
            </div>
            <div className={s.actions}>
              <Link
                href={care ? "/pricing#care-plan" : "/pricing"}
                className={s.textLink}
              >
                {care ? "View care plan" : "View packages"} <Arrow />
              </Link>
              <Link href="/contact" className={s.primary}>
                Get a quote <Arrow />
              </Link>
            </div>
          </div>
        </aside>
        <Related feature={feature} />
      </main>
      <Footer />
    </>
  );
}
