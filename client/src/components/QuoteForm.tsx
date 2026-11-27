import { useState } from 'react';
import { Send } from 'lucide-react';
import { whatsappLink } from '@/data/site';
import { WhatsAppIcon } from './Brand';

const tipos = ['Casamento', 'Formatura', '15 Anos', 'Corporativo', 'Outro'];

/**
 * Formulário de orçamento que monta a mensagem e abre o WhatsApp da banda.
 * Não envia dados para nenhum servidor — funciona 100% no GitHub Pages.
 */
export default function QuoteForm() {
  const [form, setForm] = useState({ nome: '', tipo: 'Casamento', data: '', cidade: '', convidados: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataBr = form.data ? form.data.split('-').reverse().join('/') : 'a definir';
    const msg = [
      `Olá! Vim pelo site e gostaria de um orçamento.`,
      ``,
      `*Nome:* ${form.nome}`,
      `*Evento:* ${form.tipo}`,
      `*Data:* ${dataBr}`,
      `*Cidade:* ${form.cidade || 'a definir'}`,
      `*Convidados:* ${form.convidados || 'a definir'}`,
    ].join('\n');
    window.open(whatsappLink(msg), '_blank', 'noopener');
  };

  const field =
    'w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF2E4A] focus:ring-2 focus:ring-[#FF2E4A]/30 transition';

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 text-left">
      <label className="sm:col-span-2 block">
        <span className="form-label">Seu nome</span>
        <input required className={field} value={form.nome} onChange={set('nome')} placeholder="Ex.: Marina" autoComplete="name" />
      </label>
      <label className="block">
        <span className="form-label">Tipo de evento</span>
        <select className={field + ' [&>option]:text-black'} value={form.tipo} onChange={set('tipo')}>
          {tipos.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="form-label">Data do evento</span>
        <input type="date" className={field + ' [color-scheme:dark]'} value={form.data} onChange={set('data')} />
      </label>
      <label className="block">
        <span className="form-label">Cidade</span>
        <input className={field} value={form.cidade} onChange={set('cidade')} placeholder="Ex.: Franca - SP" />
      </label>
      <label className="block">
        <span className="form-label">Nº de convidados</span>
        <input type="number" min={1} inputMode="numeric" className={field} value={form.convidados} onChange={set('convidados')} placeholder="Ex.: 250" />
      </label>
      <button type="submit" className="btn-primary sm:col-span-2 inline-flex items-center justify-center gap-3 py-4 text-base rounded-xl mt-2">
        <WhatsAppIcon className="w-5 h-5" /> ENVIAR PELO WHATSAPP <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
