# Felipe Macedo — Link in Bio

Página de links profissional em **HTML, CSS e JavaScript puro**.

## Estrutura

```
├── index.html          # Página principal + SEO
├── css/styles.css      # Estilos e animações
├── js/main.js          # Scripts leves
├── images/             # Fotos e thumbnails
├── robots.txt
├── sitemap.xml
└── manifest.webmanifest
```

## Visualizar localmente

Abra `index.html` no navegador ou use um servidor local:

```bash
npx serve .
```

Acesse [http://localhost:3000](http://localhost:3000).

## Deploy

Faça upload de todos os arquivos para qualquer hospedagem estática:

- Cloudflare Pages
- Netlify
- GitHub Pages
- Hostinger / cPanel

Não requer Node.js nem build.

## SEO incluído

- Meta tags (title, description, keywords)
- Open Graph e Twitter Cards
- JSON-LD (Person + WebSite + WebPage)
- `robots.txt` e `sitemap.xml`
- `manifest.webmanifest`
- Lazy loading de imagens
- `prefers-reduced-motion` respeitado

## Personalização

Antes do deploy, atualize a URL `https://felipemacedo.com.br` em:

- `index.html` (canonical, Open Graph, JSON-LD)
- `robots.txt`
- `sitemap.xml`
- `js/main.js` (variável `SITE_URL`)

Para editar textos e links, altere diretamente o `index.html`.
