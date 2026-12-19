import SoundToggle from './sound-toggle';
import { asset } from './asset';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import { featuredProjects, projects, type Project } from './catalog';

export const paint = (project:Project) => ({'--paint':project.color} as CSSProperties);
export function Photo({file, alt='', priority=false}: { file:string; alt?:string; priority?:boolean }) {
  return <Image src={asset(file)} alt={alt} width={640} height={640} priority={priority} unoptimized draggable={false} />;
}

function Art({project:p, screen=0}: {project:Project; screen?:number}) {
  const file = p.screens?.[screen] ?? p.icon;
  return file ? <Photo file={file} alt={p.name} /> : <span className="emblem"><p.symbol strokeWidth={1.3}/></span>;
}

const source = (p:Project, en:number) => p.screens
  ? (p.url?.startsWith('https://apps.') ? 'App Store' : en ? 'Screenshots' : 'Capturas')
  : p.icon ? (en ? 'Original artwork' : 'Arte original') : (en ? 'Illustration' : 'Ilustração');

export function ProjectLink({p,en}: {p:Project;en:number}) {
  if (!p.url) return null;
  const host = new URL(p.url).hostname;
  const label = host === 'apps.apple.com' ? ['Ver na App Store','View on the App Store']
    : host === 'github.com' ? ['Ver no GitHub','View on GitHub'] : ['Visitar site','Visit website'];
  return <a className="outbound" target="_blank" rel="noreferrer" href={p.url}>
    {label[en]} <ArrowUpRight size={19}/>
  </a>;
}

export function Features({en}: {en:number}) {
  const features=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const stacks=features.current!.querySelectorAll('.stack');
    const warm=(stack:Element)=>{
      for(const image of stack.querySelectorAll('img')){
        image.loading='eager';
        image.decode().catch(()=>{ /* Native image loading can still finish. */ });
      }
    };
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        observer.unobserve(entry.target);
        warm(entry.target);
      }
    },{rootMargin:'100% 0px'});
    stacks.forEach(stack=>observer.observe(stack));
    return ()=>observer.disconnect();
  },[]);
  return <div className="features" ref={features}>
    {featuredProjects.map(p=><article className="chapter" key={p.id} style={paint(p)}>
      <div className="sheet"><div className="sheet-inner">
        <div className="deck">
          <div className="eyebrow"><Photo file={p.icon}/>{en && p.techEn ? p.techEn : p.tech} <span> / </span> {p.year}</div>
          <h3>{p.name}</h3>
          <p>{p.summary[en]}</p>
          <div className="actions">
            <a className="pill" href={'#app-'+p.id}>{en?'View project':'Ver projeto'} <Plus size={19}/></a>
            <ProjectLink p={p} en={en}/>
          </div>
        </div>
        <a className={'stack '+(p.wide?'landscape':'')} aria-label={(en?'Open gallery for ':'Abrir galeria de ')+p.name} href={'#app-'+p.id}>
          {[1,2,0].map(n=><span key={n}><Art project={p} screen={n}/></span>)}
        </a>
      </div></div>
    </article>)}
  </div>;
}

export function Archive({en}: {en:number}) {
  const [filter,setFilter]=useState<Project['groups'][number] | null>(null);
  const groups = [...new Set(projects.flatMap(p=>p.groups))];
  const list = projects.filter(p=>!filter || p.groups.includes(filter));
  return <section className="archive inset" id="acervo">
    <div className="index-head">
      <h2>{en?'All work':'Acervo'}<sup>{list.length}</sup></h2>
      <div className="filters" role="group" aria-label={en?'Filter projects':'Filtrar projetos'}>
        <button aria-pressed={!filter} onClick={()=>setFilter(null)}>{en?'All':'Tudo'}</button>
        {groups.map(group=><button key={group} aria-pressed={filter===group} onClick={()=>setFilter(group)}>{group}</button>)}
      </div>
    </div>
    <ul>{list.map(p=><li key={p.id} style={paint(p)}>
      <a href={'#app-'+p.id} className="row">
        <span className="index-img"><Art project={p}/></span>
        <span className="index-name">{p.name}<small>{en && p.techEn ? p.techEn : p.tech}</small></span>
        <span className="index-info">{p.summary[en]}</span>
        <span className="index-year">{p.year}</span><span className="circle"><Plus/></span>
      </a>
    </li>)}</ul>
  </section>;
}

