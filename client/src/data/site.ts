/**
 * Conteúdo central do site da Banda Projeto X.
 *
 * Todas as imagens ficam em `client/public/assets/` e são servidas pelo próprio
 * GitHub Pages — nada depende mais de servidores externos (como o antigo
 * armazenamento do Manus). Para trocar uma foto, basta substituir o arquivo
 * com o MESMO nome nessa pasta. Veja `client/public/assets/LEIA-ME.md`.
 */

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

/**
 * Fotos usadas no site. Cada foto tem uma lista de reservas: se o arquivo
 * principal ainda não existir, o site tenta a próxima e, por último, mostra
 * um quadro estilizado com a marca — nunca um ícone de imagem quebrada.
 */
export const photos = {
  /** Logo oficial empilhado (capa). */
  logo: asset('logo.webp'),
  /** Logo oficial horizontal (cabeçalho e rodapé). */
  logoHorizontal: asset('logo-horizontal.webp'),
  /** Símbolo X (botão flutuante). */
  logoX: asset('logo-x.webp'),
  hero: [asset('fotos/capa.webp')],
  /** Versão vertical da capa, usada em telas de celular. */
  heroMobile: asset('fotos/capa-celular.webp'),
  sobre: [asset('fotos/projeto-x.webp')],
  violadaX: [asset('fotos/violada-x.webp')],
  dancarinoX: [asset('fotos/dancarino-x.webp')],
  bazukaCO2: [asset('fotos/bazuka-co2.webp')],
  shots: [asset('fotos/shots-de-bebida.webp')],
  oculosX: [asset('fotos/oculos-x.webp')],
  /** Mascote X recortado (pose apontando), usado na página 404. */
  mascote404: asset('mascote/mascote-x-404.webp'),
  /** Mascote X de braços abertos (Orçamento, telas grandes). */
  mascoteOrcamento: asset('mascote/mascote-x-orcamento.webp'),
  /** Mascote X meio corpo apontando para baixo (Orçamento, celular). */
  mascoteOrcamentoCelular: asset('mascote/mascote-x-orcamento-celular.webp'),
};

export type GaleriaItem = {
  /** Miniatura quadrada exibida na grade. */
  thumb: string[];
  /** Versão maior, aberta ao clicar. */
  full: string[];
  alt: string;
};

const foto = (nome: string) => ({
  thumb: [asset(`fotos/${nome}-mini.webp`)],
  full: [asset(`fotos/${nome}.webp`)],
});

export const galeria: GaleriaItem[] = [
  { ...foto('galeria-show-3'), alt: 'Banda Projeto X e o Dançarino X agitando a pista' },
  { ...foto('galeria-show-2'), alt: 'Banda Projeto X ao vivo com o X iluminado' },
  { ...foto('galeria-foguetes'), alt: 'Chuva de fogos sobre o X no palco' },
  { ...foto('galeria-shots'), alt: 'Shots de bebida com os convidados' },
  { ...foto('galeria-co2'), alt: 'Bazuka de CO2 em ação' },
  { ...foto('galeria-dancarino'), alt: 'Dançarino X com a máscara de LED no palco' },
];

export const stats = [
  { number: '2023/24', label: 'Melhor Banda do Ano' },
  { number: '500+', label: 'Eventos Realizados' },
  { number: '10 mil+', label: 'Convidados Felizes' },
  { number: '100%', label: 'Energia do início ao fim' },
];

export const eventos = [
  { title: 'Casamentos', text: 'Da entrada dos noivos ao último hit da madrugada.' },
  { title: 'Formaturas', text: 'Baile com pista lotada e repertório para todas as turmas.' },
  { title: '15 Anos', text: 'Uma noite de debutante com cara de festival.' },
  { title: 'Corporativos', text: 'Confraternizações que a equipe vai lembrar o ano todo.' },
];

export type CyberIconName = 'VioladaX' | 'DancadorX' | 'CO2' | 'Shot' | 'OculosX';

export const diferenciais: {
  title: string;
  description: string;
  icon: CyberIconName;
  image: string[];
}[] = [
  {
    title: 'Violada X',
    description:
      'Um momento para reviver as músicas sertanejas de raiz que fizeram sucesso, com um violeiro de alta performance tocando junto com a banda.',
    icon: 'VioladaX',
    image: photos.violadaX,
  },
  {
    title: 'Dançarino X',
    description:
      'Dançarino com máscara de LED neon que interage com o público, criando momentos memoráveis e cheios de energia.',
    icon: 'DancadorX',
    image: photos.dancarinoX,
  },
  {
    title: 'Bazuka de CO2',
    description:
      'Efeitos visuais impressionantes com CO2 que criam uma atmosfera cinematográfica durante os momentos especiais.',
    icon: 'CO2',
    image: photos.bazukaCO2,
  },
  {
    title: 'Shots de Bebida',
    description:
      'Interação com noivos e convidados, tomando shots de uma maneira empolgante e divertida.',
    icon: 'Shot',
    image: photos.shots,
  },
  {
    title: 'Óculos X',
    description:
      'Acessórios especiais que tornam cada momento ainda mais marcante e divertido para os convidados.',
    icon: 'OculosX',
    image: photos.oculosX,
  },
];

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
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
