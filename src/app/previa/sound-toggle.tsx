import { Volume2, VolumeX } from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import { usePortfolioAudio } from './intro';
import './sound-toggle.css';

export default function SoundToggle({en, hint=false}:{en:number;hint?:boolean}) {
  const {audible,unsupported,toggleSound,opening}=usePortfolioAudio();
  const button=useRef<HTMLButtonElement>(null);
  const [burst,setBurst]=useState(0);
  useEffect(()=>{
    if(audible)return;
    let last=-Infinity;
    let timer:ReturnType<typeof setTimeout>;
    const indicate=()=>{
      const current=button.current;
      const modal=document.querySelector('dialog[open]');
      if(!current || document.hidden || (modal && !modal.contains(current)) || (!modal && current.closest('dialog')))return;
      if(performance.now()-last<180)return;
      last=performance.now();
      setBurst(value=>value+1);
      clearTimeout(timer);
      timer=setTimeout(()=>setBurst(0),850);
    };
    window.addEventListener('portfolio-sound-activity',indicate);
    return ()=>{clearTimeout(timer);setBurst(0);window.removeEventListener('portfolio-sound-activity',indicate)};
  },[audible]);
  return <button ref={button} className="sound-toggle" type="button" onClick={toggleSound} disabled={unsupported}
    aria-pressed={audible} aria-label={en?'Site sound':'Som do site'}>
    {hint && opening && !audible && !unsupported && <span className="sound-hint" aria-hidden><i/><i/><i/><i/><i/></span>}
    {!audible && burst>0 && <span key={burst} className="sound-particles" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>}
    {audible?<Volume2 size={18}/>:<VolumeX size={18}/>}
  </button>;
}
