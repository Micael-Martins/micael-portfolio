import {useEffect, type RefObject} from 'react';
import './case-motion.css';

// Observe inside the case's own scroll container, rather than the document.
export function useCaseReveal(root:RefObject<HTMLElement|null>, language:number) {
  useEffect(()=>{
    const surface=root.current;
    if(!surface)return;
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    if(preference.matches)return;
    const targets=surface.querySelectorAll<HTMLElement>('.case-tech, section h3, section h4, section p, section dt, section dd, section figure, section aside a, .moody-sources');
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.setAttribute('data-case-visible','true');
        observer.unobserve(entry.target);
      }
    },{root:surface,rootMargin:'0px 0px -5% 0px',threshold:.08});
    targets.forEach(target=>{target.setAttribute('data-case-reveal','');observer.observe(target);});
    const show=()=>{
      if(preference.matches){observer.disconnect();targets.forEach(target=>target.setAttribute('data-case-visible','true'));}
    };
    preference.addEventListener('change',show);
    return ()=>{
      observer.disconnect();preference.removeEventListener('change',show);
      targets.forEach(target=>{target.removeAttribute('data-case-reveal');target.removeAttribute('data-case-visible');});
    };
  },[root,language]);
}
