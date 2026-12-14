'use client';

import { createContext, useContext, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';

import { Volume2, VolumeX } from 'lucide-react';
import { createIntroSound } from './intro-sound';

const AudioControls=createContext<{
  audible:boolean; unsupported:boolean; toggleSound:()=>void;
  play:ReturnType<typeof createIntroSound>['interaction'];
} | null>(null);

export function usePortfolioAudio(){
  return useContext(AudioControls)!;
}

export function Intro({children}:{children:ReactNode}) {
  const sound=useRef<ReturnType<typeof createIntroSound>|null>(null);
  const restart=useRef(false);
  const skipRequested=useRef(false);
  const [audible,setAudible]=useState(false);
  const [unsupported,setUnsupported]=useState(false);
  function silence(){
    sound.current?.stop();
    sound.current=null;
  }
  const enableSound=useCallback((manual:boolean)=>{
    try {
      silence();
      const track=createIntroSound();
      sound.current=track;
      const activate=()=>{
        if(sound.current!==track || track.context.state!=='running')return;
        setAudible(true);
        if(manual)restart.current=true;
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
      if(event.target instanceof Element && event.target.closest('.intro-audio,.sound-toggle'))return;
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
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, finished = false, ready = false;
    let stopAnimation: (() => void) | undefined;
    const abort = new AbortController();
    const overflow = document.body.style.overflow;
    const release = () => {
      if (root) root.inert = false;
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
    if (root) root.inert = true;
    document.documentElement.dataset.introActive = 'true';
    document.body.style.overflow = 'hidden';
    const onPreference = () => { if (reduced.matches) finish(); };
    reduced.addEventListener('change', onPreference, { signal: abort.signal });
    const onSkip = () => finish();
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape') finish();
    }, { signal: abort.signal });
    window.addEventListener('mi-skip-intro', onSkip, { signal: abort.signal });

    // Only first-screen resources can extend the orb phase.
    const images = root?.querySelectorAll<HTMLImageElement>('.sky img') ?? [];
    const essential = [
      document.fonts.load('800 48px ManropeMI'),
      ...Array.from(images, image => image.decode()),
    ];
    // Reserve time for the M and its flight even on a stalled connection.
    const timeout = window.setTimeout(() => { ready = true; }, 7000);
    abort.signal.addEventListener('abort', () => clearTimeout(timeout), {once:true});
    Promise.allSettled(essential).then(() => {
      if (disposed || finished) return;
      clearTimeout(timeout);
      ready = true;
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
        restart: () => {
          if(!restart.current)return false;
          restart.current=false;
          if(backdrop.current)backdrop.current.style.clipPath='';
          return true;
        },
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

  return <AudioControls.Provider value={{audible,unsupported,toggleSound,
    play:(kind,index)=>sound.current?.interaction(kind,index)}}>
    {show && <div className="preview-opening">
      <div className="intro-backdrop" ref={backdrop} />
      <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
      <span className="sr-only" role="status">Carregando o portfólio de Micael Martins</span>
      <button type="button" className="intro-audio" aria-pressed={audible}
        onClick={toggleSound} disabled={unsupported}>
        {audible?<Volume2 size={17}/>:<VolumeX size={17}/>}
        {unsupported?'Som indisponível':audible?'Silenciar':'Rever com som'}
      </button>
      <button className="intro-skip" type="button"
        onClick={() => {skipRequested.current=true;window.dispatchEvent(new Event('mi-skip-intro'))}}>
        Pular abertura
      </button>
      <noscript><style>{'.preview-opening{display:none}'}</style></noscript>
    </div>}
    {children}
  </AudioControls.Provider>;
}
