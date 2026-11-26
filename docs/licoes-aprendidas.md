# Armadilhas comuns e como evitar

Princípios gerais de projeto. Cada projeto novo começa do zero; esta lista só lembra o que costuma dar retrabalho. Acrescente aqui (de forma genérica) o que cada projeto ensinar.

| Armadilha | Por que custa caro | Como a partida evita |
|---|---|---|
| Uma regra de negócio só aparece depois de a tela estar pronta | Telas, cálculos e documentação refeitos | Entrevista: para cada número/estado na tela, "de onde vem? quem digita? quem calcula?" |
| O ciclo de vida de um item ganha etapas no meio do caminho | Fluxos refeitos em várias telas | Especificar o ciclo de vida completo de cada item, com exemplos |
| Filtros e seleções se perdem ao navegar | Muitos ajustes pequenos seguidos | Critério de aceite para o que a navegação **lembra** |
| Formulário mantém valor de outro contexto e grava errado | Dado real corrompido | Teste de troca de contexto com formulário aberto |
| Referência visual decidida depois das telas | Redesenho completo | Decidir estilo e sistema de design na entrevista |
| Importação de dados existentes sem mapeamento completo | Várias recargas e conferências | Pegar a fonte real na entrevista, mapear tudo antes de codar, relatório de conferência |
| Servidor e banco em regiões diferentes | Lentidão e mudança de infraestrutura depois | Escolher região junto com a stack, perto dos usuários |
| Limites de plano gratuito descobertos em produção | Serviço fora do ar | Registrar limites na decisão de stack |
| Ferramentas de deploy em `latest` | Deploy quebra sem aviso | Versões travadas; conferir o deploy após cada merge |
| Arquivos crescendo sem limite | Manutenção difícil | Limite de tamanho no `CONSTRAINTS.md` desde o início |
| Performance, acessibilidade e segurança só no fim | Lista acumulada de correções | Medir e revisar a cada fase do plano |

## Padrões que costumam funcionar
- Ambientes de teste e produção separados; produção só depois da validação.
- Permissões garantidas no servidor/banco, com testes automáticos de "quem vê o quê".
- A pessoa valida pelo resultado; o agente diz o que testar e o que não conseguiu testar.
- Mensagens de erro claras para quem usa; detalhe técnico só no log.
