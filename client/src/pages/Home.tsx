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

export default function Home() {
  const [video, setVideo] = useState<Video | null>(null);
  const [tipo, setTipo] = useState<Tipo>('Casamento');
  const closeVideo = useCallback(() => setVideo(null), []);

  // Links antigos (#sobre, #videos, #contato…) continuam levando à seção certa.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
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
