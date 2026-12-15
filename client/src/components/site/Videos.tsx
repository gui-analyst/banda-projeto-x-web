import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { cn } from '@/lib/utils';
import { videoEmbed, videoThumb, videos } from '@/data/site';
import { Lines, Reveal } from './motion';

const pad = (n: number) => String(n).padStart(2, '0');
/** "PROJETO X - Baile Funk" → "Baile Funk" */
export const shortTitle = (t: string) => t.replace(/^(banda\s+)?projeto x\s*-\s*/i, '');

export default function Videos() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const v = videos[current];

  const pick = (i: number) => {
    setCurrent(i);
    setPlaying(true);
    const r = player.current?.getBoundingClientRect();
    if (r && (r.top < 60 || r.bottom > window.innerHeight)) {
      player.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="videos" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(238,63,62,0.14),transparent_70%)]" />
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Vídeos</p>
            </Reveal>
            <h2 className="display t-huge mt-6">
              <Lines lines={['Melhores', <span className="text-stroke">momentos</span>]} />
            </h2>
          </div>
          <Reveal className="md:max-w-sm md:pb-3">
            <p className="lead">Do documentário ao show completo: aperte o play e sinta a energia da Projeto X.</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div ref={player} className="relative">
              {/* Luz ambiente: a própria capa do vídeo, desfocada, "vaza" para fora do player */}
              <div aria-hidden="true" className="pointer-events-none absolute -inset-4 opacity-55 blur-[60px] saturate-150 md:-inset-10">
                <SmartImage key={v.id} src={videoThumb(v.id)} alt="" className="h-full w-full object-cover" fallbackClassName="h-full w-full" fallbackLabel="" />
              </div>
              <div className="relative aspect-video overflow-hidden rounded-[1.2rem] bg-black ring-1 ring-white/12 md:rounded-[1.8rem]">
                {playing ? (
                  <iframe
                    key={v.id}
                    className="absolute inset-0 h-full w-full"
                    src={videoEmbed(v.id)}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 text-left" aria-label={`Assistir: ${v.title}`}>
                    <SmartImage
                      src={videoThumb(v.id)}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      fallbackClassName="absolute inset-0"
                      fallbackLabel=""
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
                    <span className="pulse-ring absolute left-1/2 top-[42%] grid h-14 w-14 sm:top-1/2 sm:h-16 sm:w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-strong text-white shadow-[0_20px_50px_-10px_rgba(238,63,62,0.9)] transition-transform duration-500 group-hover:scale-110 md:h-24 md:w-24">
                      <Play className="ml-1 h-6 w-6 fill-current md:h-8 md:w-8" aria-hidden="true" />
                    </span>
                    <span className="absolute inset-x-4 bottom-3 sm:inset-x-5 sm:bottom-4 md:inset-x-8 md:bottom-7">
                      <span className="hidden items-center gap-2 text-[0.62rem] font-extrabold uppercase tracking-[0.24em] text-paper/80 sm:flex md:text-[0.68rem]">
                        <span className="live-dot" /> Em destaque
                      </span>
                      <span className="display line-clamp-1 block pt-[0.08em] !leading-[0.98] text-[1.15rem] sm:mt-2 sm:line-clamp-2 sm:text-[1.6rem] md:text-4xl">{shortTitle(v.title)}</span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-4">
            <p className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-paper/50">
              Playlist · {videos.length} vídeos
            </p>
            <ol className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-3 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {videos.map((x, i) => {
                const on = i === current;
                return (
                  <li key={x.id} className="w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-current={on ? 'true' : undefined}
                      aria-label={`Assistir: ${x.title}`}
                      className={cn(
                        'group flex w-full flex-col gap-3 rounded-2xl p-2 text-left transition-colors duration-300 lg:flex-row lg:items-center lg:gap-4',
                        on ? 'bg-white/[0.07] ring-1 ring-brand/60' : 'hover:bg-white/[0.05]',
                      )}
                    >
                      <span className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-ink-3 lg:w-40">
                        <SmartImage
                          src={videoThumb(x.id)}
                          alt=""
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          fallbackClassName="h-full w-full"
                          fallbackLabel=""
                        />
                        <span className="absolute inset-0 grid place-items-center bg-ink/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Play className="h-6 w-6 fill-white text-white" aria-hidden="true" />
                        </span>
                        {on && playing && (
                          <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-ink/80 px-2 py-1 text-[0.58rem] font-extrabold uppercase tracking-wider">
                            <span className="live-dot !h-1.5 !w-1.5" /> Tocando
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 px-1 lg:px-0">
                        <span className="text-[0.65rem] font-extrabold tracking-[0.2em] text-brand-soft">{pad(i + 1)}</span>
                        <span className="mt-1 line-clamp-2 block text-sm font-bold leading-snug text-paper/90">{shortTitle(x.title)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
