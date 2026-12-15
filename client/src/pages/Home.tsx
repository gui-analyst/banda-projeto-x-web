import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Mail, Instagram, Sparkles, Play, ArrowRight, ChevronDown, Music, Send, ChevronLeft, ChevronRight, X } from 'lucide-react';
import MobileMenu from '@/components/MobileMenu';
import { CyberpunkIcon } from '@/components/CyberpunkIcons';
import SmartImage from '@/components/SmartImage';
import VideoModal from '@/components/VideoModal';
import QuoteForm from '@/components/QuoteForm';
import { Logo, WhatsAppIcon } from '@/components/Brand';
import {
  contact,
  diferenciais,
  emailUrl,
  eventos,
  galeria,
  instagramUrl,
  photos,
  stats,
  videoThumb,
  videos,
  whatsappLink,
  type Video,
} from '@/data/site';

const tabs = [
  { id: 'landing', label: 'HOME', icon: Music },
  { id: 'sobre', label: 'PROJETO X', icon: Music },
  { id: 'diferenciais', label: 'DIFERENCIAIS', icon: Sparkles },
  { id: 'videos', label: 'VÍDEOS', icon: Play },
  { id: 'contato', label: 'ORÇAMENTO', icon: Send },
] as const;

type TabId = (typeof tabs)[number]['id'];
const isTab = (v: string): v is TabId => tabs.some((t) => t.id === v);
const tabFromHash = (): TabId => {
  const h = window.location.hash.replace('#', '');
  return isTab(h) ? h : 'landing';
};

/** Abas sincronizadas com a URL (#sobre, #videos…): o botão "voltar" funciona e dá pra compartilhar o link. */
function useHashTab() {
  const [tab, setTab] = useState<TabId>(tabFromHash);
  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const label = tabs.find((t) => t.id === tab)?.label;
    document.title = tab === 'landing' ? 'Banda Projeto X - O Espetáculo da Sua Vida' : `${label} | Banda Projeto X`;
  }, [tab]);
  const go = useCallback((id: TabId) => {
    if (id === 'landing') {
      history.pushState(null, '', window.location.pathname);
      setTab('landing');
    } else {
      window.location.hash = id;
    }
  }, []);
  return [tab, go] as const;
}

function SectionTitle({ children, tone = 'dark', center = false }: { children: React.ReactNode; tone?: 'dark' | 'light' | 'red'; center?: boolean }) {
  const text = tone === 'light' ? 'text-black' : 'text-white';
  const bar = tone === 'red' ? 'bg-white' : 'bg-[#FF2E4A]';
  return (
    <div className={center ? 'text-center' : ''}>
      <h2 className={`text-3xl md:text-5xl font-bold display-font ${text} mb-4 leading-tight`}>{children}</h2>
      <div className={`w-24 h-1 ${bar} rounded ${center ? 'mx-auto' : ''}`} />
    </div>
  );
}

function MoreLink({ onClick, children, tone = 'dark' }: { onClick: () => void; children: React.ReactNode; tone?: 'dark' | 'light' | 'red' }) {
  const c =
    tone === 'light'
      ? 'text-black hover:text-[#FF2E4A] border-black/20 hover:border-[#FF2E4A]'
      : tone === 'red'
        ? 'text-white hover:text-black border-white/40 hover:border-black'
        : 'text-white hover:text-[#FF2E4A] border-white/20 hover:border-[#FF2E4A]';
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-2 self-start md:self-end whitespace-nowrap rounded-full border px-5 py-2 text-xs md:text-sm font-bold display-font transition-colors duration-300 ${c}`}
    >
      {children} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

function VideoCard({ video, onPlay, tone = 'red', large = false }: { video: Video; onPlay: (v: Video) => void; tone?: 'red' | 'dark'; large?: boolean }) {
  return (
    <button onClick={() => onPlay(video)} className="group text-left w-full reveal" aria-label={`Assistir: ${video.title}`}>
      <div className={`relative overflow-hidden rounded-xl border-2 ${tone === 'red' ? 'border-white/25 group-hover:border-white' : 'border-[#FF2E4A]/30 group-hover:border-[#FF2E4A]'} transition-colors duration-300 shadow-xl`}>
        <SmartImage src={videoThumb(video.id)} alt={video.title} className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105" fallbackClassName="aspect-video" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20 flex items-center justify-center">
          <span className={`${large ? 'w-20 h-20' : 'w-14 h-14 md:w-16 md:h-16'} rounded-full bg-[#FF2E4A] text-white flex items-center justify-center shadow-[0_0_30px_rgba(255,46,74,0.7)] transition-transform duration-300 group-hover:scale-110`}>
            <Play className={`${large ? 'w-9 h-9' : 'w-6 h-6 md:w-7 md:h-7'} fill-current ml-1`} />
          </span>
        </div>
      </div>
      <h3 className={`${large ? 'text-lg md:text-2xl' : 'text-sm md:text-base'} font-bold text-white mt-3 line-clamp-2 transition-colors ${tone === 'red' ? 'group-hover:text-black' : 'group-hover:text-[#FF2E4A]'}`}>
        {video.title}
      </h3>
    </button>
  );
}

