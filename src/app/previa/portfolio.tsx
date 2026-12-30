'use client';

import { useState, useEffect, useRef, type FocusEvent, type PointerEvent } from 'react';
import { Volume2, VolumeX, ChevronDown, ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, Layers, Network, Menu, Database, Smartphone, X } from 'lucide-react';
import { FaGithub, FaLinkedin, FaReact, FaSwift } from 'react-icons/fa6';
import { usePortfolioAudio } from './intro';
import { HeaderMark } from './header-mark';
import { Archive, Details, Features, Photo } from './gallery';
import { events, heroProjects, projects, projectById } from './catalog';
import { useColorTrail } from './color-trail';
import { useScene } from './motion';

const links = [
  ['inicio','Início','Home'], ['sobre','Sobre','About'], ['projetos','Projetos','Work'], ['trajetoria','Trajetória','Journey'], ['contato','Contato','Contact'],
];

function swap({currentTarget}:PointerEvent | FocusEvent) {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chars = Array.from(currentTarget.querySelectorAll('i')).sort(()=>Math.random()-.5);
  chars.forEach((c,i)=>{
    c.getAnimations().forEach(a=>a.cancel());
    c.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],
      {duration:600,delay:i*25,easing:'cubic-bezier(.17,.85,.24,1.12)'});
  });
}

function Header({en,toggle}: {en:number;toggle:()=>void}) {
  const {audible,unsupported,toggleSound,play,opening}=usePortfolioAudio();
  const [active,setActive]=useState(0);
  const [open,setOpen]=useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    const sections=links.map(([id])=>document.getElementById(id)!);
    let tops:number[]=[];
    let last=-1;
    function update(){
      const threshold=window.scrollY+innerHeight*.42;
      let next=0;
      while(next+1<tops.length && tops[next+1]<threshold)next++;
      if(last!==next){last=next;setActive(next)}
    }
    function measure(){
      tops=sections.map(section=>section.getBoundingClientRect().top+window.scrollY);
      update();
    }
    const observer=new ResizeObserver(measure);
    sections.forEach(section=>observer.observe(section));
    measure();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',measure);
    return ()=>{
      observer.disconnect();
      window.removeEventListener('scroll',update);
      window.removeEventListener('resize',measure);
    };
  },[]);
  return <header className={'topbar '+(active?'compact ':'')+(open?'expanded':'')}
    onKeyDown={e=>{if(!opening && e.key==='Escape'){setOpen(false);menu.current?.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    {opening}
    <HeaderMark onActivate={()=>{setOpen(false);play('logo',0)}}/>
    <button className="menu" ref={menu} aria-expanded={open} aria-controls="sections" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>} Menu</button>
    <nav id="sections" aria-label={en?'Sections':'Seções'}>
      {links.map(([id,...label],i)=><a key={id} href={'#'+id} aria-current={active===i?'location':undefined}
        onPointerEnter={swap} onFocus={swap} onClick={()=>setOpen(false)}>
        <span className="swap" aria-hidden>{[...label[en]].map((s,k)=><i key={k} data-letter={s}>{s}</i>)}</span>
        <span className="sr-only">{label[en]}</span>
      </a>)}
    </nav>
    <div className="right">
      <button className="sound-toggle" type="button" onClick={toggleSound} disabled={unsupported}
        aria-pressed={audible} aria-label={en?'Sound effects':'Efeitos sonoros'}>
        {opening && !unsupported && <span className="sound-hint" aria-hidden><i/><i/><i/><i/><i/></span>}
        {audible?<Volume2 size={18}/>:<VolumeX size={18}/>}
      </button>
      <button className="language" onClick={toggle} aria-label={en?'Mudar para português':'Switch to English'}><b>{en?'EN':'PT'}</b> / {en?'PT':'EN'}</button>
      <a className="talk" href="#contato">{en?'Get in touch':'Vamos conversar'} <ArrowUpRight size={17}/></a>
    </div>
  </header>;
}

function Hero({en}:{en:number}){
  const {play}=usePortfolioAudio();
  return <section className="scene" id="inicio">
    <div className="frame">
      <div className="sky">
        <canvas className="color-wash" aria-hidden/>
        <h1 className="name"><span>Micael</span><i aria-hidden/> <span>Martins</span></h1>
        <div className="hero-photo"><div data-depth="15">
          <Photo file="retrato-barba.png" priority alt={en?'Studio interpretation of Micael Martins’ portrait' :'Releitura de estúdio do retrato de Micael Martins'}/>
          <canvas className="color-photo" aria-hidden/>
        </div></div>
        <svg aria-hidden className="orbit" viewBox="0 0 1440 850" preserveAspectRatio="none">
          <defs><linearGradient id="wire"><stop stopColor="#878782"/><stop offset=".25" stopColor="#999994"/><stop offset=".5" stopColor="#fff"/><stop offset=".8" stopColor="#858582"/><stop offset="1" stopColor="#999994"/></linearGradient></defs>
          <path d="M-50 478 C50 840 1260 718 1490 152" fill="none" stroke="url(#wire)" strokeWidth="1.15"/>
        </svg>
        <div className="icons">
          {heroProjects.map((p,i)=><div className={'satellite sat'+i} key={p.id}>
            <div data-depth={[70,48,32][i]}>
              <a onPointerEnter={e=>{if(e.pointerType==='mouse')play('hover',i)}}
                onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))play('hover',i)}}
                href={'#app-'+p.id} aria-label={(en?'Explore ':'Conhecer ')+p.name}>
                <span className="tile"><Photo file={p.icon} priority /></span>
                <span className="tooltip">{p.name} ↗</span>
              </a>
            </div>
          </div>)}
        </div>
        <div className="bio-line">
          <p><Smartphone aria-hidden="true" strokeWidth={1.8}>
            <rect x="8" y="6" width="3" height="3" rx=".6" fill="currentColor" stroke="none"/>
            <rect x="13" y="6" width="3" height="3" rx=".6" fill="currentColor" stroke="none"/>
            <rect x="8" y="11" width="3" height="3" rx=".6" fill="currentColor" stroke="none"/>
            <rect x="13" y="11" width="3" height="3" rx=".6" fill="currentColor" stroke="none"/>
          </Smartphone>{en?'Mobile Developer':'Desenvolvedor Mobile'}</p>
          <span>{en?'Brasília, Brazil':'Brasília, Brasil'}</span>
        </div>
        <a href="#sobre" className="drop" aria-label={en?'About me':'Sobre mim'}><ArrowDown/></a>
        <a href="#projetos" className="show-work">{en?'Explore projects':'Ver projetos'} <span><ArrowDownRight/></span></a>
      </div>
    </div>
  </section>;
}

