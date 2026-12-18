import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, type RefObject } from 'react';
import { asset } from './asset';
import './yadda-art.css';

const media = (file: string) => asset('iphone/yadda/' + file);
const cards = [
  ['eu', 'I', '#ffb700'],
  ['ver', 'see', '#45bf59'],
  ['como', 'how', '#d668e5'],
  ['frio', 'cold', '#1cb5e3'],
  ['quem', 'who', '#d668e5'],
  ['lá', 'there', '#1cb5e3'],
  ['comer', 'eat', '#45bf59'],
  ['aquilo', 'that', '#ffb700'],
  ['mesa', 'table', '#ff8657'],
  ['falar', 'talk', '#45bf59'],
  ['carro', 'car', '#ff8657'],
  ['legal', 'cool', '#ff6eb9'],
  ['jogar', 'play', '#45bf59'],
  ['casa', 'home', '#ff8657'],
  ['onde', 'where', '#d668e5'],
  ['beber', 'drink', '#45bf59'],
  ['antes', 'before', '#1cb5e3'],
  ['quente', 'hot', '#1cb5e3'],
  ['café', 'coffee', '#ff8657'],
  ['isto', 'this', '#ffb700'],
  ['não', 'no', '#ff6eb9'],
  ['remédio', 'medicine', '#ff8657'],
  ['bonito', 'beautiful', '#1cb5e3'],
  ['querer', 'want', '#45bf59'],
  ['desculpa', 'sorry', '#ff6eb9'],
  ['celular', 'phone', '#ff8657'],
  ['quando', 'when', '#d668e5'],
  ['sua', 'your', '#ffb700'],
  ['depois', 'after', '#1cb5e3'],
  ['dizer', 'say', '#45bf59'],
  ['bom dia', 'good morning', '#ff6eb9'],
  ['banheiro', 'bathroom', '#ff8657'],
  ['mais', 'more', '#1cb5e3'],
  ['água', 'water', '#ff8657'],
  ['leite', 'milk', '#ff8657'],
  ['por favor', 'please', '#ff6eb9'],
] as const;

function Mosaic({ en }: { en: number }) {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel);
  return (
    <div className="yadda-mosaic" aria-hidden ref={panel} data-visible={visible}>
      <div>
        {Array.from({ length: 10 }, (_, row) => (
          <div className="yadda-ribbon" key={row}>
            {Array.from({ length: 27 }, (_, column) => {
              const [pt, english, tint] = cards[(row % 4) * 9 + (column % 9)];
              const icon = pt
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(' ', '-');
              return (
                <span
                  key={column}
                  style={{
                    backgroundColor: tint,
                    backgroundImage:
                      'url("' + media('cards/' + icon + '.png') + '"),linear-gradient(#ffffff55,transparent)',
                  }}
                >
                  {en ? english : pt}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// The four harmonics of ListeningBlob.swift. Round their velocities to whole
// turns over 16s so that every point meets its starting position at the seam.
function silhouette(phase: number) {
  return (
    'polygon(' +
    Array.from({ length: 72 }, (_, i) => {
      const angle = (i * Math.PI) / 36;
      const offset =
        0.1 * Math.sin(2 * angle + 0.4 + phase) +
        0.12 * Math.sin(3 * angle + 1.7 - phase) +
        0.07 * Math.sin(4 * angle + 2.9 + 2 * phase) +
        0.035 * Math.sin(6 * angle + 0.8 - 5 * phase);
      const r = 38 * (1 + offset);
      return (50 + r * Math.cos(angle)).toFixed(2) + '% ' + (50 + r * Math.sin(angle)).toFixed(2) + '%';
    }).join(',') +
    ')'
  );
}

export function ListeningBlob({ root }: { root: RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const bubble = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({ container: root });
  const top = useTransform(scrollY, [0, 600], ['12%', '48%']);
  const scale = useTransform(scrollY, [0, 480], [1, 0.24]);
  useEffect(() => {
    if (reduced || !bubble.current) return;
    const frames = Array.from({ length: 65 }, (_, i) => ({ clipPath: silhouette((i * Math.PI) / 32) }));
    const animation = bubble.current.animate(frames, { iterations: Infinity, duration: 16000 });
    return () => animation.cancel();
  }, [reduced]);
  return (
    <motion.div className="yadda-blob" aria-hidden style={reduced ? undefined : { top, scale }}>
      <div ref={bubble} className="case-liquid" style={{ clipPath: silhouette(0) }}>
        <span />
      </div>
    </motion.div>
  );
}

export function YaddaHero({ en, onExplore }: { en: number; onExplore: () => void }) {
  const reduced = useReducedMotion();
  const spring = { stiffness: 145, damping: 21 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  return (
    <div className="yadda-hero">
      <Mosaic en={en} />
      <div className="yadda-heading">
        <p className="yadda-label">
          {en ? 'AAC for iPad' : 'CAA para iPad'} <span /> 2026
        </p>
        <h2>YADDA</h2>
        <p className="yadda-lead">
          {en ? (
            <>
              An iPad app that turns pictures into speech. I helped build the{' '}
              <strong>communication board</strong> and <strong>Listening Mode</strong>.
            </>
          ) : (
            <>
              Um app para iPad que transforma imagens em fala. Trabalhei na{' '}
              <strong>prancha de comunicação</strong> e no <strong>Modo Escuta</strong>.
            </>
          )}
        </p>
        <button className="yadda-jump" onClick={onExplore}>
          <ArrowDown size={18} />
          {en ? 'Explore the project' : 'Explore o projeto'}
        </button>
      </div>
      <div
        className="yadda-tablet"
        onPointerMove={(event) => {
          if (reduced || event.pointerType !== 'mouse') return;
          const box = event.currentTarget.getBoundingClientRect();
          rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 10);
          rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -8);
        }}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
        }}
      >
        <motion.figure className="yadda-ipad" style={reduced ? undefined : { rotateX, rotateY }}>
          <Image
            priority
            unoptimized
            src={media(en ? 'prancha-en.jpg' : 'prancha.jpg')}
            width={1600}
            height={1200}
            alt={
              en
                ? 'The YADDA board with picture cards and a sentence ready to speak'
                : 'Prancha do YADDA com cartões ilustrados e a frase “Eu quero água” pronta para falar'
            }
          />
        </motion.figure>
      </div>
    </div>
  );
}
