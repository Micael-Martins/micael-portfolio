import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Volume2, ZoomIn, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useEffect, useRef, type RefObject, type ReactNode } from 'react';
import { asset } from './asset';
import { projectById } from './catalog';
import { useCaseReveal } from './case-motion';
import { yaddaPress } from './yadda-press';
import './yadda-case.css';
import { YaddaBoard, useYaddaVoice } from './yadda-board';
import { ListeningBlob, YaddaHero } from './yadda-art';

const media = (file: string) => asset('iphone/yadda/' + file);
const project = projectById('yadda');

const work = [
  [
    'Vocabulário e dados',
    'Vocabulary and data',
    'Criei os modelos de dados em SwiftData e implementei a criação, a edição e a exclusão de categorias com confirmação.',
    'I built the SwiftData models and added tools to create, edit and delete categories with confirmation.',
  ],
  [
    'Cores e imagens',
    'Color and imagery',
    'Implementei a paleta global do app, integrei as imagens aos cartões e ajustei os degradês da prancha.',
    'I implemented the app-wide palette, integrated pictures into the cards and refined the gradients on the board.',
  ],
  [
    'Abertura da prancha',
    'Opening the board',
    'Dei prioridade ao carregamento inicial da prancha e corrigi um problema que fazia a tela entrar em loop ao abrir.',
    'I prioritized loading the board at launch and fixed a loop that could occur when opening it.',
  ],
  [
    'Sugestões e arrasto',
    'Suggestions and drag gestures',
    'Refinei as sugestões do Modo Escuta e a forma de arrastar palavras até o ponto desejado da frase. Também ajustei a criação de cartões a partir da fala transcrita.',
    'I refined Listening Mode suggestions and how words are dragged to a specific point in a sentence. I also improved how cards are created from transcribed speech.',
  ],
  [
    'Animação da escuta',
    'Listening animation',
    'Trabalhei na animação da bolha que vira o controle de escuta, sincronizei as cores com a paleta escolhida e ajustei a volta para acompanhar o ritmo da entrada.',
    'I worked on the animation that turns the blob into the listening control, matched its colors to the selected palette and timed the return to mirror the entrance.',
  ],
] as const;

function EventPhoto({ children, en, label }: { children: ReactNode; en: number; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="yadda-photo"
        aria-label={(en ? 'Enlarge photo of ' : 'Ampliar foto de ') + label}
        onClick={() => dialog.current?.showModal()}
      >
        {children}
        <ZoomIn aria-hidden />
      </button>
      <dialog
        className="yadda-lightbox"
        aria-label={label}
        ref={dialog}
        onCancel={(event) => event.stopPropagation()}
        onClick={() => dialog.current?.close()}
      >
        <button type="button" aria-label={en ? 'Close photo' : 'Fechar foto'}>
          <X />
        </button>
        {children}
      </dialog>
    </>
  );
}

function Tutorial({ root, en }: { root: RefObject<HTMLElement | null>; en: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    let resume = !reduced;
    function pause() {
      if (visible) resume = false;
    }
    function play() {
      resume = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.4;
        if (!visible) video.pause();
        else if (resume)
          void video.play().catch(() => {
            resume = false;
          });
      },
      { root: root.current, threshold: [0, 0.4] },
    );
    video.addEventListener('pause', pause);
    video.addEventListener('play', play);
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('pause', pause);
      video.removeEventListener('play', play);
      video.pause();
    };
  }, [root, reduced]);
  return (
    <video
      ref={ref}
      controls
      muted
      playsInline
      preload="none"
      poster={media(en ? 'escuta-en.jpg' : 'escuta.jpg')}
      src={media('escuta-tutorial.mp4')}
      aria-label={en ? 'Listening Mode walkthrough in Portuguese' : 'Demonstração do Modo Escuta'}
    />
  );
}

