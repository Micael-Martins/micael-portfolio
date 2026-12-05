'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { projects } from '@/content/projects';
function AppGrid() { return <div className="grid grid-cols-3 gap-x-5 gap-y-8">{projects.map((project) => <Link key={project.slug} href={`/projetos/${project.slug}`} className="group flex flex-col items-center gap-2 text-center focus-visible:rounded-xl" aria-label={`Abrir projeto ${project.name}`}><span className={`grid h-16 w-16 place-items-center rounded-[1.3rem] border border-white/30 text-2xl font-bold text-ink shadow-sm transition-transform group-hover:-translate-y-1 sm:h-20 sm:w-20 ${project.tint === 'mint' ? 'bg-[var(--project-mint)]' : project.tint === 'peach' ? 'bg-[var(--project-peach)]' : 'bg-[var(--project-blue)]'}`}>{project.name.slice(0, 1)}</span><span className="text-xs font-medium text-white sm:text-sm">{project.name}</span></Link>)}</div>; }
export function PhoneShowcase() {
  const section = useRef<HTMLElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const seed = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!section.current || !phone.current || !seed.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 767px)').matches) return;
    let ctx: { revert: () => void } | undefined;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, scrollModule]) => {
      const gsap = gsapModule.gsap;
      gsap.registerPlugin(scrollModule.ScrollTrigger);
      if (!section.current || !phone.current || !seed.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(phone.current, { scale: .16, y: -90, opacity: 0 }, { scale: 1, y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top 85%', end: 'top 20%', scrub: true, invalidateOnRefresh: true } });
        gsap.to(seed.current, { opacity: 0, scale: 1.5, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top 85%', end: 'top 35%', scrub: true } });
      }, section.current);
    });
    return () => ctx?.revert();
  }, []);
  return <section id="projetos" ref={section} className="relative overflow-hidden bg-[var(--surface-dark)] py-24 text-white md:py-36" aria-labelledby="project-title"><div className="container-shell grid items-center gap-14 md:grid-cols-[1fr_1fr]"><div className="max-w-xl"><p className="eyebrow mb-6 text-accent">Projetos mobile</p><h2 id="project-title" className="text-display section-title">Uma vitrine para explorar.</h2><p className="mt-8 text-lg leading-relaxed text-white/75">Escolha um aplicativo para abrir sua história. Os projetos e dados desta versão são demonstrativos.</p></div><div className="relative mx-auto w-full max-w-sm md:max-w-[340px]"><div ref={seed} className="phone-seed pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-36 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent md:block" aria-hidden="true"/><div ref={phone} className="hidden aspect-[.53] w-full rounded-[2.6rem] border-[9px] border-[var(--showcase-bezel)] bg-[var(--showcase-device)] p-4 shadow-[0_35px_80px_rgba(0,0,0,.3)] md:block"><div className="mx-auto mb-12 h-5 w-24 rounded-full bg-[var(--showcase-bezel)]" aria-hidden="true"/><div className="px-3"><p className="mb-8 text-sm text-white/70">Projetos de Micael</p><AppGrid /></div></div><div className="min-h-[470px] rounded-[2rem] bg-[var(--showcase-device)] px-6 py-12 md:hidden"><p className="mb-2 text-sm text-white/60">Sua home, seus próximos projetos</p><h3 className="mb-12 text-3xl font-semibold tracking-tight">Escolha um app.</h3><AppGrid /></div></div></div></section>;
}
