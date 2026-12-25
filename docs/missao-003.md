# Missão 003 — FiadoControl

Claude, prepare uma versão demonstrável da caderneta de fiado para pequenos comércios. O objetivo é permitir que o atendente responda, em poucos passos, quanto o cliente deve e como chegou a esse saldo. O valor de R$ 129,90 em pagamento único é uma hipótese interna do catálogo. A venda depende da aprovação de Maison.

## Primeiro, operação conjunta

1. Leia AGENTS.md, CLAUDE.md, ROADMAP.md, catalog/products.json e [operação conjunta](comercial/operacao-conjunta.md). Confira os PRs existentes antes de abrir outro. Registre a entrega do [AssistControl](https://github.com/bezerramaison7-debug/AssistControl/pull/1) com SHA, testes e pendências, conforme o protocolo. Preserve sua situação de avaliação.
2. No PR comercial, inclua em `docs/comercial/descoberta/003-fiado.md` um roteiro anônimo para mercearias, padarias e pequenos depósitos. Valide a hipótese de pagamentos parciais difíceis de conciliar. Pergunte primeiro “Na última vez que alguém pagou só uma parte da conta, como você registrou o que ainda faltava?”. Separe hipótese, relato confirmado, frequência, impacto e disposição para experimentar. Deixe campos sem evidência como pendentes.
3. Registre também se o OrçaFácil já cobre metragem decimal e itens de instalação e o que faltaria para receber largura e altura por ambiente. Sem desenvolver outro produto nesta missão. Flocos conduz as conversas. Não envie mensagens nem registre contatos ou dados identificáveis.

## Primeira entrega técnica

Trabalhe no repositório independente FiadoControl, branch `feat/caderneta`. Se não houver acesso, crie uma pasta local independente, versionada, e entregue o código em arquivo compactado. Não bloqueie o protótipo por falta de repositório. Use .NET 10, WPF, MVVM e SQLite em um computador Windows, sem serviços pagos. Se houver agentes disponíveis, divida regras e persistência, interface e verificação independente. Você integra e revisa.

Entregue primeiro um fluxo completo com demonstração fictícia em banco separado.

- Tela inicial clara com busca por nome ou código, saldo em aberto e últimas movimentações. Botões grandes “Anotar compra” e “Receber pagamento”. Permita concluir as duas operações pelo teclado. Diferencie homônimos pelo código.
- Cadastro mínimo com nome e código único. Telefone opcional. Compra com data, descrição e valor. Pagamento parcial ou integral com data e forma. Antes de gravar, mostre cliente, saldo anterior, valor e saldo resultante.
- Extrato cronológico com saldo após cada operação, exportação em PDF por cliente e período, saldo inicial e final. Permita revisar antes de imprimir ou copiar um resumo. Nenhum envio automático.
- Valores em centavos inteiros. Lançamentos atômicos, com chave de operação para evitar duplicação em clique duplo ou repetição após falha. Bloqueie valor zero, negativo, com mais de duas casas decimais ou pagamento superior ao saldo. Não permita saldo negativo, inclusive ao corrigir compras antigas ou retroativas. Ordene movimentos de mesma data de forma estável.
- Correções por estorno vinculado ao original, com motivo e data. Preserve o histórico, impeça segundo estorno e não apague clientes com movimentos. Mostre como corrigir um lançamento bloqueado.
- Backup local consistente e restauração com validação, confirmação e cópia de segurança anterior. Não sobrescreva a base real com dados de demonstração. Sem integração bancária, juros, cobrança automática, análise de crédito ou sincronização em nuvem.

## Aceite reproduzível

| Ação com cliente fictício | Saldo esperado |
|---|---:|
| Registrar compra de R$ 48,90 | R$ 48,90 |
| Registrar outra de R$ 21,10 | R$ 70,00 |
| Receber R$ 30,00 | R$ 40,00 |
| Repetir a mesma operação de pagamento com a mesma chave | R$ 40,00 |
| Tentar receber R$ 40,01 | Recusar e manter R$ 40,00 |
| Estornar o pagamento original | R$ 70,00 |
| Receber R$ 70,00 e reabrir o programa | R$ 0,00 |

Teste também dois clientes homônimos, duas compras legítimas de mesmo valor, concorrência, reversão de transação após erro, extrato por período, restauração corrompida e isolamento da demonstração. Use SQLite real nos testes de persistência.

## Entrega para avaliação

Forneça PR ou arquivo de código, SHA, instruções de execução, resultado dos testes com ambiente e evidência, capturas do fluxo, PDF fictício, manual curto e roteiro de validação para Windows 10/11. Disponibilize uma versão portátil para avaliação se o ambiente permitir. Identifique o que não foi testado. Priorize o protótipo antes de investir em instalador ou recursos adicionais. Não publique release comercial, altere preços ou marque como aprovado.
