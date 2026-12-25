# Portal Maison DEV

[Prévia privada](https://maison-dev.bezerramaison7.chatgpt.site) com Landing Pages, Barber Studio, LocaControl (piloto), MenuFácil, VitrineZap e Site Express. O [OrçaFácil 1.0.2](https://maison-dev.bezerramaison7.chatgpt.site/#orcafacil) tem três telas, PDF de demonstração e formulário sem mensalidade. As imagens e o PDF vêm do commit ab62978 do OrçaFácil. A opção personalizada não tem preço fixo.

## Execução na raiz do repositório

- Execute `node portal/build.cjs` após editar catalog/products.json. Apenas os campos de exibição dos projetos approved-demo e existing entram em catalog.js. Cadastre imagem, descrição e endereço de cada novo modelo em dist/index.html e atualize o teste da lista.
- Execute `node --test portal/test.cjs` e `python3 -m http.server 8080 --directory portal/dist`. Acesse http://localhost:8080.
- Teste a escolha dos sete produtos e dos três planos, valores com e sem manutenção, projeto personalizado, revisão, edição e cópia. Valide Tab, Enter e Escape e confira a tela em 360 px.
- Publique somente portal/dist em hospedagem estática HTTPS. As capas foram adaptadas das imagens das três demonstrações da Maison DEV.

## Antes da divulgação

A prévia não coleta solicitações em servidor. Fechar o formulário descarta os campos. Copiar deixa o texto na área de transferência do dispositivo. As demonstrações têm permissões próprias e ficam privadas. Confira os acessos separadamente antes de divulgar.

Para receber contatos, configure phone na cópia de produção de app.js com o WhatsApp comercial autorizado (55, DDD e número), revise o rodapé, o escopo e os preços e valide o destino. Mantenha o número fora do repositório. Ele ficará visível na página ativa. A abertura do WhatsApp depende da revisão e de um clique. A pessoa ainda precisa enviar a mensagem. A página não confirma entrega, reserva ou pagamento.
