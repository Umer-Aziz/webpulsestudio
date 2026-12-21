"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "./insight-article.module.css";

// These silhouettes isolate pixels from the approved photographs; no glass is
// redrawn. The ring's opening and occluded areas retain the original cut-outs.
const shield = "M33 225 Q77 222 117 190 Q138 209 178 220 L178 324 Q164 361 117 395 Q73 372 49 337 Q32 307 33 225Z";
const panel = "M177 127 Q177 91 211 93 L451 113 Q482 114 483 145 L482 464 Q482 486 457 489 L212 496 Q178 497 177 466Z";
const chart = "M510 201 Q510 178 533 178 L655 172 Q681 171 681 198 L681 333 Q680 359 657 362 L531 362 Q509 361 510 335Z";
const ring = "M535 300 C598 298 650 349 651 416 C653 484 600 536 537 536 C472 536 421 489 421 420 C420 352 465 302 535 300Z M533 338 C575 334 601 370 602 415 C604 459 576 497 534 498 C489 500 455 464 454 421 C454 375 487 339 533 338Z";
const bubble = "M17 332 C17 272 65 230 145 230 C210 230 265 268 269 331 C270 391 222 433 155 433 L126 431 L75 465 Q59 474 59 459 L69 417 C38 398 17 369 17 332Z";
const crystal = "M423 228 L499 269 L529 338 L500 405 L423 455 L343 412 L312 337 L339 271Z";
const iconYs = [176, 287, 395];
const heartbeat = "M0 550 H126 Q134 550 137 540 Q142 536 147 553 Q151 568 156 550 L170 493 Q173 482 175 502 L185 585 Q188 605 192 583 L203 546 Q206 537 210 548 L217 563 Q220 567 225 559 Q236 546 246 557 Q252 564 258 548 L267 531 Q271 527 274 539 L280 557 Q284 567 290 557 L296 551 L305 556 H707";
// Extend connectors under their image cutouts so independent levitation never exposes the ends.
const branches = ["M247 326 C286 328 295 344 338 339", "M469 283 C550 293 526 214 614 214", "M507 339 C558 338 568 324 614 324", "M468 386 C510 391 539 433 614 433"];

