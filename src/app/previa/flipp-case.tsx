import SoundToggle from './sound-toggle';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowUpRight, Pause, Play } from "lucide-react";
import { asset } from "./asset";
import { projectById } from "./catalog";
import "./flipp-case.css";
import {useCaseReveal} from "./case-motion";

const store = projectById("flipp").url;

const work = [
  [
    "Produto e pesquisa",
    "Product and research",
    "Explorei como marcar o ritmo da leitura em papel sem tirar a atenção do livro. Organizei o app em três fluxos: preparar a biblioteca, iniciar uma sessão e registrar o que foi lido.",
    "I explored how to pace reading on paper while keeping attention on the book. I organized the app around three flows: setting up the library, starting a session, and recording what was read.",
  ],
  [
    "Experiência iOS",
    "iOS experience",
    "Desenhei e desenvolvi toda a interface em SwiftUI: biblioteca, coleções, livros e a sessão de leitura com animação de páginas.",
    "I designed and built the entire SwiftUI interface: library, collections, books, and the reading session with page animation.",
  ],
  [
    "Arquitetura dos dados",
    "Data architecture",
    "Usei SwiftData para guardar livros, coleções, capas, favoritos, tempo de leitura e o total de Flipps.",
    "I used SwiftData to save books, collections, covers, favorites, reading time, and the total number of Flipps.",
  ],
  [
    "Tempo e continuidade",
    "Timing and continuity",
    "Implementei modos de leitura livre e com duração definida, pausa, extensão de tempo e atualização da contagem quando o app retorna do segundo plano.",
    "I implemented free and timed reading modes, pause, time extension, and count updates when the app returns from the background.",
  ],
  [
    "Evolução após a estreia",
    "Iteration after launch",
    "Da versão inicial às atualizações 1.1 e 1.15, acrescentei um guia de primeiros passos que pode ser reaberto, ampliei a personalização dos livros e refinei a contagem dos Flipps com a tela ociosa.",
    "From the initial release to versions 1.1 and 1.15, I added an onboarding guide users can reopen, expanded book customization, and refined how Flipps are counted when the screen is idle.",
  ],
] as const;

function FlippWave({ animated, duration, phase = 0 }: {
  animated: boolean;
  duration: number;
  phase?: number;
}) {
  return (
    <div className="case-liquid flipp-wave-transition" aria-hidden="true">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" focusable="false">
        <path
          className="flipp-wave-swell"
          d="M-80 145 C230 12 440 25 710 110 S1190 185 1520 35 L1520 260 H-80Z"
          fill="currentColor"
          stroke="#916a3c"
          strokeWidth="1.3"
          vectorEffect="non-scaling-stroke"
        >
          {animated && (
            <animate
              attributeName="d"
              dur={`${duration}s`}
              begin={`${-phase}s`}
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.33;0.66;1"
              keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
              values="M-80 145 C230 12 440 25 710 110 S1190 185 1520 35 L1520 260 H-80Z;M-80 90 C140 190 420 -35 710 75 S1210 230 1520 95 L1520 260 H-80Z;M-80 85 C300 225 490 65 780 100 S1140 -10 1520 130 L1520 260 H-80Z;M-80 145 C230 12 440 25 710 110 S1190 185 1520 35 L1520 260 H-80Z"
            />
          )}
        </path>
      </svg>
    </div>
  );
}

