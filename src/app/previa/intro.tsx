'use client';

import { useEffect, useRef, useState } from 'react';

export function Intro() {
  const [show, setShow] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.getElementById('preview-content');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false, finished = false, ready = false;
    let stopAnimation: (() => void) | undefined;
    const abort = new AbortController();
    const overflow = document.body.style.overflow;
    const release = () => {
      if (root) root.inert = false;
      delete document.documentElement.dataset.introActive;
      document.body.style.overflow = overflow;
    };
    const finish = () => {
      if (disposed || finished) return;
      finished = true;
      clearTimeout(deadline);
      abort.abort();
      stopAnimation?.();
      release();
      try { sessionStorage.setItem('previa-orbe-v1', 'true'); } catch {}
      setShow(false);
    };
    // Uma falha de mídia ou importação nunca deve prender a navegação.
    const deadline = window.setTimeout(finish, 15000);
    let seen = false;
    try { seen = !!sessionStorage.getItem('previa-orbe-v1'); } catch {}
    const replay = new URLSearchParams(location.search).get('intro') === '1';
    if (reduced.matches || (seen && !replay) || (location.hash && location.hash !== '#inicio')) {
      finish();
      return () => { disposed = true; clearTimeout(deadline); release(); };
    }
    window.scrollTo({top:0,behavior:'instant'});
    if (root) root.inert = true;
    document.documentElement.dataset.introActive = 'true';
    document.body.style.overflow = 'hidden';
    const onPreference = () => { if (reduced.matches) finish(); };
    reduced.addEventListener('change', onPreference, { signal: abort.signal });
    const onSkip = () => finish();
    window.addEventListener('keydown', event => {
      if (event.key === 'Escape') finish();
    }, { signal: abort.signal });
    window.addEventListener('mi-skip-intro', onSkip, { signal: abort.signal });

    const loaded = document.readyState === 'complete' ? Promise.resolve() :
      new Promise<void>(resolve => {
        window.addEventListener('load', () => resolve(), { once: true, signal: abort.signal });
      });
    const images = [...(root?.querySelectorAll('img') ?? [])]
      .filter(image => image.loading !== 'lazy')
      .map(image => image.decode?.().catch(() => {}));
    Promise.allSettled([loaded, document.fonts.ready, ...images]).then(() => {
      if (!disposed && !finished) ready = true;
    });
    import('./orb-animation').then(({ startOrbIntro }) => {
      if (disposed || finished || !canvas.current) return;
      stopAnimation = startOrbIntro({
        canvas: canvas.current,
        isReady: () => ready,
        getDestination: () => document.querySelector<HTMLElement>('[data-intro-brand]'),
        onTravel: progress => {
          if (backdrop.current) backdrop.current.style.clipPath =
            `inset(0 0 ${progress * 100}% 0)`;
        },
        onComplete: finish,
        onError: finish,
      });
    }).catch(finish);
    return () => {
      disposed = true;
      clearTimeout(deadline);
      abort.abort();
      stopAnimation?.();
      reduced.removeEventListener('change', onPreference);
      window.removeEventListener('mi-skip-intro', onSkip);
      release();
    };
  }, []);

  if (!show) return null;
  return (
    <div className="preview-opening">
      <div className="intro-backdrop" ref={backdrop} />
      <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
      <span className="sr-only" role="status">Carregando o portfólio de Micael Martins</span>
      <button className="intro-skip" type="button"
        onClick={() => window.dispatchEvent(new Event('mi-skip-intro'))}>
        Pular abertura
      </button>
      <noscript><style>{'.preview-opening{display:none}'}</style></noscript>
    </div>
  );
}
