import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { photos } from '@/data/site';

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex flex-col xl:flex-row items-center justify-center xl:gap-10 bg-black hexagon-bg px-4 py-10 text-center overflow-hidden">
      {/* Mascote X: acima do texto no celular, ao lado (apontando para a mensagem) em telas grandes */}
      <img
        src={photos.mascote404}
        alt="Mascote X da banda Projeto X apontando para a mensagem"
        className="order-first xl:order-last h-40 min-[380px]:h-52 sm:h-64 xl:h-[min(80vh,760px)] w-auto -mb-2 xl:mb-0 select-none pointer-events-none"
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <div className="relative space-y-6">
        <div className="photo-fallback-x text-8xl">404</div>
        <h1 className="text-2xl md:text-4xl font-bold display-font text-white">Essa página saiu do palco</h1>
        <p className="text-white/60 max-w-md mx-auto">O link que você acessou não existe mais. Mas o show continua!</p>
        <button onClick={() => setLocation('/')} className="btn-primary inline-flex items-center gap-2 rounded-xl">
          <ArrowLeft className="w-4 h-4" /> VOLTAR PARA O INÍCIO
        </button>
      </div>
    </div>
  );
}
