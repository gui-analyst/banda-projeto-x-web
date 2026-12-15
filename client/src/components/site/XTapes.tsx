import { XMark } from '@/components/brand/Marks';
import { fitas } from '@/data/site';
import { vars } from './Hero';

function Tape({ items, red = false, reverse = false, rotate, dur }: { items: string[]; red?: boolean; reverse?: boolean; rotate: number; dur: number }) {
  // Repete os itens para a faixa nunca ficar com buraco em telas largas.
  const list = [...items, ...items];
  const track = (copy: boolean) => (
    <div className="marquee__track" aria-hidden={copy || undefined}>
      {list.map((t, i) => (
        <span key={i} className="flex items-center gap-[var(--gap)]">
          <span className="display whitespace-nowrap text-[clamp(1.55rem,3.1vw,2.75rem)] leading-none">{t}</span>
          <XMark mono={red} triangles={!red} className={`h-[clamp(1.05rem,2vw,1.7rem)] w-auto shrink-0 ${red ? 'text-ink/80' : ''}`} />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`tape [grid-area:1/1] ${red ? 'bg-brand-strong text-white' : 'bg-paper text-ink'}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="marquee" data-reverse={reverse || undefined} style={vars({ '--dur': `${dur}s`, '--gap': 'clamp(1.4rem, 2.6vw, 2.4rem)' })}>
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

/** Duas fitas que se cruzam formando um X, logo abaixo da capa. */
export default function XTapes() {
  return (
    <div className="relative z-20 -mt-14 grid items-center py-10 md:-mt-24 md:py-16">
      <p className="sr-only">
        {fitas.a.join(', ')}. {fitas.b.join('. ')}.
      </p>
      <Tape items={fitas.b} red rotate={-4} dur={46} />
      <Tape items={fitas.a} reverse rotate={3} dur={38} />
    </div>
  );
}
