import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/brand/Marks';
import { whatsappLink } from '@/data/site';
import { EASE } from './motion';

/** Linha vermelha no topo que mostra quanto da página já foi visto. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-brand-strong via-brand to-brand-soft"
      style={{ scaleX }}
    />
  );
}

/** Aparece depois da capa e some perto do formulário e do rodapé. */
function useFloatingVisible() {
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setNearEnd(seen.size > 0);
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    ['contato', 'rodape'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);
  return pastHero && !nearEnd;
}

/** Botão do WhatsApp (computador) e barra de ação fixa (celular). */
export function FloatingCTA() {
  const show = useFloatingVisible();
  const wa = whatsappLink();
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="whats"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          className="group fixed bottom-7 right-7 z-40 hidden items-center md:flex"
          initial={{ opacity: 0, scale: 0.5, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
          <span className="pointer-events-none mr-3 translate-x-2 rounded-full bg-paper px-4 py-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-ink opacity-0 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            Fale com a gente
          </span>
          <span className="pulse-ring relative grid h-16 w-16 place-items-center rounded-full bg-whatsapp text-whatsapp shadow-[0_18px_40px_-10px_rgba(37,211,102,0.7)] transition-transform duration-500 group-hover:scale-105">
            <WhatsAppIcon className="h-8 w-8 text-[#04210f]" />
          </span>
        </motion.a>
      )}
      {show && (
        <motion.div
          key="bar"
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          initial={{ y: '130%' }}
          animate={{ y: '0%' }}
          exit={{ y: '130%' }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="glass flex items-center gap-2 rounded-full p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.95)]">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-whatsapp text-[#04210f]"
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>
            <a href="#contato" className="btn btn-primary !min-h-12 flex-1 !px-4 !py-2">
              Pedir orçamento <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
