# CLAUDE.md — Alcavo (site01)

@CONTINUIDADE.md
@AGENTS.md
@../AGENTS.md

O registro de continuidade traz o estado atual e as pendências mais recentes. As notas de 19/11 abaixo descrevem o esboço daquela etapa. Se as importações não carregarem, abra os três arquivos pelos caminhos acima.

## Idioma

- Conversas, explicações e mensagens de progresso em português do Brasil (PT-BR), com acentuação correta.
- Termos técnicos, nomes de código, comandos e mensagens de erro permanecem no idioma original.

## Objetivo do projeto

Landing page única de uma agência de **gestão de tráfego pago** (página de serviço, não SaaS), criada a partir de um esboço inicial de alta qualidade visual e de interação.

### Briefing (definido em 19/11/2026)

| Item | Decisão |
|---|---|
| Oferta | Gestão de anúncios: Meta (Facebook/Instagram), Google Ads e TikTok Ads |
| Público | E-commerce, lojas físicas e anunciantes em geral |
| Região | Brasil inteiro, atendimento online (a página não cita cidade) |
| Ação principal | Botão de WhatsApp |
| Preços | 3 planos com preço visível. Os valores do esboço aguardam confirmação. |
| Marca | Alcavo é o nome provisório usado no código. |
| Prova social | Placeholders claramente marcados como "exemplo"; nunca publicar números ou clientes inventados |
| Idioma | PT-BR |

Seções previstas: hero; para quem é; como funciona; serviços/plataformas; planos; resultados (placeholder); perguntas frequentes; chamada final para WhatsApp.

### Direção visual (escolhida em 19/11/2026: opção C)

Sorteio da `design-taste-frontend`, já travado (não sortear de novo):

- Tipo de página: `service` / `site-kind: other` / kind `service` (fotos e cor chapada; nada de shader, cena ou fundo escuro).
- Paleta `oxblood-grey` (cinza-pedra `#e2e2e2`, superfície `#d6d6d6`, tinta e acento vinho `#7d0c14`). Tokens completos em `.taste-skill/root.css`.
- Tipografia `newsreader`: Newsreader (títulos, 400) + Hanken Grotesk (texto). Raio `soft`.
- Hero `photo` (foto em sangria com o texto numa caixa sólida no lado calmo).
- Peças: nav `nav-mega`, footer `footer-dark`, fechamento `close-type`, ritmo `surface-pairs`, botões `arrow`, marca `dots`.
- Momento: `word-highlight` (uma frase grande que ganha tinta palavra por palavra ao rolar), em seção própria.
- Prévia das três opções: `.taste-skill/direcoes.html`.

### Estado do esboço (19/11/2026)

