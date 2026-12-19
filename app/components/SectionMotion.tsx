"use client";
import { useEffect } from "react";
export default function SectionMotion(){
 useEffect(()=>{
  if(!("IntersectionObserver" in window))return;
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  // Sections with interactive artwork can opt out of the replaying heading transform.
  const headings=Array.from(document.querySelectorAll<HTMLElement>("main section:not(#home) :is(h1, h2)")).filter(el=>!el.closest("[data-static-headings]"));
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const el=entry.target as HTMLElement;
    if(!entry.isIntersecting){el.classList.remove("pulse-heading-reveal");continue;}
    if(!preference.matches)el.classList.add("pulse-heading-reveal");
   }
  },{threshold:0.25});
  headings.forEach(el=>observer.observe(el));
  return ()=>{observer.disconnect();headings.forEach(el=>el.classList.remove("pulse-heading-reveal"));};
 },[]);
 return null;
}
