import { useCallback, useEffect, useState } from 'react';
import VideoModal from '@/components/VideoModal';
import Atracoes from '@/components/site/Atracoes';
import Eventos from '@/components/site/Eventos';
import { FloatingCTA, ScrollProgress } from '@/components/site/Floating';
import Footer from '@/components/site/Footer';
import Galeria from '@/components/site/Galeria';
import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Orcamento from '@/components/site/Orcamento';
import Sobre from '@/components/site/Sobre';
import Videos from '@/components/site/Videos';
import XReveal from '@/components/site/XReveal';
import XTapes from '@/components/site/XTapes';
import { videos, type Tipo, type Video } from '@/data/site';
import { scrollToSection } from '@/components/site/a11y';

export default function Home() {
  const [video, setVideo] = useState<Video | null>(null);
  const [tipo, setTipo] = useState<Tipo>('Casamento');
  const closeVideo = useCallback(() => setVideo(null), []);

  // O site sempre abre no topo (mesmo vindo de um link com #contato, #galeria…)
  // e os links internos rolam até a seção sem gravar "#seção" no endereço —
  // assim, ao recarregar ou reabrir a aba, a página não pula para o meio.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo(0, 0);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute('href')!.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      scrollToSection(el);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <Header />

      <main id="conteudo">
        <Hero onPlay={() => setVideo(videos[0])} />
        <XTapes />
        <Sobre />
        <Atracoes />
        <XReveal />
        <Videos />
        <Galeria />
        <Eventos onPick={setTipo} />
        <Orcamento tipo={tipo} setTipo={setTipo} />
      </main>

      <Footer />
      <FloatingCTA />
      <VideoModal video={video} onClose={closeVideo} />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
