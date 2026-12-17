import type { Metadata } from 'next';
import PortfolioPresentation from './presentation';

export const metadata: Metadata = {
  title: 'Micael Martins — Desenvolvedor iOS',
  description: 'Apps para iPhone e iPad por Micael Martins, desenvolvedor iOS em Brasília.',
  robots: { index: false, follow: false },
};

export default function Preview() {
  return <PortfolioPresentation />;
}
