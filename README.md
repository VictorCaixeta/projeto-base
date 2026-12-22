# Projeto base

Ponto de partida para qualquer projeto novo feito com o Claude Code. Não traz código de aplicação: traz o **jeito de trabalhar** (entrevista → especificação → plano → construção em fatias → revisão → publicação), as **skills** que guiam cada etapa e as **regras** que evitam os erros de projetos anteriores.

Não há tecnologia, código ou exemplo de nenhum projeto anterior: a stack (web, app, automação…) e todas as decisões saem da entrevista e da especificação de **cada** projeto.

## Como começar um projeto novo

Você não mexe neste repositório: cria uma **cópia nova** dele para cada projeto. A cópia é sua, independente, e pode ser privada.

### Passo 1 — Criar o repositório do projeto a partir deste modelo
1. Entre na sua conta do GitHub e abra esta página do `projeto-base`.
2. No topo, à direita (ao lado do botão **Code**), clique no botão verde **Use this template** → **Create a new repository**.
3. Preencha:
   - **Owner:** a sua conta;
   - **Repository name:** o nome do projeto novo (ex.: `app-da-academia`);
   - **Description:** opcional;
   - **Private** — marque, para só você ver o projeto;
   - **Include all branches:** deixe desmarcado.
4. Clique em **Create repository**. Pronto: o projeto novo já nasce com tudo deste kit (skills, regras, roteiro e modelos), sem o histórico daqui.

> Não aparece o botão **Use this template**? Use o caminho alternativo: no terminal, `npx degit VictorCaixeta/projeto-base nome-do-projeto`, depois crie um repositório privado vazio no GitHub (botão **+** no topo → **New repository**) e envie a pasta para ele (`git init`, `git add .`, `git commit -m "início"`, `git remote add origin <url>`, `git push -u origin main`).

### Passo 2 — Abrir o projeto novo no Claude Code
- **No navegador ou no app (claude.ai/code):** inicie uma sessão nova e, na escolha de repositório, selecione o projeto que você acabou de criar.
- **No computador (terminal):** `git clone https://github.com/<sua-conta>/<nome-do-projeto>`, depois `cd <nome-do-projeto>` e `claude`.

### Passo 3 — Colar o prompt de partida
Na conversa com o Claude, cole (trocando a segunda linha pela sua ideia):

```text
Leia docs/00-comecar.md e conduza a partida deste projeto comigo, etapa por etapa.
Ideia: [em 2 ou 3 frases: o que é, para quem, que problema resolve].
```

### Passo 4 — Responder à entrevista
O Claude faz uma pergunta por vez. Nada de código antes de você aprovar a especificação (`SPEC.md`) e o plano (`tasks/plan.md`).

## O que vem pronto

| Pasta / arquivo | Para quê |
|---|---|
| `CLAUDE.md` | Regras fixas do agente (branches, produção, segredos, idioma, como reportar) |
| `docs/00-comecar.md` | Roteiro da partida: entrevista, ideia, especificação, plano, stack, ambiente |
| `docs/modelos/` | Modelos de especificação, plano, arquitetura, qualidade e decisões (ADR) |
| `docs/licoes-aprendidas.md` | Armadilhas comuns de projeto e como a partida evita cada uma |
| `docs/atualizar-projeto.md` | Trazer as novidades do kit para um projeto que já começou |
| `.claude/settings.json` | Liga o plugin EGM (revisão do plano por agentes que não viram a conversa) |
| `docs/setup-ambiente.md` | Conectores, GitHub (environments, proteção de branch), nuvem do Claude, segredos |
| `.claude/skills/` | **Ativas:** 25 skills de engenharia de [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (MIT), 14 de [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) e `unslop` ([heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0). Onde os dois autores tinham a mesma função, ficou a melhor de cada — ver `catalogo/README.md` |
| `.claude/commands/` | Atalhos: `/spec`, `/plan`, `/build`, `/test`, `/constraints`, `/revisar`, `/webperf`, `/a11y`, `/code-simplify`, `/ship` |
| `.claude/agents/` | Revisores especializados: código, segurança, testes, acessibilidade, performance |
| `docs/prompts/` | 17 prompts prontos do [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit) (auditoria de segurança, code review, ESLint, harness…) |
| `catalogo/` | **Guardado para ativar:** skills por stack (Vercel/React, Next.js, Supabase), plugins e ferramentas — com quando usar e conflitos |
| `.mcp.json` | Context7: documentação atual das bibliotecas (evita o agente usar API desatualizada) |

## Como as peças se juntam
O kit reúne tudo dos repositórios acima. O núcleo (processo + qualidade + visual) fica ativo em todo projeto; o que depende da tecnologia fica no `catalogo/` e é ativado na etapa 5 da partida, depois de escolhida a stack. Assim nada de um projeto anterior influencia o próximo, e as ferramentas não brigam entre si. Detalhes em [`catalogo/README.md`](catalogo/README.md).

## Ciclo de trabalho

```
ENTREVISTA → IDEIA → TESTAR O PLANO → ESPECIFICAÇÃO → PLANO → CONSTRUIR (fatias) → TESTAR → REVISAR → PUBLICAR
 interview-me  idea-refine  grill-with-docs   /spec          /plan     /build            /test     /revisar   /ship

No caminho: `teach` (aprender um conceito), `wait-what` ("explica de novo, mais simples"), `diagnosing-bugs` (bug difícil), `prototype` (testar uma ideia descartável), `research` (pesquisar em fontes confiáveis), `wizard` (passo a passo do que só você pode fazer: contas, chaves, painéis), `handoff` (passar o trabalho para outra sessão) e `retro` (o que aprendemos).
```

Depois da partida, cada pedido novo passa pelo tamanho certo de processo: ajuste pequeno vai direto; funcionalidade nova ganha uma mini-especificação e plano; mudança grande volta para `/spec`.

## Já comecei um projeto. Como trago as novidades?
Seu projeto é uma cópia: o que entra no kit depois não chega sozinho. Abra o seu projeto no Claude Code e cole:

```text
Atualize este projeto com as novidades do kit https://github.com/VictorCaixeta/projeto-base.
Leia docs/atualizar-projeto.md do kit e siga. Me mostre a lista do que mudaria e espere eu escolher antes de alterar qualquer arquivo.
```

## Manter o kit atualizado

As skills são cópias revisadas (só texto e scripts curtos conferidos). Para atualizar: copie de novo do upstream, revise o diff e registre a data em `.claude/skills/SOURCES.md`. Toda lição nova de um projeto entra em `docs/licoes-aprendidas.md`.
