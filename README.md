# Café Aurora — Landing Page

> **Projeto fictício.** Café Aurora não é uma empresa real. Este site foi criado
> apenas para demonstrar minhas habilidades de frontend. Não há vendas, pedidos
> reais ou envio de dados.

> Landing page responsiva de uma cafeteria artesanal fictícia, feita com HTML, CSS e JavaScript puro.

![Screenshot do projeto](docs/screenshot.png)

## Sobre

Projeto de portfólio para demonstrar fundamentos de frontend: estrutura semântica,
layout responsivo mobile-first, acessibilidade e validação de formulário sem bibliotecas.
A cafeteria é fictícia; o objetivo é mostrar domínio de base antes de abstrair com frameworks.

## Resultado

| Métrica (Lighthouse) | Score |
|----------------------|-------|
| Acessibilidade | 100 |
| Boas práticas | 100 |
| SEO | 100 |

Sem overflow horizontal de 320px a 1440px.

## Funcionalidades

- [x] Menu hamburger funcional no mobile, com fechamento por link, Escape e mudança de breakpoint
- [x] Layout responsivo mobile-first (320px → 1440px)
- [x] Formulário com validação em JavaScript (nome, e-mail e mensagem)
- [x] Mensagens de erro acessíveis (`aria-live`, `aria-invalid`, foco no primeiro erro)
- [x] Estado de sucesso com reset
- [x] Navegação por âncoras com `scroll-padding-top` para não esconder título atrás do header
- [x] Header com sombra só depois do scroll
- [x] Fotografias com licença aberta (créditos no README)
- [x] Ano atual no rodapé gerado via JS

## Stack

- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, mobile-first)
- JavaScript (DOM, eventos, validação)
- Fotografias de terceiros sob licença aberta (créditos abaixo)

## Créditos das imagens

| Arquivo | Autor | Licença | Origem |
|---------|-------|---------|--------|
| `hero.jpg` | Wikimedia Commons | CC0 | [Latte art 3](https://commons.wikimedia.org/wiki/File:Latte_art_3.jpg) |
| `sobre.jpg` | Don Hankins | CC BY | [Flickr](https://www.flickr.com/photos/23905174@N00/426253481) |
| `torra-clara.jpg` | AndreasPoike | CC BY | [Flickr](https://www.flickr.com/photos/88798523@N02/14562943389) |
| `torra-media.jpg` | mhaller1979 | CC BY | [Flickr](https://www.flickr.com/photos/25400848@N04/3310402206) |
| `torra-escura.jpg` | WordPress Photo Directory | CC0 | [wordpress.org/photos](https://wordpress.org/photos/photo/766958710a/) |

As imagens foram baixadas e recortadas via CSS (`object-fit`), sem alteração de conteúdo.

## Como rodar localmente

```bash
git clone https://github.com/szbradley9/cafe-aurora.git
cd cafe-aurora
# abra index.html no navegador
# ou use a extensão Live Server no VS Code
```

## Estrutura

```
cafe-aurora/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/photos/     # fotografias (licenças no README)
└── docs/              # capturas usadas no README
```

## Decisões técnicas

- **Mobile-first**: o CSS base atende o celular; `@media (min-width: 780px)` adiciona o layout desktop.
- **Sem framework**: o objetivo era provar domínio de HTML/CSS/JS antes de partir para React.
- **Fotografia em vez de ilustração**: a primeira versão usava vetores desenhados à mão, que liam como "projeto de curso". Fotos reais com licença aberta dão credibilidade — e os créditos ficam explícitos no README.
- **Conteúdo nunca começa escondido**: a animação de entrada do hero é só um enfeite. Se o JS falhar, a página continua legível — diferente do padrão de "reveal on scroll" que deixa a página em branco sem JavaScript.
- **`[hidden] { display: none !important }`**: o `.form { display: grid }` sobrescrevia o atributo `hidden` e o formulário continuava visível depois do envio. O seletor de atributo resolve.
- **Validação própria**: usei `novalidate` para controlar mensagens, `aria-invalid` e o foco dos erros manualmente.
- **Formulário simulado**: não há back-end. O envio é interceptado e o sucesso é exibido localmente.

## Deploy

🔗 **https://szbradley9.github.io/cafe-aurora/**

Publicado no GitHub Pages, direto da branch `main`.

## Licença

MIT
