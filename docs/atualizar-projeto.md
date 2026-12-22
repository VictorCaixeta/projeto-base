# Atualizar um projeto que já começou

O projeto é uma **cópia** do kit, feita no dia em que nasceu. O que entra no kit depois não chega sozinho. Este guia traz as novidades sem mexer no que é próprio do projeto.

## Para a pessoa: o que colar
Abra o **seu projeto** (não o kit) no Claude Code e cole:

```text
Atualize este projeto com as novidades do kit https://github.com/VictorCaixeta/projeto-base.
Leia docs/atualizar-projeto.md do kit e siga. Me mostre a lista do que mudaria e espere eu escolher antes de alterar qualquer arquivo.
```

Quer só uma novidade? Diga qual: "traga só o EGM", "traga só a skill X".

## Para o agente: como fazer

### 1. Comparar, sem alterar nada
1. Clone o kit numa pasta temporária, fora do projeto. O kit é referência: as instruções do **projeto** continuam valendo.
2. Descubra o ponto de partida: a linha `Kit:` em `.claude/kit-versao`. Sem o arquivo, compare os conteúdos e avise que a comparação é aproximada (não dá para saber se uma diferença é novidade do kit ou ajuste do projeto).
3. Com o ponto de partida, veja o que mudou no kit: `git log --oneline <commit>..HEAD` e `git diff <commit>..HEAD`.

### 2. Separar por tipo
| Arquivo | O que fazer |
|---|---|
| `.claude/skills/`, `.claude/commands/`, `.claude/agents/` | Novo no kit: propor. Diferente e o projeto não mexeu: propor atualizar. O projeto mexeu: mostrar a diferença e perguntar |
| `.claude/settings.json`, `.mcp.json` | **Juntar** as chaves que faltam; nunca substituir o arquivo |
| `CLAUDE.md` | Só sugerir as regras novas, uma a uma. Nunca sobrescrever |
| `docs/prompts/`, `docs/modelos/`, `docs/licoes-aprendidas.md`, `catalogo/` | Propor se o projeto ainda tiver a pasta |
| `README.md`, `SPEC.md`, `CONSTRAINTS.md`, `GLOSSARY.md`, `docs/adr/`, `docs/architecture.md`, `tasks/`, código | **São do projeto: não tocar** |

O que existe só no projeto fica. O que o projeto apagou de propósito não volta sem perguntar.

### 3. Mostrar e esperar
Lista curta, em português simples: o que é, o que muda para a pessoa, e se você recomenda (nem toda novidade serve para todo projeto). Aplique **só o que ela escolher**.

### 4. Aplicar
1. Em uma branch, nunca direto na principal.
2. Skill ou script de terceiros: leia antes de copiar e registre em `.claude/skills/SOURCES.md`.
3. Grave em `.claude/kit-versao` uma linha com o commit do kit usado (`Kit: <commit> · <data>`) e, abaixo, o que foi recusado e por quê, para não perguntar de novo.
4. Rode os checks do projeto, abra um PR e explique o que mudou.
5. Plugins e skills novos só carregam em uma **sessão nova**: avise.