const swiftTopics = [
  ['Interface','Interface',
    'Com SwiftUI, descrevo como cada tela deve reagir às mudanças de estado. Já integrei componentes SwiftUI a um projeto em UIKit e usei Dynamic Type e AnyLayout para reorganizar a interface quando a pessoa aumenta o tamanho do texto.',
    'With SwiftUI, I describe how screens respond to changes in state. I’ve embedded SwiftUI components in a UIKit project and used Dynamic Type and AnyLayout to rearrange content when someone increases the text size.'],
  ['Dados','Data',
    'Uso SwiftData para definir modelos, salvar registros no dispositivo e consultar os dados que aparecem na tela. Também explorei Core Data e estou aprofundando meus estudos de Foundation para trabalhar com arquivos, URLs e comunicação com serviços.',
    'I use SwiftData to define models, save records on the device and query the data shown on screen. I’ve also explored Core Data and am studying Foundation to work with files, URLs and networking.'],
  ['Testes','Testing',
    'No Game Stack, feito em React Native, escrevi testes automatizados com Node.js para converter horas em minutos, rejeitar entradas inválidas e somar sessões ao total registrado. Para o desenvolvimento nativo, aprofundo meus estudos de XCTest e Swift Testing e compartilhei esse aprendizado em um vídeo sobre os dois frameworks.',
    'In Game Stack, built with React Native, I wrote automated Node.js tests to convert hours to minutes, reject invalid inputs and add sessions to the recorded total. For native development, I am deepening my knowledge of XCTest and Swift Testing and shared what I learned in a video about both frameworks.'],
  ['Mais','More',
    'Em projetos e experimentos, explorei Core ML para executar modelos no dispositivo e Vision para analisar imagens. Também tive contato com HealthKit para dados de saúde e App Intents para disponibilizar ações de um app ao sistema.',
    'In projects and experiments, I explored Core ML for running models on device and Vision for image analysis. I also worked with HealthKit for health data and explored how App Intents exposes app actions to the system.'],
];

