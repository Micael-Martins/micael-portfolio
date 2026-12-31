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
import PhoneInk from './phone-ink';
import {findPhoneCase} from './phone-cases';
import PhoneLaunch from './phone-launch';
import { usePortfolioAudio } from './intro';
import './phone.css';

function AppHome({en}:{en:number}) {
  const {play}=usePortfolioAudio();
  return <div className="phone-home" style={{backgroundImage:'url("'+asset('iphone/wallpaper.webp')+'")'}}>
    <div className="phone-island" aria-hidden/>
    <div className="phone-home-heading"><span>{en?'Projects':'Projetos'}</span></div>
    <ul className="phone-grid">
      {phoneApps.map(app=>{
        const art=<><span className="app-face" style={{'--tint':app.color} as CSSProperties}>
          {app.icon?<Photo file={app.icon}/>:<app.symbol aria-hidden strokeWidth={1.7}/>}
        </span><span className="app-caption">{app.name}</span></>;
        return <li key={app.id}>{findPhoneCase(app.id)
          ? <motion.a href={`#app-${app.id}`} data-phone-app={app.id} data-flipp={app.id==='flipp'?true:undefined} whileTap={{scale:.92}} onPointerEnter={event=>{if(event.pointerType==='mouse')play('hover',0)}} onFocus={()=>play('hover',0)} onClick={()=>play('appClick',0)} aria-label={`${en?'Open':'Abrir'} ${app.name}`}>{art}</motion.a>
          : <span className="app-sample">{art}</span>}</li>;
      })}
    </ul>
    <div className="phone-home-line" aria-hidden/>
  </div>;
}

export default function PhoneProjects({en}:{en:number}) {
  const section=useRef<HTMLElement>(null);
  const screen=useRef<HTMLDivElement>(null);
  const progress=useRef(1);
  const redraw=useRef<(()=>void)|null>(null);
  const busy=useRef(false);
  const [Renderer,setRenderer]=useState<ComponentType<PhoneSceneProps>|null>(null);
  const [active,setActive]=useState(false);
  const fail=useCallback(()=>{setActive(false);setRenderer(null);},[]);
  const rendered=useCallback(()=>setActive(true),[]);
  const returned=useCallback(()=>redraw.current?.(),[]);
  useEffect(()=>{
    const host=section.current!;
    // Hydration replaces the previous section. Reapply a direct fragment to its new target.
    const anchorFrame = location.hash === '#projetos' ? requestAnimationFrame(()=>{
      if(location.hash === '#projetos')host.scrollIntoView({block:'start',behavior:'instant'});
    }) : 0;
    gsap.registerPlugin(ScrollTrigger);
    const light=host.querySelector<HTMLElement>('.phone-light')!;
    const media=gsap.matchMedia();
    media.add('(min-width:768px)',()=>{
      let alive=true;
      let inView=false;
      const visible=new IntersectionObserver(([entry])=>{
        inView=entry.isIntersecting;
        light.toggleAttribute('data-playing',inView);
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
        // Reveal the device as the section enters the viewport. Finish this
        // phase before the existing rotation starts at top 30%.
        const entrance=gsap.fromTo(host.querySelector('.phone-studio'),
          {opacity:0,y:64}, {opacity:1,y:0,ease:'none',scrollTrigger:{
            trigger:host,start:'top 95%',end:'top 30%',scrub:true,
          }});
        const update=(value:number)=>{
          progress.current=value;
          light.style.setProperty('--turn',String(value));
          resume();
        };
        const scroll=ScrollTrigger.create({trigger:host,start:'top 30%',end:'top -131.5%',onUpdate:self=>update(self.progress)});
        update(scroll.progress);
        return ()=>{entrance.revert();scroll.kill();update(1);};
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
  return <section className="phone-work" id="projetos" ref={section}>
    <div className="phone-stage">
      <PhoneInk/>
      <div className="phone-title"><h2>{en?'Projects':'Projetos'}</h2></div>
      <div className="phone-studio">
        {Renderer && <div className="phone-canvas" style={{visibility:active?'visible':'hidden'}} aria-hidden>
          <Renderer screen={screen} progress={progress} redraw={redraw} onReady={rendered} onFail={fail}/>
        </div>}
        <div className={active?'phone-projected':'phone-fallback'} ref={screen}><AppHome en={en}/></div>
      </div>
      {active && <div className="phone-instruction"><ArrowDown aria-hidden size={16}/><span>{en?'Scroll to turn':'Role para girar'}</span></div>}
    </div>
    <PhoneLaunch en={en} section={section} busy={busy} onReturn={returned}/>
  </section>;
}
