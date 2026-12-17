import { Intro } from './intro';
import Portfolio from './portfolio';
import './preview.css';

export default function PortfolioPresentation() {
  return <>
    <script dangerouslySetInnerHTML={{__html: `try {
      if ((sessionStorage.getItem('previa-orbe-v1') && new URLSearchParams(location.search).get('intro') !== '1') ||
          (location.hash && location.hash !== '#inicio')) document.documentElement.classList.add('skip-preview-opening')
    } catch {}`}} />
    <Intro><Portfolio /></Intro>
    <div className="safari-glass-edge" aria-hidden="true" />
  </>;
}
