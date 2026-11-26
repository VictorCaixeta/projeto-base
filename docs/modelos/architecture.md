# Código e arquitetura

> Copie para `docs/architecture.md` na etapa 5. Descreva o que **existe**, não o futuro.

## Stack
_(linguagem, framework, banco, hospedagem, versões, região — e por quê; detalhes da escolha em docs/decisions/0001-stack.md)_

## Mapa do código
```
(árvore curta das pastas reais, com a responsabilidade de cada uma)
```

## Fluxo do dado
_(caminho de uma leitura e de uma gravação, da tela ao banco; onde fica a validação e a permissão)_

Regras:
- Apresentação não acessa o banco direto.
- Regras de negócio (cálculos, datas) em módulo puro e testado.
- Permissões garantidas no servidor/banco, não só escondidas na tela.

## Dados e migrations
_(tabelas principais, como criar migration, quem aplica e quando)_

## Decisões
| Decisão | Por quê | Rever quando |
|---|---|---|

Atualize quando mudar pastas, dependências ou o fluxo.
