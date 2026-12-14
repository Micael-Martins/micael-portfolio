import { useEffect, useRef } from 'react';
import { BrandMark } from '@/components/brand-mark';

// The approved study uses two sampled outlines and a moving rounded tip.
export function Signature() {
  const wrapper = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = wrapper.current!;
    const [m, stem] = el.querySelectorAll('path');
    const finishedM = m.getAttribute('d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const trail = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    trail.setAttribute('stroke', 'currentColor');
    trail.setAttribute('stroke-width', '3');
    trail.setAttribute('x1', '420');
    trail.setAttribute('x2', '420');
    stem.after(trail);
    type Point = { x: number; y: number };
    const stemTop = 160;
    const baseline = 344;

    function sampleOutline(data: string, count: number) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", data);
      const length = path.getTotalLength();
      return Array.from({ length: count + 1 }, (_, index) =>
        path.getPointAtLength(length * index / count));
    }

    // Each pair follows opposite edges of the finished M through the same turn.
    // They meet at a single rounded brush tip, so no two ink surfaces overlap.
    const inkSections: [number, string, string][] = [
      [123, "M203 337 V151", "M233 337 V151"],
      [29, "M203 151 V133 C203 119 219 113 229 124 L247.2 147.82", "M233 151 V174 Q233 167 237 172"],
      [61, "M247.2 147.82 L297 213", "M237 172 L281 231.1724"],
      [17, "M297 213 Q300.5 217.5 304 217.5", "M281 231.1724 L295 250 Q299.5 256 304 256"],
      [20, "M304 217.5 Q307.5 217.5 311 213", "M304 256 Q308.5 256 313 250 L326 232.0167"],
      [70, "M311 213 L379 124", "M326 232.0167 L373 167"],
    ];
    const edgeA: DOMPoint[] = [];
    const edgeB: DOMPoint[] = [];
    for (const [steps, outer, inner] of inkSections) {
      const cut = edgeA.length ? 1 : 0;
      edgeA.push(...sampleOutline(outer, steps).slice(cut));
      edgeB.push(...sampleOutline(inner, steps).slice(cut));
    }
    const tipSteps = 24;
    const shoulder = sampleOutline("M379 124 C389 113 405 119 405 133 V136 Q405 141 401 144 L379 161 Q376 163 373 167", tipSteps);
    const heel = sampleOutline("M233 337 Q233 344 226 344 H210 Q203 344 203 337", 18);

    // Each key sets time, distance along the M and speed at the turn.
    // The first and last strokes are quick, with a slower diagonal between them.
    const drawKeys = [
      [0.10, 0.00, 0.00],
      [0.40, 0.45, 0.42],
      [0.92, 0.72, 0.46],
      [1.18, 1.00, 0.00],
    ];
    const stemStart = 1.42;
    const stemLanding = 1.62;
    const stemDuration = stemLanding - stemStart;
    const trailStart = stemStart + .22 * stemDuration;
    const trailPeak = stemStart + .78 * stemDuration;
    const trailEnd = stemLanding + .18;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const ramp = (time: number, start: number, end: number) => clamp((time - start) / (end - start));
    const smooth = (value: number) => value * value * (3 - 2 * value);
    const pulse = (time: number, start: number, peak: number, end: number) =>
      smooth(ramp(time, start, peak)) * (1 - smooth(ramp(time, peak, end)));
    const dropDistance = (progress: number) => .24 * progress + .76 * progress ** 2.4;

    function drawnDistance(time: number) {
      for (let index = 1; index < drawKeys.length; index++) {
        const [end, endDistance, endSpeed] = drawKeys[index];
        if (time > end) continue;
        const [start, startDistance, startSpeed] = drawKeys[index - 1];
        const u = ramp(time, start, end);
        const interval = end - start;
        // Cubic Hermite interpolation keeps speed continuous across sections.
        return (1 - smooth(u)) * startDistance + smooth(u) * endDistance
          + interval * u * (1 - u) * ((1 - u) * startSpeed - u * endSpeed);
      }
      return 1;
    }

    function interpolate(a: Point, b: Point, progress: number) {
      return { x: a.x + (b.x - a.x) * progress, y: a.y + (b.y - a.y) * progress };
    }

    function drawM(progress: number) {
      if (progress === 0 || progress === 1) {
        m.setAttribute("d", progress === 1 ? finishedM : "");
        return;
      }

      const position = progress * (edgeA.length - 1);
      const last = Math.floor(position);
      const a = interpolate(edgeA[last], edgeA[last + 1], position - last);
      const b = interpolate(edgeB[last], edgeB[last + 1], position - last);
      const width = Math.hypot(b.x - a.x, b.y - a.y);
      // A wider section at a turn needs a shallower cap to avoid a bulge.
      const depth = Math.min(15, width / 2, 1180 / width ** 1.3);
      const normalX = (b.y - a.y) / width;
      const normalY = (a.x - b.x) / width;
      const finish = smooth(ramp(progress, .94, 1));
      const contact = smooth(ramp(progress, 0, .037));

      const points: Point[] = edgeA.slice(0, last + 1);
      for (let index = 0; index <= tipSteps; index++) {
        const fraction = index / tipSteps;
        const angle = fraction * Math.PI;
        const beam = interpolate(a, b, (1 - Math.cos(angle)) / 2);
        const curve = Math.sin(angle) * depth;
        const roundTip = { x: beam.x + normalX * curve, y: beam.y + normalY * curve };
        const offset = interpolate({ x: a.x - 379, y: a.y - 124 }, { x: b.x - 373, y: b.y - 167 }, fraction);
        const finalTip = { x: shoulder[index].x + offset.x, y: shoulder[index].y + offset.y };
        points.push(interpolate(roundTip, finalTip, finish));
      }
      points.push(...edgeB.slice(0, last + 1).reverse(), ...heel.slice(1));

      const coordinates = points.map(({ x, y }) =>
        `${(218 + (x - 218) * contact).toFixed(2)} ${(baseline + (y - baseline) * contact).toFixed(2)}`);
      m.setAttribute("d", `M${coordinates.join(" L")}Z`);
    }

    function render(time: number) {
      drawM(drawnDistance(time));
      const down = ramp(time, stemStart, stemLanding);
      const inkY = stemTop + (baseline - stemTop) * dropDistance(down);

      stem.style.clipPath = 'inset(0 0 ' + ((baseline - inkY) / 260 * 100 + (down < 1 ? 8 : 0)) + '% 0)';
      trail.setAttribute('y1', String(Math.max(stemTop, inkY - 62)));
      trail.setAttribute('y2', String(inkY - 5));
      trail.setAttribute('opacity', String(.68 * pulse(time, trailStart, trailPeak, trailEnd)));
    }
    let frame = 0;
    function draw() {
      cancelAnimationFrame(frame);
      const start = performance.now();
      function tick(now: number) {
        const seconds = reduced.matches ? 2 : (now - start) / 1000;
        render(seconds);
        if (seconds < 1.85) frame = requestAnimationFrame(tick);
      }
      tick(start);
    }
    draw();
    el.addEventListener('pointerenter', draw);
    return () => {
      cancelAnimationFrame(frame);
      m.setAttribute('d', finishedM);
      stem.style.clipPath = '';
      trail.remove();
      el.removeEventListener('pointerenter', draw);
    };
  }, []);
  return <span ref={wrapper}><BrandMark id="preview-mi" /></span>;
}
