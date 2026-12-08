'use client';

import { useEffect, useRef, useState } from 'react';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function NavLabel({ label }: { label: string }) {
  const [display, setDisplay] = useState(label);
  const frame = useRef(0);

  function reset() {
    cancelAnimationFrame(frame.current);
    setDisplay(label);
  }

  function animate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    let last = -1;
    const tick = (now: number) => {
      const step = Math.floor((now - start) / 32);
      if (step !== last) {
        setDisplay(Array.from(label, (letter, index) =>
          step >= index + 3 ? letter : alphabet[Math.floor(Math.random() * alphabet.length)]
        ).join(''));
        last = step;
      }
      if (step < label.length + 2) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return <span className="nav-label" onMouseEnter={animate} onMouseLeave={reset}>
    <span>{label}</span>
    <span aria-hidden="true" className="nav-label-effect">{display}</span>
  </span>;
}
