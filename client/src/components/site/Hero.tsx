import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { BrushX, XMark } from '@/components/brand/Marks';
import Img from './Img';
import { EASE, Lines, Magnetic, useFinePointer } from './motion';

/** CSS custom properties em style={} */
export const vars = (o: Record<string, string | number | undefined>) => o as React.CSSProperties;

/** As cores dos X da roupa do mascote. */
export const CONFETTI_COLORS = ['#EE3F3E', '#F0569C', '#F58A3C', '#F7C843', '#5DC66A', '#43B3E8', '#5865D8'];

// posição horizontal (%), tamanho (px), duração (s), atraso (s; negativo = já está no ar)
const CONFETTI: [number, number, number, number][] = [
  [4, 14, 16, -2], [12, 10, 19, -9], [20, 18, 14, -5], [28, 11, 21, -14], [36, 9, 17, -3],
  [47, 15, 20, -11], [56, 11, 15, -7], [64, 19, 18, -1], [72, 10, 22, -16], [80, 14, 16, -6],
  [87, 12, 19, -12], [94, 16, 15, -4], [16, 8, 24, -19], [68, 8, 23, -20],
];

export function Confetti({ count = CONFETTI.length, className }: { count?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={className ?? 'pointer-events-none absolute inset-0 overflow-hidden'}>
      {CONFETTI.slice(0, count).map(([left, size, dur, delay], i) => (
        <span
          key={i}
          className={`confetti-x ${i % 2 ? 'max-md:hidden' : ''}`}
          style={vars({
            left: `${left}%`,
            '--s': `${size}px`,
            '--c': CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            '--d': `${dur}s`,
            '--delay': `${delay}s`,
            '--dx': `${(i % 3 === 0 ? -1 : 1) * (24 + ((i * 37) % 70))}px`,
            '--r': `${(i % 2 ? -1 : 1) * (360 + ((i * 53) % 360))}deg`,
            '--o': 0.5 + ((i * 7) % 5) / 10,
            filter: size < 10 ? 'blur(1px)' : undefined,
          })}
        >
          <BrushX className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

/** Selo giratório com o X no centro. */
function Seal({ className }: { className?: string }) {
  return (
    <div className={`relative grid place-items-center ${className ?? ''}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <path id="seal-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text fill="#F5F5F5" style={{ font: '800 13px var(--font-body)', letterSpacing: '0.28em' }}>
          <textPath href="#seal-path" textLength="500" lengthAdjust="spacing">
            MELHOR BANDA DO ANO • 2023/2024 • O ESPETÁCULO •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[22%] rounded-full bg-ink/60 ring-1 ring-white/10 backdrop-blur-sm" />
      <XMark className="relative h-[34%] w-[34%]" />
    </div>
  );
}

export default function Hero({ onPlay }: { onPlay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const fine = useFinePointer();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '24%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -140]);
  const contentO = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Linha do tempo curta: tudo legível em ~1,4 s (o texto de apoio é o LCP no celular)
  const intro = (delay: number, duration = 0.9) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay: delay * 0.3 } }
      : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration, ease: EASE, delay } };

  return (
    <section
      id="inicio"
      ref={ref}
      aria-label="Início"
      className="group/hero relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
      onPointerMove={(e) => {
        if (!fine || !spot.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        spot.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.current.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      {/* Foto de fundo: zoom de entrada + parallax na rolagem */}
      <motion.div className="absolute inset-0 -z-30" style={{ y: bgY, scale: bgScale }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.16 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.8, ease: EASE }}
        >
          <Img
            name="hero"
            mobile="hero-m"
            priority
            alt="Banda Projeto X ao vivo no palco, com o X iluminado e a plateia de braços para cima"
            className="absolute inset-0 h-full w-full object-cover object-[58%_40%] md:object-[60%_45%]"
          />
        </motion.div>
      </motion.div>

      {/* Escurecimento para leitura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-ink/45 md:bg-ink/30" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-[68%] bg-gradient-to-r from-ink/90 via-ink/45 to-transparent md:block" />
        <div className="absolute inset-x-0 bottom-0 h-[84%] bg-gradient-to-t from-ink via-ink/75 to-transparent md:h-[55%]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_70%_30%,rgba(238,63,62,0.20),transparent_70%)] mix-blend-screen" />
      </div>

      {/* Luzes de palco, confete e o "holofote" que segue o mouse */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="beam" style={vars({ left: '2%', '--from': '-20deg', '--to': '6deg', '--dur': '11s' })} />
        <span className="beam" style={vars({ left: '40%', '--from': '12deg', '--to': '-10deg', '--dur': '9s', '--delay': '-3s' })} />
        <span className="beam max-md:hidden" style={vars({ left: '72%', '--from': '-8deg', '--to': '18deg', '--dur': '13s', '--delay': '-6s' })} />
      </div>
      <Confetti className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover/hero:opacity-100"
        style={{ background: 'radial-gradient(520px circle at var(--mx, 60%) var(--my, 40%), rgba(238,63,62,0.16), transparent 65%)' }}
      />

      {/* Cortina de abertura */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-ink"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      )}

      <motion.div style={{ y: contentY, opacity: contentO }} className="wrap relative mt-auto pb-[8.5rem] pt-36 md:pb-40">
        <motion.p {...intro(0.2)} className="eyebrow mb-6 md:mb-8">
          Melhor banda 2023/2024
        </motion.p>

        <h1 className="display text-[clamp(3rem,15.6vw,4.6rem)] md:text-[clamp(4.6rem,10.4vw,11.5rem)]">
          <span className="sr-only">Banda Projeto X — </span>
          <Lines
            onMount
            delay={0.28}
            stagger={0.1}
            lines={[
              'O espetáculo',
              <>
                da sua <span className="text-brand [text-shadow:0_0_60px_rgba(238,63,62,0.5),0_2px_22px_rgba(10,10,10,0.55)]">vida</span>
              </>,
            ]}
          />
        </h1>

        <motion.p {...intro(0.55, 0.75)} className="lead mt-6 max-w-[33rem] text-paper/80 md:mt-8">
          Show completo para casamentos, formaturas, 15 anos e eventos corporativos, com energia do começo ao fim e
          atrações exclusivas.
        </motion.p>

        <motion.div {...intro(0.68)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10">
          <Magnetic className="w-full sm:w-auto">
            <a href="#contato" className="btn btn-primary w-full sm:w-auto">
              Quero um orçamento <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </Magnetic>
          <button type="button" onClick={onPlay} className="btn btn-ghost group/play w-full !pl-2.5 sm:w-auto">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-paper text-ink transition-transform duration-500 group-hover/play:scale-110">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
            Ver a banda ao vivo
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        {...intro(0.9)}
        className="absolute bottom-[8.5rem] right-[var(--gutter)] hidden md:block lg:bottom-40"
      >
        <Seal className="h-32 w-32 lg:h-40 lg:w-40" />
      </motion.div>

    </section>
  );
}
