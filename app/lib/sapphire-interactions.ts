// Global paint-only cursor effects. No event cancellation or synthetic clicks.
const nativeSelector = [
  "input", "textarea", "select", "option", "[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']", "[role='slider']", "[role='combobox']", "[aria-disabled='true']", "button:disabled",
  "iframe", "canvas", "video[controls]", "dialog[open]", "[data-wp-native-cursor]", "[draggable='true']",
].join(",");
const ctaSelector = [
  "[data-wp-magnetic]", ".wp-footer-action",
  "[class~='bg-wp-action']", "[class~='bg-[#0647ed]']", "[class~='bg-[#1858dc]']",
  "[class~='bg-[#1d4ed8]']", "[class~='bg-blue-600']", "[class~='bg-blue-700']",
].map(selector => ":is(a,button)" + selector).join(",");
const glassSelector = [
  "[data-wp-spotlight]", ".glass-card", ".wp-aurora-glass", ".wp-section-frame",
  ":is(article,div,section,a,button)[class*='rounded'][class*='border'][class*='backdrop-blur']",
  ":is(article,div,section,a,button)[class*='rounded'][class*='border'][class*='bg-wp-surface']",
  ":is(article,div,section,a,button)[class*='rounded'][class*='border'][class*='bg-wp-raised']",
  ":is(article,div,section,a,button)[class*='rounded'][class*='border'][class*='from-wp-surface']",
].join(",");

export function magneticOffset(x: number, y: number, rect: Pick<DOMRect, "left"|"top"|"width"|"height">) {
  return {
    x: Math.max(-14, Math.min(14, (x - rect.left - rect.width / 2) * .27)),
    y: Math.max(-9, Math.min(9, (y - rect.top - rect.height / 2) * .32)),
  };
}

