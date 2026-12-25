# Landing pages da Maison DEV

Comparação de três páginas de campanha. As imagens de demonstração são da própria Maison DEV, reaproveitadas dos projetos Site Express e VitrineZap. As empresas, preços de serviços dos exemplos e agendas são fictícios.

| Plano | Criação à vista | Escopo | Exemplo |
| --- | ---: | --- | --- |
| Básica | R$ 59,90 | Modelo pronto, até 3 seções, WhatsApp e 1 rodada de ajustes | Estúdio de unhas Alva |
| Intermediária | R$ 119,90 | Até 5 seções, formulário e 2 rodadas de ajustes | Consultoria de estilo Sola |
| Profissional | R$ 219,90 | Até 8 seções, formulário, simulador, SEO, prévia social e 3 rodadas de ajustes | Estética automotiva Axis |

Na Básica, o cliente fornece textos, uma foto autorizada, horários e número de WhatsApp. Adaptamos cores e conteúdo. A revisão inclui ajustes em textos, foto e cores. Um layout novo é orçado à parte.

O visitante seleciona o plano, informa o ramo e o objetivo da página, revisa a solicitação, copia o texto e abre o perfil @maisondev.br para colar e enviar manualmente no Direct. Nenhum dado é persistido, transmitido ou enviado automaticamente pela aplicação. O texto copiado fica na área de transferência do dispositivo. Os exemplos simulam o contato e não reservam horários.

## Executar

A partir desta pasta, rode `python3 -m http.server 8080 --directory public` e abra http://localhost:8080. Publique apenas o conteúdo de `public/` em hospedagem estática com HTTPS. Não são necessários banco de dados, dependências npm ou compilação. No Node 22 ou superior, rode `node --test` nesta pasta.

- `index.html` tem a comparação e o formulário de proposta. Os fragmentos `#basica`, `#intermediaria` e `#profissional` levam aos cartões de cada plano.
- `basica.html`, `intermediaria.html` e `profissional.html` abrem demonstrações individuais.
- `logic.js` concentra regras comerciais e cálculos em centavos. Sincronize valores com a cópia estática dos cartões e a documentação ao mudar preços.
- `app.js` controla formulários e simulações. Os estilos ficam em `base.css` e `demo.css`.

## Homologação

1. Verifique a comparação em celular e computador e navegue pelo teclado. Confira o retorno aos planos e o fechamento de diálogos com Escape.
2. Troque o plano no formulário e confirme o preço, o limite de seções e as rodadas. Recuse textos em branco. Revise, edite, copie e abra o perfil correto.
3. Na demonstração básica, simule a conversa. Na intermediária, altere o período e o objetivo da consultoria. Confira a revisão sem envio.
4. Na profissional, selecione SUV, polimento e higienização interna. A estimativa deve ser R$ 560,00. Desmarque a higienização e confirme R$ 410,00.
5. Para uma implantação real, adapte o escopo, textos, imagens autorizadas, canal de contato e valores aprovados. As demonstrações usam noindex para evitar divulgar empresas fictícias em buscas. Ao publicar a cópia de um cliente, configure seu domínio no canonical e no Open Graph, confira a prévia social, remova noindex e substitua as ações simuladas. A exibição de metadados externos depende do acesso público à página e aos arquivos. Sem promessa de posicionamento em buscas.

A criação é paga uma única vez. A manutenção opcional de R$ 39/mês cobre até duas alterações simples. Domínio próprio e serviços externos dependem de aprovação e são pagos pelo cliente. Não há contratação de infraestrutura por este código.

## Galeria de modelos

Abra galeria.html para filtrar os 15 exemplos da Básica por área. Cada endereço usa um identificador estável, como galeria.html?modelo=padaria. Um identificador desconhecido volta à galeria. Os preços das vitrines são fictícios. As imagens de fotos/ são ilustrações geradas por IA.

Para uma demonstração rápida, abra Testar minha marca, escolha nome, cor e foto horizontal de até 5 MB. A simulação é local e os ajustes se perdem ao sair. Pedir proposta abre o formulário da Maison com o segmento e a referência original, sem anexos. O envio pelo Direct é manual.

Para reaproveitar o modelo em produção, altere os dados em modelos.js e troque a imagem WebP correspondente ao identificador. Revise conteúdo, preços, horários e destino de contato com o cliente. Separe a página contratada dos controles de demonstração, mantendo a personalização fora da URL. Verifique a versão móvel e o atendimento real antes de divulgar.
