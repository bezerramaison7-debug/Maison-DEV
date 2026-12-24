> Versão histórica. Use [MenuFacil](https://github.com/bezerramaison7-debug/MenuFacil) para a versão atual e novas alterações.

# MenuFácil — Maison Dev
**MVP 0.1.0** | Cardápio digital estático e personalizável.

Demonstração fictícia Brasa & Pão. Sem backend, banco de dados remoto ou APIs pagas. Nenhum pedido real é enviado no modo demo. A sacola (somente produtos e quantidades) é salva no navegador. Nome, endereço e observações são mantidos temporariamente no formulário e na mensagem revisada, não persistidos pela aplicação. O visitante decide se abre o WhatsApp e envia a mensagem. Não há pagamento online, estoque sincronizado ou painel de administração.

## Executar
Abra a pasta `public/` em um servidor web estático. Exemplo:
```sh
python -m http.server 8000 --directory public
```
Acesse http://localhost:8000. Não há build ou instalação para a aplicação.

## Personalizar
1. Edite `public/config.js`: nome, cores, produtos, categorias, preços em centavos, disponibilidade, taxa de entrega, meios de pagamento, links/imagens e WhatsApp (DDI+DDD+número, só dígitos).
2. Substitua as fotos fictícias por imagens próprias ou autorizadas (campo `image` dos produtos e `heroImage`). Exemplos: `images/produto.jpg` ou imagem HTTPS. Ajuste descrições, preços, entrega/retirada e disponibilidade.
3. Configure `publicUrl` com o URL HTTPS definitivo (pode ficar vazio para usar URL atual).
4. Somente quando os dados estiverem validados, definir `demo: false` e número WhatsApp válido. Teste o número com autorização e sem enviar mensagem sem intenção.
5. Publique **somente** o conteúdo de `public/` em provedor estático adequado. Não publique documentos internos.
6. Teste em celular, inclusive leitura do QR Code em outro dispositivo e fluxo de WhatsApp. Com endereço local, QR não serve para clientes externos.

## Hospedagem
Sugestão: Cloudflare Pages ou Netlify Free, após validar condições comerciais/limites. Para Netlify: publicar diretório `public`, sem comando de build. Para Cloudflare Pages: projeto estático, diretório de saída `public`. Domínio próprio opcional e pago pelo cliente. Não habilitar gasto automático.

## Testes
```sh
npm install
npx playwright install chromium
npm test
```
O teste Playwright inclui carregamento, categorias, busca, carrinho, persistência, checkout, modo demo, QR, viewport móvel e link de WhatsApp simulado (não envia mensagem). Execução requer Chromium disponível.
Validação manual no navegador da demonstração: categorias, busca, somas R$ 44,80 e R$ 73,70, persistência após recarregar, revisão de endereço e observações, ausência de link real em demo, QR renderizado, limpeza da sacola. Layout desktop inspecionado. Teste automatizado não executado porque o Chromium local desse ambiente não está instalado; teste móvel e envio real pendentes.

## Oferta inicial
R$ 149,90 personalização de até 20 produtos, conforme proposta aprovada. Manutenção opcional R$ 39/mês, escopo limitado. Sem promessa de disponibilidade permanente. Não inclui painel para atualizar preços; a equipe altera `config.js` e republica. Sem integração fiscal/delivery.

Fotos da demonstração geradas por IA, ilustrativas. QRCode JavaScript vendorizado; ver licenças distribuídas com o site. Não use dados reais em demos.
