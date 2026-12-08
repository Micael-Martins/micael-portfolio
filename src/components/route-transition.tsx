'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  useEffect(() => { setLeaving(false); }, [pathname]);
  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target as Element;
    const anchor = target.closest('a');
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download') || anchor.hasAttribute('data-app-launch')) return;
    const url = new URL(anchor.href);
    if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
    event.preventDefault();
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => router.push(url.pathname + url.search + url.hash), reduce ? 0 : 240);
  }
  return <div onClickCapture={handleClick}><motion.div animate={{ opacity: leaving ? 0 : 1 }} initial={{ opacity: 1 }} transition={{ duration: reduce ? 0 : .24, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div></div>;
}
