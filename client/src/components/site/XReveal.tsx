import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { X_PATH } from '@/components/brand/paths';
import Img from './Img';

// O centro do cruzamento do X fica em (490, 458) no desenho original; a
// viewBox é deslocada para que esse ponto seja o centro da tela.
const VIEWBOX = '-10 -41 1000 998';
const HOLE = `M-40000,-40000H40000V40000H-40000Z${X_PATH}`;
const S0 = 0.42;
const S1 = 11;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Transição de cinema: a tela escura tem um X recortado; ao rolar, o X cresce
 * até revelar a foto inteira.
 */
export default function XReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const scale = useTransform(p, (v) => S0 * Math.pow(S1 / S0, clamp((v - 0.1) / 0.66)));
  const photoScale = useTransform(p, [0, 0.85], [1.28, 1]);
  const introO = useTransform(p, [0.06, 0.26], [1, 0]);
  const introSpread = useTransform(p, [0, 0.26], ['0vh', '-6vh']);
  const introSpreadDown = useTransform(p, [0, 0.26], ['0vh', '6vh']);
  const ringO = useTransform(p, [0.08, 0.3], [1, 0]);
  const shade = useTransform(p, [0.7, 0.95], [0, 0.5]);
  const outroO = useTransform(p, [0.72, 0.88], [0, 1]);
  const outroY = useTransform(p, [0.72, 0.92], [60, 0]);

  const photo = (
    <Img
      name="reveal"
      mobile="reveal-m"
      sizes="100vw"
      alt="A Banda Projeto X e o Dançarino X animando a pista, com o X iluminado ao fundo"
      className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
    />
  );

  const outro = (
    <div className="wrap absolute inset-x-0 bottom-0 pb-[12svh] md:pb-[14svh]">
      <p className="eyebrow">Energia do começo ao fim</p>
      <p className="display t-mega mt-5 [text-shadow:0_10px_60px_rgba(0,0,0,0.6)]">
        Sem <span className="text-brand">pausas.</span>
      </p>
    </div>
  );

  if (reduce) {
    return (
      <section ref={ref} aria-label="Energia do começo ao fim. Sem pausas." className="relative h-[100svh] overflow-hidden">
        {photo}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
        {outro}
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="Energia do começo ao fim. Sem pausas." className="relative h-[300vh] bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale: photoScale }}>
          {photo}
        </motion.div>
        <motion.div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" style={{ opacity: shade }} />

        {/* Máscara escura com o X vazado */}
        <motion.svg
          viewBox={VIEWBOX}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full overflow-visible"
          style={{ scale }}
        >
          <path d={HOLE} fill="#0a0a0a" fillRule="evenodd" />
          <motion.g style={{ opacity: ringO }}>
            <path d={X_PATH} fill="none" stroke="#EE3F3E" strokeOpacity="0.28" strokeWidth="14" strokeLinejoin="round" />
            <path d={X_PATH} fill="none" stroke="#FF6A5E" strokeWidth="3.5" strokeLinejoin="round" />
          </motion.g>
        </motion.svg>

        {/* Frase de entrada, acima e abaixo do X */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: introO }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-[13svh] text-center md:py-[9svh]"
        >
          <motion.p style={{ y: introSpread }} className="display t-xl">
            Energia do
          </motion.p>
          <motion.p style={{ y: introSpreadDown }} className="display t-xl">
            começo ao <span className="text-brand">fim</span>
          </motion.p>
        </motion.div>

        <motion.div style={{ opacity: outroO, y: outroY }} className="absolute inset-0">
          {outro}
        </motion.div>
      </div>
    </section>
  );
}
