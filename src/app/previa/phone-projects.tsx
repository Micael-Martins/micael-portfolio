'use client';

import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { phoneApps } from './catalog';
import { Photo } from './gallery';
import { asset } from './asset';
import type { PhoneSceneProps } from './phone-scene';
import PhoneLaunch from './phone-launch';
import './phone.css';

function AppHome({en}:{en:number}) {
  return <div className="phone-home" style={{backgroundImage:'url("'+asset('iphone/wallpaper.webp')+'")'}}>
    <div className="phone-island" aria-hidden/>
    <div className="phone-home-heading"><span>{en?'Projects':'Projetos'}</span>
      <p>{en?'Open Flipp! in this preview.':'Abra o Flipp! nesta prévia.'}</p>
    </div>
    <ul className="phone-grid grid grid-cols-4">
      {phoneApps.map(app=>{
        const art=<><span className="app-face" style={{'--tint':app.color} as CSSProperties}>
          {app.icon?<Photo file={app.icon}/>:<app.symbol aria-hidden strokeWidth={1.7}/>}
        </span><span className="app-caption">{app.name}</span></>;
        return <li key={app.id}>{app.id==='flipp'
          ? <motion.a href="#app-flipp" data-flipp whileTap={{scale:.92}} aria-label={en?'Open Flipp!':'Abrir Flipp!'}>{art}</motion.a>
          : <span className="app-sample">{art}</span>}</li>;
      })}
    </ul>
    <div className="phone-home-line" aria-hidden/>
  </div>;
}

export default function PhoneProjects({en}:{en:number}) {
  const section=useRef<HTMLElement>(null);
  const fallback=useRef<HTMLDivElement>(null);
  const progress=useRef(1);
  const redraw=useRef<(()=>void)|null>(null);
  const busy=useRef(false);
  const [Renderer,setRenderer]=useState<ComponentType<PhoneSceneProps>|null>(null);
  const [ready,setReady]=useState(false);
  const [active,setActive]=useState(false);
  const fail=useCallback(()=>{setActive(false);setRenderer(null);setReady(false);},[]);
  const rendered=useCallback(()=>setReady(true),[]);
  useEffect(()=>{
    const host=section.current!;
    // Hydration replaces the previous section. Reapply a direct fragment to its new target.
    const anchorFrame = location.hash === '#projetos' ? requestAnimationFrame(()=>{
      if(location.hash === '#projetos')host.scrollIntoView({block:'start',behavior:'instant'});
    }) : 0;
    gsap.registerPlugin(ScrollTrigger);
    const media=gsap.matchMedia();
    media.add('(min-width:768px)',()=>{
      let alive=true;
      let inView=false;
      const visible=new IntersectionObserver(([entry])=>{
        inView=entry.isIntersecting;
        if(inView&&!document.hidden)redraw.current?.();
      });
      visible.observe(host);
      function prepare(){
        load.disconnect();
        window.removeEventListener('mi-prepare-phone',prepare);
        import('./phone-scene').then(m=>{if(alive)setRenderer(()=>m.default);}).catch(fail);
      }
      const load=new IntersectionObserver(([entry])=>{
        if(entry.isIntersecting)prepare();
      },{rootMargin:'100% 0px'});
      window.addEventListener('mi-prepare-phone',prepare);
      load.observe(host);
      function resume(){if(!document.hidden && inView && !busy.current)redraw.current?.();}
      document.addEventListener('visibilitychange',resume);
      const motionMedia=gsap.matchMedia();
      motionMedia.add('(prefers-reduced-motion:no-preference)',()=>{
        const update=(value:number)=>{progress.current=value;resume();};
        const scroll=ScrollTrigger.create({trigger:host,start:'top 30%',end:'top -65%',onUpdate:self=>update(self.progress)});
        update(scroll.progress);
        return ()=>{scroll.kill();update(1);};
      });
      return ()=>{
        alive=false;visible.disconnect();load.disconnect();motionMedia.revert();
        document.removeEventListener('visibilitychange',resume);
        window.removeEventListener('mi-prepare-phone',prepare);
        fail();
      };
    });
    return ()=>{cancelAnimationFrame(anchorFrame);media.revert();};
  },[fail]);
  useEffect(()=>{
    if(!ready || active)return;
    function activate(){
      if(!document.hidden && !busy.current && !fallback.current?.contains(document.activeElement)
        && !fallback.current?.matches(':hover'))setActive(true);
    }
    activate();
    const host=section.current!;
    host.addEventListener('pointerout',activate);
    document.addEventListener('focusin',activate);
    document.addEventListener('visibilitychange',activate);
    window.addEventListener('scroll',activate,{passive:true});
    return ()=>{
      host.removeEventListener('pointerout',activate);
      document.removeEventListener('focusin',activate);
      document.removeEventListener('visibilitychange',activate);
      window.removeEventListener('scroll',activate);
    };
  },[ready,active]);
  return <section className="phone-work" id="projetos" ref={section}>
    <div className="phone-stage">
      <div className="phone-title"><h2>{en?'Projects':'Projetos'}</h2></div>
      <div className="phone-studio">
        <div className="phone-fallback" hidden={active} ref={fallback}><AppHome en={en}/></div>
        {Renderer && <div className="phone-canvas" style={{visibility:active?'visible':'hidden'}} inert={!active}>
          <Renderer progress={progress} redraw={redraw} onReady={rendered} onFail={fail}><AppHome en={en}/></Renderer>
        </div>}
      </div>
      {active && <div className="phone-instruction"><ArrowDown aria-hidden size={16}/><span>{en?'Scroll to turn':'Role para girar'}</span></div>}
    </div>
    <PhoneLaunch en={en} section={section} busy={busy}/>
  </section>;
}
