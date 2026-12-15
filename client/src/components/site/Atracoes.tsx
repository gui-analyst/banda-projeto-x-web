import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { atracoes, type Atracao } from '@/data/site';
import Img from './Img';
import { EASE, Lines, Reveal } from './motion';

const pad = (n: number) => String(n).padStart(2, '0');

function Kicker({ i, text, number = true }: { i: number; text: string; number?: boolean }) {
  return (
    <p className="flex items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.26em] text-brand">
      {number && <span>{pad(i + 1)}</span>}
      <span className="h-px w-10 bg-brand/60" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
}

/** Item da lista (telas grandes): fica "aceso" quando passa pelo meio da tela. */
function Item({ a, i, active, onActive }: { a: Atracao; i: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -54% 0px' });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <li ref={ref} className="flex min-h-[72svh] flex-col justify-center py-10">
      <motion.div
        initial={false}
        animate={{ opacity: active ? 1 : 0.2, x: active ? 0 : -10 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <Kicker i={i} text={a.kicker} />
        <h3 className="display t-xl mt-5">{a.title}</h3>
        <p className="lead mt-6 max-w-[30rem]">{a.description}</p>
      </motion.div>
    </li>
  );
}

/** Quadro fixo que troca de foto conforme a atração ativa. */
function Frame({ active }: { active: number }) {
  const reduce = useReducedMotion();
  const current = atracoes[active];
  return (
    <div className="relative mx-auto aspect-[4/5] h-[min(calc(100svh-var(--header-h)-4.5rem),46rem)] max-w-full">
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-ink-3 ring-1 ring-white/10">
        {atracoes.map((a, i) => (
          <motion.div
            key={a.id}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: i === active ? 1 : 0, scale: i === active || reduce ? 1 : 1.08 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Img name={a.image} sizes="(min-width: 1024px) 36vw, 90vw" alt="" className="h-full w-full object-cover" />
          </motion.div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="display text-4xl"
          >
            {current.title}
          </motion.p>
          <p className="text-xs font-extrabold tracking-[0.24em] text-paper/70">
            <span className="text-paper">{pad(active + 1)}</span> / {pad(atracoes.length)}
          </p>
        </div>
        {/* barras de progresso */}
        <div className="absolute inset-x-6 top-6 flex gap-1.5">
          {atracoes.map((a, i) => (
            <span key={a.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/20">
              <motion.span
                className="block h-full origin-left bg-brand"
                initial={false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* O Dançarino X "sai" do quadro */}
      {atracoes.map(
        (a, i) =>
          a.popOut && (
            <motion.div
              key={a.id}
              aria-hidden="true"
              className="pointer-events-none absolute -right-[16%] -top-[12%] w-[58%]"
              initial={false}
              animate={
                i === active
                  ? { opacity: 1, y: '0%', rotate: 0, scale: 1 }
                  : { opacity: 0, y: '22%', rotate: 6, scale: 0.92 }
              }
              transition={{ duration: 0.9, ease: EASE }}
            >
              <Img name={a.popOut} sizes="22vw" alt="" className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
            </motion.div>
          ),
      )}
    </div>
  );
}

export default function Atracoes() {
  const [active, setActive] = useState(0);
  return (
    <section id="diferenciais" className="relative py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_15%_10%,rgba(238,63,62,0.10),transparent_70%)]" />
      <div className="wrap">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow">Nossos diferenciais</p>
            </Reveal>
            <h2 className="display t-huge mt-6">
              <Lines lines={['Atrações', <span className="text-stroke">exclusivas</span>]} />
            </h2>
          </div>
          <Reveal className="md:col-span-5 md:pb-3 lg:col-span-4 lg:col-start-9">
            <p className="lead">Números e brincadeiras que transformam a sua festa num show completo.</p>
          </Reveal>
        </div>

        {/* Telas grandes: quadro fixo + lista que rola */}
        <div className="mt-10 hidden grid-cols-12 gap-10 lg:grid">
          <div className="col-span-6 xl:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+2.5rem)] pt-4">
              <Frame active={active} />
            </div>
          </div>
          <ol className="col-span-6 xl:col-span-6 xl:col-start-7">
            {atracoes.map((a, i) => (
              <Item key={a.id} a={a} i={i} active={active === i} onActive={setActive} />
            ))}
          </ol>
        </div>

        {/* Celular e tablet: cartões */}
        <ol className="mt-14 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:hidden">
          {atracoes.map((a, i) => (
            <Reveal as="li" key={a.id} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] ring-1 ring-white/10">
                <Img
                  name={a.image}
                  sizes="(min-width: 640px) 46vw, 92vw"
                  alt={`${a.title}: ${a.kicker.toLowerCase()}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
                <span className="display absolute bottom-4 left-5 text-6xl text-paper/90">{pad(i + 1)}</span>
              </div>
              {a.popOut && (
                <Img
                  name={a.popOut}
                  sizes="45vw"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-12 h-auto w-[44%] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
                />
              )}
              <div className="mt-6">
                <Kicker i={i} text={a.kicker} number={false} />
                <h3 className="display mt-4 text-[clamp(2.4rem,9vw,3.4rem)]">{a.title}</h3>
                <p className="lead mt-4">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