export default function FlippCase({
  en,
  onClose,
}: {
  en: number;
  onClose: () => void;
}) {
  const root=useRef<HTMLElement>(null);
  useCaseReveal(root,en);
  const video = useRef<HTMLVideoElement>(null);
  const details = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [waveMotion, setWaveMotion] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motion.matches) void clip.play().catch(() => {});
    const update = () => {
      setWaveMotion(!motion.matches);
      if (motion.matches) clip.pause();
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  return (
    <article className="flipp-case" ref={root}>
      <header className="flipp-controls">
        <button onClick={onClose}>
          <ArrowLeft size={19} />
          {en ? "Projects" : "Projetos"}
        </button>
        <div className="case-actions"><SoundToggle en={en}/>
        {store && (
          <a href={store}>
            App Store <ArrowUpRight size={16} />
          </a>
        )}</div>
      </header>
      <div className="flipp-hero">
        <div className="flipp-intro">
          <p className="flipp-meta">
            {en ? "iOS reading app" : "App de leitura para iOS"} <span /> 2025
          </p>
          <h2>
            Flipp<span>!</span>
          </h2>
          <p className="flipp-lead">
            {en ? (
              <>
                Reading becomes a small ritual. I{" "}
                <strong>created, designed, organized and developed 100%</strong>{" "}
                of Flipp.
              </>
            ) : (
              <>
                Ler vira um pequeno ritual.{" "}
                <strong>Criei, organizei, desenhei e desenvolvi 100%</strong> do
                Flipp.
              </>
            )}
          </p>
          <button
            className="flipp-jump"
            onClick={() =>
              details.current?.scrollIntoView({
                block: "start",
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowDown size={17} />
            {en ? "Explore the project" : "Explore o projeto"}
          </button>
        </div>
        <figure className="flipp-media">
          <video
            ref={video}
            src={asset("iphone/flipp/demo.mp4")}
            poster={asset("iphone/flipp/poster.jpg")}
            muted
            playsInline
            loop
            preload="metadata"
            aria-label={
              en
                ? "Flipp reading app recording"
                : "Gravação do aplicativo de leitura Flipp"
            }
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
            onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
          />
          <figcaption>
            <button
              onClick={() => {
                const clip = video.current;
                if (clip?.paused) void clip.play().catch(() => {});
                else clip?.pause();
              }}
              aria-label={
                playing
                  ? en
                    ? "Pause video"
                    : "Pausar vídeo"
                  : en
                    ? "Play video"
                    : "Reproduzir vídeo"
              }
            >
              {playing ? (
                <Pause size={16} fill="currentColor" />
              ) : (
                <Play size={16} fill="currentColor" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={time}
              aria-label={en ? "Video position" : "Posição do vídeo"}
              onChange={event => {
                if (video.current) video.current.currentTime = event.currentTarget.valueAsNumber;
                setTime(event.currentTarget.valueAsNumber);
              }}
            />
            <span>{Math.floor(time)} / {Math.floor(duration)}s</span>
          </figcaption>
        </figure>
      </div>
      <div className="case-tech"><span>{en?"Technologies":"Tecnologias"}</span><ul><li>iOS</li><li>SwiftUI</li><li>SwiftData</li></ul></div>
      <section
        className="flipp-details"
        ref={details}
        aria-labelledby="flipp-details-title"
      >
        <div className="flipp-region flipp-region-library">
          <FlippWave animated={waveMotion} duration={14} />
          <div className="flipp-inner">
            <div className="flipp-section-intro">
              <p className="flipp-kicker">{en ? "The idea" : "A ideia"}</p>
              <h3 id="flipp-details-title">
                {en
                  ? "A reading habit with personality."
                  : "Um hábito de leitura com personalidade."}
              </h3>
              <p>
                {en
                  ? "Flipp combines a reading timer, page-turn cues and a personal library. Sessions can be free or timed, with books organized into collections."
                  : "O Flipp combina um cronômetro de leitura, avisos para virar a página e uma biblioteca pessoal. As sessões podem ser livres ou cronometradas, com livros organizados em coleções."}
              </p>
            </div>
            <div className="flipp-screens">
              <section className="flipp-moment" aria-labelledby="flipp-library-title">
                <div className="flipp-moment-copy">
                  <p className="flipp-kicker">{en ? "01 — Your library" : "01 — Sua biblioteca"}</p>
                  <h4 id="flipp-library-title">{en ? "A place for every book." : "Um lugar para cada livro."}</h4>
                  <p>{en
                    ? "Create collections, personalize your books and pick up where you left off. Your recent reads stay close at hand."
                    : "Crie coleções, personalize seus livros e retome de onde parou. Suas leituras recentes ficam sempre por perto."}</p>
                </div>
                <figure>
                  <Image unoptimized width={640} height={1387} src={asset("flipp2.jpg")}
                    alt={en ? "Flipp library with recent books and personalized collections" : "Biblioteca do Flipp com livros recentes e coleções personalizadas"} />
                </figure>
              </section>
            </div>
          </div>
        </div>
        <div className="flipp-region flipp-region-reading">
          <FlippWave animated={waveMotion} duration={16} phase={5} />
          <div className="flipp-inner flipp-screens">
            <section className="flipp-moment flipp-moment-reading" aria-labelledby="flipp-reading-title">
              <div className="flipp-moment-copy">
                <p className="flipp-kicker">{en ? "02 — Reading session" : "02 — Sessão de leitura"}</p>
                <h4 id="flipp-reading-title">{en ? "Set the pace. Turn the page." : "Encontre o ritmo. Vire a página."}</h4>
                <p>{en
                  ? "Choose a free or timed session. The animated book marks each Flipp while you keep your attention on reading."
                  : "Escolha uma sessão livre ou com tempo definido. O livro animado marca cada Flipp enquanto sua atenção continua na leitura."}</p>
              </div>
              <figure>
                <Image unoptimized width={640} height={1387} src={asset("flipp1.jpg")}
                  alt={en ? "Flipp reading session with animated pages, timer and Flipp count" : "Sessão de leitura do Flipp com páginas animadas, cronômetro e contagem de Flipps"} />
              </figure>
            </section>
          </div>
        </div>
        <div className="flipp-region flipp-region-work">
          <FlippWave animated={waveMotion} duration={15} phase={9} />
          <div className="flipp-inner">
            <div className="flipp-section-intro flipp-work">
              <p className="flipp-kicker">{en ? "My work" : "Meu trabalho"}</p>
              <h3>
                {en ? "One product, end to end." : "Um produto, de ponta a ponta."}
              </h3>
              <p>
                {en
                  ? "I owned every stage of this independent project, from the initial question and feature organization to the iOS implementation."
                  : "Fui responsável por cada etapa deste projeto independente: da pergunta inicial e organização das funcionalidades à implementação no iOS."}
              </p>
            </div>
            <dl>
              {work.map(([titlePt, titleEn, copyPt, copyEn]) => (
                <div className="flipp-work-row" key={titlePt}>
                  <dt>{en ? titleEn : titlePt}</dt>
                  <dd>{en ? copyEn : copyPt}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </article>
  );
}