export function Details({en}: {en:number}) {
  const [project,setProject]=useState<Project>();
  const [slide,setSlide]=useState(0);
  const modal=useRef<HTMLDialogElement>(null);
  const origin=useRef<HTMLElement|null>(null);
  const touch=useRef<number|null>(null);
  const p=project;
  const count=p?.screens?.length ?? 1;
  const step=(n:number)=>setSlide(s=>(s+n+count)%count);

  useEffect(()=>{
    function sync() {
      const customCase = ['#app-flipp', '#app-moody', '#app-yadda'].includes(location.hash) && new URLSearchParams(location.search).get('iphone') === '1';
      const found=!customCase ? projects.find(p=>'#app-'+p.id===location.hash) : undefined;
      setSlide(0);
      setProject(found);
    }
    function record(e:MouseEvent) {
      const a=(e.target as Element).closest<HTMLElement>('a[href^="#app-"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      origin.current=a;
      const box=a.getBoundingClientRect();
      modal.current?.style.setProperty('--from', (box.left+box.width/2)+'px '+(box.top+box.height/2)+'px');
    }
    sync();
    document.addEventListener('click',record);
    window.addEventListener('hashchange',sync);
    return ()=>{
      document.removeEventListener('click',record);
      window.removeEventListener('hashchange',sync);
    };
  },[]);
  useEffect(()=>{
    const dialog=modal.current!;
    if(!project) return;
    const overflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    dialog.showModal();
    dialog.scrollTop=0;
    return ()=>{
      dialog.close();
      document.documentElement.style.overflow=overflow;
      origin.current?.focus({preventScroll:true});
      origin.current=null;
    };
  },[project]);
  function close(){
    if(origin.current) history.back();
    else {
      history.replaceState(null,'','#projetos');
      setProject(undefined);
      document.getElementById('projetos')?.scrollIntoView();
    }
  }

  return <dialog ref={modal} aria-labelledby="project-title" className="detail" style={p?paint(p):{}}
    onCancel={e=>{e.preventDefault();close()}}
    onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
    {p && <>
      <div className="case-actions detail-controls"><SoundToggle en={en}/><button className="close pill" onClick={close}>{en?'Close':'Fechar'} <X size={19}/></button></div>
      <div className="case-inner">
        <div className="case-gallery">
          <div className={'active-shot '+(p.screens?'':'artwork')} key={slide}
            onTouchStart={e=>touch.current=e.touches[0].clientX}
            onTouchEnd={e=>{const d=(touch.current??0)-e.changedTouches[0].clientX;if(Math.abs(d)>55)step(Math.sign(d));touch.current=null}}>
            <Art project={p} screen={slide}/>
          </div>
          <div className="pager">
            {count>1&&<button aria-label={en?'Previous image':'Imagem anterior'} onClick={()=>step(-1)}><ArrowLeft/></button>}
            <span aria-live="polite">{source(p,en)} {count>1 && ' · '+(slide+1)+' / '+count}</span>
            {count>1&&<button aria-label={en?'Next image':'Próxima imagem'} onClick={()=>step(1)}><ArrowRight/></button>}
          </div>
        </div>
        <div className="case-copy">
          <div className="eyebrow">{en && p.techEn ? p.techEn : p.tech} · {p.year}</div>
          <h2 id="project-title">{p.name}</h2>
          <p>{p.summary[en]}</p>
          <h3>{en?'My role':'Minha participação'}</h3>
          <p>{p.contribution[en]}</p>
          {p.team&&<><h3>{en?'Collaborators':'Colaboradores'}</h3><p>{p.team}</p></>}
          <ProjectLink p={p} en={en}/>
        </div>
      </div>
    </>}
  </dialog>;
}