function DiferencialCard({ d, compact = false }: { d: (typeof diferenciais)[number]; compact?: boolean }) {
  return (
    <article className="group reveal overflow-hidden rounded-2xl bg-white border border-black/10 shadow-sm hover:shadow-[0_20px_50px_-15px_rgba(255,46,74,0.45)] hover:-translate-y-1 transition-all duration-300">
      <div className={`relative ${compact ? 'h-48 md:h-56' : 'h-56 md:h-72'} overflow-hidden bg-black`}>
        <SmartImage src={d.image} alt={d.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" fallbackClassName="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <span className="absolute left-4 bottom-4 w-11 h-11 rounded-full bg-black/70 backdrop-blur text-[#FF2E4A] p-2 border border-[#FF2E4A]/50">
          <CyberpunkIcon name={d.icon} className="w-full h-full" />
        </span>
      </div>
      <div className="p-5 md:p-6">
        <h3 className="text-xl md:text-2xl font-bold text-[#FF2E4A] display-font mb-2">{d.title}</h3>
        <p className={`text-sm md:text-base text-neutral-700 leading-relaxed ${compact ? 'line-clamp-2' : ''}`}>{d.description}</p>
      </div>
    </article>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = galeria.length;
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i! + 1) % n);
      if (e.key === 'ArrowLeft') setOpen((i) => (i! - 1 + n) % n);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, n]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
        {galeria.map((g, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className={`group relative aspect-square overflow-hidden rounded-xl bg-neutral-900 reveal ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            aria-label={`Ampliar foto: ${g.alt}`}
          >
            <SmartImage src={g.thumb} alt={g.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" fallbackClassName="absolute inset-0" />
            <span className="absolute inset-0 ring-1 ring-inset ring-white/10 group-hover:ring-[#FF2E4A] rounded-xl transition" />
          </button>
        ))}
      </div>
      {open !== null && createPortal(
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 modal-in" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="absolute top-4 right-4 w-11 h-11 rounded-full border border-white/30 text-white hover:bg-[#FF2E4A] flex items-center justify-center" aria-label="Fechar">
            <X className="w-5 h-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} className="absolute left-2 md:left-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#FF2E4A] flex items-center justify-center" aria-label="Foto anterior">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full">
            <SmartImage src={galeria[open].full} alt={galeria[open].alt} loading="eager" className="max-h-[80vh] w-auto mx-auto rounded-lg object-contain" fallbackClassName="w-full aspect-video rounded-lg" />
            <p className="text-center text-white/70 text-sm mt-3">{galeria[open].alt} · {open + 1}/{n}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} className="absolute right-2 md:right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[#FF2E4A] flex items-center justify-center" aria-label="Próxima foto">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>,
        document.body,
      )}
    </>
  );
}

/** Revela elementos .reveal quando entram na tela. */
function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

export default function Home() {
  const [activeTab, go] = useHashTab();
  const [video, setVideo] = useState<Video | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeVideo = useCallback(() => setVideo(null), []);
  const whatsappUrl = whatsappLink();

  useReveal(activeTab);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const section = 'relative w-full py-20 md:py-28 px-4 overflow-hidden';

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded">
        Pular para o conteúdo
      </a>

      <MobileMenu tabs={[...tabs]} activeTab={activeTab} onTabChange={(id) => go(id as TabId)} whatsappUrl={whatsappUrl} />

      {/* Header */}
      <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled || activeTab !== 'landing' ? 'bg-black/85 backdrop-blur-md border-b border-[#FF2E4A]/20 py-2' : 'bg-gradient-to-b from-black/70 to-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <button onClick={() => go('landing')} className="hover:opacity-80 transition-opacity" aria-label="Ir para o início">
            <Logo size="md" />
          </button>
          <nav className="hidden md:flex gap-7 items-center" aria-label="Principal">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => go(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                className={`nav-link text-xs lg:text-sm font-bold display-font transition-colors duration-300 ${activeTab === tab.id ? 'text-[#FF2E4A] is-active' : 'text-white hover:text-[#FF2E4A]'}`}
              >
                {tab.label}
              </button>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-xs lg:text-sm inline-flex items-center gap-2 rounded-full">
              <WhatsAppIcon className="w-4 h-4" /> CONTRATAR
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo" key={activeTab} className="tab-enter">
        {/* ============ HOME ============ */}
        {activeTab === 'landing' && (
          <>
            <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
              <SmartImage src={photos.hero} mobileSrc={photos.heroMobile} alt="" loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover hero-zoom" fallbackClassName="absolute inset-0 hero-fallback" fallbackLabel="" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
              <div className="absolute inset-0 hero-glow" aria-hidden="true" />
              <div className="absolute inset-0 hero-scanlines" aria-hidden="true" />

              <div className="relative z-10 text-center px-4 max-w-4xl pt-16">
                <h1 className="sr-only">Banda Projeto X</h1>
                <Logo size="xl" className="mx-auto mb-6 hero-logo" />
                <p className="text-lg md:text-2xl text-white/90 mb-3 fade-in-up font-light tracking-wide">O Espetáculo da Sua Vida</p>
                <p className="text-sm md:text-base text-white/60 mb-10 fade-in-up max-w-xl mx-auto" style={{ animationDelay: '0.15s' }}>
                  Casamentos · Formaturas · 15 Anos · Corporativos
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <button onClick={() => go('contato')} className="btn-pulse-glow inline-flex items-center justify-center gap-2">
                    SOLICITAR ORÇAMENTO <ArrowRight className="w-5 h-5" />
                  </button>
                  <button onClick={() => setVideo(videos[0])} className="btn-ghost inline-flex items-center justify-center gap-2">
                    <Play className="w-5 h-5 fill-current" /> VER A BANDA AO VIVO
                  </button>
                </div>
              </div>

              <button onClick={() => window.scrollTo({ top: window.innerHeight - 60, behavior: 'smooth' })} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 hover:text-[#FF2E4A] animate-bounce" aria-label="Rolar para baixo">
                <ChevronDown className="w-8 h-8" />
              </button>
            </section>

            {/* Faixa de números */}
            <section className="relative border-y border-[#FF2E4A]/20 bg-gradient-to-r from-black via-[#1a0005] to-black">
              <div className="container mx-auto grid grid-cols-2 md:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="py-8 md:py-10 text-center reveal border-white/5 [&:not(:last-child)]:md:border-r">
                    <div className="text-3xl md:text-5xl font-bold display-font text-[#FF2E4A] text-glow">{s.number}</div>
                    <div className="text-xs md:text-sm text-white/70 mt-1 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projeto X */}
            <section className={`${section} bg-black hexagon-bg`}>
              <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative">
                <div className="space-y-6 reveal">
                  <SectionTitle>O PROJETO X</SectionTitle>
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Somos a <span className="text-[#FF2E4A] font-bold">Banda Projeto X</span>, uma das maiores referências do Brasil em casamentos, formaturas, confraternizações e festas de 15 anos.
                  </p>
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Vencedores do prêmio de <span className="text-[#FF2E4A] font-bold">Melhor Banda 2023/2024</span>, somos reconhecidos por entregar um espetáculo completo, com energia do começo ao fim, sem pausas.
                  </p>
                  <MoreLink onClick={() => go('sobre')}>CONHEÇA A BANDA</MoreLink>
                </div>
                <div className="relative reveal">
                  <div className="absolute -inset-3 rounded-2xl bg-[#FF2E4A]/20 blur-2xl" aria-hidden="true" />
                  <SmartImage src={photos.sobre} alt="Banda Projeto X no palco" className="relative w-full h-72 md:h-[26rem] object-cover rounded-2xl border border-[#FF2E4A]/50" fallbackClassName="relative w-full h-72 md:h-[26rem] rounded-2xl" />
                </div>
              </div>
            </section>

            {/* Diferenciais */}
            <section className={`${section} bg-neutral-50`}>
              <div className="container mx-auto">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                  <SectionTitle tone="light">NOSSOS DIFERENCIAIS</SectionTitle>
                  <MoreLink tone="light" onClick={() => go('diferenciais')}>VER TODOS</MoreLink>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {diferenciais.slice(0, 3).map((d) => (
                    <DiferencialCard key={d.title} d={d} compact />
                  ))}
                </div>
              </div>
            </section>

            {/* Vídeos */}
            <section className={`${section} bg-[#FF2E4A] red-texture`}>
              <div className="container mx-auto relative">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
                  <SectionTitle tone="red">MELHORES MOMENTOS</SectionTitle>
                  <MoreLink tone="red" onClick={() => go('videos')}>VER TODOS</MoreLink>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {videos.slice(0, 3).map((v) => (
                    <VideoCard key={v.id} video={v} onPlay={setVideo} />
                  ))}
                </div>
              </div>
            </section>

            {/* Eventos */}
            <section className={`${section} bg-black`}>
              <div className="container mx-auto">
                <SectionTitle center>PARA O SEU EVENTO</SectionTitle>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
                  {eventos.map((e, i) => (
                    <div key={e.title} className="reveal group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 hover:border-[#FF2E4A]/60 hover:bg-[#FF2E4A]/[0.06] transition-colors">
                      <span className="absolute top-4 right-5 display-font text-5xl text-white/5 group-hover:text-[#FF2E4A]/20 transition-colors" aria-hidden="true">0{i + 1}</span>
                      <h3 className="text-2xl font-bold display-font text-white mb-2">{e.title}</h3>
                      <p className="text-sm text-white/65">{e.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="relative py-20 md:py-24 px-4 bg-white text-center overflow-hidden">
              <div className="container mx-auto max-w-3xl reveal">
                <h2 className="text-3xl md:text-5xl font-bold display-font text-black mb-4">Pronto para o Espetáculo?</h2>
                <p className="text-neutral-600 mb-8">Conte pra gente a data e o tipo do seu evento — respondemos rapidinho pelo WhatsApp.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => go('contato')} className="btn-primary inline-flex items-center justify-center gap-3 text-base md:text-lg px-8 py-4 rounded-xl">
                    PEDIR ORÇAMENTO <ArrowRight className="w-5 h-5" />
                  </button>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-black/80 px-8 py-4 font-bold display-font text-black hover:bg-black hover:text-white transition-colors">
                    <WhatsAppIcon className="w-5 h-5" /> FALAR AGORA
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ============ PROJETO X ============ */}
        {activeTab === 'sobre' && (
          <section className={`${section} pt-32 bg-black hexagon-bg`}>
            <div className="container mx-auto space-y-16 relative">
              <SectionTitle center>O PROJETO X</SectionTitle>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {stats.map((s) => (
                  <div key={s.label} className="reveal p-5 md:p-6 rounded-2xl border border-[#FF2E4A]/40 bg-white/[0.03] text-center hover:border-[#FF2E4A] transition-colors">
                    <div className="text-2xl md:text-4xl font-bold text-[#FF2E4A] display-font mb-1">{s.number}</div>
                    <p className="text-xs md:text-sm text-white/75 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-5 order-2 md:order-1 reveal">
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Somos a <span className="text-[#FF2E4A] font-bold">Banda Projeto X</span>, uma das maiores referências do Brasil em casamentos, formaturas, confraternizações e festas de 15 anos.
                  </p>
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Vencedores do prêmio de <span className="text-[#FF2E4A] font-bold">Melhor Banda 2023/2024</span>, somos reconhecidos por entregar um espetáculo completo, com energia do começo ao fim, sem pausas.
                  </p>
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Muito mais que um show, um verdadeiro "espetáculo" — uma banda que eterniza todos os momentos e realiza o sonho junto com vocês, misturando todos os estilos musicais e levando alegria por onde passa.
                  </p>
                  <p className="text-base md:text-lg text-white/85 leading-relaxed">
                    Um repertório eclético e super animado com números e brincadeiras que não deixam ninguém parado.
                  </p>
                </div>
                <div className="relative order-1 md:order-2 reveal">
                  <div className="absolute -inset-3 rounded-2xl bg-[#FF2E4A]/25 blur-2xl" aria-hidden="true" />
                  <SmartImage src={photos.sobre} alt="Banda Projeto X ao vivo" className="relative w-full h-80 md:h-[28rem] object-cover rounded-2xl border-2 border-[#FF2E4A]" fallbackClassName="relative w-full h-80 md:h-[28rem] rounded-2xl" />
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-2xl md:text-3xl font-bold display-font text-white">GALERIA</h3>
                <Gallery />
              </div>
            </div>
          </section>
        )}

        {/* ============ DIFERENCIAIS ============ */}
        {activeTab === 'diferenciais' && (
          <section className={`${section} pt-32 bg-neutral-50`}>
            <div className="container mx-auto space-y-12">
              <SectionTitle tone="light" center>NOSSOS DIFERENCIAIS</SectionTitle>
              <p className="text-center text-neutral-600 max-w-2xl mx-auto -mt-4">
                Atrações exclusivas que transformam a sua festa num show completo.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {diferenciais.map((d) => (
                  <DiferencialCard key={d.title} d={d} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ VÍDEOS ============ */}
        {activeTab === 'videos' && (
          <section className={`${section} pt-32 bg-[#FF2E4A] red-texture`}>
            <div className="container mx-auto space-y-12 relative">
              <SectionTitle tone="red" center>MELHORES MOMENTOS</SectionTitle>
              <div className="max-w-4xl mx-auto">
                <VideoCard video={videos[0]} onPlay={setVideo} large />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {videos.slice(1).map((v) => (
                  <VideoCard key={v.id} video={v} onPlay={setVideo} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ ORÇAMENTO ============ */}
        {activeTab === 'contato' && (
          <section className={`${section} pt-32 bg-black hexagon-bg`}>
            <div className="container mx-auto grid lg:grid-cols-5 gap-12 lg:items-start relative">
              <div className="lg:col-span-2 space-y-6 reveal">
                <SectionTitle>VAMOS FAZER A SUA FESTA?</SectionTitle>
                <p className="text-white/75 text-base md:text-lg leading-relaxed">
                  Preencha o formulário e a mensagem já sai prontinha no WhatsApp da banda. Se preferir, fale com a gente direto:
                </p>
                <ul className="space-y-3">
                  <li>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-row">
                      <WhatsAppIcon className="w-5 h-5 text-[#25D366]" /> {contact.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="contact-row">
                      <Instagram className="w-5 h-5 text-[#FF2E4A]" /> @{contact.instagramHandle}
                    </a>
                  </li>
                  <li>
                    <a href={emailUrl} className="contact-row break-all">
                      <Mail className="w-5 h-5 text-white shrink-0" /> {contact.email}
                    </a>
                  </li>
                </ul>
                {/* Mascote X: no celular aponta para o formulário logo abaixo; no computador, de braços abertos */}
                <picture className="block -mb-[4.25rem] lg:mb-[-7rem] pt-2 lg:pt-6 pointer-events-none select-none">
                  <source media="(min-width: 1024px)" srcSet={photos.mascoteOrcamento} />
                  <img
                    src={photos.mascoteOrcamentoCelular}
                    alt="Mascote X da banda Projeto X"
                    loading="lazy"
                    className="mx-auto h-56 sm:h-64 lg:h-auto lg:w-full lg:max-w-[440px] w-auto"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </picture>
              </div>
              <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-6 md:p-10 shadow-[0_0_80px_-20px_rgba(255,46,74,0.4)] reveal">
                <QuoteForm />
              </div>
            </div>
          </section>
        )}
      </main>

      <VideoModal video={video} onClose={closeVideo} />

      {/* Botão flutuante do WhatsApp */}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-flip-button" aria-label="Falar no WhatsApp">
        <div className="flip-container">
          <div className="flip-face front">
            <WhatsAppIcon className="w-[62%] h-[62%] text-[#25D366]" />
          </div>
          <div className="flip-face back">
            <img src={photos.logoX} alt="" className="!w-[58%] !h-[58%]" />
          </div>
          <div className="sparkle" />
          <div className="sparkle" />
          <div className="sparkle" />
          <div className="sparkle" />
          <div className="flip-flare" />
          <div className="orbit-sparkle" />
          <div className="orbit-sparkle" />
        </div>
      </a>

      {/* Footer */}
      <footer className="bg-black border-t border-[#FF2E4A]/20 pt-14 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10 mb-10 text-center md:text-left">
            <div className="space-y-4">
              <Logo size="sm" className="mx-auto md:mx-0" />
              <p className="text-white/55 text-sm max-w-xs mx-auto md:mx-0">O espetáculo da sua vida. Melhor Banda 2023/2024.</p>
            </div>
            <nav aria-label="Rodapé">
              <h3 className="text-base font-bold text-white mb-4 display-font">NAVEGAÇÃO</h3>
              <ul className="space-y-2 text-sm">
                {tabs.map((t) => (
                  <li key={t.id}>
                    <button onClick={() => go(t.id)} className="text-white/60 hover:text-[#FF2E4A] transition-colors">
                      {t.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="text-base font-bold text-white mb-4 display-font">CONTATO</h3>
              <div className="flex gap-3 justify-center md:justify-start mb-4">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-btn">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-btn">
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
                <a href={emailUrl} aria-label="E-mail" className="social-btn">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-white/60 text-sm">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF2E4A] transition-colors">{contact.whatsappDisplay}</a>
              </p>
              <p className="text-white/60 text-sm break-all">
                <a href={emailUrl} className="hover:text-[#FF2E4A] transition-colors">{contact.email}</a>
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center">
            <p className="text-white/40 text-xs">© {new Date().getFullYear()} Banda Projeto X. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
