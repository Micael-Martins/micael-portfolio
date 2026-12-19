import SoundToggle from './sound-toggle';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowDown, ArrowLeft, Pause, Play } from 'lucide-react';
import { asset } from './asset';
import './orbeat-case.css';
import {useCaseReveal} from './case-motion';

const contributions = [
  ['Scrum Master', 'Scrum Master',
    'Ajudei a equipe a organizar o trabalho e a dividir a ideia do jogo em entregas até a publicação na App Store.',
    'I helped the team organize our work from the first idea through the App Store release.'],
  ['Música', 'Music',
    'Compus as duas faixas do jogo. Uma delas é Low Wave, que você pode ouvir aqui.',
    'I composed both tracks for the game. One of them is Low Wave, which you can listen to here.'],
  ['Do conceito ao protótipo', 'From concept to prototype',
    'Ajudei a criar o conceito e os protótipos do Orbeat. Também ajudei a planejar como a partida terminaria. Essa lógica ficou fora da versão final.',
    'I helped shape the concept and prototype Orbeat. I also helped plan how a match would end. That logic didn’t make it into the final release.'],
  ['Interface e jogabilidade', 'Interface and gameplay',
    'Fui responsável pelo desenvolvimento da tela principal em UIKit. Também contribuí com a geração de inimigos e seus efeitos de partículas.',
    'I was responsible for developing the home screen in UIKit. I also contributed to enemy spawning and particle effects.'],
  ['Monetização', 'Monetization',
    'Fui responsável pela configuração do Google Ads no aplicativo, integrando o pacote com Swift Package Manager.',
    'I was responsible for setting up Google Ads in the app, integrating the package with Swift Package Manager.'],
] as const;

function toggle(player: HTMLMediaElement | null) {
  if (!player) return;
  if (player.paused) void player.play().catch(() => {});
  else player.pause();
}

function timestamp(seconds: number) {
  return '0:' + String(Math.floor(seconds)).padStart(2, '0');
}

function Gameplay({en}: {en: number}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  useEffect(() => {
    const clip = video.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!motion.matches) void clip.play().catch(() => {});
    const stop = () => { if (motion.matches) clip.pause(); };
    motion.addEventListener('change', stop);
    return () => motion.removeEventListener('change', stop);
  }, []);

  return <figure className="orbeat-media">
    <div className="orbeat-stage">
      <div className="orbeat-rings" aria-hidden="true"><i/><i/><i/></div>
      <video ref={video} src={asset('iphone/orbeat/gameplay.mp4')}
        poster={asset('iphone/orbeat/poster.jpg')} muted playsInline loop preload="metadata"
        aria-label={en ? 'Orbeat gameplay recorded on iPhone' : 'Partida de Orbeat gravada no iPhone'}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
    </div>
    <figcaption>
      <button onClick={() => toggle(video.current)} aria-label={playing
        ? (en ? 'Pause video' : 'Pausar vídeo') : (en ? 'Play video' : 'Reproduzir vídeo')}>
        {playing ? <Pause size={15} fill="currentColor"/> : <Play size={15} fill="currentColor"/>}
      </button>
      <input type="range" min={0} max={duration} step="0.1" value={time}
        aria-label={en ? 'Video position' : 'Posição do vídeo'} aria-valuetext={timestamp(time)}
        style={{backgroundSize: (duration ? time / duration * 100 : 0) + '% 2px, 100% 2px'}}
        onChange={e => {
          const next = e.currentTarget.valueAsNumber;
          if (video.current) video.current.currentTime = next;
          setTime(next);
        }}/>
      <span>{timestamp(time)} / {timestamp(duration)}</span>
    </figcaption>
  </figure>;
}

