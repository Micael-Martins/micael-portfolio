import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects, getProject } from '@/content/projects';
import { Cascade, CascadeItem } from '@/components/reveal';
import { SiteHeader } from '@/components/site-header';

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="case-hero section-space" data-tint={project.tint}>
          <Cascade className="container-shell">
            <Link className="text-link" href="/#projetos"><ArrowLeft size={20} /> Voltar aos projetos</Link>
            <CascadeItem as="h1">{project.name}</CascadeItem>
            <CascadeItem>
              <p>{project.summary}</p>
              <span>{project.category} · Case demonstrativo</span>
            </CascadeItem>
          </Cascade>
        </section>
        <section className="container-shell section-space case-content">
          <div>
            <h2>O projeto</h2>
            <dl className="case-facts">
              <div><dt>Criação</dt><dd>{project.date}</dd></div>
              <div><dt>Minha participação</dt><dd>{project.role}</dd></div>
            </dl>
            <p>{project.story}</p>
          </div>
          <figure className="case-visual" data-tint={project.tint}><figcaption>{project.visual}</figcaption></figure>
          <Link className="action action-dark" href="/#projetos">Explorar outros projetos <ArrowUpRight size={20} /></Link>
        </section>
      </main>
    </>
  );
}
