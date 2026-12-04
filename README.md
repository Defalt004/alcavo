<div align="center">

# Alcavo · Gestão de Anúncios

**Landing page de um serviço de gestão de anúncios no Meta, no Google e no TikTok para lojas e marcas, com relatório semanal no WhatsApp.**

[![Ver o site](https://img.shields.io/badge/ver_o_site-alcavo.vercel.app-7A2E3A?style=for-the-badge)](https://alcavo.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js_App_Router-000?logo=nextdotjs&logoColor=fff)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=fff)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)

<img src="public/share.jpg" alt="Capa da landing da Alcavo, gestão de anúncios" width="820">

</div>

## O que é

O primeiro site do portfólio: a página da Alcavo como agência de anúncios. Ela explica onde os anúncios aparecem, para quem o serviço serve, quanto custa e como é o acompanhamento, e leva a conversa para o WhatsApp.

## Seções

- **Onde seus anúncios aparecem:** Meta Ads, Google Ads e TikTok Ads.
- **Para lojas virtuais, lojas físicas e serviços.**
- **Como funciona**, com animação do passo a passo.
- **O que está incluso** e uma prévia animada do **relatório semanal**.
- **Planos e preços** (três planos, com destaque para o Crescimento).
- **Perguntas frequentes**, **resultados de clientes** e chamada final.

## Destaques técnicos

- Next.js com App Router, TypeScript e Tailwind, exportado como **site estático** em `out/`.
- Movimento em CSS (`app/motion.css`) e componentes animados por seção em `app/sections/`.
- Tailwind com `source(none)` para não colidir com as classes do kit visual.
- Metadados de compartilhamento com URL absoluta, `robots.txt`, `sitemap.xml`, CSP e cabeçalhos de segurança no `vercel.json`.

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
npm run build      # gera o site estático em out/
npm run preview    # serve out/ na porta 4173
npm run lint
```

## Como abrir

No Windows, dê dois cliques em **`Abrir Alcavo.cmd`**. Ele confere o Node.js, instala as dependências e compila o site se for preciso, sobe um servidor local e abre o navegador em `http://127.0.0.1:4173/`.

Pelo terminal: `npm run build` e depois `npm start` (ou `npm run preview`). Os dois usam `scripts/serve.mjs`, um servidor estático em Node puro, sem baixar pacote na hora. Porta diferente: `PORT=5000 npm start`.

## Como encerrar

Feche a janela do `Abrir Alcavo.cmd` (ou aperte `Ctrl+C` no terminal).

## Testes

```bash
npm run lint
npm run build -- --webpack
npm run test:smoke   # teste de fumaça no navegador (Python + Playwright)
```

O teste de fumaça abre o site em 1440x900, em 390x844 com toque e com movimento reduzido. Confere status 200, título, um único H1, links do WhatsApp, ausência de erros no console e a abertura de uma pergunta do FAQ. Precisa de `pip install playwright` e `playwright install chromium`. Usa o servidor da porta 4173 se já estiver no ar, ou `SMOKE_URL`; sem nenhum dos dois, sobe `scripts/serve.mjs` sozinho (exige `out/` compilado).

## CI

`.github/workflows/ci.yml` roda em push na `main` e em pull requests, com permissão só de leitura: `npm ci`, `npm run lint` e `npm run build -- --webpack` (o mesmo comando da Vercel) em Node 22. Sem segredos e sem deploy. O teste de fumaça fica de fora do CI e roda localmente.

## Estrutura

```
app/page.tsx        seções, textos, planos e links do WhatsApp
app/layout.tsx      metadados, fontes, tokens globais e CSP
app/landing.css     layout e paleta
app/motion.css      movimento
app/sections/       como funciona, incluso e relatório (com animações)
public/credits.html créditos das fotos de apoio
```

## Créditos

Fotos de apoio provisórias, com autor e licença em `public/credits.html`. Fontes Newsreader e Hanken Grotesk.

## Licença

O código está sob a [licença MIT](LICENSE). A marca Alcavo, os textos e as imagens pertencem ao autor.
