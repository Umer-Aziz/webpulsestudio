"use client";

import { useEffect, useRef } from "react";
import { mountSapphireInteractions } from "@/app/lib/sapphire-interactions";

export default function SapphireInteractions(){
  const layer=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(layer.current)return mountSapphireInteractions(layer.current);
  },[]);
  return <div ref={layer} className="wp-sapphire-interactions" aria-hidden="true">
    <div className="wp-glass-spotlight"/>
    <div className="wp-halo-ring"/>
    <div className="wp-halo-dot"/>
  </div>;
}
