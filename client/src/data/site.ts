/**
 * Conteúdo central do site da Banda Projeto X.
 *
 * Todas as imagens ficam em `client/public/assets/` e são servidas pelo próprio
 * GitHub Pages. As fotos do redesign estão em `assets/img/` em vários
 * tamanhos (o navegador baixa só o tamanho certo para cada tela); a lista de
 * tamanhos está em `images.json`. Veja `client/public/assets/LEIA-ME.md`.
 */
import manifest from './images.json';

export const contact = {
  whatsappNumber: '5516992277417',
  whatsappDisplay: '+55 16 99227-7417',
  whatsappMessage:
    'Olá, acabei de visitar o site e gostaria de contratar a banda para o meu evento',
  instagramHandle: 'projetoxbanda',
  email: 'contatoprojetoxbanda@gmail.com',
};

export const whatsappLink = (message: string = contact.whatsappMessage) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const instagramUrl = `https://instagram.com/${contact.instagramHandle}`;
export const emailUrl = `mailto:${contact.email}`;

/** Caminho para um arquivo dentro de client/public/assets (respeita o base do Vite). */
export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

/* ------------------------------------------------------------- imagens --- */
export type ImageKey = keyof typeof manifest;
type ManifestEntry = { w: number; h: number; widths: number[] };

/** srcset/tamanho de uma imagem responsiva gerada em assets/img. */
export function imageSet(key: ImageKey) {
  const m = manifest[key] as ManifestEntry;
  const url = (w: number) => asset(`img/${key}-${w}.webp`);
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return {
    src: url(mid),
    srcSet: m.widths.map((w) => `${url(w)} ${w}w`).join(', '),
    largest: url(m.widths[m.widths.length - 1]),
    width: m.w,
    height: m.h,
  };
}

export const photos = {
  /** Mascote X recortado (pose apontando), usado na página 404. */
  mascote404: asset('mascote/mascote-x-404.webp'),
  /** Mascote X de braços abertos (Orçamento, telas grandes). */
  mascoteOrcamento: asset('mascote/mascote-x-orcamento.webp'),
  /** Mascote X meio corpo apontando para baixo (Orçamento, celular). */
  mascoteOrcamentoCelular: asset('mascote/mascote-x-orcamento-celular.webp'),
};

/* ----------------------------------------------------------- navegação --- */
export const nav = [
  { id: 'sobre', label: 'A banda' },
  { id: 'diferenciais', label: 'Atrações' },
  { id: 'videos', label: 'Vídeos' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'contato', label: 'Orçamento' },
] as const;

/* ------------------------------------------------------------ conteúdo --- */
export const tagline = 'O espetáculo da sua vida';

export const fitas = {
  a: ['Casamentos', 'Formaturas', '15 Anos', 'Corporativos', 'Confraternizações'],
  b: ['Melhor Banda 2023/2024', 'Energia do começo ao fim', 'Sem pausas', 'Todos os estilos'],
};

export const sobre = {
  manifesto:
    'Muito mais que um show, um verdadeiro espetáculo — uma banda que eterniza todos os momentos e realiza o sonho junto com vocês, misturando todos os estilos musicais e levando alegria por onde passa.',
  destaques: ['espetáculo', 'eterniza', 'sonho', 'alegria'],
  paragrafos: [
    'Somos a Banda Projeto X, uma das maiores referências do Brasil em casamentos, formaturas, confraternizações e festas de 15 anos.',
    'Vencedores do prêmio de Melhor Banda 2023/2024, somos reconhecidos por entregar um espetáculo completo, com energia do começo ao fim, sem pausas.',
    'Um repertório eclético e super animado com números e brincadeiras que não deixam ninguém parado.',
  ],
};

/** Números da banda. `count` é o valor animado; `prefix`/`suffix` ficam fixos. */
export const stats: { label: string; value: string; count?: number; suffix?: string }[] = [
  { value: '2023/24', label: 'Melhor Banda do Ano' },
  { value: '500+', count: 500, suffix: '+', label: 'Eventos realizados' },
  { value: '10 mil+', count: 10, suffix: ' mil+', label: 'Convidados felizes' },
  { value: '100%', count: 100, suffix: '%', label: 'Energia do início ao fim' },
];

export type Atracao = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: ImageKey;
  /** Recorte do mascote "saindo" do quadro. */
  popOut?: ImageKey;
};

