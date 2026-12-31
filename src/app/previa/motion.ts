import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// All pinned effects use native sticky layout. ScrollTrigger only samples progress.
export function useScene(root: RefObject<HTMLElement | null>, lang: number) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ignoreMobileResize:true});
    const mm = gsap.matchMedia();
    const host = root.current!;
    const q = gsap.utils.selector(host);
    mm.add('(min-width:768px) and (prefers-reduced-motion: no-preference)', () => {
      const scene = q('.scene')[0];
      const panel = q('.sky')[0];
      const icons = q('.satellite');
      const exit = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: .32 },
      });
      exit.to(panel, {scale:.84, rotationX:14, yPercent:-15, borderRadius:64}, 0)
        .to(q('.name span')[0], {xPercent:-55, yPercent:-10}, 0)
        .to(q('.name span')[1], {xPercent:55, yPercent:-10}, 0)
        .to(q('.hero-photo'), {scale:1.14, yPercent:7}, 0)
        .to(q('.orbit'), {rotation:-19, scale:1.25}, 0)
        .to(icons, {xPercent:i=>i===1?180:-150, yPercent:i=>i===0?-240:140, rotationY:95, rotationZ:38}, 0);
      const bio = q('.bio')[0];
      gsap.fromTo(q('.bio i'), {opacity:.24}, {opacity:1, stagger:.014, duration:.18, ease:'none',
        scrollTrigger:{trigger:bio, start:'top 82%', end:'bottom 48%', scrub:.2}});
    });
    mm.add('(max-width:767px) and (prefers-reduced-motion: no-preference)', () => {
      const bio=q('.bio')[0];
      gsap.fromTo(bio,{opacity:.62},{opacity:1,ease:'none',
        scrollTrigger:{trigger:bio,start:'top 82%',end:'bottom 48%',scrub:.2}});
    });
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(q('.tools button'), {rotationX:65, y:48}, {rotationX:0,y:0,stagger:.09,
        scrollTrigger:{trigger:q('.tools')[0],start:'top 98%',end:'top 70%',scrub:.3}});
      q('.chapter').forEach((chapter: HTMLElement) => {
        const sheet = chapter.querySelector('.sheet');
        const media = chapter.querySelectorAll('.stack > span');
        const sweep = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
          trigger:chapter,start:'top bottom',end:'top 13%',scrub:.32}});
        sweep.fromTo(sheet,{rotationX:13,scale:.89},{rotationX:0,scale:1},0)
          .fromTo(media, {xPercent: i=> (1-i)*55, rotationY:-42, yPercent: i=>30+i*10},
            {xPercent:0,rotationY:0,yPercent:0,stagger:.055},0);
        if (chapter.nextElementSibling?.classList.contains('chapter')) {
          gsap.to(chapter.querySelector('.sheet-inner'),{scale:.91, rotationX:-6, yPercent:-5, ease:'none',
            scrollTrigger:{trigger:chapter.nextElementSibling,start:'top bottom',end:'top top',scrub:.2}});
        }
      });
      gsap.fromTo(q('.journey ol'),{'--fill':'0%'},{'--fill':'100%',ease:'none',
        scrollTrigger:{trigger:q('.journey ol')[0],start:'top 70%',end:'bottom 60%',scrub:.2}});
      gsap.from(q('.invitation'),{rotationX:38,yPercent:24,ease:'none',
        scrollTrigger:{trigger:q('.invitation')[0], start:'top bottom',end:'top 55%',scrub:.3}});
      let refreshDelay: ReturnType<typeof setTimeout> | undefined;
      const refresh = new ResizeObserver(() => {
        if (ScrollTrigger.isTouch) {
          clearTimeout(refreshDelay);
          refreshDelay=setTimeout(() => ScrollTrigger.refresh(),220);
        } else ScrollTrigger.refresh();
      });
      refresh.observe(host);
      return () => {refresh.disconnect();clearTimeout(refreshDelay)};
    },host);
    mm.add('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)', () => {
      const sky = q('.sky')[0] as HTMLElement;
      const layers = q('[data-depth]').map((item: HTMLElement) => ({
        depth: Number(item.dataset.depth),
        x:gsap.quickTo(item,'x',{duration:.75,ease:'power3.out'}),
        y:gsap.quickTo(item,'y',{duration:.75,ease:'power3.out'}),
        turn:gsap.quickTo(item,'rotationY',{duration:.85,ease:'power3.out'}),
      }));
      function move(e?: PointerEvent) {
        const x = e ? e.clientX / innerWidth - .5 : 0;
        const y = e ? e.clientY / innerHeight - .5 : 0;
        for (const item of layers) {
          item.x(x*item.depth);
          item.y(y*item.depth);
          item.turn(x*item.depth*.32);
        }
      }
      const reset = () => move();
      sky.addEventListener('pointermove',move);
      sky.addEventListener('pointerleave',reset);
      return () => {
        sky.removeEventListener('pointermove',move);
        sky.removeEventListener('pointerleave',reset);
      };
    }, host);
    return () => mm.revert();
  }, [root,lang]);
}
