# Frigorífico GR — Loja Online

Site estático (HTML + CSS + JS, sem servidor e sem banco de dados). O cliente monta o carrinho e o pedido vai pronto para o WhatsApp da loja.

## Como editar
Tudo fica em **`config.js`**:
- `whatsapp`: número com DDI + DDD, só números (ex: `5511999999999`)
- `PRODUTOS`: nome, preço, categoria, `unidade` (`"kg"` ou `"un"`), foto e `destaque`
- `CATEGORIAS`, `pagamentos`, `taxaEntrega`, `cidade`

## Fotos
Coloque as fotos na pasta `img/` e preencha, por exemplo, `imagem: "img/picanha.jpg"`.
Produto sem foto mostra um ícone.

## Publicar (grátis)
Arraste a pasta para o **Netlify Drop** (app.netlify.com/drop), ou use Vercel / GitHub Pages.

## Peso
Produtos em `kg` têm atalhos (250 g, 500 g, 1 kg, 1,5 kg, 2 kg) e um campo para digitar os gramas.

## Créditos das fotos de exemplo
As fotos em `img/` vêm do Wikimedia Commons, com licenças livres. O autor e a licença de cada uma
estão no campo `credito` do `config.js` e aparecem no rodapé. Ao trocar por fotos próprias, apague o `credito`.
