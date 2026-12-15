import { ArrowUpRight } from 'lucide-react';
import { eventos, type Tipo } from '@/data/site';
import { Lines, Reveal } from './motion';

const pad = (n: number) => String(n).padStart(2, '0');

/** Tipos de evento: ao clicar, o formulário de orçamento já vem com o tipo marcado. */
export default function Eventos({ onPick }: { onPick: (t: Tipo) => void }) {
  return (
    <section id="eventos" className="relative py-24 md:py-36">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Eventos</p>
        </Reveal>
        <h2 className="display t-huge mt-6">
          <Lines lines={['Para o seu', <span className="text-brand">evento</span>]} />
        </h2>
      </div>

      <ul className="mt-12 border-t border-white/12 md:mt-16">
        {eventos.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 0.06} className="border-b border-white/12">
            <a
              href="#contato"
              onClick={() => onPick(e.tipo)}
              className="group relative isolate block overflow-hidden focus-visible:outline-offset-[-3px]"
              aria-label={`${e.title}: ${e.text} Pedir orçamento.`}
            >
              {/* cortina vermelha que sobe no hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-brand-strong transition-transform duration-700 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <span className="wrap grid grid-cols-[2.2rem_1fr_auto] items-center gap-x-4 gap-y-2 py-7 md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-10">
                <span className="text-xs font-extrabold tracking-[0.2em] text-brand transition-colors duration-500 group-hover:text-white">
                  {pad(i + 1)}
                </span>
                <span className="display text-[clamp(2.3rem,6vw,5.4rem)] transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:group-hover:translate-x-4">
                  {e.title}
                </span>
                <span className="col-start-2 row-start-2 max-w-md text-[0.95rem] leading-relaxed text-paper/65 transition-colors duration-500 group-hover:text-white md:col-start-3 md:row-start-1">
                  {e.text}
                </span>
                <span className="icon-btn col-start-3 row-span-2 row-start-1 transition-transform duration-500 group-hover:rotate-45 group-hover:!border-white group-hover:!bg-white group-hover:!text-ink md:col-start-4 md:row-span-1">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
