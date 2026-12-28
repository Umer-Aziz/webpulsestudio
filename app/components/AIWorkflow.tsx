"use client";

import { modelAsset } from "../lib/modelAsset";
import {useCursorGaze} from "./useCursorGaze";
import {createElement} from "react";
import {useState,useEffect,useRef} from "react";
import {motion,useReducedMotion,useInView} from "framer-motion";
const stages=[["New enquiry","Capture customer request","mail"],["AI agent","Interpret and plan","brain"],["Knowledge retrieval","Find relevant information","database"],["Human approval","Review proposed action","shield"],["CRM and calendar","Record and schedule","calendar"],["Complete","Send confirmation","check"]];
const stack=["OpenAI","Anthropic","LangChain","n8n","Make","Pinecone","Supabase","Python"];
const scenarios=[{name:"Book a consultation",request:"Can I book a website consultation next Tuesday?",knowledge:"Services guide and example availability",action:"Create a demo lead and reserve a sample consultation",result:"Sample lead created; consultation confirmation prepared."},{name:"Customer support",request:"What is included in your website maintenance?",knowledge:"Maintenance service guide",action:"Record support enquiry and prepare a follow-up",result:"Sample support enquiry recorded; reply prepared."},{name:"Qualify a lead",request:"We need an AI chatbot for our business.",knowledge:"AI services and qualification guide",action:"Create a qualified demo lead and schedule a follow-up",result:"Sample qualified lead created; follow-up prepared."}];
type WorkflowModel = HTMLElement & {
  animationName: string;
  currentTime: number;
  play: (options?: { repetitions: number }) => void;
  pause: () => void;
  loaded: boolean;
  duration: number;
};

