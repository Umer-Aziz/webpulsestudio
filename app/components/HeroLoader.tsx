"use client";

import { modelAsset } from "../lib/modelAsset";
import {createElement,useEffect,useState,useRef} from "react";
import {createPortal} from "react-dom";
import {motion,AnimatePresence,useReducedMotion} from "framer-motion";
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
export default function HeroLoader({ready}:{ready:boolean}){
 const [mounted,setMounted]=useState(false),[expired,setExpired]=useState(false),[minimumElapsed,setMinimumElapsed]=useState(false),[src,setSrc]=useState(""),[viewer,setViewer]=useState(false);
 const reduced=useReducedMotion();
 const modelRef=useRef<HTMLElement|null>(null);
 useEffect(()=>{setMounted(true);const minimum=setTimeout(()=>setMinimumElapsed(true),3000);const timer=setTimeout(()=>setExpired(true),10000);return()=>{clearTimeout(minimum);clearTimeout(timer)}},[]);
 useEffect(()=>{let active=true;const controller=new AbortController();let url="";customElements.whenDefined("model-viewer").then(()=>{if(active)setViewer(true)});waveAsset(controller.signal).then(v=>{if(!active){URL.revokeObjectURL(v);return}url=v;setSrc(v)}).catch(()=>{if(active)setSrc(modelAsset("/webpulse-loader-optimized.glb"))});return()=>{active=false;controller.abort();if(url)URL.revokeObjectURL(url)}},[]);
 const open=!expired&&(!minimumElapsed||!ready);
 useEffect(()=>{
 if(!open||!viewer||!src||reduced)return;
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
 },[open,viewer,src,reduced,mounted]);
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=old}},[open]);
 if(!mounted)return null;
 return createPortal(<AnimatePresence>{open&&<motion.div key="loader" role="status" aria-live="polite" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.3}} style={{position:"fixed",inset:0,zIndex:9999,display:"grid",placeItems:"center",background:"rgba(237,245,255,.88)",backdropFilter:"blur(18px)",color:"#081329"}}>
 <div style={{textAlign:"center",width:"min(90vw,340px)"}}>
 <div style={{fontWeight:800,letterSpacing:".08em",color:"#1748a6"}}>WebPulse STUDIO</div>
 <motion.div animate={reduced?{y:0}:{y:[0,-6,0]}} transition={{duration:3,repeat:reduced?0:Infinity,ease:"easeInOut"}} style={{width:"min(270px,70vw)",height:260,margin:"0 auto"}}>
 {viewer&&src&&createElement("model-viewer",{ref:modelRef,src,alt:"Smiling WebPulse robot waving",autoplay:!reduced&&src.startsWith("blob:"),"animation-name":src.startsWith("blob:")?"LoaderWave":undefined,"camera-orbit":"0deg 90deg auto","interaction-prompt":"none","shadow-intensity":"0",style:{width:"100%",height:"100%",pointerEvents:"none"}})}
 </motion.div>
 <div style={{fontSize:20,fontWeight:700}}>Preparing your experience...</div>
 <div style={{height:5,margin:"20px auto 12px",width:"80%",borderRadius:20,background:"#c4d6f3",overflow:"hidden"}}><motion.div style={{height:"100%",width:"40%",background:"#0647ed",borderRadius:20}} animate={reduced?{x:0}:{x:["-100%","250%"]}} transition={{duration:1.4,repeat:reduced?0:Infinity,ease:"easeInOut"}}/></div>
 <div style={{fontSize:13,color:"#475569"}}>Good things are loading.</div>
 <button type="button" disabled={!minimumElapsed} onClick={()=>setExpired(true)} style={{visibility:minimumElapsed?"visible":"hidden",marginTop:18,fontSize:12,color:"#1748a6",textDecoration:"underline"}}>Continue to website</button>
 </div></motion.div>}</AnimatePresence>,document.body);
}
