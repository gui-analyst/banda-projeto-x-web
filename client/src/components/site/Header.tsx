import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { contact, emailUrl, instagramUrl, nav, whatsappLink } from '@/data/site';
import { InstagramIcon, LogoHorizontal, WhatsAppIcon, XMark } from '@/components/brand/Marks';
import { useDialog } from './a11y';
import { EASE } from './motion';

const ids = ['inicio', ...nav.map((n) => n.id)];

/** Seção visível no meio da tela (para destacar o link do menu). */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'inicio' ? '' : e.target.id)),
      { rootMargin: '-46% 0px -52% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Header() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const d = y - last;
      if (Math.abs(d) > 8) {
        setHidden(d > 0 && y > 720);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wa = whatsappLink();

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
        animate={{ y: hidden && !open ? '-140%' : '0%' }}
        transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
      >
        <div
          className={cn(
            'wrap flex items-center justify-between gap-4 rounded-full border py-1.5 pl-4 pr-1.5 transition-[background-color,border-color,box-shadow] duration-500 md:pl-6',
            scrolled ? 'glass shadow-[0_24px_60px_-30px_rgba(0,0,0,0.95)]' : 'border-transparent bg-transparent',
          )}
        >
          <a href="#inicio" className="shrink-0 rounded-md" aria-label="Projeto X — voltar ao início">
            <LogoHorizontal className="h-10 md:h-11" />
          </a>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em] transition-colors',
                      active === item.id ? 'text-white' : 'text-white/65 hover:text-white',
                    )}
                  >
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="icon-btn hidden !h-11 !w-11 hover:!border-whatsapp hover:!bg-whatsapp hover:!text-[#04210f] md:inline-flex"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href="#contato" className="btn btn-primary hidden !min-h-11 !px-5 !py-2 !text-[0.72rem] md:inline-flex">
              Orçamento
            </a>
            <button
              ref={toggleRef}
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur xl:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-celular"
            >
              <span className="h-[2px] w-5 rounded-full bg-white" />
              <span className="h-[2px] w-3.5 translate-x-[3px] rounded-full bg-brand" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MenuOverlay onClose={() => setOpen(false)} active={active} wa={wa} />}
      </AnimatePresence>
    </>
  );
}

function MenuOverlay({ onClose, active, wa }: { onClose: () => void; active: string; wa: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  // Seção escolhida no menu. Enquanto o menu está aberto a página fica travada
  // (overflow: hidden) e, no celular, o navegador ignora o salto da âncora.
  // Por isso: destrava primeiro (desliga o useDialog) e só então rola até a seção.
  const [target, setTarget] = useState<string | null>(null);
  useDialog(ref, onClose, target === null);
  useEffect(() => closeRef.current?.focus({ preventScroll: true }), []);
  useEffect(() => {
    if (target === null) return;
    const el = document.getElementById(target);
    if (window.location.hash !== `#${target}`) history.pushState(null, '', `#${target}`);
    requestAnimationFrame(() => el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- roda uma vez por escolha
  }, [target]);
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setTarget(id);
  };

  return (
    <motion.div
      ref={ref}
      id="menu-celular"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink"
      initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 92% 4%)' }}
      animate={reduce ? { opacity: 1 } : { clipPath: 'circle(150% at 92% 4%)' }}
      exit={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 92% 4%)' }}
      transition={{ duration: 0.75, ease: EASE }}
    >
      <XMark mono className="pointer-events-none absolute -bottom-[10%] -right-[25%] w-[95vw] max-w-[40rem] rotate-12 text-white/[0.035]" />
      <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(60%_100%_at_80%_0%,rgba(238,63,62,0.25),transparent)]" />

      <div className="wrap relative flex items-center justify-between pt-[1.05rem]">
        <a href="#inicio" onClick={go('inicio')} aria-label="Projeto X — voltar ao início">
          <LogoHorizontal className="h-10" />
        </a>
        <button ref={closeRef} onClick={onClose} className="icon-btn !h-11 !w-11" aria-label="Fechar menu">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav aria-label="Menu" className="wrap relative mt-10 flex-1">
        <ul>
          {nav.map((item, i) => (
            <motion.li
              key={item.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.18 + i * 0.06 }}
              className="border-b border-white/10"
            >
              <a
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className="group flex items-baseline justify-between gap-4 py-4"
              >
                <span className="flex items-baseline gap-4">
                  <span className="w-7 text-xs font-bold text-brand">0{i + 1}</span>
                  <span className={cn('display text-[clamp(2.4rem,11vw,3.6rem)] transition-colors', active === item.id ? 'text-brand' : 'text-white group-hover:text-brand')}>
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight className="h-6 w-6 text-white/40 transition group-hover:text-brand" />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="wrap relative pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-whats w-full">
          <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
        </a>
        <div className="mt-5 flex items-center justify-between text-sm text-white/60">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
            <InstagramIcon className="h-5 w-5" /> @{contact.instagramHandle}
          </a>
          <a href={emailUrl} className="flex items-center gap-2 hover:text-white" aria-label={`E-mail: ${contact.email}`}>
            <Mail className="h-5 w-5" /> E-mail
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
