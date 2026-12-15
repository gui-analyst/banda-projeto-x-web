import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { galeria, imageSet } from '@/data/site';
import { useDialog } from './a11y';
import Img from './Img';
import { EASE, Lines, Reveal } from './motion';

const pad = (n: number) => String(n).padStart(2, '0');

function Lightbox({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dir, setDir] = useState(0);
  const n = galeria.length;
  const go = (d: number) => {
    setDir(d);
    onIndex((index + d + n) % n);
  };
  useDialog(ref, onClose);

  const g = galeria[index];
  const s = imageSet(g.image);

  return createPortal(
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotos"
      className="fixed inset-0 z-[120] flex flex-col bg-ink/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      <div className="wrap flex items-center justify-between py-4">
        <p className="text-xs font-extrabold tracking-[0.24em] text-paper/70" aria-live="polite">
          <span className="text-paper">{pad(index + 1)}</span> / {pad(n)}
        </p>
        <button type="button" autoFocus onClick={onClose} className="icon-btn" aria-label="Fechar galeria">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={index}
            src={s.largest}
            srcSet={s.srcSet}
            sizes="92vw"
            width={s.width}
            height={s.height}
            alt={g.alt}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 90, scale: reduce ? 1 : 0.96 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -90, scale: reduce ? 1 : 0.96 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70 || info.velocity.x < -500) go(1);
              else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
            }}
            className="max-h-full max-w-full cursor-grab touch-pan-y select-none rounded-xl object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] active:cursor-grabbing"
            draggable={false}
          />
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} className="icon-btn absolute left-3 top-1/2 hidden -translate-y-1/2 md:inline-flex md:left-6" aria-label="Foto anterior">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => go(1)} className="icon-btn absolute right-3 top-1/2 hidden -translate-y-1/2 md:inline-flex md:right-6" aria-label="Próxima foto">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="wrap flex items-center justify-between gap-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
        <p className="max-w-2xl text-sm text-paper/70">{g.alt}</p>
        <div className="flex shrink-0 gap-2 md:hidden">
          <button type="button" onClick={() => go(-1)} className="icon-btn" aria-label="Foto anterior">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} className="icon-btn" aria-label="Próxima foto">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}

export default function Galeria() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="galeria" className="relative py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Galeria</p>
            </Reveal>
            <h2 className="display t-huge mt-6">
              <Lines lines={['Por dentro', <span className="text-stroke">da festa</span>]} />
            </h2>
          </div>
          <Reveal className="md:pb-3">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-paper/50">
              {galeria.length} fotos · toque para ampliar
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 columns-2 gap-3 md:mt-16 md:columns-3 md:gap-5 xl:columns-4">
          {galeria.map((g, i) => (
            <li key={g.image} className="mb-3 break-inside-avoid md:mb-5">
              <Reveal delay={(i % 4) * 0.07} y={40}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-ink-3 ring-1 ring-white/10"
                  aria-label={`Ampliar foto: ${g.alt}`}
                >
                  <Img
                    name={g.image}
                    sizes="(min-width: 1280px) 24vw, (min-width: 768px) 31vw, 47vw"
                    alt=""
                    className="h-auto w-full transition duration-[900ms] ease-out-expo group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-brand text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
