# HORUS — Landing Page

Landing page cinematográfica e premium para a HORUS, produtora audiovisual.

Inspiração: lusion.co · vinte4setefilmes.com.br · cajal.com.br

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3.4**
- **Lenis** (smooth scroll)
- **GSAP** (timelines)
- Fontes: **Instrument Serif** (display) + **Inter** (sans), via `next/font`

## Identidade

| Cor       | Hex       | Uso                              |
| --------- | --------- | -------------------------------- |
| Ink       | `#0A0A0A` | Fundo principal                  |
| Bone      | `#F5F1EA` | Texto e contraste                |
| Gold      | `#C8A24B` | Acento (Olho de Hórus)           |
| Graphite  | `#1C1C1C` | Cards e divisões                 |
| Blood     | `#B22222` | CTA e indicador "REC"            |

## Estrutura

```
app/
  layout.tsx        # Shell, fontes, providers
  page.tsx          # Composição das seções
  globals.css       # Tailwind, grain, vignette, marquee, cursor
components/
  Loader.tsx        # Contagem 3·2·1·AÇÃO
  SmoothScroll.tsx  # Lenis
  CustomCursor.tsx  # Cursor com label e mix-blend-difference
  Navigation.tsx    # Header fixo
  HorusMark.tsx     # SVG do Olho de Hórus
  Hero.tsx          # Abertura fullscreen com vídeo
  Manifesto.tsx     # Reveal palavra-a-palavra
  Portfolio.tsx     # Grid editorial assimétrico + filtros
  Services.tsx      # Lista expansível
  Process.tsx       # Timeline horizontal scroll-triggered
  Clients.tsx       # Marquee de logos + depoimentos
  CTA.tsx           # Bloco final com botão magnético
  Footer.tsx        # Contato + sitemap
lib/
  projects.ts       # Dataset de obras
```

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Tipos

```bash
npm run typecheck
```

## Notas

- **Vídeos**: o Hero e o CTA usam vídeos do CDN público da Coverr. Em produção,
  hospede no Mux ou Cloudflare Stream e troque a `src` dos `<video>`.
- **Imagens do portfólio**: placeholders do Unsplash. Substitua em `lib/projects.ts`.
- **Cursor customizado**: respeita `prefers-reduced-motion` e desativa em touch devices.
- **Acessibilidade**: contraste AA, keyboard-navigable, semântica HTML correta.
- **Performance**: `next/image` com lazy loading; vídeos com `playsInline` e `muted`.

## Próximos passos

- Trocar placeholders de vídeo/imagem pelos assets reais.
- Adicionar Sanity ou Contentful para CMS de cases.
- Configurar analytics (Vercel Analytics ou Plausible).
- Schema.org `VideoObject` por case.
- Páginas internas para cada obra (`/obras/[slug]`).
