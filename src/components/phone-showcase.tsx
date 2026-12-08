'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Compass, Sun, Orbit } from 'lucide-react';
import { projects, type Project } from '@/content/projects';

const icons = [Compass, Sun, Orbit];

export function PhoneShowcase() {
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const opening = useRef(false);
  const [app, setApp] = useState<Project | null>(null);
  const router = useRouter();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const iconOpacity = useTransform(scrollYProgress, [.65, 1], [.78, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [.84, 1]);

  async function open(event: React.MouseEvent<HTMLAnchorElement>, project: Project) {
    if (reduced || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const panel = overlay.current;
    const bounds = screen.current?.getBoundingClientRect();
    if (!panel || !bounds || !panel.animate) return;
    event.preventDefault();
    if (opening.current) return;
    opening.current = true;
    setApp(project);
    const icon = event.currentTarget.querySelector('.app-icon')?.getBoundingClientRect();
    const from = (rect: DOMRect) => `translate(${rect.left}px, ${rect.top}px) scale(${rect.width / window.innerWidth}, ${rect.height / window.innerHeight})`;
    try {
      await panel.animate([
        { transform: icon ? from(icon) : from(bounds), opacity: .7 },
        { transform: from(bounds), opacity: 1 },
        { transform: from(bounds), opacity: 1, offset: .54 },
        { transform: 'none', opacity: 1 },
      ], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).finished;
      router.push(`/projetos/${project.slug}`);
    } catch {
      setApp(null);
      opening.current = false;
    }
  }

  return (
    <section id="projetos" className="showcase section-space" aria-labelledby="project-title">
      <div className="container-shell showcase-inner">
        <div className="showcase-copy">
          <h2 id="project-title">Projetos <br />mobile.</h2>
          <p>Abra um app para conhecer o projeto.</p>
          <span>Cases demonstrativos</span>
        </div>
        <div className="device-stage" ref={stage}>
          <motion.div className="phone-frame" style={reduced ? undefined : { rotateX, scale }}>
            <div className="phone-screen" ref={screen}>
              <div className="phone-camera" aria-hidden="true" />
              <motion.ul className="app-grid" style={reduced ? undefined : { opacity: iconOpacity }}>
                {projects.map((project, i) => {
                  const Icon = icons[i];
                  return <li key={project.slug}><Link
                    data-app-launch href={`/projetos/${project.slug}`}
                    aria-label={`Abrir projeto ${project.name}`}
                    onClick={(event) => void open(event, project)}>
                    <motion.span className="app-icon" data-tint={project.tint} whileTap={reduced ? undefined : { scale: .94 }}><Icon aria-hidden="true" /></motion.span>
                    {project.name}
                  </Link></li>;
                })}
              </motion.ul>
            </div>
          </motion.div>
        </div>
      </div>
      <span className="sr-only" role="status">{app ? `Abrindo ${app.name}` : ''}</span>
      <div className="app-expansion" data-open={Boolean(app)} data-tint={app?.tint} ref={overlay} aria-hidden="true">
        {app?.name}
      </div>
    </section>
  );
}
