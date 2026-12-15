import { ArrowUp, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { InstagramIcon, LogoHorizontal, WhatsAppIcon } from '@/components/brand/Marks';
import { contact, emailUrl, instagramUrl, nav, whatsappLink } from '@/data/site';
import { EASE } from './motion';

export default function Footer() {
  const reduce = useReducedMotion();
  const wa = whatsappLink();
  return (
    <footer id="rodape" className="relative overflow-hidden border-t border-white/10 bg-ink-2 pt-20 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(238,63,62,0.22),transparent_75%)]" />

      <div className="wrap relative grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-8 md:gap-y-14">
        <div className="md:col-span-12 lg:col-span-5">
          <p className="display t-lg">
            O espetáculo
            <br />
            da sua <span className="text-brand">vida.</span>
          </p>
          <p className="mt-4 text-sm text-paper/55">Melhor Banda 2023/2024.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contato" className="btn btn-primary">
              Pedir orçamento
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> WhatsApp
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-6 lg:col-span-2 lg:col-start-8">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-paper/55">Navegação</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-u font-semibold text-paper/75 hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-6 lg:col-span-3">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-paper/55">Contato</p>
          <ul className="mt-5 space-y-3 text-paper/75">
            <li>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="link-u font-semibold hover:text-paper">
                {contact.whatsappDisplay}
              </a>
            </li>
            <li className="[overflow-wrap:anywhere]">
              <a href={emailUrl} className="link-u font-semibold hover:text-paper">
                {contact.email.split('@')[0]}
                <wbr />@{contact.email.split('@')[1]}
              </a>
            </li>
            <li>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="link-u font-semibold hover:text-paper">
                @{contact.instagramHandle}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="icon-btn">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="icon-btn hover:!border-whatsapp hover:!bg-whatsapp hover:!text-[#04210f]">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={emailUrl} aria-label="E-mail" className="icon-btn">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Logo gigante */}
      <motion.div
        className="wrap relative mt-20 md:mt-28"
        initial={reduce ? false : { opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <LogoHorizontal className="mx-auto h-auto w-full max-w-[62rem] drop-shadow-[0_0_80px_rgba(238,63,62,0.35)]" />
      </motion.div>

      <div className="wrap relative mt-10 flex flex-col-reverse items-center justify-between gap-5 border-t border-white/10 py-7 text-center md:flex-row md:text-left">
        <p className="text-xs text-paper/55">© {new Date().getFullYear()} Banda Projeto X. Todos os direitos reservados.</p>
        <a href="#inicio" className="group flex items-center gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-paper/60 transition-colors hover:text-paper">
          Voltar ao topo
          <span className="icon-btn !h-10 !w-10 transition-transform duration-500 group-hover:-translate-y-1">
            <ArrowUp className="h-4 w-4" />
          </span>
        </a>
      </div>
    </footer>
  );
}
