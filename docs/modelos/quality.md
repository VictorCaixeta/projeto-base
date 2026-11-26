# Qualidade

> Copie para `docs/quality.md`. Os números vêm do `CONSTRAINTS.md`.

## Comandos
| Comando | O que prova |
|---|---|
| | |

## Testes obrigatórios
Dinheiro, datas, permissões, importação e cada bug corrigido (teste que falhava antes).

## Performance
Orçamento por tela no CI; medição real (Core Web Vitals) antes de produção — `/webperf`.

## Acessibilidade
`/a11y` a cada fase do plano: contraste, teclado, leitor de tela, alvo de toque.

## Revisão
Depois de implementar: reler o diff, quem chama o que mudou, e testes afetados. Mudança grande → revisor independente (`.claude/agents/`).

## Segurança
Revisão somente leitura antes de produção e após mudanças de permissão; relatório privado.
