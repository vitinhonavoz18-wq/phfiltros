# Pendências antes da publicação — PH Filtros

Todos os dados comerciais ficam em **`src/config/site.ts`** e **`src/config/content.ts`**.

## Bloqueantes (sem isso, não publicar)
- [ ] **Número oficial do WhatsApp** → `site.whatsapp` (ex.: `5571999998888`). Enquanto estiver vazio, os botões mostram o aviso "WhatsApp em configuração".
- [x] Domínio: https://phfiltros.conectfly.com.br (publicado). Se migrar para domínio próprio, alterar `site.url` e `wrangler.jsonc`.
- [ ] Cadastrar os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` no GitHub para o deploy automático (ver DEPLOY.md).
- [ ] **Validar os serviços** (`content.ts`, lista `services`, campo `confirmed`): instalação, troca de refis, manutenção, reparo, substituição de componentes e orientação preventiva. Remover o que a PH Filtros não oferece.
- [ ] **Validar o catálogo** (`src/data/products.ts`): manter apenas produtos que a PH Filtros realmente vende/consegue entregar.
- [ ] **Validar opções do assistente de orçamento** (`src/components/sections/QuoteWizard.tsx`, listas `places` e `needs`).

## Importantes
- [ ] Endereço oficial → `site.address` (libera o Google Maps e o endereço nos dados estruturados).
- [ ] Instagram → `site.instagram.handle`
- [ ] Telefone, e-mail e horário de atendimento.
- [ ] Razão social e CNPJ (Política de Privacidade e rodapé).
- [ ] Link das avaliações do Google → `site.googleReviewsUrl`
- [ ] Depoimentos reais e autorizados → `testimonials` (a seção de prova social só aparece quando houver conteúdo).
- [ ] Link oficial da Conectfly → `site.credits.url`
- [ ] IDs de GTM / GA4 / Meta Pixel (`.env.example`). O banner de cookies aparece automaticamente quando houver algum ID.
- [ ] Revisão jurídica da Política de Privacidade.

## Catálogo de produtos (`src/data/products.ts`)
Os 46 produtos foram cadastrados com nome, modelo, referência (SKU), fotos, descrição, ficha técnica e compatibilidade **conforme os sites oficiais** (IBBL, Soft Everest e Superzon, coleta em dez/2026). Cada produto guarda o link da fonte em `source`.
- [ ] **Preços** → campo `price` (ex.: `1299.9`). Enquanto for `null`, o site mostra "Consultar preço" e o botão de orçamento. Quando houver preço, ele aparece no card, na página e nos dados estruturados do Google.
- [ ] **Disponibilidade** → `availability`: `"em-estoque"`, `"sob-encomenda"` ou `"consultar"` (padrão).
- [ ] **Destaques** → `featured` (vitrine da home) e `bestSeller` (selo "Destaque" e seção "Recomendados").
- [ ] **Compatibilidades não confirmadas pelo fabricante** (deixadas em branco de propósito): Soft Everest Baby e Foz, IBBL Due Electronic, Novo E-Due, E-Due Touch e o Refil Alcalino Superzon. Preencher `compatibleWith` só com informação oficial.
- [ ] **Relação comercial com as marcas**: o site NÃO afirma "revenda autorizada". Se a PH Filtros for revenda/assistência autorizada, informar para incluir o selo.
- [ ] Para incluir um produto: copiar um bloco existente, trocar `slug`, dados e fotos (em `public/produtos/`, formato WebP quadrado).

## Fotografias (substituem as ilustrações)
Colocar em `public/images/` e preencher o campo `image` de cada solução em `content.ts`.
Recomendado: fotos reais dos produtos, da equipe trabalhando, da loja/fachada e fotos antigas da empresa (para a página "A empresa").
