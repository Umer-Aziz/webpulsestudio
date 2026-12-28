"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function HeroLoader({ onDone }: { onDone: () => void }) {
 const reduced = useReducedMotion();
 return <div data-webpulse-loader="" role="status" aria-live="polite" style={{position:"absolute",inset:0,zIndex:5,display:"grid",placeItems:"center",color:"#081329"}}>
 <div style={{textAlign:"center",width:"min(96%,340px)"}}>
 <div style={{fontWeight:800,letterSpacing:".08em",color:"#1748a6"}}>WebPulse STUDIO</div>
 <motion.div animate={reduced?{y:0}:{y:[0,-6,0]}} transition={{duration:3,repeat:reduced?0:Infinity,ease:"easeInOut"}} style={{position:"relative",width:"min(270px,70vw,48svh)",height:"min(260px,66vw,45svh)",margin:"0 auto"}}>
 <style>{`
   @media (prefers-reduced-motion: no-preference) {
     @keyframes introArmWave {
       0%, 100% { transform: rotate(-15deg); }
       50% { transform: rotate(14deg); }
     }
     .intro-wave-arm { animation: introArmWave .68s ease-in-out infinite; }
   }
 `}</style>
 <svg aria-hidden="true" viewBox="0 0 270 260" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <defs>
     <radialGradient id="wave-shell" cx=".38" cy=".23" r=".78">
       <stop stopColor="white"/><stop offset=".55" stopColor="#e8edf3"/><stop offset=".84" stopColor="#acb8c7"/><stop offset="1" stopColor="#677384"/>
     </radialGradient>
     <linearGradient id="wave-mask" x2=".25" y2="1"><stop stopColor="#203449"/><stop offset=".5" stopColor="#050e17"/><stop offset="1" stopColor="#0c2232"/></linearGradient>
   </defs>
   <g fill="url(#wave-shell)">
     <path d="M108 158 Q135 141 162 158 C178 174 159 227 135 227 S94 175 108 158"/>
     <ellipse cx="135" cy="220" rx="13" ry="5" fill="#27394a"/>
     <ellipse cx="182" cy="179" rx="10" ry="26" transform="rotate(-29 182 179)"/>
     <g className="intro-wave-arm" style={{transformOrigin:"92px 166px"}}>
       <ellipse cx="75" cy="148" rx="13" ry="27" transform="rotate(-39 75 148)"/>
     </g>
     <g transform="rotate(8 135 92)">
       <path d="M74 93V44M196 93V44" stroke="#aab7c7" strokeWidth="3" strokeLinecap="round"/>
       <ellipse cx="76" cy="98" rx="10" ry="17"/><ellipse cx="194" cy="98" rx="10" ry="17"/>
       <rect x="78" y="38" width="114" height="109" rx="51"/>
       <rect x="85" y="68" width="100" height="69" rx="33" fill="url(#wave-mask)"/>
       <path d="M100 105q12-23 25 0m20 0q12-23 25 0" fill="none" stroke="#00e5f7" strokeWidth="7" strokeLinecap="round"/>
     </g>
   </g>
 </svg>
 </motion.div>
 <div style={{fontSize:"clamp(15px,4vw,20px)",fontWeight:700}}>Preparing your experience...</div>
 <div style={{height:5,margin:"8px auto",width:"80%",borderRadius:20,background:"#c4d6f3",overflow:"hidden"}}><motion.div style={{height:"100%",width:"40%",background:"#0647ed",borderRadius:20}} animate={reduced?{x:0}:{x:["-100%","250%"]}} transition={{duration:1.4,repeat:reduced?0:Infinity,ease:"easeInOut"}}/></div>
 <div style={{fontSize:13,color:"#475569"}}>Good things are loading.</div>
 <button type="button" onClick={onDone} style={{marginTop:4,minHeight:44,paddingInline:16,fontSize:14,color:"#1748a6",textDecoration:"underline"}}>Skip intro</button>
 </div></div>;
}