const architectures = [
  ['MV','MV',
    'Explorei Model–View em SwiftUI para entender quando a própria tela pode observar o modelo diretamente. Em fluxos simples, mantenho o estado visual na View e as regras no Model. Quando várias telas precisam transformar os mesmos dados, reavalio essa divisão.',
    'I explored Model–View in SwiftUI to understand when a view can observe a model directly. For simple flows, I keep UI state in the view and rules in the model. I revisit that split when several screens need to transform the same data.'],
  ['MVVM','MVVM',
    'Apliquei MVVM no Amparo, onde trabalhei na interface de acompanhamento da rotina de uma pessoa idosa. A View apresenta as informações, o ViewModel prepara o estado da tela e os repositórios concentram o acesso aos dados. Também explorei MVVM-C para separar a navegação.',
    'I used MVVM in Amparo while working on the interface for tracking an older adult’s routine. The view displays information, the view model prepares screen state and repositories handle data access. I also explored MVVM-C to separate navigation from presentation.'],
  ['MVC','MVC',
    'Trabalhei com Model–View–Controller e aprendi a delimitar o papel do controlador. No UIKit, uso o ViewController para receber eventos e coordenar atualizações da tela. Deixo as regras no modelo e a composição visual em views reutilizáveis.',
    'Working with Model–View–Controller taught me to limit the controller’s responsibilities. In UIKit, I use the view controller to handle events and coordinate screen updates. I keep rules in the model and compose the interface with reusable views.'],
  ['VIPER','VIPER',
    'Pratiquei VIPER em um conversor de moedas com taxas fixas. Usei o exercício para estudar como a View recebe ações, o Presenter prepara a resposta e o Interactor executa a regra de conversão. Também explorei protocolos para conectar os módulos e o papel do Router na navegação.',
    'I practiced VIPER in a currency converter with fixed rates. I studied how the view receives actions, the presenter prepares the response and the interactor handles conversion logic. I also explored protocols for connecting modules and the router’s role in navigation.'],
  ['Clean','Clean',
    'Trabalhei com Clean Architecture em um app para macOS que organiza janelas e aplicativos por modo de uso. Colaborei na separação entre a interface em SwiftUI, as regras de cada modo e a persistência em SwiftData. Essa divisão ajuda a mudar a forma de salvar dados sem reescrever as regras.',
    'I worked with Clean Architecture on a macOS app that organizes windows and apps by mode. I helped separate the SwiftUI interface, the rules for each mode and SwiftData persistence. That split makes it easier to change storage without rewriting the rules.'],
];

