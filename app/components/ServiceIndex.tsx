"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import s from "./ServiceIndex.module.css";

type Group = {
  title: string;
  href: string;
  art: string;
  description: string;
  links: { slug: string; title: string }[];
};

const artDescriptions: Record<string, string> = {
  design: "Glass WebPulse W connected to website design and interface illustrations",
  automation: "Glass WebPulse W connected to workflow automation and application icons",
  guides: "Glass WebPulse W connected to documents and resource illustrations",
};

export default function ServiceIndex({ groups, initial }: { groups: Group[]; initial: number }) {
  const [active, setActive] = useState(initial);
  const selected = groups[active];

  return (
    <div className={s.surface}>
      <div className={s.layout}>
        <header className={s.intro}>
          <p>Explore WebPulse</p>
          <h2 id="explore-title">What do you <span>need?</span></h2>
        </header>
        <div className={s.index}>
          {groups.map((group, i) => (
            <div key={group.art} className={s.row} data-active={i === active}
              onPointerEnter={event => { if (event.pointerType === "mouse") setActive(i); }}
              onFocus={() => setActive(i)}>
              <div className={s.line}>
                <button type="button" aria-pressed={i === active} aria-controls="service-visual"
                  onClick={() => setActive(i)}>
                  <span>0{i + 1}</span>{group.title}
                </button>
                <Link className={s.arrow} href={group.href} aria-label={"Explore " + group.title}>↗</Link>
              </div>
              {group.links.length > 0 && (
                <div className={group.art === "design" ? s.cities : s.links}>
                  {group.links.map(link => (
                    <Link key={link.slug} href={"/" + link.slug} aria-label={link.title}>
                      {link.title.replace(/^Web design in /, "")}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className={s.visual} id="service-visual">
          <div className={s.art} aria-hidden="true">
            {groups.map((group, i) => (
              <Image key={group.art} src={"/explore/" + group.art + ".webp"} alt={artDescriptions[group.art] ?? group.title + " illustration"}
                width={1200} height={800} unoptimized data-current={active === i} />
            ))}
            <svg viewBox="0 0 1536 1024" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round">
              <path pathLength="100" d="M323 292 C444 304 318 441 444 491" />
              <path pathLength="100" d="M1036 481 C1135 440 1081 304 1184 290" />
              <path pathLength="100" d="M1000 572 C1080 568 1070 662 1184 651" />
            </svg>
          </div>
          <p aria-live="polite">{selected.description}</p>
          <Link href={selected.href}>Explore {selected.title} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
  );
}
