import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { Intro } from '@/components/intro';
import { TechnologyStrip } from '@/components/technology-strip';
import { PhoneShowcase } from '@/components/phone-showcase';
import { ScrollText } from '@/components/scroll-text';
import { Cascade, CascadeItem } from '@/components/reveal';
import { timeline } from '@/content/timeline';

export default function Home() {
  return (
    <>
      <Intro />
      <div id="site-content" inert>
        <SiteHeader />
        <main>
          <section id="inicio" className="hero">
            <Cascade className="container-shell hero-inner" waitForIntro>
              <CascadeItem as="h1">Micael <br />Martins<span>.</span></CascadeItem>
              <CascadeItem as="figure" className="portrait">
                <figcaption>Retrato a inserir</figcaption>
              </CascadeItem>
              <CascadeItem className="hero-bottom">
                <div><p>Desenvolvedor mobile</p><span>Aplicativos e interfaces pensados para o toque.</span></div>
                <Link className="action action-dark" href="#projetos">Conheça os projetos <ArrowDown size={20} /></Link>
              </CascadeItem>
            </Cascade>
          </section>
          <section id="sobre" className="container-shell section-space about">
            <h2>Sobre mim</h2>
            <div>
              <ScrollText text="Sou Micael Martins. Desenvolvo aplicativos e me interesso pelo que faz uma interface parecer natural de usar." />
              <Link className="text-link" href="#projetos">Veja meu trabalho <ArrowUpRight size={20} /></Link>
            </div>
          </section>
          <TechnologyStrip />
          <PhoneShowcase />
          <section id="trajetoria" className="container-shell section-space trajectory">
            <div><h2>Trajetória</h2><p className="muted">Marcos provisórios, do mais recente ao mais antigo.</p></div>
            <Cascade as="ol" className="timeline">
              {timeline.map(({ period, title, detail }) => (
                <CascadeItem as="li" key={title}><p className="muted">{period}</p><h3>{title}</h3><p>{detail}</p></CascadeItem>
              ))}
            </Cascade>
          </section>
          <footer id="contato" className="contact section-space">
            <div className="container-shell">
              <h2>Vamos conversar sobre seu próximo projeto?</h2>
              <a className="action action-light" href="https://github.com/Micael-Martins" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={20} /></a>
              <div className="contact-details">
                <span>E-mail a inserir</span><span>LinkedIn a inserir</span>
                <Link className="text-link" href="#projetos">Veja meu trabalho <ArrowUpRight size={18} /></Link>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
