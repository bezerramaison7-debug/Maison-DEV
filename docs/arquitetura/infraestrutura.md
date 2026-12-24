# Arquitetura de custo mínimo

## Sites
HTML/CSS/JavaScript estáticos, configuração por estabelecimento, sem API nem banco de dados. Netlify Free permite uso comercial, sujeito a franquia e suspensão por consumo. Cloudflare Pages oferece arquivos estáticos gratuitos; validar termos, limites e disponibilidade antes de cada publicação. Não usar Vercel Hobby ou GitHub Pages para operação comercial em desacordo com termos. Nunca habilitar cobrança automática sem autorização.

- Repositórios privados; conteúdo frontend é acessível no navegador mesmo se o Git for privado.
- Publicar apenas diretório de assets público, nunca documentos internos.
- Subdomínio do provedor para protótipo; domínio próprio opcional, pago pelo cliente; domínio da Maison Dev após decisão do proprietário.
- Não coletar pagamentos no site inicial, não processar cartão, não armazenar dados de pedido no servidor.

## Sistemas
Local-first, SQLite quando aplicável, backup e restauração testados, sem nuvem no MVP. Informar limitações de acesso simultâneo.

## Referências (consultadas em dezembro/2026)
- https://developers.cloudflare.com/pages/functions/pricing/
- https://www.netlify.com/platform/
- https://www.netlify.com/pricing/
- https://vercel.com/legal/terms
- https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
- https://registro.br/dominio/
