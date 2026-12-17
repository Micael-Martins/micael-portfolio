import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowLeft, ArrowUpRight, Monitor } from 'lucide-react';
import { asset } from './asset';
import './moody-case.css';
import {useCaseReveal} from './case-motion';

const work = [
  ['Front-end para macOS','macOS front end',
    'Fui o principal desenvolvedor de front-end do Moody. Na tela de tempo de uso, construí a composição em SwiftUI e seus componentes reutilizáveis, conectando os dados às visualizações diária e semanal.',
    'I was Moody’s main front-end developer. For the usage time screen, I built the SwiftUI layout and reusable components, connecting data to daily and weekly views.'],
  ['Dados que viram tempo','From data to time',
    'Estruturei a entidade UsageTime em SwiftData para relacionar cada dia aos modos utilizados e às suas durações. O total é calculado a partir dos tempos de cada modo, e o histórico permite recuperar o valor correspondente a uma data.',
    'I structured the UsageTime entity in SwiftData to associate each day with its usage modes and durations. Totals are calculated from per-mode times, and the history retrieves the values for a given date.'],
  ['O dia dentro da semana','Each day within the week',
    'Desenvolvi a ViewModel que carrega os registros, organiza a semana de segunda a domingo e calcula os totais. Também tratei a apresentação em horas e minutos e o estado sem tempo registrado.',
    'I developed the ViewModel that loads records, organizes the week from Monday to Sunday, and calculates totals. I also handled hours-and-minutes formatting and the state with no recorded time.'],
  ['Gráficos que explicam a rotina','Charts that explain the routine',
    'Criei os indicadores verticais da semana, os horizontais por modo e suas legendas. A seleção de um dia atualiza o detalhamento, mantendo as cores de cada modo como guia de leitura.',
    'I built the weekly vertical indicators, per-mode horizontal indicators, and their legends. Selecting a day updates the breakdown, using each mode’s color to guide the reading.'],
  ['Do protótipo ao vidro','From prototype to glass',
    'Evoluí a tela e os componentes para a versão de alta fidelidade: camadas de luz, bordas, desfoque, estados de seleção e adaptação a diferentes larguras de janela. A navegação do detalhamento ajusta a quantidade de modos visíveis ao espaço disponível.',
    'I refined the screen and components for the high-fidelity version: light layers, borders, blur, selection states, and adaptation to different window widths. The breakdown navigation adjusts the number of visible modes to the available space.'],
] as const;

