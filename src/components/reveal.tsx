'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: .055 } },
};

const item: Variants = {
  hidden: { opacity: .72, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: .32, ease: [.23, 1, .32, 1] } },
};

export function Cascade({ children, className, as = 'div', waitForIntro = false }: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ol' | 'ul';
  waitForIntro?: boolean;
}) {
  const target = useRef<HTMLElement>(null);
  const visible = useInView(target, { once: true, amount: 'some', margin: '0px 0px -32px 0px' });
  const reduced = useReducedMotion();
  const [introFinished, setIntroFinished] = useState(!waitForIntro);
  const Root = motion[as];
  const track = useCallback((node: HTMLElement | null) => { target.current = node; }, []);

  useEffect(() => {
    if (!waitForIntro) return;
    const root = document.getElementById('site-content');
    if (!root?.inert) {
      setIntroFinished(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (!root.inert) {
        setIntroFinished(true);
        observer.disconnect();
      }
    });
    observer.observe(root, { attributeFilter: ['inert'] });
    return () => observer.disconnect();
  }, [waitForIntro]);

  return (
    <Root
      ref={track}
      className={className}
      variants={group}
      initial="hidden"
      animate={reduced || (introFinished && visible) ? 'visible' : 'hidden'}
    >
      {children}
    </Root>
  );
}

export function CascadeItem({ children, as = 'div', className }: {
  children: ReactNode;
  as?: 'div' | 'li' | 'h1' | 'figure';
  className?: string;
}) {
  const reduced = useReducedMotion();
  const Item = motion[as];

  return <Item className={`cascade-item${className ? ` ${className}` : ''}`} variants={reduced ? undefined : item}>{children}</Item>;
}
