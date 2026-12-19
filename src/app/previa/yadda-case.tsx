import SoundToggle from './sound-toggle';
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
import { YaddaHero } from './yadda-art';

const media = (file: string) => asset('iphone/yadda/' + file);
const project = projectById('yadda');

const work = [
  [
    'Inteligência local no ritmo da conversa',
    'On-device intelligence at conversation speed',
    'Otimizei as respostas da inteligência local com Foundation Models. Nos meus testes, o tempo caiu de cerca de 15–16 segundos para uma média de 1,5 segundo, chegando a 2–3 segundos nas respostas mais demoradas. Essa redução ajudou o Modo Escuta a acompanhar o ritmo de uma conversa.',
    'I optimized on-device responses with Foundation Models. In my tests, response time dropped from roughly 15–16 seconds to an average of 1.5 seconds, reaching 2–3 seconds for slower replies. This helped Listening Mode keep pace with a conversation.',
  ],
  [
    'Carregamento e reorganização da prancha',
    'Board loading and layout changes',
    'Trabalhei na performance do carregamento inicial e do recarregamento da prancha ao alterar o número de colunas, para reduzir a espera tanto ao abrir o app quanto ao ajustar sua apresentação.',
    'I improved performance during initial loading and when reloading the board after changing its column count, reducing the wait both when opening the app and when adjusting its layout.',
  ],
  [
    'Componentes e interface',
    'Components and interface',
    'Fui um dos principais responsáveis pelo front-end do YADDA. Desenvolvi componentes da interface, incluindo os das pastas, e refinei detalhes visuais da prancha.',
    'I was one of the main contributors to YADDA’s front end. I built interface components, including folder components, and refined visual details on the board.',
  ],
  [
    'Interface e transição do Modo Escuta',
    'Listening Mode interface and transition',
    'Fui o principal responsável pela interface do Modo Escuta, com exceção do orbe, criado por outro integrante da equipe. Também desenvolvi o motion da transição entre a tela inicial e a sessão de escuta.',
    'I was primarily responsible for the Listening Mode interface, except for the orb, which another team member created. I also developed the animated transition from the initial screen to the listening session.',
  ],
  [
    'Resolução de problemas em equipe',
    'Solving problems together',
    'Fui uma referência técnica para a equipe na investigação de problemas que as sugestões de IA não conseguiam resolver. Combinei essas ferramentas com análise própria para entender as causas, avaliar alternativas e ajudar os colegas a chegar a soluções.',
    'I became a technical point of reference for teammates investigating problems that AI suggestions could not resolve. I combined these tools with my own analysis to understand causes, evaluate alternatives and help the team find solutions.',
  ],
  [
    'Requisitos e regras de negócio',
    'Requirements and business rules',
    'Participei ativamente da definição de requisitos funcionais, não funcionais e regras de negócio. Essa participação ajudou a transformar as necessidades do projeto em comportamentos concretos do aplicativo.',
    'I actively contributed to functional requirements, non-functional requirements and business rules. This helped turn the project’s needs into concrete application behavior.',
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
        <div className="case-actions"><SoundToggle en={en}/>
        <a href={project.url}>
          App Store <ArrowUpRight size={16} />
        </a></div>
        <motion.span className="yadda-progress" aria-hidden style={{ scaleX: scrollYProgress }} />
      </header>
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
                data-sound-content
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
              ? 'I worked with my team at Apple Developer Academy at UCB. My main contributions were the front end, the Listening Mode interface and performance improvements across the board and on-device intelligence.'
              : 'Desenvolvi o YADDA em equipe na Apple Developer Academy da UCB. Minhas principais contribuições foram o front-end, a interface do Modo Escuta e as melhorias de performance da prancha e da inteligência local.'}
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
          <h3>
            {new Intl.ListFormat(en ? 'en' : 'pt-BR').format(project.team?.split(', ') ?? [])}.
          </h3>
          <Phrase en={en} />
        </div>
      </footer>
    </article>
  );
}
