'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { animate } from 'motion';
import { ArrowLeft } from 'lucide-react';
import { phoneApps, projectById } from './catalog';
import { Photo } from './gallery';

const flipp = projectById('flipp');
const launchIcon = phoneApps[0].icon!;
const hash = '#app-' + flipp.id;
type Phase = 'home' | 'opening' | 'project' | 'closing';

function frame(rect: DOMRect, radius: number) {
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height, borderRadius: radius };
}

export default function PhoneLaunch({en,section,busy}: {
  en:number; section:RefObject<HTMLElement|null>; busy:RefObject<boolean>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const closeAction = useRef<() => void>(()=>{});
  const [phase,setPhase] = useState<Phase>('home');
  useEffect(()=>{
    const modal = dialog.current!;
    const panel = surface.current!;
    let status:Phase = 'home';
    let source:HTMLElement|null = null;
    let ownedEntry = false;
    let originScroll = 0;
    let generation = 0;
    let backPending = false;
    let animation:ReturnType<typeof animate>|undefined;
    let oldOverflow = '';
    function set(next:Phase) {status=next;busy.current=next!=='home';setPhase(next);}
    function stop() {generation++;animation?.stop();}
    function homeButton() {
      return Array.from(section.current?.querySelectorAll<HTMLElement>('[data-flipp]') ?? [])
        .find(el=>getComputedStyle(el).visibility === 'visible' && el.getBoundingClientRect().width > 0);
    }
    function geometry() {
      const button = homeButton();
      const screen = button?.closest('.phone-home')?.getBoundingClientRect();
      const icon = button?.querySelector('.app-face')?.getBoundingClientRect();
      if (!screen || !icon || screen.bottom<=0 || screen.top>=innerHeight) return null;
      return { screen:frame(screen, Math.min(screen.width*.138,screen.height*.0636)), icon:frame(icon,icon.width*.23) };
    }
    function setFrame(box:ReturnType<typeof frame>) {
      for(const [key,value] of Object.entries(box)) panel.style.setProperty(
        key==='borderRadius'?'border-radius':key,value+'px');
    }
    function full() {return frame(new DOMRect(0,0,modal.clientWidth,modal.clientHeight),0);}
    const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
    async function tween(box:ReturnType<typeof frame>,duration:number,delay=0) {
      animation = animate(panel,box,{duration,delay,ease:[.23,.76,.19,1]});
      await animation;
    }
    async function open(fromHome:boolean) {
      stop();
      const flight=generation;
      if(!modal.open) {
        oldOverflow=document.documentElement.style.overflow;
        document.documentElement.style.overflow='hidden';
        modal.showModal();
      }
      const box=fromHome && geometry();
      if(box && !reduced()) {
        set('opening');
        setFrame(box.icon);
        await tween(box.screen,.30);
        if(flight!==generation)return;
        await tween(full(),.70,.60);
        if(flight!==generation)return;
      }
      setFrame(full());
      set('project');
      requestAnimationFrame(()=>{if(status==='project')modal.querySelector('button')?.focus({preventScroll:true});});
    }
    async function dismiss() {
      if(status==='home' || status==='closing')return;
      stop();
      const flight=generation;
      const box=geometry();
      set('closing');
      if(box && !reduced()){
        await tween(box.screen,.42);
        if(flight!==generation)return;
        await tween(box.icon,.24);
        if(flight!==generation)return;
      }
      // Fragment navigation restores focus and scrolling after the popstate listener.
      // Close on the next frame so the native restoration finishes first.
      await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
      if(flight!==generation)return;
      modal.close();
      document.documentElement.style.overflow=oldOverflow;
      if(source)window.scrollTo({top:originScroll,behavior:'instant'});
      (source?.isConnected ? source : homeButton())?.focus({preventScroll:true});
      set('home');
      source=null;
    }
    function sync() {
      backPending=false;
      if(location.hash===hash) {
        if(status==='home'||status==='closing') void open(false);
      } else void dismiss();
    }
    function click(e:MouseEvent) {
      const link=e.target instanceof Element ? e.target.closest<HTMLElement>('a[href="#app-flipp"]') : null;
      if(!link || e.button!==0 || e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      if(status!=='home')return;
      source=link;
      originScroll=window.scrollY;
      ownedEntry=true;
      history.pushState({...history.state,phoneStudyLaunch:true},'',hash);
      void open(link.hasAttribute('data-flipp'));
    }
    closeAction.current=()=>{
      if(status==='closing'||status==='home'||backPending)return;
      if(ownedEntry && history.state?.phoneStudyLaunch && location.hash===hash) {
        backPending=true;
        history.back();
      } else {
        history.replaceState(history.state,'','#projetos');
        const stage=section.current;
        if(stage) window.scrollTo({top:window.scrollY+stage.getBoundingClientRect().top+Math.max(0,stage.offsetHeight-innerHeight),behavior:'instant'});
        void dismiss();
      }
    };
    function resize(){if(status==='project')setFrame(full());}
    document.addEventListener('click',click);
    window.addEventListener('hashchange',sync);
    window.addEventListener('popstate',sync);
    window.addEventListener('resize',resize);
    sync();
    return ()=>{
      stop();
      document.removeEventListener('click',click);
      window.removeEventListener('hashchange',sync);
      window.removeEventListener('popstate',sync);
      window.removeEventListener('resize',resize);
      if(modal.open){modal.close();document.documentElement.style.overflow=oldOverflow;}
      busy.current=false;
    };
  },[busy,section]);
  return <dialog className="phone-dialog" ref={dialog} aria-label={flipp.name} data-phase={phase}
    onCancel={e=>{e.preventDefault();closeAction.current();}}>
    <div className="launch-surface" style={{background:flipp.color}} ref={surface}>
      <div className="launch-identity">
        <div className="launch-icon"><Photo file={launchIcon}/></div>
        {phase==='project' && <div className="launch-copy"><p>{flipp.tech}</p><h2>{flipp.name}</h2>
          <button onClick={()=>closeAction.current()}><ArrowLeft size={18}/>{en?'Back to apps':'Voltar aos aplicativos'}</button>
        </div>}
      </div>
    </div>
  </dialog>;
}
