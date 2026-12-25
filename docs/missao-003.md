# Missão 003 — EncomendaFácil

Claude Code, execute esta missão de desenvolvimento para a Maison DEV. Esta orientação substitui a proposta do FiadoControl. Trabalhe até entregar o protótipo testável e relate bloqueios reais. A hipótese comercial é que quem recebe encomendas por mensagem dedica tempo demais a conferir produção, retirada e pagamento. A disposição para pagar ainda precisa ser validada.

## Início e limites

- Confira AGENTS.md, CLAUDE.md e o histórico antes de começar. Registre no GitHub o início, a divisão escolhida e o primeiro marco. Não anuncie participação de agentes sem execução. Flocos centraliza o atendimento e a revisão. Não envie mensagens a clientes.
- Prefira o repositório EncomendaFacil se já disponível e autorizado. Caso contrário use exclusivamente a pasta independente EncomendaFacil/ em Maison-DEV, sem modificar o portal, os demais produtos ou o catálogo. Use feat/encomendafacil ou a branch permitida pela sessão. Preserve alterações existentes. Não dependa da criação de outro repositório para começar.
- Objetivo de custo adicional zero. Sem APIs pagas, cobranças, serviços externos, anúncios ou publicação pública. Trabalhe com dados fictícios. Sem credenciais, telefones reais ou informações de clientes no código, testes, capturas e logs.
- O registro da entrega do AssistControl e a descoberta anônima descrita em docs/comercial/operacao-conjunta.md continuam separados desta entrega. Não repita registros existentes.

## Experiência a demonstrar

Em uma confeitaria, padaria ou rotisseria, a pessoa no balcão deve conseguir responder a três perguntas em uma tela. O que falta produzir amanhã? Quando cada encomenda sai? Quanto falta receber?

Crie uma aplicação web responsiva em português do Brasil. Priorize celular a partir de 360 px e computador. Sugestão técnica: TypeScript, Vite, IndexedDB e cache offline de arquivos estáticos após a primeira abertura. Sem servidor de dados. Deixe explícito que os registros ficam neste navegador e aparelho, sem sincronização. Inclua instruções de instalação local e recuperação. Uma implantação futura para vários dispositivos exige decisão separada.

## Coordenação

Primeiro defina os contratos de dados e faça um fluxo vertical de ponta a ponta. Se o ambiente suportar subagentes sem custo adicional e houver tarefas independentes, distribua a execução. Caso contrário, faça as etapas sequencialmente. Evite edições simultâneas no mesmo arquivo.

| Responsável | Escopo | Evidência |
|---|---|---|
| Claude principal | Arquitetura, contratos, integração, revisão e PR | Plano breve, commits e execução reproduzível |
| Agente de domínio e persistência | Pedidos, valores, datas, produção, armazenamento e backup | Testes unitários e de integração |
| Agente de interface | Agenda, cadastro, resumo, acessibilidade e impressão | Fluxo em celular e desktop |
| Agente de qualidade | Cenários independentes, falhas e regressões | Relatório de resultados e lacunas |

## Marcos obrigatórios

1. **Agenda e pedido.** Hoje, Amanhã e data livre, busca, horários ordenados. Cadastro rápido com nome, contato opcional, retirada ou entrega, data e hora, itens, variante, quantidade, unidade, preço e observações. Separar agendamento de saída da data de produção, por padrão iguais. Permitir edição e reagendamento. Alertar sobre possível duplicidade e conflito de capacidade, sem impedir dois pedidos válidos no mesmo horário.
2. **Produção.** Organizar por data de preparo. Somar por produto, variante e unidade. Nunca misturar kg, unidades ou sabores. Mostrar total previsto e saldo a produzir por item. Estados confirmado, em produção, pronto, entregue e cancelado. Prontos e entregues saem da fila pendente. Cancelar preserva o histórico e remove a encomenda das previsões. Exibir atrasos por texto além da cor. Permitir imprimir a lista de cozinha sem telefone, endereço ou valores.
3. **Recebimentos.** Valores em centavos inteiros e peso em gramas, arredondando cada linha ao centavo mais próximo. Manter preços históricos. Registrar sinal e pagamentos parciais com histórico, sem processar pagamentos. Estorno vinculado com motivo. Bloquear duplicação por clique duplo, recebimento excessivo, valor inválido e segundo estorno. Cancelamento com sinal gera pendência de devolução, nunca estorno fictício. Separar caixa por data de pagamento e saldo por data de saída. Não confundir sinal com venda adicional.
4. **Revisão e segurança.** Resumo copiável com itens, prazo combinado, total, recebido e saldo. WhatsApp apenas por ação manual, com revisão e simulação em demonstração. Não confirmar envio automaticamente. Dados fictícios em base isolada e reiniciável. Backup JSON versionado, restauração validada com confirmação e proteção da base anterior. Exibir erros de gravação e impedir perda silenciosa. Sem acesso externo a dados de pedidos.

## Teste de aceitação

Use quatro pedidos fictícios com preparo e retirada amanhã. Os dois pedidos de coxinha são do mesmo produto e variante.

| Horário | Itens | Total | Recebido |
|---|---|---:|---:|
| 09h | 100 coxinhas | R$ 90 | R$ 90 |
| 10h30 | 3 kg de bolo de chocolate | R$ 180 | R$ 60 |
| 14h | 50 brigadeiros | R$ 75 | R$ 0 |
| 16h | 200 coxinhas | R$ 180 | R$ 90 |

- Resultado inicial de 300 coxinhas, 50 brigadeiros e 3 kg de bolo. Total R$ 525, recebido R$ 240, saldo R$ 285.
- Marcar o primeiro pedido como pronto deixa 200 coxinhas pendentes. O valor financeiro permanece igual.
- Em cenário independente, cancelar o último pedido deixa R$ 345 ativos, R$ 150 recebidos nos ativos, R$ 195 a receber e R$ 90 a devolver. O caixa não muda até registrar a devolução real.
- Mover só a retirada do bolo para depois de amanhã deve preservar sua data de produção. Testar virada de dia com horário local brasileiro, vírgula decimal, peso fracionado, edição após sinal, recarga offline, restauração inválida, teclado e telas estreitas.

## Entrega

Abra um PR de implementação e vincule a tarefa. Informe repositório, branch, SHA, instruções de execução, testes realmente executados, capturas em celular e computador, limitações e roteiro de demonstração de até três minutos. Disponibilize versão de avaliação privada ou pacote local. Aponte o que não conseguiu testar. Não faça merge da implementação nem libere vendas. Deixe estoque, precificação de receitas, integrações bancárias e multiusuário para validação posterior.