function Phrase({ en }: { en: number }) {
  const reduced = useReducedMotion();
  const { failed, speak } = useYaddaVoice(en);
  const words = en ? ['independence', 'to', 'communicate'] : ['autonomia', 'para', 'se comunicar'];
  return (
    <div className="yadda-phrase">
      <div role="group" aria-label={words.join(' ')}>
        {words.map((word, i) => (
          <motion.button
            key={word}
            onClick={() => speak(word)}
            initial={reduced ? false : { opacity: 0, y: 32, rotate: -10, scale: 0.7 }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: 0,
              scale: 1,
              transition: { type: 'spring', bounce: 0.45, visualDuration: 0.3, delay: i * 0.08 },
            }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={reduced ? undefined : { y: -6, rotate: i === 1 ? 2 : -2 }}
            whileTap={reduced ? undefined : { scale: 0.88 }}
            transition={{ type: 'spring', bounce: 0.5, visualDuration: 0.3 }}
          >
            {word}
          </motion.button>
        ))}
      </div>
      <p role="status">
        <Volume2 size={18} />
        {failed
          ? en
            ? 'Voice unavailable on this device.'
            : 'Voz indisponível neste dispositivo.'
          : en
            ? 'Tap a card to hear it.'
            : 'Toque em um cartão para ouvir.'}
      </p>
    </div>
  );
}

