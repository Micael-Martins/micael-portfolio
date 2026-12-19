'use client';

import { createContext, useContext, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import { createIntroSound } from './intro-sound';
import { useGlobalMediaMute } from './global-media-mute';
import {signalSoundActivity, useMediaSoundActivity} from './sound-activity';

const AudioControls=createContext<{
  opening:ReactNode; audible:boolean; unsupported:boolean; toggleSound:()=>void;
  play:ReturnType<typeof createIntroSound>['interaction'];
} | null>(null);

export function usePortfolioAudio(){
  return useContext(AudioControls)!;
}

export function Intro({children}:{children:ReactNode}) {
  const sound=useRef<ReturnType<typeof createIntroSound>|null>(null);
  const skipRequested=useRef(false);
  const [audible,setAudible]=useState(false);
  const [unsupported,setUnsupported]=useState(false);
  useGlobalMediaMute(audible);
  useMediaSoundActivity();
  function silence(){
    sound.current?.stop();
    sound.current=null;
  }
  const enableSound=useCallback((manual:boolean)=>{
    try {
      const track=sound.current ?? createIntroSound();
      sound.current=track;
      const activate=()=>{
        if(sound.current!==track || track.context.state!=='running')return;
        setAudible(true);
      };
      if(track.context.state==='running')activate();
      else void track.context.resume().then(activate).catch(()=>{
        if(manual && sound.current===track)setUnsupported(true);
      });
    } catch {if(manual)setUnsupported(true)}
  },[]);
  function toggleSound(){
    if(!audible){enableSound(true);return}
    silence();
    setAudible(false);
  }
  // Autoplay can be suspended until a trusted interaction. A muted track
  // is removed entirely, so subsequent gestures cannot undo a manual mute.
  useEffect(()=>{
    function unlock(event:Event){
      const track=sound.current;
      if(!track || track.context.state!=='suspended')return;
      if(event.target instanceof Element && event.target.closest('.sound-toggle'))return;
      void track.context.resume().then(()=>{
        if(track===sound.current && track.context.state==='running')setAudible(true);
      }).catch(()=>{});
    }
    const controls=new AbortController();
    for(const type of ['pointerdown','touchend','keydown','click']){
      window.addEventListener(type,unlock,{capture:true,signal:controls.signal});
    }
    return ()=>controls.abort();
  },[]);
  const [show, setShow] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.getElementById('preview-content');
    // The real header button stays interactive and keeps its layout during the reveal.
    const locked = document.querySelectorAll<HTMLElement>(
      '#preview-content, .ios .topbar > :is(.mi,.menu,nav), .ios .right > :not(.sound-toggle)'
    );
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, finished = false, ready = false;
    let stopAnimation: (() => void) | undefined;
    const abort = new AbortController();
    const overflow = document.body.style.overflow;
    const release = () => {
      locked.forEach(element => { element.inert = false; });
      delete document.documentElement.dataset.introActive;
      document.body.style.overflow = overflow;
    };
    const finish = (completed=false) => {
      if (disposed || finished) return;
      finished = true;
      clearTimeout(deadline);
      abort.abort();
      stopAnimation?.();
      if(!completed)sound.current?.endIntro();
      release();
      try { sessionStorage.setItem('previa-orbe-v1', 'true'); } catch {}
      setShow(false);
    };
    // Uma falha de mídia ou importação nunca deve prender a navegação.
    const deadline = window.setTimeout(finish, 15000);
    let seen = false;
    try { seen = !!sessionStorage.getItem('previa-orbe-v1'); } catch {}
    const replay = new URLSearchParams(location.search).get('intro') === '1';
    enableSound(false);
    if (skipRequested.current || reduced.matches || (seen && !replay) || (location.hash && location.hash !== '#inicio')) {
      finish();
      return () => { disposed = true; clearTimeout(deadline); silence(); release(); };
    }

    window.scrollTo({top:0,behavior:'instant'});
    locked.forEach(element => { element.inert = true; });
    document.documentElement.dataset.introActive = 'true';
    document.body.style.overflow = 'hidden';
    const onPreference = () => { if (reduced.matches) finish(); };
    reduced.addEventListener('change', onPreference, { signal: abort.signal });
    const onSkip = () => finish();
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape') finish();
    }, { signal: abort.signal });
    window.addEventListener('mi-skip-intro', onSkip, { signal: abort.signal });

    // Only the font and images drawn in the first scene gate the loading text.
    const images = root?.querySelectorAll<HTMLImageElement>('.sky img') ?? [];
    const essential = [
      Promise.resolve().then(() => document.fonts?.load('800 48px ManropeMI')),
      ...Array.from(images, async image => image.decode()),
    ];
    // Reserve time for the M and its flight even on a stalled connection.
    const timeout = window.setTimeout(() => { ready = true; }, 7000);
    abort.signal.addEventListener('abort', () => clearTimeout(timeout), {once:true});
    Promise.allSettled(essential).then(() => {
      if (disposed || finished) return;
      clearTimeout(timeout);
      ready = true;
      if (new URLSearchParams(location.search).get('iphone') === '1') {
        window.dispatchEvent(new Event('mi-prepare-phone'));
      }
      // Decode the first spread in parallel with the remaining animation.
      root?.querySelectorAll<HTMLImageElement>('.chapter:first-child .stack img').forEach(image=>{
        image.loading='eager';
        image.decode().catch(()=>{});
      });
    });
    import('./orb-animation').then(({ startOrbIntro }) => {
      if (disposed || finished || !canvas.current) return;
      stopAnimation = startOrbIntro({
        canvas: canvas.current,
        isReady: () => ready,
        onCue: cue => sound.current?.play(cue),
        getDestination: () => document.querySelector<HTMLElement>('[data-intro-brand]'),
        onTravel: (progress,x,y) => {
          const layer=backdrop.current;
          if (!layer || progress===0) return;
          // A single liquid silhouette contracts around the travelling mark.
          const radius=Math.hypot(innerWidth,innerHeight)*.66*(1-progress);
          const outline=[];
          for(let i=0;i<120;i++){
            const a=i*Math.PI/60;
            const r=radius*(1+.09*Math.sin(3*a+progress*5)+.05*Math.cos(5*a-progress*3));
            outline.push((x+r*Math.cos(a)).toFixed(2)+'px '+(y+r*Math.sin(a)).toFixed(2)+'px');
          }
          layer.style.clipPath='polygon('+outline.join(',')+')';
        },
        onComplete: () => finish(true),
        onError: () => finish(),
      });
    }).catch(()=>finish());
    return () => {
      disposed = true;
      clearTimeout(deadline);
      abort.abort();
      stopAnimation?.();
      silence();
      reduced.removeEventListener('change', onPreference);
      window.removeEventListener('mi-skip-intro', onSkip);
      release();
    };
  }, [enableSound]);

  const opening = show && <div className="preview-opening">
      <div className="intro-backdrop" ref={backdrop} />
      <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
      <span className="sr-only" role="status">Carregando o portfólio de Micael Martins</span>
      <button className="intro-skip" type="button"
        onClick={() => {skipRequested.current=true;window.dispatchEvent(new Event('mi-skip-intro'))}}>
        Pular abertura
      </button>
      <noscript><style>{'.preview-opening{display:none}'}</style></noscript>
    </div>;
  return <AudioControls.Provider value={{opening,audible,unsupported,toggleSound,
    play:(kind,index)=>{signalSoundActivity();sound.current?.interaction(kind,index)}}}>
    {children}
  </AudioControls.Provider>;
}
