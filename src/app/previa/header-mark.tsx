'use client';

import { useEffect, useRef } from 'react';

export function HeaderMark({onActivate}:{onActivate:()=>void}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext('2d');
    if (!element || !ctx) return;
    const draw = () => {
      const dpr = Math.min(devicePixelRatio || 1, 3);
      element.width = element.height = 44 * dpr;
      ctx.scale(dpr, dpr);
      ctx.font = '600 200px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
      const m = ctx.measureText('M');
      const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const scale = Math.min(32 / h, 36 / w);
      ctx.translate(22, 22);
      ctx.scale(scale, scale);
      ctx.fillStyle = getComputedStyle(element).color;
      ctx.fillText('M', -w / 2 + m.actualBoundingBoxLeft,
        (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    };
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);
  function activate() {
    onActivate();
    const mark=canvas.current;
    if (!mark || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    mark.getAnimations().forEach(animation=>animation.cancel());
    mark.animate([
      {scale:'0.8',offset:0},
      {scale:'1.1',offset:.4},
      {scale:'0.975',offset:.72},
      {scale:'1',offset:1},
    ],{duration:370,easing:'cubic-bezier(.22,.7,.32,1)'});

    const dots=mark.parentElement!.querySelectorAll<HTMLElement>('.mark-spark');
    const turn=Math.random()*.5;
    dots.forEach((dot,i)=>{
      dot.getAnimations().forEach(animation=>animation.cancel());
      const angle=turn+i*2*Math.PI/dots.length;
      const distance=29+Math.random()*15;
      const at=(r:number)=>'translate('+Math.cos(angle)*r+'px,'+Math.sin(angle)*r+'px)';
      dot.animate([
        {transform:at(12)+' scale(.4)',opacity:0},
        {transform:at(23)+' scale(1)',opacity:1,offset:.22},
        {transform:at(distance)+' scale(.1)',opacity:0},
      ],{duration:380+Math.random()*170,easing:'cubic-bezier(.2,.65,.35,1)'});
    });
  }
  return <a className="mi" href="#inicio" aria-label="Micael Martins"
    onPointerDown={()=>canvas.current?.getAnimations().forEach(animation=>animation.cancel())}
    onClick={activate}>
    <span className="header-mark">
      {Array.from({length:11},(_,i)=><span className="mark-spark" aria-hidden key={i}/>)}<canvas ref={canvas} data-intro-brand aria-hidden="true" />
    <noscript><span>M</span></noscript></span>
  </a>;
}