export default function MoodyCase({en,onClose}:{en:number;onClose:()=>void}) {
  const details=useRef<HTMLElement>(null);
  const root=useRef<HTMLElement>(null);
  useCaseReveal(root,en);
  const lang=en?'en':'pt';
  return <article className="moody-case" ref={root}>
    <div className="case-liquid" aria-hidden="true"><i/><i/><i/></div>
    <header className="moody-controls">
      <button onClick={onClose}><ArrowLeft size={18}/>{en?'Projects':'Projetos'}</button>
      <a href="https://github.com/Ph-Alves/Challenge15" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
    </header>
    <div className="moody-hero">
      <div className="moody-intro">
        <p className="moody-meta"><Monitor size={16}/> {en?'Made for macOS':'Feito para macOS'} <span>2026</span></p>
        <h2>Moody<span>.</span></h2>
        <p className="moody-tagline">{en?'Your Mac. In your mode.':'Seu Mac. No seu modo.'}</p>
        <p className="moody-lead">{en?<>Personalized environments for every moment. I was the <strong>main front-end developer</strong> and built the <strong>time calculation feature</strong>.</>:<>Ambientes personalizados para cada momento. Fui o <strong>principal desenvolvedor de front-end</strong> e desenvolvi a <strong>feature de cálculo de tempo</strong>.</>}</p>
        <button className="moody-jump" onClick={()=>details.current?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowDown size={17}/>{en?'Explore the project':'Explore o projeto'}</button>
      </div>
      <figure className="moody-hero-media moody-glass">
        <Image unoptimized priority width={1920} height={1200} src={asset(`moody/${lang}-1.webp`)} alt={en?'Moody usage modes presented on a MacBook, with colored glass cards':'Modos de uso do Moody apresentados em um MacBook, com cartões coloridos de vidro'}/>
        <figcaption><span className="moody-status"/>{en?'A native experience for the Mac':'Uma experiência nativa para o Mac'}</figcaption>
      </figure>
    </div>
    <div className="case-tech"><span>{en?'Technologies':'Tecnologias'}</span><ul><li>macOS</li><li>SwiftUI</li><li>SwiftData</li></ul></div>
    <section className="moody-details" ref={details} aria-labelledby="moody-product-title">
      <div className="moody-section-intro"><p className="moody-kicker">{en?'The experience':'A experiência'}</p><h3 id="moody-product-title">{en?'A space for each part of your day.':'Um ambiente para cada parte do dia.'}</h3><p>{en?'Moody brings apps together in usage modes, lets you switch contexts with keyboard shortcuts, and shows how much time you spend in each mode. Built for macOS, with the dark grays, translucent surfaces and colored glass of its own interface.':'O Moody reúne aplicativos em modos de uso, permite mudar de contexto com atalhos de teclado e mostra quanto tempo você dedica a cada modo. Um app para macOS, com os cinzas escuros, superfícies translúcidas e vidro colorido da sua própria interface.'}</p></div>
      <figure className="moody-showcase moody-glass"><Image unoptimized width={1920} height={1200} src={asset(`moody/${lang}-3.webp`)} alt={en?'Moody promotional image showing the weekly chart and daily time breakdown by mode':'Imagem de apresentação do Moody com gráfico semanal e detalhamento diário do tempo por modo'}/><figcaption>{en?'Time tracking · Weekly overview and daily detail':'Tempo de uso · Visão semanal e detalhe diário'}<span>{en?'App presentation material':'Material de apresentação do app'}</span></figcaption></figure>
      <div className="moody-section-intro moody-work"><p className="moody-kicker">{en?'My contribution':'Minha participação'}</p><h3>{en?'From interface to calculation.':'Da interface ao cálculo.'}</h3><p>{en?'I developed the time calculation feature, from data organization to how the results are displayed. The work combined SwiftUI, SwiftData and the integration with the team’s mode activation flow.':'Desenvolvi a feature de cálculo de tempo, da organização dos dados à apresentação dos resultados. O trabalho uniu SwiftUI, SwiftData e a integração com o fluxo de ativação dos modos construído em equipe.'}</p></div>
      <dl className="moody-contributions">{work.map(([ptTitle,enTitle,ptCopy,enCopy],i)=><div className="moody-work-row" key={ptTitle}><dt><span aria-hidden="true">0{i+1}</span>{en?enTitle:ptTitle}</dt><dd>{en?enCopy:ptCopy}</dd></div>)}</dl>
      <aside className="moody-insight moody-glass"><p className="moody-kicker">{en?'An implementation detail':'Um detalhe da implementação'}</p><h4>{en?'What if a mode stays active?':'E se um modo continuar ativo?'}</h4><p>{en?'When the time screen opens, the ViewModel commits the active interval and resets its start time, so the next reading only counts the new portion. The integrated manager splits intervals at midnight to assign each portion to the correct day.':'Ao abrir a tela de tempo, a ViewModel registra o intervalo em andamento e redefine seu início, para que a próxima leitura conte apenas a nova parcela. O gerenciador integrado divide intervalos à meia-noite para atribuir cada parcela ao dia correto.'}</p><a href="https://github.com/Ph-Alves/Challenge15/blob/main/Moody/Moody/Features/UseTime/ViewModel/UsageTimeViewModel.swift" target="_blank" rel="noreferrer">{en?'Explore the implementation':'Conheça a implementação'}<ArrowUpRight size={16}/></a></aside>
      <figure className="moody-showcase moody-glass"><Image unoptimized width={1920} height={1200} src={asset(`moody/${lang}-4.webp`)} alt={en?'Moody shortcut list presented on a MacBook':'Lista de atalhos do Moody apresentada em um MacBook'}/><figcaption>{en?'Keyboard shortcuts · Switching contexts on the Mac':'Atalhos de teclado · Troca de contexto no Mac'}<span>{en?'App presentation material':'Material de apresentação do app'}</span></figcaption></figure>
      <footer className="moody-team"><div><p className="moody-kicker">{en?'Built together':'Construído em equipe'}</p><p>Apple Developer Academy · UCB · 2026</p><p>{en?'With':'Com'} Débora Cristina, Júlia Clovandi, Paulo Henrique {en?'and':'e'} Paulo Marinho.</p></div></footer>
      <div className="moody-sources"><span>{en?'Project history':'Histórico do projeto'}</span><a href="https://github.com/Ph-Alves/Challenge15/commit/888f4d0f7fc0e41ff6f09f5d43274139ff3ef81b" target="_blank" rel="noreferrer">{en?'Time feature':'Feature de tempo'} <ArrowUpRight size={14}/></a><a href="https://github.com/Ph-Alves/Challenge15/commit/fe98ba688f29b70e1b94f624c5527965642f9a01" target="_blank" rel="noreferrer">{en?'High-fidelity interface':'Interface de alta fidelidade'} <ArrowUpRight size={14}/></a></div>
    </section>
  </article>;
}
