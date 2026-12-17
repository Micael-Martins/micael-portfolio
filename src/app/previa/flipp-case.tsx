import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowUpRight, Pause, Play } from "lucide-react";
import { asset } from "./asset";
import { projectById } from "./catalog";
import "./flipp-case.css";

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
  useEffect(() => {
    const root = details.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        }),
      { root: root.closest(".flipp-case"), threshold: 0.1 },
    );
    root
      .querySelectorAll(".flipp-work-row")
      .forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);
  return (
    <article className="flipp-case">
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
          <div className="flipp-halo" aria-hidden="true" />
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
          <figure>
            <Image
              unoptimized
              width={640}
              height={1387}
              src={asset("flipp1.jpg")}
              alt={
                en
                  ? "Flipp timed reading screen"
                  : "Tela de leitura cronometrada do Flipp"
              }
            />
            <figcaption>
              {en ? "Reading session" : "Sessão de leitura"}
            </figcaption>
          </figure>
          <figure>
            <Image
              unoptimized
              width={640}
              height={1387}
              src={asset("flipp2.jpg")}
              alt={
                en
                  ? "Flipp library and collections"
                  : "Biblioteca e coleções no Flipp"
              }
            />
            <figcaption>{en ? "Your library" : "Sua biblioteca"}</figcaption>
          </figure>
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
        <p className="flipp-stack">
          SwiftUI <span /> SwiftData <span /> iOS
        </p>
      </section>
    </article>
  );
}
