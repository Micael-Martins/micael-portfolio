'use client';

import { useEffect, useRef } from 'react';

export function HeaderMark() {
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
  return <span className="header-mark"><canvas ref={canvas} data-intro-brand aria-hidden="true" />
    <noscript><span>M</span></noscript></span>;
}
