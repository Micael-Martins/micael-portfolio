import type { Metadata, Viewport } from 'next';
import './globals.css';
import { RouteTransition } from '@/components/route-transition';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#151514' };
export const metadata: Metadata = { title: 'Micael Martins — Desenvolvedor mobile', description: 'Portfólio em construção de Micael Martins, desenvolvedor mobile.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR" suppressHydrationWarning style={{backgroundColor: '#151514'}}><body style={{backgroundColor: '#151514'}}><script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('mi-intro-seen'))document.documentElement.classList.add('skip-intro')}catch(e){}" }} /><RouteTransition>{children}</RouteTransition><div className="safari-glass-edge" aria-hidden="true" /></body></html>; }
