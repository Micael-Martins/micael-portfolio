import type { Metadata } from 'next';
import { Intro } from './intro';
import Portfolio from './portfolio';
import './preview.css';

export const metadata: Metadata = {
  title: 'Micael Martins — Desenvolvedor iOS',
  description: 'Apps para iPhone e iPad por Micael Martins, desenvolvedor iOS em Brasília.',
  robots: { index: false, follow: false },
};

export default function Preview() {
  return <>
    <script dangerouslySetInnerHTML={{__html: `try {
      if ((sessionStorage.getItem('previa-orbe-v1') && new URLSearchParams(location.search).get('intro') !== '1') ||
          (location.hash && location.hash !== '#inicio')) document.documentElement.classList.add('skip-preview-opening')
    } catch {}`}} />
    <Intro><Portfolio /></Intro>
    <div className="safari-glass-edge" aria-hidden="true" />
  </>;
}