- Página em `app/page.tsx` + `app/layout.tsx`; kit em `public/assets` (não editar). Build: `npm run build` → `out/`.
- Preços definidos por pesquisa de mercado, a confirmar com o usuário: Essencial R$ 1.490, Crescimento R$ 2.890, Escala R$ 4.690 (honorário mensal; verba à parte).
- WhatsApp do cliente: (31) 99332-6939 (links `wa.me` com mensagem pronta).
- Tailwind roda com `source(none)`: o nome de classe `start-7` do kit colidia com o utilitário do Tailwind. Não religar a varredura automática.
- Fotos: todas provisórias (Wikimedia Commons), créditos em `public/credits.html`.
- Gate da skill (remodelação 19/11/2026): OPEN. Pendências aceitas: ~38 `scroll-reveal` (as entradas ao rolar, aprovadas pelo usuário), `section-gaps` e `screen-height` no celular, `no-visual` do #incluso em 390, `focus-visible` num tile de Segmentos. Exceções em `.taste-skill/waivers.json` (limite de 5, todas usadas).
- Ordem das seções: hero, servicos, segmentos, relatorio, incluso, pricing, como-funciona (pinned-chapters, ground-surface), faq (11 perguntas, accordion), resultados, closing. A frase word-highlight (#metodo) foi removida a pedido do usuário. Seções novas em `app/sections/` (como-funciona, relatorio + relatorio-anim, incluso + incluso-anim).
- Camada de movimento extra (pedido do usuário, 19/11/2026): `app/motion.css` + `app/motion-extras.tsx`. Entradas em cascata ao rolar, nav com indicador da seção atual, cabeçalho que recolhe, barra de progresso, foto do hero que se aproxima ao rolar, FAQ em accordion (2 primeiras abertas), seta learn-more nos segmentos, hover nos planos. Momento: `pinned-chapters` (#como-funciona); `picture-develops` saiu para liberar a vaga. O movimento ligado à rolagem tem waiver `effect-kind`.
- Para ver as animações em headless nesta máquina é preciso emular `prefers-reduced-motion: no-preference` (o Windows está com animações desligadas).

### Waivers aprovados pelo usuário (conflitos com a skill)

- Prova social e valores dos planos aparecem como placeholders visivelmente marcados "exemplo". A skill proíbe placeholders; registrar em `.taste-skill/waivers.json` com o motivo "decisão do usuário: substituir antes de publicar".

## Skills obrigatórias

Estas três skills estão instaladas globalmente em `~\.claude\skills\` e devem ser usadas **automaticamente** neste projeto, sem o usuário precisar pedir, principalmente na criação do esboço inicial (layout, seções, componentes e animações).

1. **`design-taste-frontend`** (`Leonxlnx/taste-skill`)
   - Usar para toda a direção de design: hierarquia, seções, tipografia, cores, espaçamento e copy.
   - Seguir o padrão de site institucional de alto nível: um sistema visual único, uma seção por tela, bordas alinhadas, hero com entrada animada e nada de aparência genérica ou "feita por IA".
   - Rodar o checker/finish gate da skill antes de dar a entrega por pronta.

2. **`transitions-dev`** (`Jakubantalik/transitions.dev`)
   - Usar para implementar as transições e micro-interações: modais, dropdowns, toasts, tooltips, accordions, skeletons, reveals de texto, hover em cards, etc.
   - Preferir os padrões de transição dessa skill em vez de animações improvisadas.

3. **`transitions-polish`** (`Jakubantalik/transitions.dev`)
   - Usar depois que as animações existirem, para ajustar duração, easing, distância e stagger aos tokens de movimento da skill.
   - Fazer uma passada de revisão de movimento antes de fechar o esboço.

## Componentes (React Bits)

- A biblioteca React Bits (https://reactbits.dev) **não é skill**: entra no projeto componente por componente.
- Use-a para textos animados, fundos e componentes de destaque **somente se a stack for React**.
- Instalação oficial: `npx shadcn@latest add @react-bits/<Componente>-TS-TW` (ou variante JS/CSS conforme a stack). Exige shadcn configurado no projeto.
- Licença MIT + Commons Clause: uso permitido no projeto, mas os componentes não podem ser vendidos nem redistribuídos.

## Stack

- **Next.js 16 (App Router) + TypeScript + Tailwind 4 + shadcn** (shadcn ainda não inicializado). Esqueleto criado na raiz em 19/11/2026; ler `AGENTS.md` e `node_modules/next/dist/docs/` antes de escrever código (versão com mudanças).
- Build como export estático (`output: 'export'`, pasta `out`), conforme a skill; o kit da skill vai em `public/assets`.
- Usar React Bits (variantes `-TS-TW`) + as três skills.
- React Bits só onde agregar (texto animado no hero, fundo discreto): em página de serviço, credibilidade pesa mais que efeito.

## Fluxo para o esboço inicial

1. Definir a stack (ver acima).
2. Aplicar `design-taste-frontend` para definir direção visual e estrutura das seções.
3. Montar o esboço com componentes (React Bits, se React) e transições (`transitions-dev`).
4. Rodar `transitions-polish` para ajustar o movimento.
5. Verificar o resultado no navegador antes de declarar o esboço concluído.

## Convenções

- Não adicionar dependências sem necessidade clara.
- Não copiar código de terceiros sem respeitar a licença (vale especialmente para React Bits).
- Manter o código e o conteúdo do site em português, salvo instrução contrária do usuário.
