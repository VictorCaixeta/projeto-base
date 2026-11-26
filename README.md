# Projeto base

Ponto de partida para qualquer projeto novo feito com o Claude Code. Não traz código de aplicação: traz o **jeito de trabalhar** (entrevista → especificação → plano → construção em fatias → revisão → publicação), as **skills** que guiam cada etapa e as **regras** que evitam os erros de projetos anteriores.

Não há tecnologia, código ou exemplo de nenhum projeto anterior: a stack (web, app, automação…) e todas as decisões saem da entrevista e da especificação de **cada** projeto.

## Como começar um projeto novo

1. No GitHub, clique em **Use this template** → crie o repositório do projeto (privado).
2. Abra o repositório no Claude Code (computador ou claude.ai/code).
3. Cole o prompt de partida:

   ```text
   Leia docs/00-comecar.md e conduza a partida deste projeto comigo, etapa por etapa.
   Ideia: [em 2 ou 3 frases: o que é, para quem, que problema resolve].
   ```

4. Responda à entrevista. Nada de código antes de você aprovar a especificação (`SPEC.md`) e o plano (`tasks/plan.md`).

## O que vem pronto

| Pasta / arquivo | Para quê |
|---|---|
| `CLAUDE.md` | Regras fixas do agente (branches, produção, segredos, idioma, como reportar) |
| `docs/00-comecar.md` | Roteiro da partida: entrevista, ideia, especificação, plano, stack, ambiente |
| `docs/modelos/` | Modelos de especificação, plano, arquitetura, qualidade e decisões (ADR) |
| `docs/licoes-aprendidas.md` | Armadilhas comuns de projeto e como a partida evita cada uma |
| `docs/setup-ambiente.md` | Conectores, GitHub (environments, proteção de branch), nuvem do Claude, segredos |
| `.claude/skills/` | **Ativas:** 26 skills de engenharia ([addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), MIT) + `unslop` ([heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0) |
| `.claude/commands/` | Atalhos: `/spec`, `/plan`, `/build`, `/test`, `/constraints`, `/revisar`, `/webperf`, `/a11y`, `/code-simplify`, `/ship` |
| `.claude/agents/` | Revisores especializados: código, segurança, testes, acessibilidade, performance |
| `docs/prompts/` | 17 prompts prontos do [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit) (auditoria de segurança, code review, ESLint, harness…) |
| `catalogo/` | **Guardado para ativar:** skills por stack (Vercel/React, Next.js, Supabase), plugins e ferramentas — com quando usar e conflitos |
| `.mcp.json` | Context7: documentação atual das bibliotecas (evita o agente usar API desatualizada) |

## Como as peças se juntam
O kit reúne tudo dos repositórios acima. O núcleo (processo + qualidade + visual) fica ativo em todo projeto; o que depende da tecnologia fica no `catalogo/` e é ativado na etapa 5 da partida, depois de escolhida a stack. Assim nada de um projeto anterior influencia o próximo, e as ferramentas não brigam entre si. Detalhes em [`catalogo/README.md`](catalogo/README.md).

## Ciclo de trabalho

```
ENTREVISTA → IDEIA → ESPECIFICAÇÃO → PLANO → CONSTRUIR (fatias) → TESTAR → REVISAR → PUBLICAR
 interview-me  idea-refine  /spec       /plan     /build            /test     /revisar   /ship
```

Depois da partida, cada pedido novo passa pelo tamanho certo de processo: ajuste pequeno vai direto; funcionalidade nova ganha uma mini-especificação e plano; mudança grande volta para `/spec`.

## Manter o kit atualizado

As skills são cópias revisadas (só texto e scripts curtos conferidos). Para atualizar: copie de novo do upstream, revise o diff e registre a data em `.claude/skills/SOURCES.md`. Toda lição nova de um projeto entra em `docs/licoes-aprendidas.md`.
