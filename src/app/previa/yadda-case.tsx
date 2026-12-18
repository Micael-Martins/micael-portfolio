import Image from 'next/image';
import { ArrowDown, ArrowLeft, ArrowUpRight, Volume2 } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { asset } from './asset';
import { projectById } from './catalog';
import { useCaseReveal } from './case-motion';
import { yaddaPress } from './yadda-press';
import './yadda-case.css';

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

function ListeningBlob({ root }: { root: RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll({ container: root });
  const top = useTransform(scrollY, [0, 600], ['14%', '48%']);
  const scale = useTransform(scrollY, [0, 600], [1, 0.3]);
  return (
    <motion.div className="yadda-blob" aria-hidden style={reduced ? undefined : { top, scale }}>
      <div className="case-liquid">
        <span />
      </div>
    </motion.div>
  );
}

function Phrase({ en }: { en: number }) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (voice.current) window.speechSynthesis.cancel();
    },
    [],
  );
  function speak(word: string) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return setFailed(true);
    window.speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(word);
    voice.current = line;
    line.lang = en ? 'en-US' : 'pt-BR';
    line.onerror = () => {
      if (voice.current === line) setFailed(true);
    };
    line.onend = () => {
      if (voice.current === line) voice.current = null;
    };
    setFailed(false);
    window.speechSynthesis.speak(line);
  }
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
      </header>
      <ListeningBlob root={root} />
      <div className="yadda-hero">
        <div>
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
          <button
            className="yadda-jump"
            onClick={() => idea.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })}
          >
            <ArrowDown size={18} />
            {en ? 'Explore the project' : 'Explore o projeto'}
          </button>
        </div>
        <figure className="yadda-ipad">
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
        </figure>
      </div>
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
        <Phrase en={en} />
      </section>
      <section className="yadda-inner yadda-listen">
        <figure className="yadda-ipad">
          <video
            controls
            muted
            playsInline
            preload="none"
            poster={media(en ? 'escuta-en.jpg' : 'escuta.jpg')}
            src={media('escuta-tutorial.mp4')}
            aria-label={en ? 'Listening Mode walkthrough in Portuguese' : 'Demonstração do Modo Escuta'}
          />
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
          </figure>
          <div className="yadda-memories">
            <figure>
              <Image
                unoptimized
                src={media('pucrs.webp')}
                width={900}
                height={1200}
                alt={en ? 'Our group at PUCRS in Porto Alegre' : 'Nosso grupo na PUCRS, em Porto Alegre'}
              />
            </figure>
            <figure>
              <Image
                unoptimized
                src={media('retrato.webp')}
                width={675}
                height={1200}
                alt={en ? 'Micael at PUCRS' : 'Micael na PUCRS'}
              />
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
    </article>
  );
}
