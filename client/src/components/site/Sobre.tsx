import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { XMark } from '@/components/brand/Marks';
import { sobre, stats } from '@/data/site';
import Img from './Img';
import { CountUp, Lines, Reveal, ScrollWords } from './motion';

/** Destaca o nome da banda e o prêmio dentro dos parágrafos. */
function highlight(text: string) {
  const parts = text.split(/(Banda Projeto X|Melhor Banda 2023\/2024)/);
  return parts.map((p, i) =>
    i % 2 ? (
      <strong key={i} className="font-extrabold text-paper">
        {p}
      </strong>
    ) : (
      p
    ),
  );
}

export default function Sobre() {
  const poster = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: poster, offset: ['start end', 'end start'] });
  const xRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-16, 8]);
  const xScale = useTransform(scrollYProgress, [0, 0.55], reduce ? [1, 1] : [0.72, 1]);
  const bandY = useTransform(scrollYProgress, [0, 0.6], reduce ? ['0%', '0%'] : ['16%', '0%']);
  const glow = useTransform(scrollYProgress, [0.05, 0.5], [0.25, 1]);

  return (
    <section id="sobre" className="relative pt-14 md:pt-24">
      <div className="wrap">
        <Reveal>
          <h2 className="eyebrow">A banda</h2>
        </Reveal>
        <ScrollWords
          text={sobre.manifesto}
          highlights={sobre.destaques}
          className="display mt-8 max-w-[25ch] text-[clamp(2.05rem,5.1vw,5.4rem)] !leading-[0.94] md:mt-10"
        />
      </div>

      {/* Pôster: a banda na frente do X gigante */}
      <div ref={poster} className="relative mt-14 md:mt-20">
        <div className="relative mx-auto w-full max-w-[100rem]">
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-[-10%] w-[min(76vw,52rem)] -translate-x-1/2 md:top-[-12%]"
            style={{ rotate: xRotate, scale: xScale }}
          >
            <motion.div
              className="absolute inset-[12%] rounded-full bg-brand/40 blur-[90px]"
              style={{ opacity: glow }}
            />
            <XMark className="relative w-full drop-shadow-[0_0_60px_rgba(238,63,62,0.45)]" />
          </motion.div>

          <motion.div style={{ y: bandY }} className="relative z-10 -mx-[14%] sm:mx-0">
            <Img
              name="banda"
              sizes="(min-width: 1600px) 1600px, (min-width: 640px) 100vw, 128vw"
              alt="Os integrantes da Banda Projeto X reunidos com o mascote X, todos de óculos X"
              className="fade-b mx-auto h-auto w-full"
            />
          </motion.div>
        </div>
      </div>

      <div className="wrap relative z-20 -mt-[6%] grid grid-cols-1 gap-10 md:-mt-[9%] md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6 lg:col-span-5">
          <Reveal>
            <p className="eyebrow is-solo">Prêmio</p>
          </Reveal>
          <h3 className="display t-xl mt-5">
            <Lines lines={['Melhor banda', <span className="text-brand">2023/2024</span>]} />
          </h3>
        </div>
        <div className="space-y-5 md:col-span-6 md:pt-14 lg:col-span-6 lg:col-start-7">
          {sobre.paragrafos.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 0.08} className="lead">
              {highlight(p)}
            </Reveal>
          ))}
        </div>
      </div>

      <dl className="wrap mt-16 grid grid-cols-2 md:mt-24 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`flex flex-col border-t border-white/12 py-7 md:py-9 ${i % 2 ? 'border-l pl-5 sm:pl-6' : 'pr-3'} ${i > 0 ? 'lg:border-l lg:pl-8' : ''}`}
          >
            <dt className="order-2 mt-3 text-[0.68rem] font-extrabold uppercase leading-snug tracking-[0.2em] text-paper/55 md:text-xs">
              {s.label}
            </dt>
            <dd className={`display order-1 text-[clamp(2.6rem,6.2vw,5.6rem)] ${i === 0 ? 'text-brand' : 'text-paper'}`}>
              {s.count ? <CountUp to={s.count} suffix={s.suffix} /> : s.value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