const skills = [
  {name:'Swift',symbol:FaSwift,topics:swiftTopics,copy:[
    'Swift é minha principal linguagem para desenvolver apps para iPhone, iPad e Mac. Uso SwiftUI e UIKit para construir interfaces, SwiftData para salvar informações no dispositivo e estudo como testar as regras dos apps com XCTest e Swift Testing.',
    'Swift is my main language for building iPhone, iPad and Mac apps. I use SwiftUI and UIKit to build interfaces, SwiftData for on-device storage, and I study how to test app logic with XCTest and Swift Testing.']},
  {name:'Arquiteturas',nameEn:'Architecture',symbol:Network,topics:architectures,id:'amparo',copy:[
    'Escolho como organizar o código de acordo com o estado das telas, as regras que elas compartilham e a origem dos dados. Apliquei MVVM e Clean Architecture em equipe e explorei outras formas de dividir essas responsabilidades.',
    'I organize code around screen state, shared rules and where the data comes from. I’ve used MVVM and Clean Architecture in team projects and explored other ways of splitting those responsibilities.']},
  {name:'React Native',symbol:FaReact,id:'gamestack',copy:[
    'Desenvolvo apps com React Native, TypeScript e Expo, com prática em componentes reutilizáveis, navegação, armazenamento local e integração com serviços. No Game Stack, implementei o registro de horas e testes automatizados com Node.js para conversão de tempo, entradas inválidas e soma das sessões. No TaskFlow, trabalhei nas telas de login, criação de tarefas e Pomodoro.',
    'I build apps with React Native, TypeScript and Expo, working with reusable components, navigation, local storage and service integration. On Game Stack, I implemented time logging and automated Node.js tests for time conversion, invalid inputs and session totals. On TaskFlow, I worked on the login, task creation and Pomodoro screens.']},
  {name:'Python',symbol:Database,copy:[
    'Estou retomando Python a partir de projetos da graduação. Usei CustomTkinter para criar interfaces desktop e SQLite para armazenar e consultar registros. Também fiz experimentos de aprendizado de máquina. Agora reviso como organizar a lógica em funções menores e aprofundo meu contato inicial com testes em pytest.',
    'I’m returning to Python through projects from university. I used CustomTkinter for desktop interfaces and SQLite to store and query records. I also experimented with machine learning. I’m now revisiting how to split logic into smaller functions and building on my initial experience with pytest.']},
  {name:'Java',symbol:Layers,copy:[
    'Estou retomando os fundamentos de orientação a objetos que estudei com Java na graduação. Meu foco é distribuir responsabilidades entre classes, usar encapsulamento para proteger o estado dos objetos e entender quando uma interface facilita a troca de uma implementação por outra.',
    'I’m revisiting the object-oriented programming concepts I studied in Java at university. My focus is on sharing responsibilities across classes, using encapsulation to protect object state and understanding when interfaces make it easier to swap implementations.']},
];

function TopicPanel({en,topics,label}:{en:number;topics:string[][];label:string}){
  const {play}=usePortfolioAudio();
  const [topic,select]=useState(0);
  return <div className="frameworks" id="technology-topics">
    <div role="group" aria-label={label} style={{gridTemplateColumns:'repeat('+topics.length+',1fr)'}}>
      <span aria-hidden style={{width:'calc((100% - 8px)/'+topics.length+')',transform:'translateX('+topic*100+'%)'}}/>
      {topics.map((item,i)=><button key={item[0]} aria-pressed={topic===i} onClick={()=>{play('topic',i);select(i)}}>{item[en]}</button>)}
    </div>
    <p aria-live="polite"><span key={topic}>{topics[topic][en+2]}</span></p>
    {topics===swiftTopics && topic===2 && <a className="outbound" href="https://github.com/Micael-Martins/GameStack/blob/7663d73b0bc943dbf991fb96e2ca35b3e490cf2c/tests/registroHoras.test.mjs" target="_blank" rel="noreferrer">{en?'View tests on GitHub':'Ver testes no GitHub'} <ArrowUpRight size={18}/></a>}
  </div>;
}

