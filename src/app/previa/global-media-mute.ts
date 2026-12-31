import {useEffect, useRef} from 'react';

// Keep each video's own mute preference when the site sound is restored.
export function useGlobalMediaMute(audible:boolean) {
  const previous=useRef(new Map<HTMLMediaElement,boolean>());
  useEffect(()=>{
    const saved=previous.current;
    if(audible) {
      for(const [media,muted] of saved)media.muted=muted;
      saved.clear();
      return;
    }
    const mute=(media:HTMLMediaElement)=>{
      if(!saved.has(media))saved.set(media,media.muted);
      if(!media.muted)media.muted=true;
    };
    const scan=()=>document.querySelectorAll<HTMLMediaElement>('audio,video').forEach(mute);
    const enforce=(event:Event)=>{if(event.target instanceof HTMLMediaElement)mute(event.target)};
    scan();
    const observer=new MutationObserver(scan);
    observer.observe(document.body,{childList:true,subtree:true});
    document.addEventListener('play',enforce,true);
    document.addEventListener('volumechange',enforce,true);
    return ()=>{
      observer.disconnect();
      document.removeEventListener('play',enforce,true);
      document.removeEventListener('volumechange',enforce,true);
    };
  },[audible]);
}
