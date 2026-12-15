# Fotos e imagens do site

Todas as imagens do site ficam nesta pasta e são publicadas junto com ele pelo
GitHub Pages.

## Fotos responsivas (`img/`)

Cada foto existe em 2 a 4 larguras (ex.: `hero-960.webp`, `hero-1440.webp`…).
O navegador baixa só o tamanho certo para a tela de quem está vendo, então o
celular nunca carrega a versão de 2560 px. A lista de larguras de cada foto
fica em `client/src/data/images.json`, e o componente `Img`
(`client/src/components/site/Img.tsx`) monta o `srcset` sozinho.

Para trocar uma foto, gere de novo todas as larguras com o mesmo nome e
atualize a entrada dela no `images.json` (largura e altura do original e a
lista de larguras).

| Nome            | Foto original (branch `material`)      | Onde aparece                                  |
| --------------- | -------------------------------------- | --------------------------------------------- |
| `hero`          | Show 4                                  | Capa (computador e tablet)                    |
| `hero-m`        | Show Foguetes (recorte 9:16)            | Capa (celular, até 767 px)                    |
| `banda`         | LAF_9706 (recorte do grupo, sem fundo)  | Pôster "A banda", na frente do X gigante      |
| `atr-*`         | Foto Viola, Dançarino X, Bazuca co2, Shot bebidda, Oculos e copos (recortes 4:5) | Atrações          |
| `mascote-pop`   | LAF_9722-2 (recorte com brilho neon)    | Dançarino X "saindo" do quadro nas Atrações   |
| `reveal`        | Show 3                                  | Transição do X que se abre (computador)       |
| `reveal-m`      | Show 3 (recorte 9:16)                   | Transição do X que se abre (celular)          |
| `gal-*`         | Show 1, 2 e 3, Show Foguetes, LAF_9709, Dançarino X, Shoot bebida 2, Bazuca co2, LAF_9722-2, Oculos e copos, Foto Viola, Shot bebidda | Galeria |

A ordem e as legendas da galeria ficam em `client/src/data/site.ts`.

## Mascote (`mascote/`)

| Arquivo                            | Onde aparece                                         |
| ---------------------------------- | ---------------------------------------------------- |
| `mascote-x-404.webp`               | Página 404 (apontando para a mensagem)               |
| `mascote-x-orcamento.webp`         | Orçamento no computador (de braços abertos, atrás do formulário) |
| `mascote-x-orcamento-celular.webp` | Orçamento no celular (apontando para o formulário)   |

## Logos

Os logos não são mais imagens: o X, o logo horizontal e o empilhado foram
vetorizados a partir dos PNGs oficiais (15.png, 07.png e 03.png) e estão em
`client/src/components/brand/paths.ts`. Assim ficam nítidos em qualquer tela
e não pesam nada. Os ícones da aba e da tela inicial (`/favicon-32.png`,
`/apple-touch-icon.png`, `/icon-512.png`) continuam saindo do 15.png.

## Compartilhamento

`og-image.jpg` (1200 × 630) é a imagem que aparece quando alguém manda o link
do site no WhatsApp, Instagram ou Facebook.
