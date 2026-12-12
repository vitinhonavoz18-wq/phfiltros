# PH Filtros — Website

Site institucional e comercial da PH Filtros (Next.js 15 + React 19 + TypeScript + Tailwind CSS 4).

## Comandos
```bash
npm install
npm run dev     # desenvolvimento em http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Onde editar
| O quê | Arquivo |
|---|---|
| WhatsApp, Instagram, endereço, telefone, domínio | `src/config/site.ts` |
| Serviços, FAQ, depoimentos, textos do hero (`activeHeroVariant`) | `src/config/content.ts` |
| Vitrine animada do hero (produtos e tempo de troca `INTERVAL_MS`) | `src/components/visuals/HeroShowcase.tsx` + fotos recortadas em `public/produtos/recorte/` |
| Produtos (preço, disponibilidade, destaques, fotos) | `src/data/products.ts` |
| Marcas e categorias | `src/data/brands.ts` · `src/data/categories.ts` |
| Compatibilidade purificador → refil (localizador) | `src/data/catalog.ts` (`equipmentOfPurifier`) + `compatibleWith` de cada produto |
| IDs de rastreamento (GTM, GA4, Meta) | variáveis de ambiente (`.env.example`) |

Veja **PENDENCIAS.md** antes de publicar.

## Recursos
- Catálogo com 46 produtos IBBL, Soft Everest e Superzon (dados e fotos dos sites oficiais), 5 categorias e página individual por produto.
- Busca instantânea (Ctrl/Cmd+K) por nome, marca, modelo ou referência; filtros por categoria, fabricante, aplicação, tipo de água, refrigeração e compatibilidade; ordenação por relevância, preço e nome.
- Localizador "Encontre o filtro ideal" (marca → modelo → refis com compatibilidade confirmada pelo fabricante).
- Mensagem de WhatsApp automática com nome, marca, modelo, cor e referência do produto.
- Páginas: /produtos, /produtos/[categoria], /produtos/[categoria]/[produto], /marcas, /marcas/[marca], /servicos, /contato, /encontre-seu-filtro.
- Hero com superfície de água interativa (canvas leve, pausa fora da tela).
- Experiência de filtragem guiada pela rolagem.
- Assistente de orçamento em 3 etapas que gera a mensagem para o WhatsApp.
- Parâmetros UTM/gclid/fbclid preservados e anexados à mensagem.
- Eventos: `whatsapp_click`, `quote_start`, `quote_complete`, `product_view`, `service_view`, `contact_click`, `phone_click`, `instagram_click` (via dataLayer).
- Consent Mode v2 + banner LGPD; Meta Pixel só carrega após consentimento.
- SEO local: metadados, sitemap, robots, Open Graph, JSON-LD (LocalBusiness, FAQPage, Service, Product, ItemList, Breadcrumb).
- Respeita `prefers-reduced-motion`.

## Deploy
Publicado em https://phfiltros.conectfly.com.br (Cloudflare Workers). Veja **DEPLOY.md**.
