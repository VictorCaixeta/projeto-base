# Partida de um projeto novo

Roteiro para o agente conduzir com a pessoa. Cada etapa termina com algo **aprovado** antes da próxima. O objetivo é descobrir as decisões difíceis antes do código — em projetos anteriores, quase todo retrabalho veio de uma regra que só apareceu depois de a tela estar pronta.

Converse em português, uma pergunta por vez, com exemplos concretos ("esse número você digita ou o sistema calcula? de onde ele vem?"). Mostre o entendimento de volta antes de escrever qualquer documento.

---

## Etapa 1 — Entrevista (skill `interview-me`)
Objetivo: entender o que a pessoa **precisa**, não só o que ela pediu.

Cubra, no mínimo:
- **Hoje:** como resolve o problema agora (papel, planilha, outro sistema, manualmente)? Peça um exemplo real (arquivo, print). O que funciona e deve ser mantido? O que irrita?
- **Pessoas:** quem usa, em que aparelho (celular/computador), com que frequência, nível técnico. Há papéis diferentes (dono, parceiro, convidado, admin)? Quem vê o quê de quem?
- **Fluxo principal:** o que a pessoa faz no dia a dia, passo a passo. E no fim do mês / da semana?
- **Regras do negócio:** cálculos, datas, estados (pago/previsto, aberto/fechado), exceções. Para cada regra, um exemplo com números.
- **Dados existentes:** precisa importar algo? Em que formato? Quem confere se a importação bateu?
- **Fora do escopo:** o que **não** entra na primeira versão.
- **Visual e tom:** referência de app que a pessoa gosta (ex.: "cara de iPhone"). Decidir isso no começo evita refazer todas as telas.
- **Restrições:** custo mensal aceitável, onde ficam os dados (país), privacidade, prazo.

Pare quando conseguir explicar o produto em 5 linhas e a pessoa disser "é isso".

## Etapa 2 — Ideia refinada (skill `idea-refine`)
Proponha 2–3 formas de resolver (ex.: "sistema completo" × "ajuste no que já existe" × "só o essencial"), com prós e contras, e **recomende uma**. Registre em `docs/ideas/`.

## Etapa 2b — Testar a ideia escolhida (skill `grill-with-docs`)
Antes de especificar, passe a ideia escolhida por uma rodada de perguntas duras (cada uma com resposta recomendada) para achar furos: casos-limite, exceções, "e se…". Ao mesmo tempo, registre o vocabulário do produto em `GLOSSARY.md` e as decisões difíceis de desfazer em `docs/adr/`.

## Etapa 3 — Especificação (`/spec` → `SPEC.md`)
Use o modelo `docs/modelos/SPEC.md`. Precisa ter:
- problema, público e o que é sucesso;
- telas/fluxos com **critérios de aceite** verificáveis ("ao marcar pago, o saldo do mês muda na hora");
- regras de negócio com exemplos numéricos;
- papéis e permissões (quem vê, quem altera);
- o que fica de fora e perguntas em aberto.

Revise com a pessoa seção por seção. Se o projeto envolve dinheiro, permissões ou dados de pessoas, sugira a revisão com olhos novos (`/egm:egm-review SPEC.md`) e resolva o que ela achar. **Aprovação explícita** antes de seguir.

## Etapa 4 — Padrão de qualidade (`/constraints` → `CONSTRAINTS.md`)
Defina uma vez: testes obrigatórios (o que envolve dinheiro, datas, permissões), acessibilidade, performance (tamanho por tela, tempo de carregamento), segurança, tamanho máximo de arquivo. Cada número com o comando que mede.

## Etapa 5 — Stack e arquitetura
Escolha a tecnologia **a partir da especificação** (não o contrário). Para cada opção relevante: custo, onde os dados ficam, facilidade de manutenção, encaixe com o time. Recomende uma e registre a decisão em `docs/adr/0001-stack.md` (modelo ADR).

Depois de escolher, ative o que o `catalogo/` tiver para a stack (copie de `catalogo/skills/<stack>/` para `.claude/skills/`) e os plugins/conectores indicados lá. Stack fora do catálogo: `npx skills find <tecnologia>`, revise o conteúdo, copie e registre em `.claude/skills/SOURCES.md`.

Escreva `docs/architecture.md` (modelo em `docs/modelos/`) com o mapa de pastas e o caminho do dado.

## Etapa 6 — Plano (`/plan` → `tasks/plan.md`)
Fatias pequenas, cada uma entregando algo que a pessoa consegue **ver e testar**. Ordem sugerida:
1. Esqueleto publicado no ambiente de teste (login + uma tela vazia) e CI verde.
2. Modelo de dados + regras de acesso + testes de permissão.
3. Importação dos dados existentes, conferida com a pessoa (totais batendo).
4. Fluxo principal do dia a dia.
5. Demais telas, por prioridade da pessoa.
6. Manual/ajuda, revisão de acessibilidade e performance.
7. Produção.

Aprovação do plano antes de começar.

## Etapa 7 — Ambiente (ver `docs/setup-ambiente.md`)
Repositório com `develop` e `main` protegidas, environments `dev`/`prod` com segredos, hospedagem de teste e produção separadas, banco de teste e de produção separados, CI com versões travadas. A pessoa cria as contas e cola as chaves nos lugares seguros; o agente nunca pede chave no chat.

## Etapa 8 — Construção
Tela nova pronta → passe o `unslop` antes de mostrar para a pessoa, e `/a11y` no fim de cada fase.

`/build` uma fatia por vez. Ao fim de cada fatia: checks verdes, publicado em teste, e um resumo para a pessoa do que testar. Funcionalidade nova no meio do caminho → mini-especificação antes.

## Depois de publicar
`/egm:egm-drift-report docs/` (documentos × código) e `/ship` (checklist) antes de produção. Novidades do kit: `docs/atualizar-projeto.md`. Cada lição nova vai para `docs/licoes-aprendidas.md` do **kit**, para o próximo projeto já nascer sabendo.