export default function YaddaCase({ en, onClose }: { en: number; onClose: () => void }) {
  const root = useRef<HTMLElement>(null);
  const idea = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ container: root });
  useCaseReveal(root, en);
  return (
    <article className="yadda-case" lang={en ? 'en' : 'pt-BR'} ref={root}>
      <header className="yadda-controls">
        <button onClick={onClose}>
          <ArrowLeft size={19} />
          {en ? 'Projects' : 'Projetos'}
        </button>
        <a href={project.url}>
          App Store <ArrowUpRight size={16} />
        </a>
        <motion.span className="yadda-progress" aria-hidden style={{ scaleX: scrollYProgress }} />
      </header>
      <ListeningBlob root={root} />
      <YaddaHero
        en={en}
        onExplore={() => idea.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })}
      />
      <div className="case-tech">
        <span>{en ? 'Technologies' : 'Tecnologias'}</span>
        <ul>
          {['iPadOS', 'SwiftUI', 'SwiftData', 'Metal'].map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
      <section ref={idea} className="yadda-inner yadda-idea">
        <div className="yadda-split">
          <div>
            <p className="yadda-label">{en ? 'The board' : 'A prancha'}</p>
            <h3>{en ? 'A voice, one card at a time.' : 'Uma voz, cartão por cartão.'}</h3>
          </div>
          <p>
            {en
              ? 'YADDA is an Augmentative and Alternative Communication (AAC) app. On the board, you can choose pictures, type words or combine both. When your sentence is ready, the iPad reads it aloud.'
              : 'O YADDA é um app de Comunicação Aumentativa e Alternativa (CAA). Na prancha, você pode escolher imagens, digitar palavras ou combinar as duas coisas. Quando a frase está pronta, o iPad lê em voz alta.'}
          </p>
        </div>
        <YaddaBoard en={en} />
      </section>
      <section className="yadda-inner yadda-listen">
        <figure className="yadda-ipad">
          <Tutorial root={root} en={en} />
        </figure>
        <div>
          <p className="yadda-label">{en ? 'Listening Mode' : 'Modo Escuta'}</p>
          <h3>{en ? '“What would you like?”' : '“Qual é o seu pedido?”'}</h3>
          <p>
            {en
              ? 'The iPad transcribes the question and suggests words for a reply. You can drag them into a sentence, type your own answer and decide when to speak.'
              : 'O iPad transcreve a pergunta e sugere palavras para a resposta. Você pode arrastá-las para montar uma frase, escrever por conta própria e decidir quando falar.'}
          </p>
        </div>
      </section>
      <section className="yadda-event">
        <div className="yadda-inner">
          <div className="yadda-split">
            <div>
              <p className="yadda-label">{en ? 'Recognition' : 'Reconhecimento'}</p>
              <h3>{en ? 'YADDA took us to Porto Alegre.' : 'O YADDA nos levou a Porto Alegre.'}</h3>
            </div>
            <p>
              {en
                ? 'In Porto Alegre, our team was one of five that presented their apps to the press. The graduation ceremony at Tecnopuc, on the PUCRS campus, brought together 230 students from five Apple Developer Academy locations.'
                : 'Em Porto Alegre, nossa equipe foi uma das cinco que apresentaram seus apps à imprensa. A formatura da Apple Developer Academy reuniu 230 estudantes de cinco unidades no Tecnopuc, na PUCRS.'}
            </p>
          </div>
          <figure className="yadda-stage">
            <EventPhoto en={en} label={en ? 'graduation' : 'formatura'}>
              <Image
                unoptimized
                src={media('palco.webp')}
                width={2096}
                height={1179}
                alt={
                  en
                    ? 'Graduates on stage under the five app icons, with YADDA in the center'
                    : 'Formandos no palco diante dos cinco ícones de aplicativos, com o YADDA ao centro'
                }
              />
            </EventPhoto>
          </figure>
          <div className="yadda-memories">
            <figure>
              <EventPhoto en={en} label={en ? 'our group' : 'nosso grupo'}>
                <Image
                  unoptimized
                  src={media('pucrs.webp')}
                  width={900}
                  height={1200}
                  alt={en ? 'Our group at PUCRS in Porto Alegre' : 'Nosso grupo na PUCRS, em Porto Alegre'}
                />
              </EventPhoto>
            </figure>
            <figure>
              <EventPhoto en={en} label={en ? 'Micael at PUCRS' : 'Micael na PUCRS'}>
                <Image
                  unoptimized
                  src={media('retrato.webp')}
                  width={675}
                  height={1200}
                  alt={en ? 'Micael at PUCRS' : 'Micael na PUCRS'}
                />
              </EventPhoto>
            </figure>
            <figure>
              <video
                controls
                playsInline
                preload="none"
                src={media('graduation.mp4')}
                poster={media('graduation.webp')}
                aria-label={
                  en
                    ? 'Micael presenting at graduation in Portuguese'
                    : 'Micael na apresentação da Graduation'
                }
              />
              <figcaption>
                {en ? 'My graduation presentation' : 'Minha apresentação na Graduation'}
              </figcaption>
            </figure>
          </div>
          <div className="yadda-split yadda-press">
            <div>
              <p className="yadda-label">{en ? 'Press coverage' : 'Na imprensa'}</p>
              <h3>{en ? 'Interviews and stories.' : 'Entrevistas e reportagens.'}</h3>
              <p>
                {en
                  ? 'Our team showed reporters how Listening Mode suggests words in the middle of a conversation.'
                  : 'Nossa equipe mostrou à imprensa como o Modo Escuta sugere palavras no meio de uma conversa.'}
              </p>
            </div>
            <aside>
              {yaddaPress.map((item) => (
                <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
                  <span>
                    <small>{item.name}</small>
                    {item.title[en]}
                  </span>
                  <ArrowUpRight size={22} />
                </a>
              ))}
            </aside>
          </div>
        </div>
      </section>
      <section className="yadda-inner yadda-work">
        <div className="yadda-split">
          <div>
            <p className="yadda-label">{en ? 'My work' : 'Meu trabalho'}</p>
            <h3>{en ? 'From the board to Listening Mode.' : 'Da prancha ao Modo Escuta.'}</h3>
          </div>
          <p>
            {en
              ? 'I worked with my team at Apple Developer Academy at UCB. My contributions ranged from how we stored the vocabulary to the motion that tells you when the iPad is listening.'
              : 'Desenvolvi o YADDA em equipe na Apple Developer Academy da UCB. Meu trabalho foi da organização do vocabulário à animação que indica quando o iPad está ouvindo.'}
          </p>
        </div>
        <dl>
          {work.map(([pt, enTitle, copy, translation]) => (
            <div key={pt}>
              <dt>{en ? enTitle : pt}</dt>
              <dd>{en ? translation : copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <footer className="yadda-team">
        <div className="yadda-inner">
          <p className="yadda-label">{en ? 'Built together' : 'Construído em equipe'}</p>
          <h3>Apple Developer Academy · UCB · 2026</h3>
          <p>
            {en ? 'With' : 'Com'}{' '}
            {new Intl.ListFormat(en ? 'en' : 'pt-BR').format(project.team?.split(', ') ?? [])}.
          </p>
          <Phrase en={en} />
        </div>
      </footer>
    </article>
  );
}
