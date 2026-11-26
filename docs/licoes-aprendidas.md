# Lições aprendidas

O que deu retrabalho em projetos anteriores e como a partida evita. Acrescente a cada projeto.

## App de finanças do casal (2026)

| O que aconteceu | Por que custou caro | Como evitar |
|---|---|---|
| A regra da fatura do cartão (automática × digitada como na planilha) só ficou clara depois de pronta | Telas, cálculos e manual refeitos | Na entrevista, para cada número que aparece na tela: "de onde ele vem? você digita ou o app calcula?" |
| "Marcar como pago" ganhou depois a escolha de *como* pagou (PIX × cartão) | Fluxo refeito em várias telas | Mapear o ciclo de vida de cada item (previsto → pago → em qual conta) com exemplos |
| Visão "Eu / parceiro / Casal" e mês escolhido se perdiam ao trocar de tela | Vários ajustes seguidos de navegação | Especificar o que a navegação **lembra** (filtro, período, pessoa) como critério de aceite |
| Campo de valor mantinha o texto do mês anterior e apagou limites | Bug de dado real | Teste de "trocar de mês com o formulário aberto"; formulários ligados ao período |
| Visual "cara de Apple" decidido depois de todas as telas | Redesenho completo | Decidir referência visual e sistema de design na partida |
| Importação da planilha precisou de 5 recargas (categorias novas, contas, linhas especiais) | Horas de conferência | Pedir a planilha na entrevista, mapear **todas** as linhas antes de codar, e um relatório de totais por mês para a pessoa conferir |
| Servidor nos EUA com banco em São Paulo deixava tudo lento | Mudança de região depois | Hospedagem e banco na mesma região, perto dos usuários, desde o primeiro deploy |
| Banco gratuito pausou por inatividade e o app "caiu" | Susto e tempo perdido | Documentar limites do plano gratuito; decidir keep-alive ou plano pago antes de produção |
| CLI de deploy em `latest` mudou de versão e as migrations pararam de chegar ao banco, sem ninguém perceber | Regras de segurança "aplicadas" que não estavam no banco | Versões travadas no CI e checar o job de deploy depois de cada merge |
| Arquivo de ações chegou a 950 linhas | Manutenção difícil | Limite de tamanho por arquivo no `CONSTRAINTS.md` desde o início; dividir por assunto |
| Performance só foi medida quando ficou lenta | Correções às pressas | Orçamento de performance no CI desde a primeira tela |
| Acessibilidade e segurança auditadas só no fim | Lista de correções acumulada | `/a11y` e revisão de segurança a cada fase do plano, não só antes de produção |

## Padrões que funcionaram (manter)
- Ambientes de teste e produção separados, produção intocada até a validação.
- Regras de acesso no banco (RLS) com testes automáticos de "quem vê o quê".
- Pessoa valida pelo app de teste; o agente diz o que testar e o que não conseguiu testar.
- Mensagens de erro em português claro; detalhe técnico só no log.
- Moldura da tela instantânea e dados chegando em seguida (Cache Components na receita web).
