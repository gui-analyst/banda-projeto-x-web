import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Lock, Mail } from 'lucide-react';
import { BrushX, InstagramIcon, WhatsAppIcon, XMark } from '@/components/brand/Marks';
import { contact, emailUrl, instagramUrl, photos, tipos, whatsappLink, type Tipo } from '@/data/site';
import { CONFETTI_COLORS } from './Hero';
import { EASE, Lines, Reveal } from './motion';

/** Explosão de X coloridos saindo do botão. */
function Burst({ seed }: { seed: number }) {
  const items = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 + (seed % 7) * 0.4;
    const r = 80 + ((i * 41) % 90);
    return {
      x: Math.cos(a) * r * 1.6,
      y: Math.sin(a) * r * 0.8 - 40,
      rot: (i % 2 ? 1 : -1) * (200 + i * 23),
      c: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      s: 10 + (i % 4) * 4,
    };
  });
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2 z-10" aria-hidden="true">
      {items.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{ width: p.s, height: p.s, color: p.c, marginLeft: -p.s / 2, marginTop: -p.s / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.3, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 70], opacity: [1, 1, 0], scale: 1, rotate: p.rot }}
          transition={{ duration: 1.2, ease: 'easeOut', times: [0, 0.55, 1] }}
        >
          <BrushX className="h-full w-full" />
        </motion.span>
      ))}
    </span>
  );
}

const steps = ['Conte sobre a festa', 'Envie pelo WhatsApp', 'A banda responde'];

