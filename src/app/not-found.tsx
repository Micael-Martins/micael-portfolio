import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container-shell not-found">
      <h2>Página não encontrada</h2>
      <p>Este projeto ainda não está na vitrine.</p>
      <Link className="action action-dark" href="/#projetos">Voltar aos projetos</Link>
    </main>
  );
}
