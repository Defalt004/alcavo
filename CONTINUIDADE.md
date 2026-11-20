# Continuidade do Alcavo

Atualizado em 20/11/2026.

## Estado atual

- `site01/` é a landing page de **Alcavo**, nome provisório, para gestão de anúncios no Meta, Google e TikTok. Atende lojas e marcas no Brasil. O principal contato é pelo WhatsApp.
- O [cartão do site](https://app.notion.com/p/41e87c0c31088192ae0ee36121abf345) está **Em revisão**. O campo de URL publicada estava vazio na consulta de 20/11. Use o [quadro por status](https://app.notion.com/p/41e87c0c310881349b43d6ea5ba272af?v=41e87c0c310881ed9147000c257d1849) para acompanhar as demandas.
- O Next.js com App Router, React, TypeScript e Tailwind gera uma exportação estática em `out/`. Em `site01/`, use `npm run dev` para desenvolvimento, `npm run lint` para lint e `npm run build` para gerar o site. Depois do build, `npm run preview` serve a exportação na porta 4173. Edite o código-fonte em `app/`.
- A direção original usa cinza-pedra, vinho, Newsreader e Hanken Grotesk. O usuário pediu menos saturação nas duas áreas destacadas. Planos e relatório semanal agora usam fundos claros, grafite e acento discreto. Preserve a legibilidade e o destaque do plano Crescimento.

## Onde procurar no código

| Arquivo | O que consultar |
| --- | --- |
| [app/page.tsx](app/page.tsx) | Seções, textos, três planos e links do WhatsApp. |
| [app/layout.tsx](app/layout.tsx) | Metadados, fontes, tokens globais, CSP inicial e referrer. |
| [app/landing.css](app/landing.css) | Layout da landing page e paleta de planos e relatório. |
| [app/motion.css](app/motion.css), [app/motion-extras.tsx](app/motion-extras.tsx), [app/sections/](app/sections/) | Navegação, movimento e componentes das seções. |
| [app/globals.css](app/globals.css) | Tailwind com `source(none)` para evitar colisão com `start-7` do kit visual. |
| [next.config.ts](next.config.ts), [public/credits.html](public/credits.html) | Configuração da exportação e créditos das fotos provisórias. |

## Pendências para retomar

| Demanda | Estado e próximo passo |
| --- | --- |
| [Revisão no computador e no celular](https://app.notion.com/p/41e87c0c310881459baff295331322d6) | **Em revisão.** Validar a abertura dos CTAs no WhatsApp e conferir com movimento reduzido. O verificador visual encerrou ao iniciar o navegador na última tentativa registrada no cartão. O estado local do gate continua `open` em `.taste-skill/gate.json`. |
| [Revisão defensiva de segurança](https://app.notion.com/p/41e87c0c310881c7b826e4ce4e533c6b) | **Em revisão.** Quando a hospedagem estiver definida, conferir HTTPS, cabeçalhos HTTP, CSP aplicada aos recursos e acesso aos arquivos internos. A revisão local já consta no cartão. |
| [Guia de entrega](https://app.notion.com/p/41e87c0c3108816d932de2d7bdfe3f6d) | Antes de publicar, confirmar marca, preços e fotos. Os valores atuais do esboço são R$ 1.490, R$ 2.890 e R$ 4.690 por mês, com verba de mídia à parte. Substituir os exemplos de prova social por material real aprovado ou retirar a seção. Confirmar a URL no ar antes de registrá-la no Notion. |

## Leituras para a próxima demanda

- [Regras do ProjetoSite](../AGENTS.md) e [procedimento de segurança](../SEGURANCA-WEB.md). O [guia de Mayk Brito](https://maykbrito.dev/blog/seguran-a-para-vibe-code-apps-guia-completo/) deve ser lido integralmente antes de cada trabalho no site.
- Para criação ou reformulação, consultar [Taste Skill](https://github.com/Leonxlnx/taste-skill), [Transitions.dev](https://transitions.dev/) e [React Bits](https://reactbits.dev/get-started/introduction). Este ambiente tem `design-taste-frontend`, `transitions-dev` e `transitions-polish` em `~/.claude/skills/`.
- A instalação local de `vibe-security` foi conferida em `../.agents/skills/vibe-security/SKILL.md` e `../skills-lock.json`. O arquivo pode ser lido pelo caminho direto. O carregamento automático no Claude Code ainda não foi verificado.
- Antes de alterar código Next.js, consulte [as instruções locais](AGENTS.md) e a documentação pertinente em `node_modules/next/dist/docs/`.

## Histórico

- **19/11/2026 · Esboço.** O briefing e a direção visual escolhida estão em [CLAUDE.md](CLAUDE.md). A página ganhou seções de relatório, entregáveis e processo, navegação com indicador, FAQ em acordeão e animações de rolagem. O efeito de destaque palavra a palavra saiu a pedido do usuário. Os preços e as fotos ficaram provisórios.
- **20/11/2026 · Gestão e cores.** Alcavo foi organizado em `site01/` e acompanhado pelo quadro do ProjetoSite. A [tarefa de suavizar as cores](https://app.notion.com/p/41e87c0c31088117b973fa2617e22f1b) foi concluída. O cartão de revisão registra desktop de 1920 px e celular de 390 px sem rolagem horizontal, com os planos renderizados, FAQ, relatório e menu móvel testados. Os destinos e as mensagens dos links de WhatsApp foram conferidos.
- **20/11/2026 · Segurança.** A [revisão defensiva](https://app.notion.com/p/41e87c0c310881c7b826e4ce4e533c6b) registra build estático concluído, CSP inicial, referrer e ausência de source maps na saída. O cartão registra que o `npm audit` não reportou vulnerabilidades no lockfile consultado e que a busca por credenciais não encontrou correspondências no escopo verificado. Sessão, banco, uploads, IA e checkout não se aplicam à implementação atual.
- **20/11/2026 · Continuidade.** Codex consultou os cartões do Notion e conferiu os arquivos locais, a configuração de exportação, o estado do gate e a instalação da skill. Adicionou o ponto de entrada do Claude Code na raiz e conectou este registro às instruções do site. A conferência desta demanda é documental. Os resultados de navegador e segurança acima vieram dos cartões.

- **Prévia na Vercel.** A exportação estática de `site01/out/` foi conferida e o acesso à conta Vercel foi validado. A próxima decisão é usar GitHub primeiro ou enviar a prévia diretamente. A implementação atual dispensa banco de dados e Supabase. Na URL de teste, verificar a proteção da prévia, HTTPS e cabeçalhos. Acompanhe no [cartão do Notion](https://app.notion.com/p/41e87c0c31088128a637ca7273c13165?pvs=204).

## Ao concluir ou pausar uma demanda

1. Atualize o estado ou a pendência afetada neste arquivo.
2. Acrescente ao histórico a data, a mudança, os arquivos principais, os testes que rodaram e o próximo passo. Indique expressamente o que depende de nova validação.
3. Atualize o cartão correspondente no Notion. Use o código como referência da implementação e o quadro como referência de status.
