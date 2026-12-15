# Fotos do site

Todas as imagens do site ficam nesta pasta e são publicadas junto com ele
pelo GitHub Pages. Para colocar ou trocar uma foto, salve o arquivo aqui com
**exatamente** o nome da tabela e faça o commit. Não é preciso mexer em código.

Enquanto um arquivo não existir, o site mostra no lugar dele um quadro com a
marca "X" (ou outra foto parecida), nunca uma imagem quebrada.

| Arquivo               | Onde aparece                                   | Tamanho sugerido |
| --------------------- | ---------------------------------------------- | ---------------- |
| `logo.webp`           | Topo do site, capa e rodapé (fundo transparente) | 800 px de largura, PNG/WebP transparente |
| `hero.jpg`            | Foto de fundo da capa                          | 1920 × 1080      |
| `banda-1.jpg`         | Seção "O Projeto X" + 1ª foto da galeria       | 1600 × 1200      |
| `banda-2.jpg`         | Galeria                                        | 1200 × 1200      |
| `banda-3.jpg`         | Galeria                                        | 1200 × 1200      |
| `banda-4.jpg`         | Galeria                                        | 1200 × 1200      |
| `dancarino-x.jpg`     | Diferencial "Dançarino X" + galeria            | 1280 × 853       |
| `bazuka-co2.jpg`      | Diferencial "Bazuka de CO2" + galeria          | 1280 × 853       |
| `oculos-x.jpg`        | Diferencial "Óculos X"                         | 1280 × 853       |
| `violada-x.jpeg`      | Diferencial "Violada X" ✅ já existe           | —                |
| `shots-de-bebida.jpeg`| Diferencial "Shots de Bebida" ✅ já existe     | —                |

Dica: comprima as fotos antes (ex.: https://squoosh.app) para o site abrir rápido
no celular — o ideal é cada foto ficar abaixo de 300 KB.

Os nomes e textos de cada foto ficam em `client/src/data/site.ts`.

## Ensaio de estúdio (pasta `fotos/`)

As fotos do ensaio oficial (branch `material` do repositório, arquivos `LAF_*`)
foram recortadas e convertidas para WebP nesta pasta:

| Arquivo                         | Foto original    | Onde aparece                     |
| ------------------------------- | ---------------- | -------------------------------- |
| `fotos/banda-reunida.webp`      | LAF_9706         | Seção "O Projeto X"              |
| `fotos/og-image.jpg`            | LAF_9706         | Prévia ao compartilhar o link    |
| `fotos/dancarino-x.webp`        | LAF_9727         | Diferencial "Dançarino X"        |
| `fotos/oculos-x.webp`           | LAF_9877         | Diferencial "Óculos X"           |
| `fotos/galeria-*.webp`          | 9709, 9722-2, 9900, 9738, 9888, 9724, 9876 | Galeria (miniatura `-mini` + versão ampliada) |

Os itens da galeria e a ordem deles ficam em `client/src/data/site.ts`.
