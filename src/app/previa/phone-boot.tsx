'use client';

import { useEffect, useRef } from 'react';
import { animate, useMotionValue } from 'motion/react';
import { FaApple } from 'react-icons/fa6';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppleHelloGlass } from '@/components/ui/apple-hello-effect';

const storageKey = 'mi-phone-welcomed-v1';
let welcomed = false;

function ramp(value:number, start:number, end:number) {
  const t = Math.max(0, Math.min(1, (value-start)/(end-start)));
  return t*t*(3-2*t);
}

export default function PhoneBoot() {
  const overlay = useRef<HTMLDivElement>(null);
  const writing = useMotionValue(0);
  useEffect(() => {
    const display = overlay.current!;
    const section = display.closest<HTMLElement>('.phone-work')!;
    const grid = section.querySelector<HTMLElement>('.phone-grid')!;
    const replay = process.env.NODE_ENV === 'development' && new URLSearchParams(location.search).get('hello') === '1';
    function seen() {
      if (replay) return false;
      try { return welcomed || localStorage.getItem(storageKey) === '1'; }
      catch { return welcomed; }
    }

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      desktop: '(min-width:768px)',
      mobile: '(max-width:767px) and (min-height:510px)',
      reduced: '(prefers-reduced-motion:reduce)',
    }, context => {
      const { desktop, reduced } = context.conditions!;
      if (reduced) return;
      let first = !seen();
      let introduced = false;
      let started = false;
      function syncVisit(event:StorageEvent) {
        if (!replay && event.key === storageKey && event.newValue === '1' && !started) first = false;
      }
      window.addEventListener('storage',syncVisit);
      let pen: ReturnType<typeof animate> | undefined;
      writing.set(0);

      // The screen faces the viewer again after 76% of the turn. Normalize
      // the last stretch so changing browser chrome cannot leave it half lit.
      const [logoIn, logoOut, hello, written, hold, fade, end] = desktop
        ? [.04, 1.31, 1.42, 1.72, 1.89, 1.98, 2.36]
        : [.06, .43, .54, .75, .87, .95, 1.19];
      function update(self:ScrollTrigger) {
        const distance = self.progress * (desktop ? 2.65 : 1.35);
        const awake = ramp(distance,fade,end);
        // A quick swipe may go straight from the logo to the apps. A deep
        // link past the device, however, must not consume the first visit.
        if (distance > logoIn && distance < fade) introduced = true;
        if (first && !started && distance >= hello && distance < fade) {
          started = true;
          // Let the pen finish if scrolling pauses, and catch up on a fast swipe.
          pen = animate(0,1,{duration:1.55,ease:'easeInOut',onUpdate:v=>writing.set(Math.max(v,writing.get()))});
        }
        if (started && first) writing.set(Math.max(writing.get(),ramp(distance,hello,written)));
        if (first && introduced && awake === 1) {
          first = false;
          pen?.stop();
          if (!replay) {
            welcomed = true;
            try { localStorage.setItem(storageKey,'1'); } catch { /* Use memory if storage is unavailable. */ }
          }
        }
        const apple = first ? ramp(distance,logoIn,logoIn+.12)*(1-ramp(distance,logoOut,hello)) : 0;
        const lettering = first && started ? ramp(distance,hello-.04,hello)*(1-ramp(distance,hold,fade)) : 0;
        display.style.setProperty('--apple',String(apple));
        display.style.setProperty('--hello',String(lettering));
        display.style.opacity = String(1-awake);
        grid.style.pointerEvents = awake === 1 ? '' : 'none';
        section.toggleAttribute('data-awake',awake === 1);
        section.toggleAttribute('data-waking',distance >= hello);
      }
      const scroll = ScrollTrigger.create({
        trigger:section, start:desktop ? 'top 30%' : 'top 45%', end:'bottom bottom',
        onUpdate:update, onRefresh:update,
      });
      update(scroll);
      // Keyboard navigation must never land on a link behind the black display.
      function reveal() {
        if (section.hasAttribute('data-awake')) return;
        window.scrollTo({top:scroll.end,behavior:'instant'});
        scroll.update();
      }
      grid.addEventListener('focusin',reveal);
      return () => {
        window.removeEventListener('storage',syncVisit);
        grid.removeEventListener('focusin',reveal);
        scroll.kill();
        pen?.stop();
        grid.style.pointerEvents = '';
        display.removeAttribute('style');
        section.removeAttribute('data-waking');
        section.removeAttribute('data-awake');
      };
    });
    return () => media.revert();
  }, [writing]);

  return <div ref={overlay} className="phone-boot" aria-hidden>
    <FaApple className="phone-apple"/>
    <AppleHelloGlass progress={writing}/>
  </div>;
}
