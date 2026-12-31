import type { Metadata } from 'next';
import PortfolioPresentation from './presentation';

export const metadata: Metadata = {
  title: 'Micael Martins — Desenvolvedor Mobile',
  description: 'Desenvolvedor mobile em Brasília, com projetos em Swift e React Native e atenção às interfaces e à experiência de uso.',
  robots: { index: false, follow: false },
};

export default function Preview() {
  return <PortfolioPresentation />;
}
