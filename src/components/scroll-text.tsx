'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

function Letter({ character, progress, start, end }: {
  character: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [.72, 1]);
  return <motion.span style={{ opacity }}>{character}</motion.span>;
}

export function ScrollText({ text }: { text: string }) {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: paragraph, offset: ['start 0.94', 'end 0.66'] });
  const words = text.split(' ');
  const offsets = words.map((_, index) => words.slice(0, index).reduce((sum, word) => sum + word.length + 1, 0));

  return (
    <p className="about-text" ref={paragraph}>
      {reduced ? text : <>
        <span className="sr-only">{text}</span>
        <span className="scroll-text" aria-hidden="true">
          {words.map((word, index) => {
            const start = offsets[index];
            return <span key={index} className="inline-block">{Array.from(word).map((character, i) => (
              <Letter key={i} character={character} progress={scrollYProgress} start={(start + i) / text.length * .78} end={(start + i) / text.length * .78 + .22} />
            ))}</span>;
          }).reduce<React.ReactNode[]>((parts, word, i) => [...parts, i ? ' ' : null, word], [])}
        </span>
      </>}
    </p>
  );
}
