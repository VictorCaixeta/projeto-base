# Catálogo: tudo que está disponível

O kit junta o melhor de vários repositórios. Uma parte fica **sempre ativa**; o resto fica **guardado aqui, pronto para ativar** quando a especificação do projeto pedir. Ativar tudo de uma vez faz as ferramentas competirem entre si (duas skills de "planejar", dois revisores…) e deixa o agente mais lento e confuso — por isso a partida (`docs/00-comecar.md`, etapa 5) escolhe o que entra.

## Sempre ativo (`.claude/`)
| O quê | Origem | Licença |
|---|---|---|
| 26 skills do ciclo completo (entrevista, ideia, spec, plano, TDD, fatias, debug, revisão, simplificação, segurança, performance, acessibilidade, UI, API, CI/CD, observabilidade, docs/ADR, git, migração, lançamento…) + 10 comandos + 5 revisores | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT |
| `unslop`: tira a "cara de feito por IA" das telas (espaçamento, cor, ícones, texto, tipografia, movimento) e gera vídeo antes/depois | [heydamir/unslop](https://github.com/heydamir/unslop) | CC BY 4.0 (citar o autor) |
| 14 skills de Matt Pocock: `grilling` + `grill-with-docs` + `domain-modeling` (testar um plano e já registrar glossário e decisões), `diagnosing-bugs`, `teach`, `wait-what`, `handoff`, `wizard`, `prototype`, `research`, `retro`, `improve-codebase-architecture` + `codebase-design`, `writing-for-agents` | [mattpocock/skills](https://github.com/mattpocock/skills) | MIT |
| Context7 (`.mcp.json`): documentação atual de qualquer biblioteca | [upstash/context7](https://github.com/upstash/context7) | — |

### Quando os dois autores tinham a mesma função: qual ficou e por quê
| Função | Ficou | Guardada no catálogo | Por quê |
|---|---|---|---|
| Entender o que a pessoa quer | `interview-me` (Addy) | `grill-me` (Matt) | Uma pergunta por vez, com palpite, focada na **intenção** ("o que você quer de verdade"): ideal para a partida com quem não é técnico. O `grilling` do Matt também ficou ativo, mas com outro papel: **testar um plano já decidido** (perguntas em rodadas, com resposta recomendada) |
| Especificação | `spec-driven-development` (Addy) | `to-spec`, `to-tickets` (Matt) | A do Addy grava o `SPEC.md`, tem portões de aprovação e "spec delta" para mudanças; a do Matt publica num gerenciador de tarefas (issue tracker), que o kit não usa |
| Testes (TDD) | `test-driven-development` (Addy) | `tdd` (Matt) | A do Addy é mais completa: descobre a stack, padrão "prove o bug com um teste", pirâmide de testes e testes no navegador. A do Matt é excelente e enxuta, mas exige combinar as "costuras" de teste com a pessoa a cada vez |
| Revisão de código | `code-review-and-quality` (Addy) | `code-review` (Matt) | A do Addy revisa em 5 eixos (correção, legibilidade, arquitetura, **segurança, performance**) e funciona sozinha; a do Matt compara com padrões do repositório e com a issue de origem, e depende do issue tracker |
| Bug difícil | `diagnosing-bugs` (Matt) | `debugging-and-error-recovery` (Addy, em `catalogo/skills/substituidas/`) | A do Matt é mais rigorosa: só levanta hipótese depois de ter um teste que reproduz o bug, reduz o caso ao mínimo, testa 3–5 hipóteses ranqueadas, esconde segredos nos logs e limpa tudo no fim |

As demais do Matt (`implement`, `implement-spec`, `triage`, `wayfinder`, `pr`, `ask-matt`, `setup-matt-pocock-skills`, `to-questionnaire`) dependem do fluxo com issue tracker dele: ficam em `catalogo/skills/mattpocock/` para projetos que usarem GitHub Issues/Linear.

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
| `visual/` | `liquid-glass`: componentes React de vidro com refração de verdade (Liquid Glass do iOS 26, desenhado em WebGL2) — [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass), MIT | **Camada opcional por cima da `visual-ios`**, só em React 19 + Tailwind v4 e só em 2–3 elementos de destaque (barra de abas, seletor, um cartão sobre imagem). Biblioteca nova, de um autor só, com dependências em beta: siga `visual-ios/references/liquid-glass.md` para decidir e conferir contraste e performance |

Fora do catálogo de propósito (instalar só se precisar, revisando antes): `vercel-optimize` (muitos scripts) e `vercel-cli-with-tokens` (lida com tokens) — `npx skills add vercel-labs/agent-skills --skill <nome>`.

Para outras stacks: `npx skills find <tecnologia>`, revisar o conteúdo, copiar e registrar em `.claude/skills/SOURCES.md`.

## Plugins e ferramentas (instalar no Claude Code quando fizer sentido)
| Ferramenta | O que faz | Quando vale | Cuidado |
|---|---|---|---|
| Superpowers (`/plugin install superpowers@claude-plugins-official`) | Processo: brainstorm, plano, TDD, debug | Se preferir o fluxo dele ao do Addy | **Escolha um dos dois** (Superpowers ou Addy), não ambos |
| EGM, "elefante e peixinho" ([google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model), Apache 2.0; não é produto oficial do Google) | Um agente com todo o contexto escreve a especificação; outros, **sem ver a conversa**, revisam procurando o que ficou subentendido. Também compara documentos com o código (`egm-drift-report`) | Especificação grande ou cara de errar (dinheiro, permissões, dados); documentação que pode ter ficado velha | Repete parte do que `spec-driven-development` e `doubt-driven-development` já fazem: use só `egm-review` e `egm-drift-report`, não o fluxo inteiro. Abre vários agentes por revisão e gasta mais. Instalar: `claude plugin marketplace add google/elephant-goldfish-model` e `claude plugin install egm@egm` |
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

## Referências de design (sites para consultar, nada a instalar)
Sites para buscar ideia e conferir padrão antes de desenhar uma tela. Avaliados em dez/2026; preços e licenças mudam, confira antes de copiar código.

| Site | O que tem | Quando usar | Custo |
|---|---|---|---|
| [60fps.design](https://60fps.design) | Animações reais de apps de iPhone, quadro a quadro (tem MCP) | Movimento e microinterações; combina com `visual-ios` | Parte grátis |
| [bencho.dev](https://bencho.dev) | Componentes React interativos com código para copiar (gráfico de rosca, anel, quadro de tarefas, planner) | Gráficos e interações de painel | Grátis para ver e copiar |
| [boardui.com](https://boardui.com) | Sistema visual de painéis (React 19 + Tailwind v4, 19 cartões de gráfico) | Ideia de cartões de gráfico; adotar inteiro só se o projeto não tiver visual próprio | Grátis + Pro |
| [affectui.com](https://affectui.com) | Componentes para produtos com agentes de IA (chat, aprovações, rastros) | Projeto que mostra um agente trabalhando | 75 grátis + pago |
| [horizonx.so](https://horizonx.so) | Kits de UI, fundos animados (shaders), mockups, Figma | Página de apresentação com impacto visual | US$ 24,99/mês |
| [saaspo.com](https://saaspo.com) | Galeria dos melhores sites de produtos SaaS | Site de venda do produto | Grátis |
| [land-book.com](https://land-book.com) | Galeria de sites, seções e telas de celular | Página de apresentação, seções específicas | Grátis + Pro |
| [inspora.design](https://inspora.design) | Inspiração de sites, logos e ícones de app | Identidade visual e ícone | Grátis + Pro |
| [footer.design](https://footer.design) | Galeria só de rodapés | Rodapé do site | Grátis |

Na partida (`docs/00-comecar.md`), use estas referências na etapa de visual; num projeto em andamento, só quando a especificação pedir uma tela nova ou um site de apresentação.

## Como o kit cresce
Achou um repositório, skill, site ou ferramenta? Mande para o agente avaliar. Ele responde se vale para o kit, onde entra (sempre ativo, catálogo ou referência) e por quê, e registra aqui com origem, licença e quando usar. O que não entrar fica de fora com o motivo, para não reavaliar de novo:

| Avaliado e não entrou | Por quê |
|---|---|
| _(vazio por enquanto)_ | |
