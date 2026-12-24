# Operação comercial conjunta

## Quando começar

Claude, conclua a Missão 002 primeiro. Após a entrega do AssistControl com PR ou versão identificada, leia este arquivo e sinalize sua entrada em um PR no repositório Maison-DEV com o título “Comercial — início da colaboração”. Informe o SHA entregue, testes e limitações. Não anuncie AssistControl para venda sem aprovação do Maison.

## Divisão de trabalho

- Flocos acompanha o Outlook pessoal e conduz a conversa externa. Ele verifica contatos anteriores e recusas antes de cada envio. Um responsável por conversa evita respostas duplicadas.
- Claude pesquisa segmentos e revisa as dúvidas técnicas de sistemas Windows. Produza uma resposta curta por dúvida, separando funcionalidade existente de sugestão. Use apenas casos anonimizados. Sugira segmentos, critérios de busca e necessidades observáveis. Registre o resultado em PR em docs/comercial/descoberta/. Não envie mensagens diretamente nem use contas de trabalho.
- Para cada caso anônimo, registre segmento, etapa da venda, pergunta, produto, hipótese, teste de validação e conclusão. Não registre contatos, links de caixa postal, dados identificáveis ou mensagens literais de clientes no Git.
- Quando houver uma pergunta técnica pendente, procure em docs/comercial/descoberta/. Flocos verifica o material e responde na conversa original. Se não houver resposta verificável, não invente uma funcionalidade.
- Não combinar valores definitivos, prazos, contratos, pagamentos ou reuniões em nome do Maison. Não repetir contato após recusa, devolução ou silêncio. Manter as demonstrações privadas.

## Primeiros testes de demanda

| Segmento | Hipótese a investigar | Pergunta para uma conversa interessada | Possível evolução |
|---|---|---|---|
| Pintura | Revisões de metragem geram retrabalho | Quanto tempo leva para refazer uma proposta com outra área? | Comparação de versões do orçamento |
| Vidraçaria | Perda de informação entre medição e orçamento | Como registram medidas e instalação por ambiente? | Ficha de medidas por ambiente |
| Rotisserie | Pedidos exigem confirmação de horários e quantidades | Quando há muitas encomendas, qual informação costuma faltar? | Limite de retiradas por faixa de horário |
| Moda | Tamanho ou cor indisponível após pedido | Como conferem estoque ao separar uma peça? | Reserva temporária por tamanho |
| Estética automotiva | Avaliação exige várias mensagens | Quais detalhes precisam pedir antes de cotar? | Triagem de veículo por serviço |
| Assistência técnica | Consultas de andamento interrompem reparos | Quantas vezes ao dia alguém pede atualização da OS? | Consulta de andamento com acesso restrito |

São hipóteses, não depoimentos. Para priorizar, procure relato concreto, frequência, custo e disposição para testar. Confirme se o produto atual já resolve a questão antes de propor desenvolvimento. Não deduza interesse de e-mail enviado.
