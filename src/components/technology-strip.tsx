'use client';

import { useId, useState } from 'react';
import { SiFigma, SiReact, SiSwift, SiTypescript } from 'react-icons/si';
import { motion, useReducedMotion } from 'motion/react';
import { Cascade, CascadeItem } from './reveal';
import { technologies } from '@/content/technologies';

const icons = [SiSwift, SiSwift, SiReact, SiTypescript, SiFigma];

export function TechnologyStrip() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? selected;
  const technology = technologies[active];
  const reduced = useReducedMotion();
  const detailId = useId();

  return (
    <section id="tecnologias" className="technology section-space">
      <div className="container-shell">
        <h2>Tecnologias que utilizo</h2>
        <Cascade as="ul" className="tech-choices">
          {technologies.map(({ name }, index) => {
            const Icon = icons[index];
            return <CascadeItem as="li" key={name}>
              <motion.button type="button" whileTap={reduced ? undefined : { scale: .98 }} data-preview={preview === index} aria-pressed={selected === index} aria-controls={detailId}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreview(index); }}
                onPointerLeave={() => setPreview(null)}
                onClick={() => { setSelected(index); setPreview(null); }}>
                <Icon aria-hidden="true" /><span>{name}</span>
              </motion.button>
            </CascadeItem>;
          })}
        </Cascade>
        <div className="tech-detail" id={detailId} aria-live="polite">
          <motion.h3 key={technology.name} initial={reduced ? false : { opacity: .65, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .16 }}>{technology.name}</motion.h3>
          <dl>
            <div><dt>Experiência</dt><dd>{technology.experience}</dd></div>
            <div><dt>Projetos</dt><dd>{technology.projectCount}</dd></div>
            <div><dt>Capacidade</dt><dd>{technology.capability}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
