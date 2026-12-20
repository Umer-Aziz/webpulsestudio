"use client";
import { useInView } from "framer-motion";

import { modelAsset } from "../lib/modelAsset";
import {createElement,useEffect,useState,useRef} from "react";

import {motion,useReducedMotion} from "framer-motion";
async function waveAsset(signal:AbortSignal){
 const res=await fetch(modelAsset("/webpulse-loader-optimized.glb"),{signal});if(!res.ok)throw Error("Loader asset unavailable");
 const raw=await res.arrayBuffer(),d=new DataView(raw),n=d.getUint32(12,true);
 const j=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,20,n)));
 const bin=new Uint8Array(raw,28+n,d.getUint32(20+n,true));
 const p=j.meshes[0].primitives[0],a=j.accessors[p.attributes.POSITION],v=j.bufferViews[a.bufferView];
 if(a.count!==6011||a.componentType!==5126||v.byteStride&&v.byteStride!==12)throw Error("Unexpected loader geometry");
 const data=new DataView(bin.buffer,bin.byteOffset,bin.byteLength),start=(v.byteOffset||0)+(a.byteOffset||0);
 const chunks:Uint8Array[]=[bin];let offset=bin.length;
 function add(values:Float32Array,type:string,min?:number[],max?:number[]){
 const pad=(4-offset%4)%4;if(pad){chunks.push(new Uint8Array(pad));offset+=pad}
 const bytes=new Uint8Array(values.buffer);const view=j.bufferViews.push({buffer:0,byteOffset:offset,byteLength:bytes.length})-1;chunks.push(bytes);offset+=bytes.length;
 return j.accessors.push({bufferView:view,componentType:5126,count:values.length/(type==="VEC3"?3:1),type,...(min?{min,max}:{})})-1;
 }
 // Verified disconnected raised arm occupies vertices 5416 through 6010.
 const targets=[-.22,.22].map(angle=>{const delta=new Float32Array(a.count*3),cs=Math.cos(angle),sn=Math.sin(angle);for(let i=5416;i<6011;i++){const x=data.getFloat32(start+i*12,true)+.116,y=data.getFloat32(start+i*12+4,true)+.063;delta[i*3]=cs*x-sn*y-x;delta[i*3+1]=sn*x+cs*y-y;}const min=[0,1,2].map(k=>{let v=0;for(let i=k;i<delta.length;i+=3)v=Math.min(v,delta[i]);return v});const max=[0,1,2].map(k=>{let v=0;for(let i=k;i<delta.length;i+=3)v=Math.max(v,delta[i]);return v});return {POSITION:add(delta,"VEC3",min,max)}});
 p.targets=targets;j.meshes[0].weights=[0,0];
 const input=add(new Float32Array([0,.55,1.1,1.65,2.2]),"SCALAR",[0],[2.2]);
 const output=add(new Float32Array([0,0,1,0,0,0,0,1,0,0]),"SCALAR");
 j.animations=[{name:"LoaderWave",samplers:[{input,output,interpolation:"LINEAR"}],channels:[{sampler:0,target:{node:1,path:"weights"}}]}];j.buffers[0].byteLength=offset;
 let json=JSON.stringify(j);while(new TextEncoder().encode(json).length%4)json+=" ";const enc=new TextEncoder().encode(json),header=new Uint8Array(20),h=new DataView(header.buffer);[0x46546c67,2,28+enc.length+offset,enc.length,0x4e4f534a].forEach((v,i)=>h.setUint32(i*4,v,true));const bh=new Uint8Array(8),b=new DataView(bh.buffer);b.setUint32(0,offset,true);b.setUint32(4,0x004e4942,true);
 return URL.createObjectURL(new Blob([header,enc,bh,...chunks.map(x=>new Uint8Array(x))],{type:"model/gltf-binary"}));
}
export default function HeroLoader({viewer,onDone}:{viewer:boolean;onDone:()=>void}){
 const [rendered,setRendered]=useState(false);
 const [src,setSrc]=useState("");
 const container=useRef<HTMLDivElement>(null);
 const visible=useInView(container);
 const reduced=useReducedMotion();
 const modelRef=useRef<HTMLElement|null>(null);
 // Keep the lightweight wave visible until the viewer presents its first frame.
 useEffect(()=>{
   const model=modelRef.current as (HTMLElement & {loaded?:boolean;currentTime?:number})|null;
   if(!model)return;
   let frame=0;
   const check=()=>{
     if(reduced || !src.startsWith("blob:") || (model.currentTime??0)>0) setRendered(true);
     else frame=requestAnimationFrame(check);
   };
   const start=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(check)};
   model.addEventListener("load",start);
   model.addEventListener("poster-dismissed",start);
   if(model.loaded)start();
   return ()=>{cancelAnimationFrame(frame);model.removeEventListener("load",start);model.removeEventListener("poster-dismissed",start)};
 },[viewer,src,reduced]);
 useEffect(()=>{let active=true;const controller=new AbortController();let url="";waveAsset(controller.signal).then(v=>{if(!active){URL.revokeObjectURL(v);return}url=v;setSrc(v)}).catch(()=>{if(active)setSrc(modelAsset("/webpulse-loader-optimized.glb"))});return()=>{active=false;controller.abort();if(url)URL.revokeObjectURL(url)}},[]);
 useEffect(()=>{
 if(!visible||!viewer||!src||reduced)return;
 const el=modelRef.current;if(!el)return;
 type Attr={count:number;array:ArrayLike<number>;getX:(i:number)=>number;getY:(i:number)=>number;getZ:(i:number)=>number;setXYZ:(i:number,x:number,y:number,z:number)=>void;needsUpdate:boolean};
 type Mesh={geometry?:{attributes:{position:Attr;normal?:Attr}}};
 type Scene={traverse:(fn:(o:Mesh)=>void)=>void;queueRender?:()=>void};
 let frame=0,cleanup=()=>{};
 const start=()=>{
 cleanup();
 const key=Object.getOwnPropertySymbols(el).find(s=>s.description==="scene");
 const scene=key?(el as unknown as Record<symbol,Scene>)[key]:undefined;
 if(!scene)return;
 let mesh:Mesh|undefined;scene.traverse(o=>{if(o.geometry?.attributes.position.count===6011)mesh=o});
 const pos=mesh?.geometry?.attributes.position,norm=mesh?.geometry?.attributes.normal;if(!pos)return;
 const head:number[]=[];const base:number[][]=[],normals:number[][]=[];
 for(let i=0;i<pos.count;i++){if(i<3445&&pos.getY(i)>-.075){head.push(i);base.push([pos.getX(i),pos.getY(i),pos.getZ(i)]);normals.push(norm?[norm.getX(i),norm.getY(i),norm.getZ(i)]:[0,0,0])}}
 let yaw=0,pitch=0,tx=0,ty=0;
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
 const move=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;tx=(e.clientX/window.innerWidth-.5)*.44;ty=(e.clientY/window.innerHeight-.5)*.28;schedule()};
 const reset=()=>{tx=0;ty=0;schedule()};
 const rotate=(x:number,y:number,z:number)=>{const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);const xx=cy*x+sy*z,zz=-sy*x+cy*z;return [xx,cp*y-sp*zz,sp*y+cp*zz]};
 // The waving animation is handled by model-viewer; only touch geometry on mouse movement.
 const tick=()=>{frame=0;const dy=tx-yaw,dp=ty-pitch,settled=Math.abs(dy)+Math.abs(dp)<.001;yaw=settled?tx:yaw+dy*.09;pitch=settled?ty:pitch+dp*.09;head.forEach((i,k)=>{const b=base[k],q=rotate(b[0]-.04,b[1]+.045,b[2]);pos.setXYZ(i,q[0]+.04,q[1]-.045,q[2]);if(norm){const n=rotate(...normals[k] as [number,number,number]);norm.setXYZ(i,n[0],n[1],n[2])}});pos.needsUpdate=true;if(norm)norm.needsUpdate=true;scene.queueRender?.();if(!settled)frame=requestAnimationFrame(tick)};
 window.addEventListener("pointermove",move,{passive:true});window.addEventListener("blur",reset);document.documentElement.addEventListener("pointerleave",reset);
 cleanup=()=>{cancelAnimationFrame(frame);window.removeEventListener("pointermove",move);window.removeEventListener("blur",reset);document.documentElement.removeEventListener("pointerleave",reset);head.forEach((i,k)=>{pos.setXYZ(i,base[k][0],base[k][1],base[k][2]);if(norm)norm.setXYZ(i,normals[k][0],normals[k][1],normals[k][2])});pos.needsUpdate=true;if(norm)norm.needsUpdate=true};
 };
 el.addEventListener("load",start);if((el as HTMLElement & {loaded?:boolean}).loaded)start();
 return()=>{el.removeEventListener("load",start);cleanup()};
 },[viewer,src,reduced,visible]);
 return <div ref={container} data-webpulse-loader="" role="status" aria-live="polite" style={{position:"absolute",inset:0,zIndex:5,display:"grid",placeItems:"center",color:"#081329"}}>
 <div style={{textAlign:"center",width:"min(96%,340px)"}}>
 <div style={{fontWeight:800,letterSpacing:".08em",color:"#1748a6"}}>WebPulse STUDIO</div>
 <motion.div animate={reduced?{y:0}:{y:[0,-6,0]}} transition={{duration:3,repeat:reduced||!visible?0:Infinity,ease:"easeInOut"}} style={{position:"relative",width:"min(270px,70vw,48svh)",height:"min(260px,66vw,45svh)",margin:"0 auto"}}>
 <svg aria-hidden="true" viewBox="0 0 270 260" style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:rendered?0:1,transition:reduced?"none":"opacity 140ms"}}>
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
     <motion.g initial={false} animate={{rotate:reduced||!visible?0:[-15,14,-15]}} transition={{duration:.68,repeat:reduced||!visible?0:Infinity,ease:"easeInOut"}} style={{transformOrigin:"92px 166px"}}>
       <ellipse cx="75" cy="148" rx="13" ry="27" transform="rotate(-39 75 148)"/>
     </motion.g>
     <g transform="rotate(8 135 92)">
       <path d="M74 93V44M196 93V44" stroke="#aab7c7" strokeWidth="3" strokeLinecap="round"/>
       <ellipse cx="76" cy="98" rx="10" ry="17"/><ellipse cx="194" cy="98" rx="10" ry="17"/>
       <rect x="78" y="38" width="114" height="109" rx="51"/>
       <rect x="85" y="68" width="100" height="69" rx="33" fill="url(#wave-mask)"/>
       <path d="M100 105q12-23 25 0m20 0q12-23 25 0" fill="none" stroke="#00e5f7" strokeWidth="7" strokeLinecap="round"/>
     </g>
   </g>
 </svg>
 {viewer&&src&&createElement("model-viewer",{ref:modelRef,src,alt:"Smiling WebPulse robot waving",autoplay:visible&&!reduced&&src.startsWith("blob:"),"animation-name":src.startsWith("blob:")?"LoaderWave":undefined,"camera-orbit":"0deg 90deg auto","interaction-prompt":"none","shadow-intensity":"0",style:{opacity:rendered?1:0,transition:reduced?"none":"opacity 140ms",width:"var(--scene-size,100%)",height:"var(--scene-size,100%)",transform:"scale(var(--scene-scale,1))",transformOrigin:"top left",pointerEvents:"none"}})}
 </motion.div>
 <div style={{fontSize:"clamp(15px,4vw,20px)",fontWeight:700}}>Preparing your experience...</div>
 <div style={{height:5,margin:"8px auto",width:"80%",borderRadius:20,background:"#c4d6f3",overflow:"hidden"}}><motion.div style={{height:"100%",width:"40%",background:"#0647ed",borderRadius:20}} animate={reduced?{x:0}:{x:["-100%","250%"]}} transition={{duration:1.4,repeat:reduced||!visible?0:Infinity,ease:"easeInOut"}}/></div>
 <div style={{fontSize:13,color:"#475569"}}>Good things are loading.</div>
 <button type="button" onClick={onDone} style={{marginTop:4,minHeight:44,paddingInline:16,fontSize:14,color:"#1748a6",textDecoration:"underline"}}>Skip intro</button>
 </div></div>;
}