export function mountSapphireInteractions(layer: HTMLDivElement) {
  const ring = layer.querySelector<HTMLElement>(".wp-halo-ring");
  const dot = layer.querySelector<HTMLElement>(".wp-halo-dot");
  const spot = layer.querySelector<HTMLElement>(".wp-glass-spotlight");
  if (!ring || !dot || !spot) return () => {};
  const html = document.documentElement;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const contrast = matchMedia("(forced-colors: active)");
  let x=0, y=0, trailX=0, trailY=0, lastMotion=0, active=false, raf=0;
  let card: HTMLElement | null=null;
  let spotDirty=false;
  let magnet: HTMLElement | null=null, base: DOMRect | null=null;
  let mx=0, my=0, tx=0, ty=0;
  let targetElement: Element | null=null;
  const returning=new Map<HTMLElement,Animation>();
  let clipParents: HTMLElement[]=[];
  const enabled=()=>fine.matches && !reduced.matches && !contrast.matches;

  function clearMagnet(smooth=false) {
    if(magnet){
      const el=magnet;
      if(smooth && enabled() && el.isConnected && typeof el.animate==="function" && Math.abs(mx)+Math.abs(my)>.1){
        const animation=el.animate([{translate:mx+"px "+my+"px"},{translate:"0px 0px"}],{duration:220,easing:"cubic-bezier(.2,.75,.3,1)"});
        returning.set(el,animation);
        animation.finished.catch(()=>{}).finally(()=>{if(returning.get(el)===animation)returning.delete(el);});
      }
      magnet.style.removeProperty("--wp-magnet-x");
      magnet.style.removeProperty("--wp-magnet-y");
      magnet.removeAttribute("data-wp-magnet-active");
    }
    magnet=null; base=null; mx=0; my=0; tx=0; ty=0;
  }
  function clearSpot(){
    card=null; clipParents=[]; spotDirty=false; spot!.removeAttribute("data-visible");
  }
  function deactivate(){
    active=false;trailX=0;trailY=0;lastMotion=0;
    html.removeAttribute("data-wp-halo");
    layer.removeAttribute("data-active");
    ring!.removeAttribute("data-pressed");
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    clearMagnet();for(const a of returning.values())a.cancel();returning.clear();clearSpot();targetElement=null;
  }
  function schedule(){if(!raf && active)raf=requestAnimationFrame(frame);}
  function findCard(target: Element){
    let el: Element | null=target;
    while(el && el !== document.body){
      if(el instanceof HTMLElement && el.matches(glassSelector) && !el.closest("[data-wp-no-spotlight]")){
        const r=el.getBoundingClientRect();
        const style=getComputedStyle(el);
        if(r.width>=150 && r.height>=100 && style.position!=="absolute" && style.position!=="fixed" && style.pointerEvents!=="none")return el;
      }
      el=el.parentElement;
    }
    return null;
  }
  function updateSpot(){
    if(!card?.isConnected){clearSpot();return;}
    const r=card.getBoundingClientRect();
    if(r.width<=0||r.height<=0){clearSpot();return;}
    let left=Math.max(0,r.left),top=Math.max(0,r.top),right=Math.min(innerWidth,r.right),bottom=Math.min(innerHeight,r.bottom);
    for(const parent of clipParents){
      const p=parent.getBoundingClientRect();
      left=Math.max(left,p.left);top=Math.max(top,p.top);right=Math.min(right,p.right);bottom=Math.min(bottom,p.bottom);
    }
    if(right<=left||bottom<=top){spot!.removeAttribute("data-visible");return;}
    spot!.style.transform="translate3d("+r.left+"px,"+r.top+"px,0)";
    spot!.style.width=r.width+"px";spot!.style.height=r.height+"px";
    spot!.style.setProperty("--wp-spot-x",x-r.left+"px");
    spot!.style.setProperty("--wp-spot-y",y-r.top+"px");
    spot!.style.clipPath="inset("+Math.max(0,top-r.top)+"px "+Math.max(0,r.right-right)+"px "+Math.max(0,r.bottom-bottom)+"px "+Math.max(0,left-r.left)+"px)";
    spot!.setAttribute("data-visible","");
  }
  function updateTarget(target: Element){
    if(target===targetElement)return;
    targetElement=target;
    const nextCard=findCard(target);
    if(nextCard!==card){
      card=nextCard;clipParents=[];
      if(card){
        spot!.style.borderRadius=getComputedStyle(card).borderRadius;
        for(let p=card.parentElement;p && p!==document.body;p=p.parentElement){
          const style=getComputedStyle(p);
          if(/hidden|clip|auto|scroll/.test(style.overflowX+" "+style.overflowY))clipParents.push(p);
        }
      }else clearSpot();
    }
    const candidate=target.closest<HTMLElement>(ctaSelector);
    if(candidate && returning.has(candidate)){returning.get(candidate)?.cancel();returning.delete(candidate);}
    // The hero already has its own magnetic animation. Never stack movement.
    const nextMagnet=candidate && !candidate.closest(".pulse-actions,[data-wp-no-magnetic]") &&
      !candidate.matches(":disabled,[aria-disabled='true'],[aria-pressed],[role='tab']") &&
      (candidate===magnet || getComputedStyle(candidate).translate==="none") ? candidate : null;
    if(nextMagnet!==magnet){
      clearMagnet(true);
      if(nextMagnet){
        const r=nextMagnet.getBoundingClientRect();
        // Only primary calls-to-action, not small toggles or full-width cards.
        if(r.width>=76 && r.width<=450 && r.height>=28 && r.height<=84){
          magnet=nextMagnet;base=r;
          magnet.setAttribute("data-wp-magnet-active","");
        }
      }
    }
  }
  function placeRing(){
    ring!.style.transform="translate3d("+(x-trailX)+"px,"+(y-trailY)+"px,0) translate(-50%,-50%)";
  }
  function frame(now:number){
    raf=0;
    if(!active)return;
    // Retain a short directional trail during motion, then settle at rest.
    if(now-lastMotion>34){trailX*=.62;trailY*=.62;}
    if(Math.hypot(trailX,trailY)<.35){trailX=0;trailY=0;}
    placeRing();
    // Repaint the spotlight only when its pointer or scroll position changes.
    if(spotDirty){spotDirty=false;updateSpot();}
    if(magnet?.isConnected && base){
      ({x:tx,y:ty}=magneticOffset(x,y,base));
      mx+=(tx-mx)*.58;my+=(ty-my)*.58;
      if(Math.abs(tx-mx)+Math.abs(ty-my)<.2){mx=tx;my=ty;}
      magnet.style.setProperty("--wp-magnet-x",mx+"px");
      magnet.style.setProperty("--wp-magnet-y",my+"px");
    }else if(magnet)clearMagnet();
    if(Math.hypot(trailX,trailY)>.35 || Math.abs(tx-mx)+Math.abs(ty-my)>.2)schedule();
  }
  function move(event: PointerEvent){
    if(!enabled() || event.pointerType!=="mouse" || !(event.target instanceof Element) ||
      event.target.closest(nativeSelector)){deactivate();return;}
    const now=performance.now();
    const dx=event.clientX-x,dy=event.clientY-y;
    if(active && (dx||dy)){
      const dt=Math.max(4,Math.min(32,now-lastMotion));
      const vx=dx*30/dt,vy=dy*30/dt;
      const length=Math.hypot(vx,vy);
      const cap=Math.min(1,16/length);
      trailX=vx*cap;trailY=vy*cap;
      lastMotion=now;
    }
    x=event.clientX;y=event.clientY;
    if(!active){
      active=true;trailX=0;trailY=0;lastMotion=now;
      layer.setAttribute("data-active","");
      html.setAttribute("data-wp-halo","on");
    }
    dot!.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%)";
    // Dot stays at the true click position; the halo trails by at most 16px.
    placeRing();
    updateTarget(event.target);
    spotDirty=true;
    schedule();
  }
  function onDown(event:PointerEvent){if(event.pointerType!=="mouse"){deactivate();return;}if(active)ring!.setAttribute("data-pressed","");}
  function onUp(){ring!.removeAttribute("data-pressed");}
  function onScroll(){
    // Scrolling changes hit testing, even if the mouse hasn't moved.
    if(!active)return;
    clearMagnet();clearSpot();targetElement=null;
    const target=document.elementFromPoint(x,y);
    if(!target || target.closest(nativeSelector))deactivate();
    else {updateTarget(target);spotDirty=true;schedule();}
  }
  function onKey(event:KeyboardEvent){if(event.key==="Tab"||event.key==="Escape")deactivate();}
  function onFocus(event:FocusEvent){if(event.target instanceof Element && event.target.closest(nativeSelector))deactivate();}
  function onLeave(event:PointerEvent){if(!event.relatedTarget)deactivate();}
  function onOver(event:PointerEvent){if(event.target instanceof Element && event.target.closest(nativeSelector))deactivate();}
  const options={passive:true} as const;
  document.addEventListener("pointermove",move,options);
  document.addEventListener("pointerdown",onDown,options);
  document.addEventListener("pointerup",onUp,options);
  document.addEventListener("pointercancel",deactivate,options);
  document.addEventListener("pointerout",onLeave,options);
  document.addEventListener("pointerover",onOver,options);
  document.addEventListener("focusin",onFocus);
  document.addEventListener("keydown",onKey);
  document.addEventListener("visibilitychange",deactivate);
  window.addEventListener("scroll",onScroll,{capture:true,passive:true});
  window.addEventListener("resize",deactivate,options);
  window.addEventListener("blur",deactivate);
  fine.addEventListener("change",deactivate); reduced.addEventListener("change",deactivate); contrast.addEventListener("change",deactivate);
  return ()=>{
    deactivate();
    document.removeEventListener("pointermove",move);
    document.removeEventListener("pointerdown",onDown);
    document.removeEventListener("pointerup",onUp);
    document.removeEventListener("pointercancel",deactivate);
    document.removeEventListener("pointerout",onLeave);
    document.removeEventListener("pointerover",onOver);
    document.removeEventListener("focusin",onFocus);
    document.removeEventListener("keydown",onKey);
    document.removeEventListener("visibilitychange",deactivate);
    window.removeEventListener("scroll",onScroll,true);
    window.removeEventListener("resize",deactivate);
    window.removeEventListener("blur",deactivate);
    fine.removeEventListener("change",deactivate); reduced.removeEventListener("change",deactivate); contrast.removeEventListener("change",deactivate);
  };
}
