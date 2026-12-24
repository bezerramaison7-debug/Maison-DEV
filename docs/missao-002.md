# Missão 002 — AssistControl

Claude, desenvolva a primeira versão de um controle de ordens de serviço para pequenas assistências de informática e celulares. O atendente deve encontrar rapidamente a situação do equipamento e o que falta fazer. Referência interna de preço único de R$ 299,90, sujeita à aprovação comercial.

## Primeira entrega

Trabalhe em projeto independente AssistControl, em branch feat/ordens-de-servico. Se o repositório não estiver disponível, prepare uma pasta local independente e informe o que falta para sincronizar. Preserve os demais produtos. Use .NET 10, WPF, MVVM e SQLite local, sem serviço pago. Comece pelo fluxo completo de uma ordem antes de ampliar o sistema.

1. Entrada rápida com número único, data, cliente, telefone, equipamento, marca, modelo, número de série opcional, acessórios, estado físico e defeito relatado. Não colete senhas, PINs ou dados de desbloqueio.
2. Diagnóstico com peças, mão de obra, quantidades, total em centavos e previsão. Registre aprovação ou recusa com data e responsável. Mudança de valor exige nova aprovação. Preserve o orçamento original.
3. Painel com pesquisa por OS, nome, telefone ou equipamento. Mostre atrasadas e prontas para retirada. Guarde o histórico de mudanças. Permita entrada, diagnóstico, espera de autorização, reparo, pronto e entrega. Em caso de recusa, permita devolução sem reparo. Separe entrega e pagamento.
4. Gere comprovante de entrada e documento de retirada em PDF com identificação da empresa e espaço para assinatura. Registre valor recebido e saldo. Evite duplicação ao clicar duas vezes.
5. Prepare uma mensagem de WhatsApp com o andamento da OS. Abra somente após revisão. A abertura não confirma envio nem autorização do cliente. Use confirmação manual. No modo demonstração, simule sem comunicar com terceiros.
6. Crie backup e restauração com validação e cópia de segurança anterior. Isole a demonstração com dados fictícios. A operação principal deve funcionar offline em um computador.

Deixe estoque completo, emissão fiscal, nuvem, vários computadores e ativação de licença para outra etapa. Reaproveite componentes próprios do OrçaFácil quando adequado, conferindo licenças e sem criar dependência do banco anterior.

## Aceite e entrega

- Teste com SQLite real a numeração após reinício, cálculos, recusa, nova aprovação, transições inválidas, pagamento duplicado, histórico, backup inválido e isolamento da demonstração. Confira PDFs, teclado, escala de tela e falha ao abrir o WhatsApp.
- Entregue instalador, versão portátil, README, manual, RELEASE.md, capturas sem dados reais, PDF de exemplo e roteiro de homologação Windows. Diferencie testes locais de validações no CI. Registre falhas e pendências.
- Demonstração de 3 minutos: receba um notebook sem vídeo com carregador, emita o comprovante, simule autorização de um reparo de R$ 180, marque como pronto, localize a OS pelo nome e registre retirada e pagamento. Mostre também uma recusa.
- Abra PR para revisão quando o repositório estiver disponível. Informe branch, commit, testes, instalação e limitações. Não publique instalador nem faça contato comercial.
