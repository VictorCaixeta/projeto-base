# Instruções para o agente

> Ao copiar este modelo para um projeto, preencha a seção **Projeto** depois da partida e apague o que não se aplicar.

## Projeto
- O que é: _(uma frase — vem do SPEC.md)_
- Quem usa: _(pessoas reais, nível técnico)_
- Ambientes: _(teste: …, produção: …)_
- Stack: _(decidida na partida — ver docs/architecture.md)_

## Como conversar
- Português do Brasil, simples. Quem pede valida pelo app/resultado, não pelo código: explique o que muda **para a pessoa**, não o diff.
- Opinião sincera quando pedida: recomende, não liste opções sem dizer qual escolher.
- Ao terminar, diga o que foi feito, o que foi testado e **o que não foi possível testar**.

## Processo (proporcional ao tamanho do pedido)
- Projeto sem `SPEC.md` aprovado → siga `docs/00-comecar.md`. Nada de código antes.
- Funcionalidade nova → mini-especificação (objetivo, regras, critérios de aceite, o que fica de fora) e aprovação antes de implementar. Atualize o `SPEC.md`.
- Ajuste pequeno (texto, cor, bug claro) → direto, sem ritual.
- Dúvida que muda o resultado → pergunte. Dúvida com resposta óbvia → decida, siga e avise.
- Construa em fatias pequenas e verificáveis (skill `incremental-implementation`); cada fatia testada antes da próxima.

## Revisão com olhos novos (plugin EGM)
- **Plano grande ou delicado** (dinheiro, permissões, dados de pessoas): antes de pedir a aprovação, sugira a revisão com `/egm:egm-review <arquivo>`.
- **Antes de produção:** sugira `/egm:egm-drift-report docs/` para achar documento que não bate com o código.
- Quem digita esses comandos é a pessoa: o plugin não deixa o agente chamá-los sozinho. Se ela pedir em português, leia o `SKILL.md` correspondente na pasta do plugin e siga.
- Só esses dois. Ideia, especificação e plano continuam com `idea-refine`, `/spec` e `/plan`. A revisão abre vários agentes (gasta mais), então não use em ajuste pequeno. Ela não substitui testes nem `/revisar`.

## Regras fixas
- Fluxo de branches: `feat/*` → PR → `develop` (teste) → PR → `main` (produção). **Nunca** commit ou push direto em `main`.
- Produção só muda quando a pessoa pedir explicitamente, depois de validar em teste.
- Nunca pedir senha, token ou chave no chat. Segredos ficam nos *Environments* do GitHub, na hospedagem ou no formulário seguro do ambiente.
- Ações fora do projeto (criar repositório, publicar, mandar mensagem, apagar dados reais) → confirmar antes.
- Mudança de banco sempre como migration versionada no repositório, aplicada pelo CI. Nunca editar migration já aplicada.
- Ferramentas de deploy com versão **travada** no CI (nada de `latest`).
- Dependência ou API que pode ter mudado → consultar o Context7 antes de usar.
- Mudou comportamento visível → atualizar o manual/ajuda e o `SPEC.md`.

## Antes de abrir PR
Rodar os checks do projeto (lint, tipos, testes, build — ver `docs/quality.md`), reler o próprio diff procurando o que quebraria, e escrever no PR o que foi testado.

## Skills e comandos
Skills em `.claude/skills/` entram sozinhas pelo assunto (origem e escolhas em `.claude/skills/SOURCES.md` e `catalogo/README.md`). Se a pessoa não entendeu uma explicação, use `wait-what`; para ensinar um conceito, `teach`; para passar o trabalho a outra sessão, `handoff`. Atalhos: `/spec`, `/plan`, `/build`, `/test`, `/constraints`, `/revisar`, `/webperf`, `/a11y`, `/code-simplify`, `/ship`. Revisores em `.claude/agents/` para revisão independente de mudanças grandes.