export default function Orcamento({ tipo, setTipo }: { tipo: Tipo; setTipo: (t: Tipo) => void }) {
  const [form, setForm] = useState({ nome: '', data: '', cidade: '', convidados: '' });
  const [bursts, setBursts] = useState<number[]>([]);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataBr = form.data ? form.data.split('-').reverse().join('/') : 'a definir';
    const msg = [
      `Olá! Vim pelo site e gostaria de um orçamento.`,
      ``,
      `*Nome:* ${form.nome.trim()}`,
      `*Evento:* ${tipo}`,
      `*Data:* ${dataBr}`,
      `*Cidade:* ${form.cidade.trim() || 'a definir'}`,
      `*Convidados:* ${form.convidados || 'a definir'}`,
    ].join('\n');
    const url = whatsappLink(msg);
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
    const id = Date.now();
    setBursts((b) => [...b, id]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1500);
  };

  const wa = whatsappLink();

  return (
    <section id="contato" className="relative overflow-hidden pb-24 pt-24 md:pb-36 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_75%_45%,rgba(238,63,62,0.16),transparent_70%)]" />
        <XMark mono className="absolute -right-[22%] top-[6%] w-[90vw] max-w-[64rem] rotate-[8deg] text-white/[0.025]" />
      </div>

      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Orçamento</p>
          </Reveal>
          <h2 className="display t-xl mt-6">
            <Lines lines={['Vamos fazer', <>a sua <span className="text-brand">festa?</span></>]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="lead mt-7 max-w-md">
              Preencha o formulário e a mensagem já sai prontinha no WhatsApp da banda. Se preferir, fale com a gente direto:
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-8 max-w-md space-y-3">
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 pr-5 transition-colors duration-300 hover:border-whatsapp/60 hover:bg-whatsapp/10">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-whatsapp text-[#04210f]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.22em] text-paper/50">WhatsApp</span>
                    <span className="block font-bold">{contact.whatsappDisplay}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-paper/40 transition group-hover:text-paper" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 pr-5 transition-colors duration-300 hover:border-brand/60 hover:bg-brand/10">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#F58A3C] via-[#EE3F3E] to-[#B83AF3] text-white">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.22em] text-paper/50">Instagram</span>
                    <span className="block font-bold">@{contact.instagramHandle}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-paper/40 transition group-hover:text-paper" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={emailUrl} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 pr-5 transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.07]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.22em] text-paper/50">E-mail</span>
                    <span className="block font-bold [overflow-wrap:anywhere]">{contact.email.split('@')[0]}<wbr />@{contact.email.split('@')[1]}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-paper/40 transition group-hover:text-paper" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Reveal>

        </div>

        <Reveal delay={0.1} className="relative lg:col-span-7 lg:pt-[13.5rem]">
          {/* Mascote X: no celular aponta para o formulário logo abaixo; no computador, de braços abertos atrás dele */}
          <img
            src={photos.mascoteOrcamentoCelular}
            width={501}
            height={640}
            alt="Mascote X da Banda Projeto X apontando para o formulário"
            loading="lazy"
            decoding="async"
            className="pointer-events-none relative z-10 mx-auto -mb-14 block h-56 w-auto select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] sm:h-64 lg:hidden"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <img
            src={photos.mascoteOrcamento}
            width={913}
            height={900}
            alt="Mascote X da Banda Projeto X de braços abertos"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute left-1/2 top-0 hidden w-[25rem] -translate-x-1/2 select-none lg:block"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <form
            onSubmit={submit}
            className="card relative bg-[#121111] p-5 pt-16 shadow-[0_50px_120px_-50px_rgba(238,63,62,0.55)] sm:p-8 sm:pt-16 md:p-10 md:pt-16 lg:pt-10"
            aria-label="Pedido de orçamento"
          >
            <ol className="mb-8 grid grid-cols-3 gap-2 border-b border-white/10 pb-6">
              {steps.map((s, i) => (
                <li key={s} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold ${i === 0 ? 'bg-brand text-white' : 'bg-white/8 text-paper/70 ring-1 ring-white/15'}`}>
                    {i + 1}
                  </span>
                  <span className="text-[0.72rem] font-bold leading-tight text-paper/75 sm:text-[0.8rem]">{s}</span>
                </li>
              ))}
            </ol>

            <fieldset>
              <legend className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-paper/55">Tipo de evento</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {tipos.map((t) => (
                  <label key={t}>
                    <input type="radio" name="tipo" value={t} checked={tipo === t} onChange={() => setTipo(t)} className="sr-only" />
                    <span className="chip">{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4">
              <label className="field sm:col-span-2">
                <input required name="nome" className="field-input" placeholder=" " value={form.nome} onChange={set('nome')} autoComplete="name" />
                <span className="field-label">Seu nome *</span>
              </label>
              <label className="field">
                <input type="date" name="data" className="field-input" value={form.data} onChange={set('data')} />
                <span className="field-label is-up">Data do evento</span>
              </label>
              <label className="field">
                <input name="cidade" className="field-input" placeholder=" " value={form.cidade} onChange={set('cidade')} autoComplete="address-level2" />
                <span className="field-label">Cidade</span>
              </label>
              <label className="field sm:col-span-2">
                <input type="number" name="convidados" min={1} inputMode="numeric" className="field-input" placeholder=" " value={form.convidados} onChange={set('convidados')} />
                <span className="field-label">Nº de convidados</span>
              </label>
            </div>

            <div className="relative mt-8">
              <button type="submit" className="btn btn-whats w-full !min-h-[3.9rem] !text-[0.82rem]">
                <WhatsAppIcon className="h-5 w-5" /> Enviar pelo WhatsApp <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </button>
              <AnimatePresence>
                {bursts.map((id) => (
                  <Burst key={id} seed={id} />
                ))}
              </AnimatePresence>
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              <AnimatePresence>
                {sentUrl && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="mt-4 text-sm font-semibold text-whatsapp"
                  >
                    Prontinho! Abrimos o WhatsApp com a sua mensagem — é só enviar.{' '}
                    <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link-u text-paper">
                      Não abriu? Toque aqui.
                    </a>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-paper/50">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Seus dados não ficam salvos no site: a mensagem vai direto para o WhatsApp da banda.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
