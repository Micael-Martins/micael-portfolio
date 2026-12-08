'use client';

import { useId, useState } from 'react';
import { SiFigma, SiReact, SiSwift, SiTypescript } from 'react-icons/si';
import { technologies } from '@/content/technologies';

const icons = [SiSwift, SiSwift, SiReact, SiTypescript, SiFigma];

export function TechnologyStrip() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? selected;
  const technology = technologies[active];
  const detailId = useId();

  return (
    <section id="tecnologias" className="technology section-space">
      <div className="container-shell">
        <h2>Tecnologias que utilizo</h2>
        <ul className="tech-choices">
          {technologies.map(({ name }, index) => {
            const Icon = icons[index];
            return <li key={name}>
              <button type="button" aria-pressed={selected === index} aria-controls={detailId}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreview(index); }}
                onPointerLeave={() => setPreview(null)}
                onFocus={() => setPreview(index)} onBlur={() => setPreview(null)}
                onClick={() => { setSelected(index); setPreview(null); }}>
                <Icon aria-hidden="true" /><span>{name}</span>
              </button>
            </li>;
          })}
        </ul>
        <div className="tech-detail" id={detailId} aria-live="polite">
          <h3>{technology.name}</h3>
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
