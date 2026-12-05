'use client';
import { useEffect, useState } from 'react';
import { BrandMark } from './brand-mark';
export function Intro() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const covered = [...document.querySelectorAll<HTMLElement>('#site-content')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || sessionStorage.getItem('mi-intro-seen')) { covered.forEach((element) => { element.inert = false; }); setShow(false); return; }
    covered.forEach((element) => { element.inert = true; });
    const fade = window.setTimeout(() => setLeaving(true), 1900);
    const timer = window.setTimeout(() => { sessionStorage.setItem('mi-intro-seen', 'true'); covered.forEach((element) => { element.inert = false; }); setShow(false); }, 2400);
    return () => { window.clearTimeout(fade); window.clearTimeout(timer); covered.forEach((element) => { element.inert = false; }); };
  }, []);
  if (!show) return null;
  return <div className={`intro-screen fixed inset-0 z-50 grid place-items-center bg-surface transition-opacity duration-500 ${leaving ? 'pointer-events-none opacity-0' : 'opacity-100'}`} role="status" aria-live="polite"><BrandMark animated className="h-48 w-48 text-ink sm:h-60 sm:w-60" id="intro-brand" /><span className="sr-only">Abrindo o portfólio de Micael Martins</span></div>;
}
