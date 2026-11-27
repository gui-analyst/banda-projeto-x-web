import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black hexagon-bg px-4 text-center">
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