function WorkflowRobot({ step, rejected }: { step: number; rejected: boolean }) {
  const [ready, setReady] = useState(false);
  const [greet, setGreet] = useState(false);
  const [emotion, setEmotion] = useState("Idle");
  const [loaded, setLoaded] = useState(false);
  const [poseEpoch, setPoseEpoch] = useState(0);
  const wasRejected = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, { amount: .3 });
  const gaze = useCursorGaze(ref, visible);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hello = () => {
    if (step >= 0 || rejected || emotion === "Reassemble") return;
    if (timer.current) clearTimeout(timer.current);
    setGreet(true);
    timer.current = setTimeout(() => setGreet(false), 3200);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    const start = setTimeout(() => setGreet(visible && loaded && step < 0 && emotion !== "Reassemble" && !wasRejected.current), 0);
    const end = setTimeout(() => setGreet(false), 3200);
    return () => { clearTimeout(start); clearTimeout(end); };
  }, [visible, loaded, step, emotion]);
  useEffect(() => {
    let end: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(() => {
      if (rejected) {
        wasRejected.current = true;
        setEmotion("Breakdown");
      } else if (wasRejected.current) {
        wasRejected.current = false;
        setGreet(false);
        setEmotion("Reassemble");
        end = setTimeout(() => { setLoaded(false); setPoseEpoch(e => e + 1); setEmotion("Idle"); }, 2200);
      } else if (step > 0) {
        setEmotion(step === 1 || step === 5 ? "Celebrate" : step === 2 ? "LookRight" : step === 4 ? "LookLeft" : "Idle");
        end = setTimeout(() => setEmotion("Idle"), 1800);
      } else setEmotion("Idle");
    }, 0);
    return () => { clearTimeout(start); if (end) clearTimeout(end); };
  }, [step, rejected]);
  useEffect(() => {
    let alive = true;
    if (!customElements.get("model-viewer") && !document.getElementById("webpulse-model-viewer-script")) {
      const script = document.createElement("script");
      script.id = "webpulse-model-viewer-script";
      script.type = "module";
      script.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js";
      document.head.appendChild(script);
    }
    customElements.whenDefined("model-viewer").then(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, []);
  useEffect(() => {
    const el = ref.current?.querySelector("model-viewer") as WorkflowModel | null;
    if (!el) return;
    const apply = () => {
      setLoaded(true);
      el.animationName = reduced ? "Idle" : emotion === "Reassemble" || emotion === "Breakdown" ? emotion : greet ? "WaveRight" : emotion;
      el.currentTime = 0;
      if (visible && !reduced) el.play({ repetitions: emotion === "Breakdown" || emotion === "Reassemble" || emotion === "Celebrate" ? 1 : Infinity });
      else el.pause();
    };
    const finish = () => { if (emotion === "Breakdown") { el.pause(); el.currentTime = Math.max(0, el.duration - .01); } };
    el.addEventListener("load", apply);
    el.addEventListener("finished", finish);
    const initial = el.loaded ? setTimeout(apply, 0) : undefined;
    return () => { if (initial) clearTimeout(initial); el.removeEventListener("load", apply); el.removeEventListener("finished", finish); };
  }, [ready, greet, visible, reduced, emotion, poseEpoch]);
  return <div ref={ref} onPointerEnter={hello} onFocus={hello} tabIndex={step < 0 ? 0 : undefined} aria-label="Workflow robot greeting" className="relative h-20 w-20 sm:h-28 sm:w-24">
    <motion.div animate={reduced ? {} : { y: step >= 0 && !rejected ? [0, -12, 0] : 0 }} transition={{ duration: 1.1 }} className="h-full w-full">
      {ready && createElement("model-viewer", { key: poseEpoch, loading: "lazy", src: modelAsset("/ai/ai-workflow-robot-emotions.glb"), alt: "Workflow AI companion", "animation-crossfade-duration": "150", exposure: "0.85", "camera-orbit": gaze.orbit, "interaction-prompt": "none", "shadow-intensity": "0", className: "workflow-model", style: { width: "100%", height: "100%", background: "transparent", pointerEvents: "none" } })}
    </motion.div>
    {greet && step < 0 && <span className="absolute -top-2 right-0 rounded-full bg-[#5144c9] px-2 py-1 text-xs text-white">Hi!</span>}
    {emotion === "Celebrate" && !reduced && <motion.span key={step} initial={{ opacity: 0, y: 8, scale: .6 }} animate={{ opacity: [0, 1, 1, 0], y: [8, -12, -24, -35], scale: [.6, 1, 1, .8] }} transition={{ duration: 1.8 }} className="pointer-events-none absolute -top-3 right-0 text-lg">🎉 ✨</motion.span>}
    {rejected && <span className="absolute -top-3 right-0 rounded-full bg-slate-800 px-2 py-1 text-xs text-amber-200">Oops!</span>}
    <style>{".workflow-model::part(default-progress-bar){display:none!important}"}</style>
  </div>;
}
function NodeIcon({name}:{name:string}){const paths:Record<string,string>={mail:"M3 5h18v14H3z M3 6l9 7 9-7",brain:"M12 3v18 M8 4a4 4 0 0 0-4 5 4 4 0 0 0 0 7 4 4 0 0 0 8 1 M16 4a4 4 0 0 1 4 5 4 4 0 0 1 0 7 4 4 0 0 1-8 1",database:"M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0",shield:"M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6",calendar:"M3 5h18v16H3z M7 3v5 M17 3v5 M3 10h18 M8 15h3",check:"M4 12l5 5L20 6"};return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>}

const STEP_MS = 3000;
const REPLAY_MS = 3500;
const stageDetails = [
  "Capture an incoming request and pass its context to the AI agent.",
  "Interpret the customer's intent and select a proposed action.",
  "Retrieve relevant business information to ground the proposed action.",
  "A person must explicitly approve the action before any simulated record is created.",
  "Connect the approved request to example CRM and calendar tools.",
  "Prepare a confirmation and report the outcome of the simulation.",
];

function Connection({ index, step, rejected, running }: { index: number; step: number; rejected: boolean; running: boolean }) {
  const passed = step > index;
  const active = step === index + 1 && !rejected && running;
  return (
    <span aria-hidden="true" className={`wp-workflow-wire wp-workflow-wire-${index} ${passed ? "wp-workflow-wire-done" : ""}`}>
      {active && <span className="wp-workflow-packet" />}
    </span>
  );
}

export default function AIWorkflow() {
  const [step, setStep] = useState(-1);
  const [scenario, setScenario] = useState(0);
  const [rejected, setRejected] = useState(false);
  const [autoReplay, setAutoReplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: "some" });
  const reduced = useReducedMotion();
  const sample = scenarios[scenario];
  const approval = step === 3 && !rejected;
  const complete = step === 5 && !rejected;
  const running = step >= 0 && step < 5 && !approval && !rejected;
  const replayEnabled = autoReplay && !reduced;
  const motionEnabled = !reduced && visible && pageVisible && !paused;
  const status = rejected ? "Declined" : complete ? "Complete" : approval ? "Approval needed" : running ? paused ? "Paused" : "Running" : "Ready";
  const inspected = selected ?? Math.max(step, 0);
  const logs = [sample.request, "Intent identified; proposed task planned.", sample.knowledge, "Awaiting your approval: " + sample.action, "Simulated CRM and calendar actions executed.", sample.result];

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!visible || !pageVisible || paused || approval || rejected) return;
    if (running) {
      const timer = window.setTimeout(() => {
        if (!document.hidden) setStep(current => Math.min(current + 1, 5));
      }, STEP_MS);
      return () => window.clearTimeout(timer);
    }
    if (replayEnabled && (step < 0 || complete)) {
      const timer = window.setTimeout(() => {
        if (document.hidden) return;
        setSelected(null);
        setStep(0);
      }, step < 0 ? 1800 : REPLAY_MS);
      return () => window.clearTimeout(timer);
    }
  }, [approval, complete, pageVisible, paused, rejected, replayEnabled, running, step, visible, scenario]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [step, rejected]);

  function reset() {
    setStep(-1);
    setRejected(false);
    setPaused(false);
    setSelected(null);
    setAutoReplay(false);
  }

  function start() {
    setRejected(false);
    setPaused(false);
    setSelected(null);
    setStep(0);
  }

  function approve() {
    setSelected(null);
    setPaused(false);
    setStep(4);
  }

  const control = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-wp-line bg-wp-surface/80 px-4 py-2 text-sm font-bold text-wp-ink shadow-sm transition-colors hover:bg-wp-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";
  const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5144c9] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_18px_#5144c935] transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600";

  return (
    <div ref={root} className="relative isolate overflow-hidden rounded-[28px] border border-wp-line/90 bg-gradient-to-br from-wp-surface via-wp-raised to-wp-raised p-4 text-wp-ink shadow-[0_24px_60px_-38px_#473c7f] sm:p-7 lg:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 -z-10 h-96 w-96 rounded-full border-[60px] border-wp-line/30 blur-[2px]" />
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="min-w-0 flex-1 basis-full sm:basis-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-wp-line/90 bg-wp-surface/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-wp-accent">
            <span className={`h-2 w-2 rounded-full bg-indigo-600 ${motionEnabled ? "wp-workflow-blink" : ""}`} /> AI automation playground
          </span>
          <h3 className="mt-3 text-2xl font-black leading-tight tracking-[-.035em] sm:text-3xl lg:text-4xl">See an AI workflow <span className="text-wp-accent">in action.</span></h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-wp-muted">Explore a simulated business enquiry, from the first message to a human-approved action. No real messages, bookings or data changes are made.</p>
        </div>
        <div className="relative flex shrink-0 items-center justify-center rounded-[24px] border border-wp-line/90 bg-wp-surface/45 px-1 shadow-sm sm:px-5">
          <WorkflowRobot step={step} rejected={rejected} />
          <div className="pr-2"><p className="text-[10px] font-bold uppercase tracking-widest text-wp-accent">AI companion</p><p className="mt-1 text-xs font-semibold text-wp-muted">{status}</p></div>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-wrap gap-1.5 rounded-2xl border border-wp-line/90 bg-wp-surface/45 p-1.5" role="group" aria-label="Demo scenario">
          {scenarios.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={scenario === i} onClick={() => { if (i !== scenario) { setScenario(i); setStep(-1); setRejected(false); setPaused(false); setSelected(null); } }} className={`min-h-11 flex-1 rounded-xl px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:flex-none ${scenario === i ? "bg-[#5144c9] text-white shadow-md" : "text-wp-muted hover:bg-wp-surface"}`}>
              {item.name}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-600/20 bg-wp-surface/65 px-3 py-2 text-xs font-semibold text-emerald-300 lg:self-auto"><span className="h-2 w-2 rounded-full bg-emerald-600" /> Sandbox mode</span>
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(260px,0.42fr)]">
        <div className="min-w-0 rounded-[24px] border border-wp-line/90 bg-wp-surface/55 p-3 shadow-[inset_0_1px_0_white] backdrop-blur-xl sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><h4 className="text-sm font-bold">Workflow map</h4><p className="mt-0.5 text-xs text-wp-muted">Select any stage to inspect it.</p></div>
            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${rejected ? "bg-amber-950 text-amber-200" : complete ? "bg-emerald-950 text-emerald-300" : approval ? "bg-amber-950 text-amber-200" : "bg-wp-raised text-wp-accent"}`} role="status"><span className={`h-2 w-2 rounded-full ${rejected || approval ? "bg-amber-600" : complete ? "bg-emerald-600" : "bg-indigo-600"} ${motionEnabled && running ? "wp-workflow-blink" : ""}`} />{status}</span>
          </div>
          <div className="relative mt-4 rounded-2xl border border-wp-line/70 bg-wp-raised/80 p-3 sm:p-5" style={{ backgroundImage: "radial-gradient(#998fcb55 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
            <div className="grid grid-cols-1 gap-x-7 gap-y-9 md:grid-cols-3">
              {stages.map(([title, desc, icon], i) => {
                const done = step > i || (complete && i === 5);
                const active = step === i && !complete && !rejected;
                const declined = rejected && i === 3;
                const current = inspected === i;
                return (
                  <div key={title} className={`relative min-w-0 ${i === 3 ? "md:col-start-3 md:row-start-2" : i === 4 ? "md:col-start-2 md:row-start-2" : i === 5 ? "md:col-start-1 md:row-start-2" : ""}`}>
                    <button type="button" aria-pressed={current} onClick={() => setSelected(i)} aria-label={`${title}: ${declined ? "Declined" : done ? "Complete" : active ? "Active" : "Pending"}. Inspect stage`} className={`relative z-10 flex h-full min-h-[105px] w-full items-center gap-3 rounded-2xl border p-3 text-left transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:min-h-[142px] md:flex-col md:items-start md:gap-2 ${active ? "border-[#5144c9] bg-wp-surface shadow-[0_0_0_3px_#5144c920,0_8px_22px_#5144c925]" : declined ? "border-amber-400 bg-amber-950" : done ? "border-wp-line bg-wp-surface" : "border-wp-line bg-wp-surface/75 hover:bg-wp-surface"} ${current && !active ? "ring-2 ring-inset ring-indigo-500/40" : ""}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active ? "bg-[#5144c9] text-white shadow-[0_4px_12px_#5144c940]" : done ? "bg-wp-raised text-wp-accent" : declined ? "bg-amber-950 text-amber-200" : "bg-wp-raised text-wp-accent"}`}><NodeIcon name={icon} /></span>
                      <span className="min-w-0 flex-1 md:flex-none"><span className="block text-sm font-bold leading-snug">{title}</span><span className="mt-1 block text-xs leading-snug text-wp-muted">{desc}</span></span>
                      <span className={`ml-auto shrink-0 text-[11px] font-bold md:absolute md:right-3 md:top-3 ${done ? "text-emerald-300" : active ? "text-wp-accent" : declined ? "text-amber-200" : "text-wp-muted"}`}>
                        {done ? <motion.span initial={reduced ? false : { scale: .45, opacity: .4 }} animate={{ scale: 1, opacity: 1 }}>✓</motion.span> : active ? <span className={`block h-2 w-2 rounded-full bg-indigo-600 ${motionEnabled ? "wp-workflow-blink" : ""}`} /> : declined ? "×" : String(i + 1).padStart(2, "0")}
                      </span>
                    </button>
                    {i < 5 && <Connection index={i} step={step} rejected={rejected} running={motionEnabled} />}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3"><span className="shrink-0 text-xs font-bold text-wp-muted">{Math.max(step + 1, 0)} / 6 stages</span><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-wp-raised" role="progressbar" aria-label="Workflow stages reached" aria-valuemin={0} aria-valuemax={6} aria-valuenow={Math.max(step + 1, 0)}><motion.div initial={false} animate={{ width: `${Math.max(step + 1, 0) / 6 * 100}%` }} transition={{ duration: reduced ? 0 : .4 }} className="h-full rounded-full bg-gradient-to-r from-[#5144c9] to-wp-raised" /></div></div>
          <div className="mt-4 rounded-xl border border-wp-line bg-wp-surface/75 p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-wp-accent">Stage {String(inspected + 1).padStart(2, "0")} · {stages[inspected][0]}</p><p className="mt-1 text-sm leading-relaxed text-wp-muted">{stageDetails[inspected]}</p></div>
        </div>

        <div className="flex min-w-0 flex-col rounded-[24px] bg-wp-page p-4 text-white shadow-[0_12px_30px_-20px_#1f1747] sm:p-5">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4"><div><h4 className="text-sm font-bold">Execution log</h4><p className="mt-1 text-xs text-slate-400">Simulated activity</p></div><span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-indigo-200">{String(Math.max(step + 1, 0)).padStart(2, "0")} / 06</span></div>
          <div ref={logRef} role="log" aria-label="Simulated execution events" aria-live="polite" className="mt-4 min-h-[180px] max-h-[340px] flex-1 space-y-3 overflow-y-auto pr-1">
            {step < 0 ? <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-400" /><p className="text-xs leading-relaxed text-slate-300">Ready to receive an enquiry. Run the demo to see each action appear here.</p></div> : logs.slice(0, step + 1).map((log, i) => (
              <motion.div key={`${scenario}-${i}`} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }} className="flex gap-2.5">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${i === 3 && (approval || rejected) ? "bg-amber-400" : i === step && !complete ? "bg-indigo-400" : "bg-emerald-400"}`} />
                <div className="min-w-0"><p className="text-[11px] font-semibold text-indigo-200">{stages[i][0]} <span className="font-normal text-slate-400">· {String(i + 1).padStart(2, "0")}</span></p><p className="mt-1 break-words text-xs leading-relaxed text-slate-300">{i === 3 && step > 3 ? "Approved by you: " + sample.action : i === 3 && rejected ? "Action declined. No simulated records created." : log}</p></div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3"><div className="flex items-center gap-2 text-xs font-semibold text-slate-200"><span className={`h-2 w-2 rounded-full ${approval || rejected ? "bg-amber-400" : complete ? "bg-emerald-400" : "bg-indigo-400"}`} />{approval ? "Human approval required" : rejected ? "Stopped safely" : complete ? "Simulation complete" : paused ? "Simulation paused" : "Human-in-the-loop"}</div><p className="mt-1.5 text-xs leading-relaxed text-slate-400">{approval ? "Choose approve or decline to continue." : rejected ? "No real or simulated action was executed after the approval gate." : complete ? replayEnabled ? "Replaying shortly. Each run requires your approval." : "Replay whenever you are ready." : "Important actions require your explicit approval."}</p></div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-[20px] border border-wp-line/90 bg-wp-surface/55 p-3">
        {approval ? <><button type="button" onClick={approve} className={primary}>✓ Approve simulated action</button><button type="button" onClick={() => { setRejected(true); setSelected(null); }} className={control + " !text-amber-200"}>Decline</button></> : running ? <button type="button" onClick={() => setPaused(value => !value)} className={primary}>{paused ? "▶ Resume demo" : "Ⅱ Pause demo"}</button> : <button type="button" onClick={start} className={primary}>▶ {complete || rejected ? "Replay demo" : "Run demo"}</button>}
        <button type="button" onClick={reset} className={control}>↺ Reset</button>
        <button type="button" role="switch" aria-checked={replayEnabled} disabled={!!reduced} onClick={() => setAutoReplay(value => !value)} className={control + " ml-auto disabled:opacity-60"}><span className={`relative h-5 w-9 rounded-full transition-colors ${replayEnabled ? "bg-[#5144c9]" : "bg-wp-line"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-wp-surface shadow-sm transition-transform ${replayEnabled ? "left-0.5 translate-x-4" : "left-0.5"}`} /></span>Auto replay</button>
      </div>
      <div className="mt-6 border-t border-wp-line/90 pt-4"><p className="mb-3 text-xs font-bold uppercase tracking-wider text-wp-muted">Example technologies · selected per project</p><div className="overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)" }}><div className="wp-workflow-stack flex w-max gap-3" style={{ animationPlayState: motionEnabled ? "running" : "paused" }}>{[0, 1].map(n => <div key={n} aria-hidden={n > 0} className="flex shrink-0 gap-3">{stack.map(t => <span key={t} className="whitespace-nowrap rounded-full border border-wp-line bg-wp-surface/65 px-4 py-2 text-xs font-bold text-wp-muted">{t}</span>)}</div>)}</div></div></div>
      <style>{`
        .wp-workflow-wire{position:absolute;pointer-events:none;left:50%;top:100%;height:36px;width:2px;background:#b1a9db;transform:translateX(-50%);border-radius:8px;z-index:1;transition:background .3s}
        .wp-workflow-wire-done{background:linear-gradient(#5144c9,#8d7af5)}
        .wp-workflow-packet{position:absolute;left:50%;top:0;width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:0 0 3px 2px #5144c9,0 0 12px 3px #7760f3;animation:wpWorkflowDown 1.3s ease-in-out infinite}
        .wp-workflow-blink{animation:wpWorkflowBlink 2.2s ease-in-out infinite}
        .wp-workflow-stack{animation:wpWorkflowStack 27s linear infinite}
        @keyframes wpWorkflowBlink{0%,100%{opacity:1}50%{opacity:.38}}
        @keyframes wpWorkflowDown{0%{transform:translate(-50%,0);opacity:0}15%,85%{opacity:1}100%{transform:translate(-50%,29px);opacity:0}}
        @keyframes wpWorkflowRight{0%{transform:translate(0,-50%);opacity:0}15%,85%{opacity:1}100%{transform:translate(21px,-50%);opacity:0}}
        @keyframes wpWorkflowLeft{0%{transform:translate(21px,-50%);opacity:0}15%,85%{opacity:1}100%{transform:translate(0,-50%);opacity:0}}
        @keyframes wpWorkflowStack{to{transform:translateX(calc(-50% - 6px))}}
        @media(min-width:768px){
          .wp-workflow-wire-0,.wp-workflow-wire-1,.wp-workflow-wire-3,.wp-workflow-wire-4{top:50%;height:2px;width:28px;transform:translateY(-50%)}
          .wp-workflow-wire-0,.wp-workflow-wire-1{left:100%}
          .wp-workflow-wire-3,.wp-workflow-wire-4{left:auto;right:100%}
          .wp-workflow-wire-0 .wp-workflow-packet,.wp-workflow-wire-1 .wp-workflow-packet,.wp-workflow-wire-3 .wp-workflow-packet,.wp-workflow-wire-4 .wp-workflow-packet{top:50%;left:0;animation-name:wpWorkflowRight}
          .wp-workflow-wire-3 .wp-workflow-packet,.wp-workflow-wire-4 .wp-workflow-packet{animation-name:wpWorkflowLeft}
          .wp-workflow-wire-done:not(.wp-workflow-wire-2){background:linear-gradient(90deg,#5144c9,#8d7af5)}
        }
        @media(prefers-reduced-motion:reduce){.wp-workflow-blink,.wp-workflow-packet,.wp-workflow-stack{animation:none!important}.wp-workflow-stack{width:100%;flex-wrap:wrap}.wp-workflow-stack>div{flex-wrap:wrap;flex-shrink:1}.wp-workflow-stack>div[aria-hidden=true]{display:none}}
      `}</style>
    </div>
  );
}
