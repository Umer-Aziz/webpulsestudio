"use client";
import {useEffect,useState,type RefObject} from "react";
import {useReducedMotion} from "framer-motion";
export function useCursorGaze(ref:RefObject<HTMLElement|null>,active:boolean){
 const reduced=useReducedMotion();const [gaze,setGaze]=useState({x:0,y:0});
 useEffect(()=>{if(!active||reduced){setGaze({x:0,y:0});return}let frame=0;let px=0,py=0;const move=(e:PointerEvent)=>{px=e.clientX;py=e.clientY;if(frame)return;frame=requestAnimationFrame(()=>{frame=0;const r=ref.current?.getBoundingClientRect();if(!r||r.bottom<0||r.top>window.innerHeight)return;const clamp=(v:number)=>Math.max(-1,Math.min(1,v));setGaze({x:Math.round(clamp((px-r.left-r.width/2)/Math.max(120,r.width))*24),y:Math.round(clamp((py-r.top-r.height/2)/Math.max(120,r.height))*15)})})};const reset=()=>setGaze({x:0,y:0});window.addEventListener("pointermove",move,{passive:true});document.documentElement.addEventListener("pointerleave",reset);return()=>{cancelAnimationFrame(frame);window.removeEventListener("pointermove",move);document.documentElement.removeEventListener("pointerleave",reset)}},[ref,active,reduced]);return {...gaze,orbit:(-gaze.x)+"deg "+(85-gaze.y)+"deg auto"}
}