function About({en}:{en:number}) {
  const {play}=usePortfolioAudio();
  const [selected,set]=useState(0);
  const [expanded,expand]=useState(false);
  const current=skills[selected];
  const project=projects.find(p=>p.id===current.id);
  const copy=en?'I build mobile apps with Swift and React Native. I hold a degree in Software Engineering from Universidade Católica de Brasília and am an Apple Developer Academy alumnus. My work brings together development, thoughtful interfaces and attention to the user experience. I like working on the details you feel with each touch.':'Desenvolvo aplicativos mobile com Swift e React Native. Sou formado em Engenharia de Software pela Universidade Católica de Brasília e Alumni da Apple Developer Academy. Meu trabalho une desenvolvimento, cuidado com as interfaces e atenção à experiência de uso. Gosto de cuidar dos detalhes que você sente a cada toque.';
  return <section className="about-ios inset" id="sobre">
    <h2 className="kicker"><Photo file="original.jpg" alt="Micael Martins" />{en?'About me':'Sobre mim'}</h2>
    <p className="bio"><span className="sr-only">{copy}</span>
      <span aria-hidden>{copy.split(' ').map((word,i)=><span key={i}><span className="word">{[...word].map((c,j)=><i key={j}>{c}</i>)}</span>{' '}</span>)}</span>
    </p>
    <div className="tools">
      <h3>{en?'Technologies':'Tecnologias'}</h3>
      <div className="toolbox">
        {skills.map((s,i)=><button key={s.name} onClick={()=>{
          play('tech',i);
          expand(Boolean(s.topics) && (selected!==i || !expanded));
          set(i);
        }} aria-expanded={s.topics?selected===i && expanded:undefined}
          aria-controls={s.topics && selected===i && expanded?'technology-topics':undefined} aria-pressed={selected===i}>
          <s.symbol/><span>{en && s.nameEn ? s.nameEn : s.name}{s.topics && <ChevronDown aria-hidden/>}</span>
        </button>)}
      </div>
      {expanded && current.topics
        ? <TopicPanel key={current.name} en={en} topics={current.topics} label={en && current.nameEn ? current.nameEn : current.name}/>
        : <div className="skill" key={current.name}>
            <p>{current.copy[en]}</p>
            {project && <a href={'#app-'+project.id}>{project.name} <ArrowUpRight size={18}/></a>}
          </div>}
    </div>
  </section>;
}

export default function Portfolio() {
  const {play}=usePortfolioAudio();
  const root=useRef<HTMLElement>(null);
  const [en,setEn]=useState(0);
  useScene(root,en);
  useColorTrail(root);
  return <div className="ios" lang={en?'en':'pt-BR'}>
    <Header en={en} toggle={()=>setEn(1-en)}/>
    <main id="preview-content" ref={root}>
    <span className="pointer-dot" aria-hidden/>
    <Hero en={en}/>
    <About en={en}/>
    <section className="work" id="projetos">
      <div className="work-title inset">
        <h2>{en?'Projects':'Projetos'}</h2>
        <a className="outbound" href="#acervo">{en?'All projects':'Ver acervo'} ({projects.length}) <ArrowDown size={19}/></a>
      </div>
      <Features en={en}/>
      <Archive en={en}/>
    </section>
    <section className="journey inset" id="trajetoria">
      <h2>{en?'Journey':'Trajetória'}</h2>
      <ol>{events.map(event=><li key={event.title[0]}>
        <small>{event.date}</small><strong>{event.title[en]}</strong><p>{event.description[en]}</p>
        {event.projectIds.length>0 && <div className="period-apps">
          {event.projectIds.map((id,i)=>{
            const app=projectById(id);
            return <a key={id} href={'#app-'+id}
              onPointerEnter={e=>{if(e.pointerType==='mouse')play('journey',i)}}
              onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))play('journey',i)}}>
              <span style={{background:app.color}}>{app.icon?<Photo file={app.icon}/>:<app.symbol aria-hidden size={19}/>}</span>
              {app.name}<ArrowUpRight aria-hidden size={16}/>
            </a>;
          })}
        </div>}
      </li>)}</ol>
    </section>
    <footer id="contato" className="inset">
      <div className="invitation">
        <h2>{en?'Let’s talk':'Vamos conversar'}<span>?</span></h2>
        <div className="socials">
          <a className="pill" href="https://www.linkedin.com/in/micaelmoura/" target="_blank" rel="noreferrer"><FaLinkedin/>LinkedIn <ArrowUpRight/></a>
          <a className="pill" href="https://github.com/Micael-Martins" target="_blank" rel="noreferrer"><FaGithub/>GitHub <ArrowUpRight/></a>
        </div>
      </div>
      <div className="end"><span>© Micael Martins 2026</span>
        <a href="#projetos">{en?'View my work':'Veja meu trabalho'} <ArrowUp/></a>
        <a href="#inicio" aria-label={en?'Back to top':'Voltar ao início'}><ArrowUp/></a>
      </div>
    </footer>
    <Details en={en}/>
    </main>
  </div>;
}