export default function InsightGlassScene({ readiness, src, alt }: { readiness: boolean; src: string; alt: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setAllowed(motion.matches && !document.hidden);
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: .1 })
      : null;
    if (ref.current && observer) observer.observe(ref.current);
    else setVisible(true);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  const url = (name: string) => `url(#${id}-${name})`;
  const refId = (name: string) => `#${id}-${name}`;
  const art = (name: string) => <use href={refId("photo")} clipPath={url(name)}/>;
  return (
    <div ref={ref} className={s.heroVisual} data-playing={visible && allowed && !paused}>
      <svg viewBox="0 55 707 620" className={s.glassScene} role="img" aria-label={alt}>
        <defs>
          <image id={`${id}-photo`} href={src} width="707" height="702"/>
          <clipPath id={`${id}-shield`}><path d={shield}/></clipPath>
          <clipPath id={`${id}-panel`}><path d={panel}/></clipPath>
          <clipPath id={`${id}-chart`}><path d={chart}/></clipPath>
          <clipPath id={`${id}-ring`}><path d={ring} clipRule="evenodd"/></clipPath>
          <clipPath id={`${id}-bubble`}><path d={bubble}/></clipPath>
          <clipPath id={`${id}-crystal`}><path d={crystal}/></clipPath>
          {iconYs.map((y,i)=><clipPath key={y} id={`${id}-icon-${i}`}><rect x="597" y={y} width="82" height="76" rx="17"/></clipPath>)}
          <linearGradient id={`${id}-floor-v`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={readiness?375:465} y2="675">
            <stop stopColor="black"/><stop offset=".43" stopColor="white"/><stop offset=".76" stopColor="#999"/><stop offset="1" stopColor="black"/>
          </linearGradient>
          <linearGradient id={`${id}-floor-h`}><stop stopColor="black"/><stop offset=".08" stopColor="white"/><stop offset=".92" stopColor="white"/><stop offset="1" stopColor="black"/></linearGradient>
          <mask id={`${id}-ends`} maskUnits="userSpaceOnUse" x="0" y="0" width="707" height="702"><rect width="707" height="702" fill={url("floor-h")}/></mask>
          <mask id={`${id}-floor`} maskUnits="userSpaceOnUse" x="0" y="0" width="707" height="702">
            <rect width="707" height="702" fill={url("floor-v")}/>
            {readiness ? <><path d={shield} fill="black"/><path d={panel} fill="black"/><path d={chart} fill="black"/><path d={ring} fill="black" fillRule="evenodd"/></> : <><path d={bubble} fill="black"/><path d={crystal} fill="black"/>{iconYs.map(y=><rect key={y} x="597" y={y} width="82" height="76" rx="17" fill="black"/>)}</>}
          </mask>
          <mask id={`${id}-behind-ring`} maskUnits="userSpaceOnUse" x="0" y="0" width="707" height="702"><rect width="707" height="702" fill="white"/><path d={ring} fill="black" fillRule="evenodd"/></mask>
          <linearGradient id={`${id}-barlight`} x1="0" x2="0" y1="1" y2="0"><stop stopColor="#24c9ff" stopOpacity=".15"/><stop offset="1" stopColor="#ebffff" stopOpacity=".8"/></linearGradient>
        </defs>
        {/* Actual photographed reflections remain beneath the separated glass. */}
        <g mask={url("ends")}><use href={refId("photo")} mask={url("floor")}/></g>
        {readiness ? <>
          <g className={s.glassShield}>{art("shield")}</g>
          <g className={s.glassPanel}>
            <g mask={url("behind-ring")}>{art("panel")}</g>
            {[0,1,2,3].map(i=><path key={i} className={s.glassCheck} style={{animationDelay:`${i*.7}s`}} d={`M242 ${172+i*81} l11 11 20 -23`} fill="none" stroke="#9cffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1"/>)}
          </g>
          <g className={s.glassChart}>
            <g mask={url("behind-ring")}>{art("chart")}</g>
            {[[539,262,19,22],[570,245,19,39],[601,227,19,57],[632,205,19,79]].map(([x,y,w,h],i)=><rect key={x} x={x} y={y} width={w} height={h} rx="2" fill={url("barlight")} className={s.glassBar} style={{animationDelay:`${i*.25}s`}}/>)}
          </g>
          <g className={s.glassRing}>{art("ring")}</g>
          <g mask={url("ends")} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={heartbeat} stroke="#5bdfff" strokeWidth="8" opacity=".32"/>
            <path d={heartbeat} stroke="#e7ffff" strokeWidth="3" opacity=".8"/>
            <path className={s.glassSignal} d={heartbeat} pathLength="100" stroke="#fff" strokeWidth="5"/>
          </g>
        </> : <>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {branches.map((d,i)=><g key={d}><path d={d} stroke="#5bdfff" strokeWidth="11" opacity=".2"/><path d={d} stroke="#eaffff" strokeWidth="3" opacity=".88"/><path d={d} pathLength="100" stroke="white" strokeWidth="5" className={s.glassSignal} style={{animationDelay:`${i*.38}s`}}/></g>)}
          </g>
          <g className={s.glassBubble}>{art("bubble")}{[116,164,206].map((x,i)=><circle key={x} cx={x} cy="333" r="13" fill="#eaffff" className={s.glassDot} style={{animationDelay:`${i*.26}s`}}/>)}</g>
          <g className={s.glassCrystal}>{art("crystal")}<circle cx="422" cy="336" r="14" fill="#dfffff" className={s.glassCore}/></g>
          {iconYs.map((y,i)=><g className={s.glassIcon} style={{animationDelay:`${i*.65}s`}} key={y}>{art(`icon-${i}`)}</g>)}
        </>}
      </svg>
      <button type="button" className={s.glassMotion} onClick={()=>setPaused(v=>!v)} aria-label={paused?"Play glass animation":"Pause glass animation"} aria-pressed={paused}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused?"M7 4v16l13-8z":"M7 5h3v14H7zM14 5h3v14h-3z"}/></svg>
      </button>
    </div>
  );
}
