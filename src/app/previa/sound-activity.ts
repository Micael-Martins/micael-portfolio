import {useEffect} from 'react';

// Signal sound availability even when the visitor has muted the site.
// New custom audio interactions should call this at the point of playback.
export function signalSoundActivity() {
  window.dispatchEvent(new Event('portfolio-sound-activity'));
}

// Audio tracks and videos with an audio channel share the same 3s cadence.
export function useMediaSoundActivity() {
  useEffect(()=>{
    const timers=new Map<HTMLMediaElement,ReturnType<typeof setInterval>>();
    const stop=(media:HTMLMediaElement)=>{clearInterval(timers.get(media));timers.delete(media)};
    const start=(media:HTMLMediaElement)=>{
      if(!media.matches('audio,video[data-sound-content]') || media.paused || media.ended)return;
      stop(media);
      if(!document.hidden)signalSoundActivity();
      timers.set(media,setInterval(()=>{
        if(!media.isConnected || media.paused || media.ended){stop(media);return}
        if(!document.hidden)signalSoundActivity();
      },3000));
    };
    const playing=(event:Event)=>{if(event.target instanceof HTMLMediaElement)start(event.target)};
    const paused=(event:Event)=>{if(event.target instanceof HTMLMediaElement)stop(event.target)};
    document.querySelectorAll<HTMLMediaElement>('audio,video[data-sound-content]').forEach(start);
    document.addEventListener('playing',playing,true);
    for(const type of ['pause','ended','emptied'])document.addEventListener(type,paused,true);
    return ()=>{
      timers.forEach(clearInterval);
      document.removeEventListener('playing',playing,true);
      for(const type of ['pause','ended','emptied'])document.removeEventListener(type,paused,true);
    };
  },[]);
}
