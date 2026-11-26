# Ambiente: contas, conectores e segurança

Feito uma vez por projeto, na etapa 7 da partida. A pessoa cria contas e cola chaves; o agente guia e confere.

## 1. GitHub
- Repositório privado criado a partir deste modelo. Branches `main` (produção) e `develop` (teste).
- **Settings → Branches:** em `main` e `develop`, exigir PR e o check do CI verde antes do merge.
- **Settings → Environments:** criar `dev` e `prod`, cada um com os segredos do serviço de cada ambiente. Em `prod`, marcar *Required reviewers*.
- O agente trabalha em `feat/*` e abre PR para `develop`. Merge em `main` só a pedido.

## 2. Conectores do Claude (claude.ai → Settings → Connectors)
Conecte só o que o projeto usa. Recomendados:

| Conector | Para quê |
|---|---|
| GitHub | PRs, CI, revisão — obrigatório |
| Banco de dados | Rodar SQL no banco de **teste**, ver avisos de segurança, logs |
| Hospedagem | Ver deploys, logs de erro, domínios |
| Armazenamento de arquivos / planilhas | Quando os dados de origem estão lá |

Regra combinada no `CLAUDE.md`: SQL no banco de teste liberado; produção só com confirmação.

## 3. Ambiente de nuvem do Claude Code (claude.ai/code)
- **Rede:** liberar só os hosts necessários (o agente pede quando precisar e você aprova).
- **Context7:** já configurado em `.mcp.json`. Crie uma chave grátis em context7.com/dashboard e salve pelo formulário seguro do ambiente quando o agente pedir (a cota anônima acaba rápido).
- **Script de configuração:** se instalar dependências demorar, peça ao agente para salvar um *setup script* do ambiente.

## 4. Serviços por ambiente
Teste e produção **separados** (banco, hospedagem, chaves). Mesma região para servidor e banco, perto dos usuários. Anote limites do plano gratuito (pausa por inatividade, cotas).

## 5. CI mínimo
Em todo PR: lint, tipos, testes, build e orçamento de performance. No merge: migrations/deploy no ambiente correspondente, com **versões travadas** das ferramentas. Monte-o a partir do `CONSTRAINTS.md` (skill `ci-cd-and-automation`).

## 6. Nunca
- Colar senha, token ou chave no chat.
- Usar a chave mestra do banco (service role) no app.
- Commitar `.env` com valores reais.
