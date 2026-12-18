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
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motion.matches) void clip.play().catch(() => {});
    const update = () => {
      if (motion.matches) clip.pause();
    };
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  return (
    <article className="flipp-case" ref={root}>
      <div className="case-liquid flipp-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 1000" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="flipp-wave-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffda65" />
              <stop offset="55%" stopColor="#f6c846" />
              <stop offset="100%" stopColor="#ffe598" />
            </linearGradient>
            <linearGradient id="flipp-wave-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffdc70" />
              <stop offset="100%" stopColor="#fff0bb" />
            </linearGradient>
          </defs>
          <path d="M-40 820 C220 620 440 660 710 760 S1190 850 1480 490 L1480 1040 H-40Z" fill="url(#flipp-wave-gold)" />
          <path d="M-40 820 C220 620 440 660 710 760 S1190 850 1480 490" fill="none" stroke="#8a6031" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <path d="M-40 970 C220 800 420 950 740 970 S1190 730 1480 860 L1480 1040 H-40Z" fill="url(#flipp-wave-light)" />
          <path d="M-40 970 C220 800 420 950 740 970 S1190 730 1480 860" fill="none" stroke="#98713c" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <header className="flipp-controls">
        <button onClick={onClose}>
          <ArrowLeft size={19} />
          {en ? "Projects" : "Projetos"}
        </button>
        {store && (
          <a href={store}>
            App Store <ArrowUpRight size={16} />
          </a>
        )}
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

      </section>
    </article>
  );
}
