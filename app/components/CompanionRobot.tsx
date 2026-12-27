"use client";


import { modelAsset } from "../lib/modelAsset";
import {useCursorGaze} from "./useCursorGaze";
import { createElement, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const SCRIPT_ID = "webpulse-model-viewer-script";
const VIEWER_URL =
  "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";

export default function CompanionRobot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.25, once: false });
  const gaze=useCursorGaze(containerRef,inView);const reduceMotion = useReducedMotion();
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!inView || scriptLoaded || loadError) return;
    if (customElements.get("model-viewer")) {
      setScriptLoaded(true);
      return;
    }

    let active = true;
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    const onError = () => {
      if (active) setLoadError(true);
    };
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.type = "module";
      script.src = VIEWER_URL;
      document.head.appendChild(script);
    }
    script.addEventListener("error", onError);

    customElements.whenDefined("model-viewer").then(() => {
      if (active) setScriptLoaded(true);
    });

    return () => {
      active = false;
      script?.removeEventListener("error", onError);
    };
  }, [inView, scriptLoaded, loadError]);

  const viewerRef = useRef<(HTMLElement & {play: (options?: {repetitions: number}) => void; pause: () => void; currentTime: number; loaded: boolean; resetTurntableRotation: (theta?: number) => void; jumpCameraToGoal: () => void; cameraOrbit: string; autoRotate: boolean}) | null>(null);
  const [,setLoaded] = useState(false);
  const [waving,setWaving] = useState(false);
  const lastWave = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const greet = (force = false) => {
    const viewer = viewerRef.current;
    if (!viewer?.loaded || reduceMotion || !inView || (!force && Date.now()-lastWave.current<3500)) return;
    lastWave.current=Date.now();
    viewer.autoRotate=false;
    viewer.resetTurntableRotation?.(0);
    viewer.cameraOrbit="0deg 75deg auto";
    viewer.jumpCameraToGoal?.();
    viewer.pause();
    viewer.currentTime=0;
    viewer.play({repetitions:1});
    setWaving(true);
    if(timer.current) clearTimeout(timer.current);
    timer.current=setTimeout(()=>setWaving(false),2800);
  };
  useEffect(()=>{
    if(inView && scriptLoaded && !reduceMotion && !loadError){
      let cancelled=false;
      let id: ReturnType<typeof setTimeout>;
      const attempt=()=>{if(cancelled)return;const v=viewerRef.current;if(v?.loaded){setLoaded(true);greet(true);}else{id=setTimeout(attempt,120);}};
      id=setTimeout(attempt,180);
      return()=>{cancelled=true;clearTimeout(id);};
    }
    if(!inView){if(timer.current)clearTimeout(timer.current);lastWave.current=0;setWaving(false);const viewer=viewerRef.current;if(viewer?.loaded){viewer.pause();viewer.currentTime=0;}}
  },[inView,scriptLoaded,reduceMotion,loadError]);
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  const showModel = scriptLoaded && !loadError;

  return (
    <div ref={containerRef} onPointerEnter={()=>greet()} className="relative mx-auto h-64 w-full max-w-[340px] sm:h-72 lg:h-[340px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-7 h-24 rounded-full bg-violet-500/25 blur-3xl"
      />
      <motion.div
        className="relative h-full w-full"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {showModel
          ? <div className="h-full w-full motion-safe:animate-[companionFloat_4s_ease-in-out_infinite]" style={{animationPlayState:inView?"running":"paused"}}>{createElement("model-viewer", {
              src: modelAsset("/companion-right-wave.glb"),
              ref: viewerRef,
              "animation-name": "Wave",
              onLoad: () => setLoaded(true),
              className: "pulse-companion-viewer",
              alt: "Interactive 3D companion robot for WebPulse AI services",
              "camera-controls": "",
              "disable-zoom": "",
              "camera-orbit":gaze.orbit,
              "auto-rotate-delay": "200",
              "rotation-per-second": "10deg",
              "interaction-prompt": "none",
              "shadow-intensity": "0.7",
              exposure: "1",
              loading: "lazy",
              "touch-action": "pan-y",
              style: {
                display: "block",
                width: "100%",
                height: "100%",
                background: "transparent",
              },
              onError: () => setLoadError(true),
            })}</div>
          : (
            <div className="flex h-full items-center justify-center rounded-3xl border border-violet-400/15 bg-wp-surface/[0.025] p-5 text-center text-sm text-violet-200">
              {loadError
                ? "3D robot preview unavailable on this device."
                : "Loading interactive 3D companion…"}
            </div>
          )}
      </motion.div>
      <style>{` .pulse-companion-viewer::part(default-progress-bar){display:none!important} .pulse-companion-viewer{--progress-bar-height:0px;--progress-bar-color:transparent;--progress-mask:transparent} @keyframes companionFloat {0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
      {waving && <span className="pointer-events-none absolute right-2 top-3 rounded-2xl border border-violet-300/30 bg-[#25203c] px-4 py-2 text-sm font-semibold text-white shadow-lg">Hi! 👋</span>}
      <p className="pointer-events-none absolute bottom-1 inset-x-0 text-center text-[11px] tracking-wider text-violet-200/75">
        {showModel ? "Drag to rotate · AI companion" : "AI companion"}
      </p>
    </div>
  );
}