export default function OrbeatCase({en, audio, onClose}: {
  en: number; audio: RefObject<HTMLAudioElement | null>; onClose: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const details = useRef<HTMLElement>(null);
  const root=useRef<HTMLElement>(null);
  useCaseReveal(root,en);

  useEffect(() => {
    const player = audio.current!;
    const update = () => setPlaying(!player.paused);
    update();
    player.addEventListener('play', update);
    player.addEventListener('pause', update);
    return () => {
      player.removeEventListener('play', update);
      player.removeEventListener('pause', update);
    };
  }, [audio]);

  return <article className="orbeat-case" ref={root}>
    <header className="orbeat-controls">
      <button onClick={onClose} aria-label={en ? 'Back to apps' : 'Voltar aos aplicativos'}>
        <ArrowLeft size={19}/>{en ? 'Projects' : 'Projetos'}
      </button>
      <div className="case-actions"><SoundToggle en={en}/>
      <button className="orbeat-track" onClick={() => toggle(audio.current)} aria-label={playing
        ? (en ? 'Pause Low Wave' : 'Pausar Low Wave') : (en ? 'Play Low Wave' : 'Tocar Low Wave')}>
        <span aria-hidden="true" data-playing={playing}><i/><i/><i/><i/><i/></span>
        Low Wave
        {playing ? <Pause size={13} fill="currentColor"/> : <Play size={13} fill="currentColor"/>}
      </button></div>
    </header>
    <div className="orbeat-hero">
      <div className="orbeat-halo" aria-hidden="true"/>
      <div className="orbeat-intro">
        <p className="orbeat-meta">{en ? 'iOS game' : 'Jogo para iOS'} <span/> 2025</p>
        <h2><span>O</span>rbeat</h2>
        <p className="orbeat-lead">{en
          ? <>I was the <strong>Scrum Master</strong>, composed the soundtrack, and was responsible for the UIKit home screen and Google Ads setup for this game at the Apple Developer Academy.</>
          : <>Fui <strong>Scrum Master</strong>, compus a trilha sonora e fui responsável pela tela principal em UIKit e pela configuração do Google Ads neste jogo desenvolvido na Apple Developer Academy.</>}</p>
        <button onClick={() => {
          details.current?.focus({preventScroll:true});
          details.current?.scrollIntoView({block:'start'});
        }}><ArrowDown size={17}/>{en ? 'My contributions' : 'Minha participação'}</button>
      </div>
      <Gameplay en={en}/>
    </div>
    <div className="case-tech"><span>{en?'Technologies':'Tecnologias'}</span><ul><li>iOS</li><li>Swift</li><li>UIKit</li><li>SpriteKit</li></ul></div>
    <section className="orbeat-contributions" ref={details} tabIndex={-1} aria-labelledby="orbeat-contributions-title">
      <div className="orbeat-section-intro">
        <p className="orbeat-kicker">{en ? 'My contributions · Aug–Sep 2025' : 'Minha participação · Ago–set 2025'}</p>
        <h3 id="orbeat-contributions-title">{en ? 'From concept to gameplay.' : 'Do conceito à experiência de jogo.'}</h3>
        <p>{en ? 'I helped the team organize the work, composed the soundtrack and developed the home screen. My contributions brought together planning, interface and the game’s sound identity.' : 'Ajudei a equipe a organizar o trabalho, compus a trilha e desenvolvi a tela principal. Minha participação reuniu planejamento, interface e a identidade sonora do jogo.'}</p>
      </div>
      <dl>{contributions.map(([pt,title,copy,english]) => <div key={pt}>
        <dt>{en ? title : pt}</dt><dd>{en ? english : copy}</dd>
      </div>)}</dl>
    </section>
    <footer className="orbeat-team">
      <div className="orbeat-team-orbit" aria-hidden="true"/>
      <div className="orbeat-team-inner">
        <p className="orbeat-kicker">{en ? 'Built together' : 'Construído em equipe'}</p>
        <h3>{new Intl.ListFormat(en ? 'en' : 'pt-BR').format(['Fabrício Tosta', 'Lucas Vasconcelos', 'Manoel Pedro', 'Paulo Henrique'])}.</h3>
        <p>{en ? 'A rhythm game made together at Apple Developer Academy · UCB · 2025.' : 'Um jogo de ritmo criado em equipe na Apple Developer Academy · UCB · 2025.'}</p>
      </div>
    </footer>
  </article>;
}
