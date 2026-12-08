import Link from 'next/link';
import { NavLabel } from './nav-label';
import { BrandMark } from './brand-mark';

const links = [
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#projetos', label: 'Projetos' },
  { href: '/#trajetoria', label: 'Trajetória' },
  { href: '/#contato', label: 'Contato' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="container-shell nav-shell" aria-label="Navegação principal">
        <Link href="/#inicio" className="nav-brand" aria-label="Micael Martins, voltar ao início">
          <BrandMark id="nav-brand" />
        </Link>
        <div className="nav-links">
          {links.map(({ href, label }) => (
            <Link className="nav-link" key={href} href={href}>
              <NavLabel label={label} />
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
