# Catálogo: tudo que está disponível

O kit junta o melhor de vários repositórios. Uma parte fica **sempre ativa**; o resto fica **guardado aqui, pronto para ativar** quando a especificação do projeto pedir. Ativar tudo de uma vez faz as ferramentas competirem entre si (duas skills de "planejar", dois revisores…) e deixa o agente mais lento e confuso — por isso a partida (`docs/00-comecar.md`, etapa 5) escolhe o que entra.

## Sempre ativo (`.claude/`)
| O quê | Origem | Licença |
|---|---|---|
| 26 skills do ciclo completo (entrevista, ideia, spec, plano, TDD, fatias, debug, revisão, simplificação, segurança, performance, acessibilidade, UI, API, CI/CD, observabilidade, docs/ADR, git, migração, lançamento…) + 10 comandos + 5 revisores | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT |
| `unslop`: tira a "cara de feito por IA" das telas (espaçamento, cor, ícones, texto, tipografia, movimento) e gera vídeo antes/depois | [heydamir/unslop](https://github.com/heydamir/unslop) | CC BY 4.0 (citar o autor) |
| Context7 (`.mcp.json`): documentação atual de qualquer biblioteca | [upstash/context7](https://github.com/upstash/context7) | — |

## Prompts prontos (`docs/prompts/`)
Biblioteca do [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit) (MIT). Cole o prompt na conversa quando precisar:

| Prompt | Quando |
|---|---|
| 16 · Auditoria de segurança completa | Antes de produção e depois de mexer em permissões (modo somente leitura) |
| 13 · Revisão de segurança de um diff | PR sensível |
| 03 · Code review com vários agentes | Mudança grande |
| 04 · Brainstorm até plano | Pedido ambíguo no meio do projeto |
| 05 · Ondas paralelas | Muitas tarefas independentes |
| 01 · Sanitização / 09 · Arquivos grandes | Organizar código que cresceu |
| 07, 08, 02 · ESLint completo, quality gates, redução de avisos | Projetos JavaScript/TypeScript |
| 06 · Memória | Guardar decisões entre sessões |
| 14, 15 · Avaliar e melhorar o "harness" (instruções do agente) | Quando o agente começa a errar o mesmo tipo de coisa |
| 10, 12 · Setup de máquina / projeto existente | Máquina nova; adotar o kit num projeto que já existe |
| 11 · Bootstrap Next.js | Só se a stack escolhida for Next.js |
| 17 · Avaliação do Jev | Opcional |

## Skills por stack (`catalogo/skills/`) — ativar copiando para `.claude/skills/`
| Pasta | Skills | Quando |
|---|---|---|
| `react-web/` (Vercel) | `vercel-react-best-practices`, `composition-patterns`, `react-view-transitions`, `web-design-guidelines`, `writing-guidelines`, `react-native-skills`, `deploy-to-vercel` | React, Next, React Native, Vercel |
| `nextjs/` (Next.js) | `next-cache-components-adoption`, `next-cache-components-optimizer`, `next-partial-prefetching-adoption`, `next-partial-prefetching-optimizer`, `next-dev-loop`, `next-bundle-optimizer` | Next.js 16.3+ |
| `supabase/` (Supabase) | `supabase-postgres-best-practices`, `supabase` | Qualquer Postgres; Supabase |
| `visual/` | `visual-ios`: sistema visual inspirado no iOS (claro/escuro acessível, sheets, abas flutuantes, barra lateral) para React com Tailwind ou CSS puro | Quando a especificação escolher a "cara de iPhone" como referência visual. Use **no lugar** do `unslop` para definir o estilo; o `unslop` fica só para polimento depois |

Fora do catálogo de propósito (instalar só se precisar, revisando antes): `vercel-optimize` (muitos scripts) e `vercel-cli-with-tokens` (lida com tokens) — `npx skills add vercel-labs/agent-skills --skill <nome>`.

Para outras stacks: `npx skills find <tecnologia>`, revisar o conteúdo, copiar e registrar em `.claude/skills/SOURCES.md`.

## Plugins e ferramentas (instalar no Claude Code quando fizer sentido)
| Ferramenta | O que faz | Quando vale | Cuidado |
|---|---|---|---|
| Superpowers (`/plugin install superpowers@claude-plugins-official`) | Processo: brainstorm, plano, TDD, debug | Se preferir o fluxo dele ao do Addy | **Escolha um dos dois** (Superpowers ou Addy), não ambos |
| Chrome DevTools MCP | Agente vê console, rede e performance de um Chrome real | Depurar UI e medir performance | Precisa de Chrome; na nuvem, Playwright já resolve o básico |
| agent-browser | Navegador para o agente (árvore de acessibilidade) | Testes de fluxo de UI | Igual acima |
| Sentry MCP | Erros de produção com contexto | Quando o projeto usar Sentry | — |
| shadcn/ui | Componentes prontos | Projeto React sem sistema de design próprio | Conflita com design system próprio |
| Graphify | Mapa do código em grafo | Projetos grandes (dezenas de milhares de linhas) | Overkill em projeto pequeno |
| RTK | Encurta saída de comandos (economiza tokens) | Uso local intenso | Instalação na máquina |
| Caveman / Ponytail | Respostas telegráficas / mudanças mínimas | Gosto pessoal | Caveman piora explicações |
| Harness² | Melhora as instruções do agente com experimentos | Pesquisa | Experimental |

## Conectores do claude.ai
GitHub (sempre), banco de dados, hospedagem, Google Drive/Sheets, e o que o projeto usar. Ver `docs/setup-ambiente.md`.
