import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { LogoHorizontal, XMark } from '@/components/brand/Marks';
import { Confetti } from '@/components/site/Hero';
import { photos } from '@/data/site';

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <main className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_40%,rgba(238,63,62,0.18),transparent_70%)]" />
        <XMark mono className="absolute -left-[18%] top-1/2 w-[80vw] max-w-[56rem] -translate-y-1/2 -rotate-12 text-white/[0.03]" />
      </div>
      <Confetti count={8} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />

      <header className="wrap flex items-center justify-between pt-5">
        <a href="/" onClick={(e) => { e.preventDefault(); setLocation('/'); }} aria-label="Projeto X — página inicial">
          <LogoHorizontal className="h-10 md:h-11" />
        </a>
      </header>

      <div className="wrap flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center xl:flex-row xl:gap-16 xl:text-left">
        {/* Mascote X: acima do texto no celular, ao lado (apontando para a mensagem) em telas grandes */}
        <img
          src={photos.mascote404}
          width={580}
          height={1000}
          alt="Mascote X da banda Projeto X apontando para a mensagem"
          className="pointer-events-none order-first h-44 w-auto select-none drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)] min-[380px]:h-52 sm:h-64 xl:order-last xl:h-[min(78vh,740px)]"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="max-w-xl">
          <p className="display text-[clamp(6rem,22vw,13rem)] text-brand [text-shadow:0_0_80px_rgba(238,63,62,0.45)]">404</p>
          <h1 className="display mt-2 text-[clamp(2.2rem,6vw,4rem)]">Essa página saiu do palco</h1>
          <p className="lead mx-auto mt-4 max-w-md xl:mx-0">O link que você acessou não existe mais. Mas o show continua!</p>
          <button type="button" onClick={() => setLocation('/')} className="btn btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar para o início
          </button>
        </div>
      </div>
      <div className="grain" aria-hidden="true" />
    </main>
  );
}