export const atracoes: Atracao[] = [
  {
    id: 'violada-x',
    title: 'Violada X',
    kicker: 'Sertanejo de raiz',
    description:
      'Um momento para reviver as músicas sertanejas de raiz que fizeram sucesso, com um violeiro de alta performance tocando junto com a banda.',
    image: 'atr-violada',
  },
  {
    id: 'dancarino-x',
    title: 'Dançarino X',
    kicker: 'Máscara de LED neon',
    description:
      'Dançarino com máscara de LED neon que interage com o público, criando momentos memoráveis e cheios de energia.',
    image: 'atr-dancarino',
    popOut: 'mascote-pop',
  },
  {
    id: 'bazuka-co2',
    title: 'Bazuka de CO2',
    kicker: 'Clima de cinema',
    description:
      'Efeitos visuais impressionantes com CO2 que criam uma atmosfera cinematográfica durante os momentos especiais.',
    image: 'atr-co2',
  },
  {
    id: 'shots',
    title: 'Shots de Bebida',
    kicker: 'Interação na pista',
    description:
      'Interação com noivos e convidados, tomando shots de uma maneira empolgante e divertida.',
    image: 'atr-shots',
  },
  {
    id: 'oculos-x',
    title: 'Óculos X',
    kicker: 'A marca da festa',
    description:
      'Acessórios especiais que tornam cada momento ainda mais marcante e divertido para os convidados.',
    image: 'atr-oculos',
  },
];

export type Tipo = 'Casamento' | 'Formatura' | '15 Anos' | 'Corporativo' | 'Outro';
export const tipos: Tipo[] = ['Casamento', 'Formatura', '15 Anos', 'Corporativo', 'Outro'];

export const eventos: { title: string; text: string; tipo: Tipo }[] = [
  { title: 'Casamentos', text: 'Da entrada dos noivos ao último hit da madrugada.', tipo: 'Casamento' },
  { title: 'Formaturas', text: 'Baile com pista lotada e repertório para todas as turmas.', tipo: 'Formatura' },
  { title: '15 Anos', text: 'Uma noite de debutante com cara de festival.', tipo: '15 Anos' },
  { title: 'Corporativos', text: 'Confraternizações que a equipe vai lembrar o ano todo.', tipo: 'Corporativo' },
];

export type GaleriaItem = { image: ImageKey; alt: string };

export const galeria: GaleriaItem[] = [
  { image: 'gal-show3', alt: 'Banda Projeto X e o Dançarino X agitando a pista na frente do X iluminado' },
  { image: 'gal-foguetes', alt: 'Chuva de fogos sobre o X no palco' },
  { image: 'gal-grupo', alt: 'A banda reunida com os Óculos X e o mascote' },
  { image: 'gal-show1', alt: 'Banda Projeto X ao vivo com a plateia de braços para cima' },
  { image: 'gal-dancarino', alt: 'Dançarino X com a máscara de LED no palco' },
  { image: 'gal-mascote', alt: 'O mascote X estendendo a mão para a câmera' },
  { image: 'gal-co2', alt: 'Bazuka de CO2 em ação no meio da festa' },
  { image: 'gal-shots2', alt: 'Shots de bebida servidos pelo Dançarino X aos convidados' },
  { image: 'gal-oculos', alt: 'Óculos X e copos personalizados da Projeto X' },
  { image: 'gal-show2', alt: 'A banda tocando sob as luzes do X' },
  { image: 'gal-viola', alt: 'Violada X: o violeiro tocando junto com a banda' },
  { image: 'gal-shot', alt: 'Convidadas brindando com shots na pista' },
];

/* -------------------------------------------------------------- vídeos --- */
export type Video = { id: string; title: string };

export const videos: Video[] = [
  { id: 'v5TYzZS9Yyc', title: 'PROJETO X - Documentário (Gravação Videoclipes)' },
  { id: 'eIt_3LZOOwU', title: 'PROJETO X - Baile Funk' },
  { id: 'wBx8TFeN7gU', title: "PROJETO X - P do Pecado / Livin' La Vida Loca / Quero Chiclete" },
  { id: 'kiis8llcQVY', title: 'Projeto X - Festa Animada' },
  { id: 'YQL5VoCSWIc', title: 'Banda Projeto X - Show Completo' },
];

/** hqdefault existe para todo vídeo do YouTube (maxresdefault nem sempre). */
export const videoThumb = (id: string) => [
  `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
];
export const videoEmbed = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
