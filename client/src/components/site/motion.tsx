import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/** Curva padrão do site: saída longa e suave ("expo out"). */
export const EASE = [0.16, 1, 0.3, 1] as const;

const tags = { div: motion.div, li: motion.li, p: motion.p, span: motion.span, figure: motion.figure };

/** Aparece suavemente ao entrar na tela. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  blur = false,
  as = 'div',
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: keyof typeof tags;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = tags[as];
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, y, ...(blur ? { filter: 'blur(10px)' } : {}) };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) };
  return (
    <Tag
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount }}
      transition={{ duration: reduce ? 0.4 : 1.05, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Título que sobe linha por linha, como uma cortina. Cada linha fica numa
 * janela com overflow escondido (com folga para os acentos de "É", "Á").
 * O gatilho de "entrou na tela" fica no bloco de fora: a linha escondida
 * está recortada pela janela e nunca seria "vista".
 */
export function Lines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.1,
  onMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Anima ao montar (capa) em vez de ao entrar na tela. */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={cn('block', className)}
      initial="hidden"
      {...(onMount ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.35 } })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden" style={{ paddingTop: '0.16em', marginTop: '-0.16em', paddingBottom: '0.04em' }}>
          <motion.span
            className={cn('block will-change-transform', lineClassName)}
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: '170%' },
              shown: {
                ...(reduce ? { opacity: 1 } : { y: '0%' }),
                transition: { duration: reduce ? 0.4 : 1.15, ease: EASE, delay: delay + i * stagger },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Número que conta até o valor quando aparece. */
export function CountUp({ to, suffix = '', duration = 2.2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, to, duration]);
  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {val.toLocaleString('pt-BR')}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  );
}

/** Puxa levemente o elemento na direção do cursor (só com mouse). */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={cn('inline-flex', className)}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Texto que "acende" palavra por palavra conforme a rolagem. */
export function ScrollWords({ text, highlights = [], className }: { text: string; highlights?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.5'] });
  const words = text.split(' ');
  const isHl = (w: string) => highlights.some((h) => w.toLowerCase().replace(new RegExp('[^\\p{L}]', 'gu'), '') === h);
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 2.2 / words.length);
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} highlight={isHl(w)} still={!!reduce}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  highlight,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlight: boolean;
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={still ? undefined : { opacity }} className={highlight ? 'text-brand' : undefined}>
        {children}
      </motion.span>{' '}
    </>
  );
}

/** Deslocamento de parallax enquanto o elemento atravessa a tela. */
export function useParallax(ref: React.RefObject<HTMLElement | null>, distance = 100) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
}

/** true em telas com mouse (hover de verdade). */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const on = () => setFine(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return fine;
}
