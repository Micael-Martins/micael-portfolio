import {useEffect,useState,type RefObject} from 'react';
import {ArrowLeft, Play, Pause} from 'lucide-react';
import {asset} from './asset';
import './orbeat-case.css';

const contributions = [
  ['Scrum Master', 'Scrum Master',
    'Facilitei o trabalho da equipe e ajudei a transformar a ideia do jogo em entregas ao longo do projeto.',
    'I facilitated the team’s work and helped turn the game concept into deliverables.'],
  ['Trilha sonora original', 'Original soundtrack',
    'Compus as duas faixas do jogo. Low Wave é a faixa que acompanha este case.',
    'I composed both tracks for the game. Low Wave accompanies this case.'],
  ['Ideação e prototipação', 'Concept and prototyping',
    'Participei da ideação, dos protótipos e da elaboração da lógica de resolução do jogo. Essa lógica ficou na etapa de protótipo.',
    'I contributed to the concept, prototypes, and design of the game’s resolution logic. That logic remained at the prototype stage.'],
  ['Interface e efeitos', 'Interface and effects',
    'Ajudei a construir a tela inicial em UIKit e contribuí com a geração de inimigos e os efeitos de partículas.',
    'I helped build the home screen in UIKit and contributed to enemy spawning and particle effects.'],
] as const;

export default function OrbeatCase({en,audio,onClose}:{
  en:number; audio:RefObject<HTMLAudioElement|null>; onClose:()=>void;
}) {
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const player=audio.current!;
    const update=()=>setPlaying(!player.paused);
    update();
    player.addEventListener('play',update);
    player.addEventListener('pause',update);
    return ()=>{
      player.removeEventListener('play',update);
      player.removeEventListener('pause',update);
    };
  },[audio]);
  function toggle() {
    const player=audio.current!;
    if(player.paused) void player.play().catch(()=>{});
    else player.pause();
  }
  return <article className="orbeat-case">
    <header className="orbeat-controls">
      <button onClick={onClose}><ArrowLeft size={18}/>{en?'Back to apps':'Voltar aos aplicativos'}</button>
      <button onClick={toggle} aria-label={playing?(en?'Pause Low Wave':'Pausar Low Wave'):(en?'Play Low Wave':'Tocar Low Wave')}>
        {playing?<Pause size={16}/>:<Play size={16}/>} Low Wave
      </button>
    </header>
    <div className="orbeat-content">
      <div className="orbeat-intro">
        <p className="orbeat-role">Scrum Master <span>·</span> {en?'Co-developer & composer':'Codesenvolvedor e compositor'}</p>
        <h2>Orbeat<span>.</span></h2>
        <p>{en?'A rhythm and defense game for iOS. Built as a team at the Apple Developer Academy and released on the App Store.':'Um jogo de ritmo e defesa para iOS. Desenvolvido em equipe na Apple Developer Academy e publicado na App Store.'}</p>
        <p className="orbeat-meta">{en?'Aug–Sep 2025':'Ago–set 2025'} <span>·</span> Swift, UIKit {en?'and':'e'} SpriteKit</p>
      </div>
      <figure className="orbeat-media">
        <video src={asset('iphone/orbeat/gameplay.mp4')} controls playsInline muted preload="metadata"
          aria-label={en?'Orbeat gameplay recording':'Gravação do jogo Orbeat'}/>
        <figcaption>{en?'Gameplay recorded on iPhone':'Partida gravada no iPhone'}</figcaption>
      </figure>
      <section className="orbeat-contributions" aria-labelledby="orbeat-contributions-title">
        <h3 id="orbeat-contributions-title">{en?'My contributions':'Minha contribuição'}</h3>
        <dl>{contributions.map(([pt,title,copy,english])=><div key={pt}>
          <dt>{en?title:pt}</dt><dd>{en?english:copy}</dd>
        </div>)}</dl>
      </section>
    </div>
  </article>;
}
