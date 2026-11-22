# Continuidade do Alcavo

Atualizado em 20/11/2026.

## Estado atual

- `site01/` é a landing page de **Alcavo**, nome provisório, para gestão de anúncios no Meta, Google e TikTok. Atende lojas e marcas no Brasil. O principal contato é pelo WhatsApp.
- O Alcavo está publicado para teste em [alcavo.vercel.app](https://alcavo.vercel.app/). A [ficha do site](https://app.notion.com/p/41e87c0c31088192ae0ee36121abf345) e o [quadro por status](https://app.notion.com/p/41e87c0c310881349b43d6ea5ba272af?v=41e87c0c310881ed9147000c257d1849) registram a implantação em produção de 20/11.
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
| [Revisão no computador e no celular](https://app.notion.com/p/41e87c0c310881459baff295331322d6) | O navegador confirmou desktop e celular na versão publicada. Restam a emulação de movimento reduzido, a abertura do destino do WhatsApp e o verificador visual automatizado. |
| [Revisão defensiva de segurança](https://app.notion.com/p/41e87c0c310881c7b826e4ce4e533c6b) | HTTPS, cabeçalhos, CSP em uso e resposta 404 para `.git/HEAD` conferidos em produção. Repetir `npm audit` quando o ambiente acessar o registro npm. |
| [Guia de entrega](https://app.notion.com/p/41e87c0c3108816d932de2d7bdfe3f6d) | Para o lançamento comercial, confirmar materiais definitivos e substituir os exemplos por cases reais aprovados ou retirar a seção. Os valores aprovados para o teste são R$ 1.490, R$ 2.890 e R$ 4.690 por mês, com verba à parte. |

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

### Publicação de teste em produção · 20/11/2026

- [Cartão Publicar Alcavo na Vercel](https://app.notion.com/p/41e87c0c31088128a637ca7273c13165). O teste usa o site completo em modo produção, com nome, preços e conteúdo demonstrativo da versão aprovada. O site é estático e o contato é encaminhado pelo WhatsApp.
- O projeto `alcavo` já existia na Vercel, inicialmente sem deploy. O GitHub confirmou que `Defalt004/alcavo` é privado e ainda está vazio. O terminal não resolveu `github.com` nem `api.vercel.com`. Para realizar o teste, a exportação segue diretamente para a Vercel, com upload por SHA-1 dos arquivos publicados.
- Foi adicionado `vercel.json` com CSP, proteção contra enquadramento, `nosniff`, política de referência, restrições de permissões e `X-Robots-Tag: noindex` para o teste. A CSP permite os scripts e estilos inline usados pela exportação e limita os demais recursos às origens necessárias.
- O Turbopack não avançou após iniciar a compilação. `npm run build -- --webpack` passou após mover a saída prévia para uma pasta ignorada pelo Git. O lint passou com oito avisos preexistentes. A exportação preparada inclui a página, créditos, recursos do Next.js e dependências visuais utilizadas. A inspeção local não encontrou source maps, arquivos de ambiente ou chaves no pacote, nem correspondências aos padrões de credenciais pesquisados no código. O `npm audit` desta sessão não alcançou o registro npm por DNS. O resultado sem vulnerabilidades no cartão pertence à revisão anterior.
- Referências consultadas nesta sessão: [guia de Mayk Brito](https://maykbrito.dev/blog/seguran-a-para-vibe-code-apps-guia-completo/), [procedimento local](../SEGURANCA-WEB.md), [OWASP ASVS](https://owasp.org/projects/asvs/), guia local de exportação estática do Next.js e [configuração da Vercel](https://vercel.com/docs/project-configuration). Sessões, banco, uploads, IA, checkout e limitação de endpoints de aplicação não se aplicam à versão estática.
- A Vercel concluiu o deploy `dpl_97MZSVuqNJdXM3xV3UcQtm4CSQhp` com 90 arquivos. Página e créditos retornaram HTTP 200. As rotas `/.git/HEAD`, `/.env` e `/vercel.json` retornaram 404. A resposta da página confirmou HSTS, CSP, `nosniff`, proteção de enquadramento, política de referência, permissões e `noindex`.
- No navegador em 1440 e 390 px, três planos apareceram sem rolagem horizontal, sem imagens quebradas e sem erros no console. O FAQ expandiu no desktop, o menu móvel abriu e fechou e os sete destinos do WhatsApp estavam presentes. As regras de movimento reduzido foram conferidas no CSS carregado. A emulação e o fluxo externo do WhatsApp ficaram pendentes. A auditoria visual automatizada encerrou na inicialização do Chrome e o gate estava inativo nesta operação.
- Próximo passo para entregas futuras: enviar o código-fonte ao repositório privado quando houver acesso Git e vinculá-lo ao projeto Vercel se o deploy automático for desejado. O teste atual foi publicado diretamente a partir da exportação estática.

## Ao concluir ou pausar uma demanda

1. Atualize o estado ou a pendência afetada neste arquivo.
2. Acrescente ao histórico a data, a mudança, os arquivos principais, os testes que rodaram e o próximo passo. Indique expressamente o que depende de nova validação.
3. Atualize o cartão correspondente no Notion. Use o código como referência da implementação e o quadro como referência de status.
