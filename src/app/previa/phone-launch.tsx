'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate } from 'motion';
import { ArrowLeft } from 'lucide-react';
import { flushSync } from 'react-dom';
import { phoneCases,findPhoneCase,type PhoneCaseId } from './phone-cases';
import { asset } from './asset';
import { Photo } from './gallery';

type Phase = 'home' | 'opening' | 'project' | 'closing';

function frame(rect: DOMRect, radius: number) {
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height, borderRadius: radius };
}

export default function PhoneLaunch({en,section,busy,restoreScene}: {
  en:number; section:RefObject<HTMLElement|null>; busy:RefObject<boolean>; restoreScene:()=>void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const island = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const closeAction = useRef<() => void>(()=>{});
  const audio = useRef<HTMLAudioElement>(null);
  const [selected,setSelected] = useState<PhoneCaseId>('flipp');
  const study = phoneCases[selected];
  const CaseView = 'View' in study ? study.View : null;
  const [phase,setPhase] = useState<Phase>('home');
  useEffect(()=>{
    const modal = dialog.current!;
    const panel = surface.current!;
    const cutout = island.current!;
    const layer = plane.current!;
    const identity = new DOMMatrix().toFloat64Array();
    let projection:Float64Array|null = null;
    const player = audio.current!;
    let musicTimer:ReturnType<typeof setTimeout>|undefined;
    let musicFade:ReturnType<typeof animate>|undefined;
    function cancelMusic() {clearTimeout(musicTimer);musicFade?.stop();}
    const manualMusic=()=>clearTimeout(musicTimer);
    player.addEventListener('play',manualMusic);
    let current:PhoneCaseId = 'flipp';
    let status:Phase = 'home';
    let ownedEntry = false;
    let originScroll:number|null = null;
    let generation = 0;
    let backPending = false;
    let animation:ReturnType<typeof animate>|undefined;
    let oldOverflow = '';
    let oldScrollBehavior = '';
    // Restoration belongs to each history entry. A forward navigation can
    // revisit an app entry we marked manual; keep the original policy.
    const oldRestoration=history.scrollRestoration;
    let viewportLocked = false;
    function lockViewport() {
      if(viewportLocked)return;
      viewportLocked=true;
      oldOverflow=document.documentElement.style.overflow;
      oldScrollBehavior=document.documentElement.style.scrollBehavior;
      // Set this on the source history entry too, before pushState. Native
      // fragment restoration must not move the phone underneath the return.
      history.scrollRestoration='manual';
      document.documentElement.style.scrollBehavior='auto';
      document.documentElement.style.overflow='hidden';
    }
    function unlockViewport() {
      if(!viewportLocked)return;
      document.documentElement.style.overflow=oldOverflow;
      document.documentElement.style.scrollBehavior=oldScrollBehavior;
      history.scrollRestoration=oldRestoration;
      viewportLocked=false;
    }
    function restoreHomeScroll() {
      const stage=section.current;
      if(!stage)return;
      const top=originScroll ?? window.scrollY+stage.getBoundingClientRect().top+Math.max(0,stage.offsetHeight-innerHeight);
      window.scrollTo({top,behavior:'instant'});
      restoreScene();
    }
    function set(next:Phase) {status=next;busy.current=next!=='home';setPhase(next);}
    function stop() {generation++;animation?.stop();}
    function homeButton() {
      return section.current?.querySelector<HTMLElement>(`[data-phone-app=${current}]`);
    }
    function geometry() {
      const button = homeButton();
      const home = button?.closest<HTMLElement>('.phone-home');
      const icon = button?.querySelector<HTMLElement>('.app-face');
      const island = home?.querySelector<HTMLElement>('.phone-island');
      if(!home || !icon || !island || getComputedStyle(home).visibility==='hidden')return null;
      const screen = home.getBoundingClientRect();
      if(screen.bottom<=0 || screen.top>=innerHeight)return null;
      const projected = home.closest<HTMLElement>('.phone-projected');
      projection=null;
      if(!projected) {
        const sensor=island.getBoundingClientRect();
        applyFrame(cutout,frame(sensor,sensor.height/2));
        const app=icon.getBoundingClientRect();
        return {screen:frame(screen,sensor.width ? screen.width*.17 : 0),icon:frame(app,app.width*.24)};
      }

      // A bounding box loses the tilt of the OLED. Lay out the animation
      // in screen coordinates, then project the whole layer like the home.
      const stage=projected.parentElement!.getBoundingClientRect();
      const scale=screen.height/projected.offsetHeight;
      const left=screen.left+(screen.width-projected.offsetWidth*scale)/2;
      const matrix=new DOMMatrix().translate(stage.left,stage.top)
        .multiply(new DOMMatrix(getComputedStyle(projected).transform))
        .scale(1/scale).translate(-left,-screen.top);
      const center=matrix.transformPoint(new DOMPoint(screen.left+screen.width/2,screen.top+screen.height/2));
      projection=matrix.toFloat64Array().map(n=>n/center.w);
      function localBox(el:HTMLElement,inset=0) {
        let x=inset,y=inset;
        for(let node:HTMLElement|null=el;node && node!==projected;node=node.offsetParent as HTMLElement|null){
          x+=node.offsetLeft;
          y+=node.offsetTop;
        }
        return new DOMRect(left+x*scale,screen.top+y*scale,(el.offsetWidth-2*inset)*scale,(el.offsetHeight-2*inset)*scale);
      }
      const sensor=localBox(island);
      const app=localBox(icon);
      const display=localBox(home,2);
      applyFrame(cutout,frame(sensor,sensor.height/2));
      return {screen:frame(display,display.width*.17),icon:frame(app,app.width*.24)};
    }
    function align(outside:number) {
      layer.style.transform=projection && outside<1
        ? 'matrix3d('+projection.map((n,i)=>n+(identity[i]-n)*outside).join(',')+')'
        : 'none';
    }
    function applyFrame(element:HTMLElement,box:ReturnType<typeof frame>) {
      for(const [key,value] of Object.entries(box)) element.style.setProperty(
        key==='borderRadius'?'border-radius':key,value+'px');
    }
    function full() {return frame(new DOMRect(0,0,modal.clientWidth,modal.clientHeight),0);}
    const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
    // The first segment lives inside the OLED. Keep the corners round as
    // the icon stretches, and leave the sensor in place until the second.
    async function tween(from:ReturnType<typeof frame>,to:ReturnType<typeof frame>,
      duration:number,part:'icon'|'expand'|'return',delay=0) {
      animation = animate(0,1,{duration,delay,ease:[.23,.76,.19,1],onUpdate:t=>{
        // A deep link or a resize can finish loading the 3D renderer during
        // this flight. Follow the live OLED rather than a stale fallback box.
        const home=status==='closing' ? geometry() : null;
        const target=home ? (part==='return' ? home.screen : home.icon) : to;
        const mix=(a:number,b:number)=>a+(b-a)*t;
        const width=mix(from.width,target.width);
        const radius=mix(from.borderRadius,target.borderRadius);
        applyFrame(panel,{
          left:mix(from.left,target.left),top:mix(from.top,target.top),width,
          height:mix(from.height,target.height),
          borderRadius:part==='icon' ? radius + width*.06*Math.sin(t*Math.PI) : radius,
        });
        if(part!=='icon') {
          const outside=part==='expand'?t:1-t;
          align(outside);
          cutout.style.opacity=String(Math.max(0,1-outside*1.8));
        } else if(home)align(0);
      }});
      await animation;
    }
    function present() {
      align(1);
      cutout.style.opacity='0';
      applyFrame(panel,full());
      const firstPresentation=status!=='project';
      set('project');
      if(firstPresentation && current==='orbeat') {
        musicTimer=setTimeout(()=>{
          if(status!=='project' || current!=='orbeat')return;
          player.volume=0;
          void player.play().then(()=>{
            if(status!=='project') {player.pause();return;}
            musicFade=animate(0,1,{duration:1.2,onUpdate:v=>{player.volume=v;}});
          }).catch(()=>{player.volume=1;});
        },2000);
      }
      requestAnimationFrame(()=>{if(status==='project')modal.querySelector('button')?.focus({preventScroll:true});});
    }
    async function open(id:PhoneCaseId,fromHome:boolean) {
      current=id;
      flushSync(()=>setSelected(id));
      const study=phoneCases[id];
      cancelMusic();
      player.pause();
      player.volume=1;
      if('soundtrack' in study) {
        const track=asset(study.soundtrack);
        if(player.getAttribute('src')!==track)player.src=track;

      }
      stop();
      const flight=generation;
      if(!modal.open) {
        lockViewport();
        modal.showModal();
      }
      const box=fromHome && geometry();
      if(box && !reduced()) {
        set('opening');
        align(0);
        applyFrame(panel,box.icon);
        cutout.style.opacity='1';
        await tween(box.icon,box.screen,.34,'icon');
        if(flight!==generation)return;
        await tween(box.screen,full(),.70,'expand',.56);
        if(flight!==generation)return;
      }
      present();
    }
    async function dismiss(skipMotion=false) {
      if(status==='home' || (status==='closing' && !skipMotion))return;
      stop();
      const flight=generation;
      cancelMusic();
      set('closing');
      // popstate precedes native fragment handling. Restore after that task,
      // then let the demand-rendered OLED update before measuring its icon.
      restoreHomeScroll();
      await new Promise<void>(resolve=>requestAnimationFrame(()=>{
        restoreHomeScroll();
        requestAnimationFrame(()=>resolve());
      }));
      if(flight!==generation)return;
      const box=geometry();
      if(!player.paused) {
        musicFade=animate(player.volume,0,{duration:.45,onUpdate:v=>{player.volume=v;}});
        await musicFade;
        if(flight!==generation)return;
      }
      player.pause();
      player.volume=1;
      if(player.readyState)player.currentTime=0;
      if(box && !skipMotion && !reduced()){
        const start=frame(new DOMRect(panel.offsetLeft,panel.offsetTop,panel.offsetWidth,panel.offsetHeight),parseFloat(panel.style.borderRadius)||0);
        await tween(start,box.screen,.42,'return');
        if(flight!==generation)return;
        await tween(box.screen,box.icon,.26,'icon');
        if(flight!==generation)return;
        // Commit and paint the final landing before removing the overlay.
        // React may have promoted the HTML fallback to the OLED this frame.
        await new Promise<void>(resolve=>requestAnimationFrame(()=>{
          if(flight===generation) {
            const landing=geometry();
            if(landing){align(0);applyFrame(panel,landing.icon);}
          }
          requestAnimationFrame(()=>resolve());
        }));
        if(flight!==generation)return;
      }
      modal.close();
      document.documentElement.style.overflow=oldOverflow;
      restoreHomeScroll();
      homeButton()?.focus({preventScroll:true});
      unlockViewport();
      set('home');
      originScroll=null;
    }
    function sync() {
      backPending=false;
      const id=findPhoneCase(location.hash.replace(/^#app-/,''));
      if(id && location.hash.startsWith('#app-')) {
        if(status==='home'||status==='closing'||current!==id) void open(id,false);
      } else void dismiss();
    }
    function click(e:MouseEvent) {
      const link=e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#app-"]') : null;
      if(!link || e.button!==0 || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      const id=findPhoneCase(link.hash.slice(5));
      if(!id)return;
      e.preventDefault();
      if(status!=='home')return;
      originScroll=link.hasAttribute('data-phone-app') ? window.scrollY : null;
      ownedEntry=true;
      lockViewport();
      history.pushState({...history.state,phoneStudyLaunch:true},'',link.hash);
      void open(id,link.hasAttribute('data-phone-app'));
    }
    closeAction.current=()=>{
      if(status==='closing'||status==='home'||backPending)return;
      if(ownedEntry && history.state?.phoneStudyLaunch && location.hash===`#app-${current}`) {
        backPending=true;
        history.back();
      } else {
        history.replaceState(history.state,'','#projetos');
        void dismiss();
      }
    };
    function resize(){
      if(status==='home')return;
      originScroll=null;
      if(status==='closing')void dismiss(true);
      else if(status==='opening'){stop();present();}
      else applyFrame(panel,full());
    }
    document.addEventListener('click',click);
    window.addEventListener('hashchange',sync);
    window.addEventListener('popstate',sync);
    window.addEventListener('resize',resize);
    queueMicrotask(()=>{if(modal.isConnected)sync();});
    return ()=>{
      cancelMusic();
      player.removeEventListener('play',manualMusic);
      player.pause();
      stop();
      document.removeEventListener('click',click);
      window.removeEventListener('hashchange',sync);
      window.removeEventListener('popstate',sync);
      window.removeEventListener('resize',resize);
      if(modal.open)modal.close();
      unlockViewport();
      busy.current=false;
    };
  },[busy,section,restoreScene]);
  return <dialog className="phone-dialog" ref={dialog} aria-label={study.name} data-project={selected} data-phase={phase}
    onCancel={e=>{e.preventDefault();closeAction.current();}}>
    <audio ref={audio} loop preload="none"/>
    <div ref={plane} className="launch-plane">
      <div className="launch-surface" style={{background:study.color}} ref={surface}>
        {phase==='project' && CaseView ? <CaseView en={en} audio={audio} onClose={()=>closeAction.current()}/> : <div className="launch-identity">
          <div className="launch-icon"><Photo file={study.icon}/></div>
          {phase==='project' && <div className="launch-copy"><p>{study.tech}</p><h2>{study.name}</h2>
            <button onClick={()=>closeAction.current()}><ArrowLeft size={18}/>{en?'Back to apps':'Voltar aos aplicativos'}</button>
          </div>}
        </div>}
      </div>
      <div className="launch-island" ref={island} aria-hidden/>
    </div>
  </dialog>;
}
