import { products } from "./products";
import { brandBySlug } from "./brands";
import { categoryBySlug } from "./categories";
import type { Product, CategorySlug, BrandSlug } from "./types";

export { products };

/** Endereço canônico de um produto. */
export const productUrl = (p: Pick<Product, "category" | "slug">) => `/produtos/${p.category}/${p.slug}`;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (c: CategorySlug) => products.filter((p) => p.category === c);
export const productsByBrand = (b: BrandSlug) => products.filter((p) => p.brand === b);

export const brandName = (p: Product) => brandBySlug[p.brand].name;
export const categoryName = (p: Product) => categoryBySlug[p.category].name;

/* ------------------------------------------------------------------
 * COMPATIBILIDADE
 * Somente compatibilidades publicadas pelos fabricantes (campo
 * `compatibleWith` dos refis/peças). Este mapa só liga cada purificador
 * do catálogo ao nome que o fabricante usa nessas listas.
 * ------------------------------------------------------------------ */
export const ALL_MODELS = "Purificadores Soft Everest";

const equipmentOfPurifier: Record<string, { brand: string; model: string }> = {
  "purificador-ibbl-fr600-speciale": { brand: "IBBL", model: "Speciale" },
  "purificador-ibbl-fr600-exclusive": { brand: "IBBL", model: "FR600 Exclusive" },
  "purificador-ibbl-due-compressor": { brand: "IBBL", model: "Due" },
  "purificador-ibbl-e-due": { brand: "IBBL", model: "E-due" },
  "purificador-ibbl-e-due-freedom": { brand: "IBBL", model: "E-due Freedom" },
  "purificador-ibbl-e-due-equilibrium": { brand: "IBBL", model: "E-due Equilibrium" },
  "purificador-ibbl-vivax-pro": { brand: "IBBL", model: "Viváx Pro" },
  "purificador-ibbl-vivax-touch": { brand: "IBBL", model: "Viváx Touch" },
  "purificador-ibbl-vivax-defense": { brand: "IBBL", model: "Viváx Defense" },
  "purificador-ibbl-vivax": { brand: "IBBL", model: "Viváx (água natural / Vivaquinho)" },
  "purificador-soft-everest-star": { brand: "Soft Everest", model: "Star" },
  "purificador-soft-everest-plus": { brand: "Soft Everest", model: "Plus" },
  "purificador-soft-everest-slim": { brand: "Soft Everest", model: "Slim" },
  "purificador-soft-everest-fit": { brand: "Soft Everest", model: "Fit" },
  "purificador-ozonizador-superzon-prime": { brand: "Superzon", model: "Prime" },
};

export const equipmentOf = (p: Product) => equipmentOfPurifier[p.slug];

/** Itens (refis, peças) compatíveis com um equipamento, conforme o fabricante. */
export function partsFor(brand: string, model: string): { product: Product; source: string }[] {
  const out: { product: Product; source: string }[] = [];
  for (const p of products) {
    for (const c of p.compatibleWith) {
      if (c.brand !== brand) continue;
      if (c.models.includes(model) || c.models.includes(ALL_MODELS)) {
        out.push({ product: p, source: c.source });
        break;
      }
    }
  }
  // Originais da própria marca primeiro, depois reposições.
  return out.sort((a, b) => order(a.product) - order(b.product));
}
const order = (p: Product) => (p.category === "filtros-e-refis" ? 0 : 1) + (p.featured ? 0 : 0.5);

/** Árvore marca → modelos para o localizador de filtros. */
export function equipmentTree() {
  const tree = new Map<string, Set<string>>();
  for (const p of products)
    for (const c of p.compatibleWith)
      for (const m of c.models) {
        if (m === ALL_MODELS) continue;
        if (!tree.has(c.brand)) tree.set(c.brand, new Set());
        tree.get(c.brand)!.add(m);
      }
  const brandOrder = ["IBBL", "Soft Everest", "Superzon", "Consul"];
  return [...tree.entries()]
    .sort((a, b) => brandOrder.indexOf(a[0]) - brandOrder.indexOf(b[0]))
    .map(([brand, models]) => ({ brand, models: [...models].sort((a, b) => a.localeCompare(b, "pt-BR")) }));
}

/** Purificador do catálogo que corresponde a um modelo das listas de compatibilidade. */
export function purifierFor(brand: string, model: string) {
  const slug = Object.entries(equipmentOfPurifier).find(([, e]) => e.brand === brand && e.model === model)?.[0];
  return slug ? getProduct(slug) : undefined;
}

/* ------------------------------------------------------------------
 * BUSCA — por nome, marca, modelo, referência e compatibilidade.
 * Ignora acentos e maiúsculas. Todas as palavras precisam aparecer.
 * ------------------------------------------------------------------ */
export const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();

type Indexed = { p: Product; name: string; strong: string; weak: string };
let index: Indexed[] | null = null;
function getIndex() {
  if (index) return index;
  index = products.map((p) => {
    const b = brandBySlug[p.brand];
    const strong = normalize([p.name, p.model, b.name, b.short, ...p.references, ...p.variants.map((v) => v.color)].join(" "));
    const weak = normalize(
      [p.subtitle, p.summary, categoryBySlug[p.category].name, ...p.highlights, ...p.compatibleWith.flatMap((c) => [c.brand, ...c.models])].join(" "),
    );
    return { p, name: normalize(p.name), strong, weak };
  });
  return index;
}

// Sinônimos comuns de quem procura (ex.: "filtro" ≈ "refil").
const synonyms: Record<string, string[]> = {
  filtro: ["refil", "filtrante", "filtro"],
  refil: ["refil", "filtrante", "filtro"],
  refis: ["refil", "filtrante", "filtro"],
  vivax: ["vivax"],
  soft: ["soft", "everest"],
  gelada: ["gelada", "compressor"],
};

export function searchProducts(query: string): Product[] {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (!tokens.length) return products;
  const scored: { p: Product; score: number }[] = [];
  for (const it of getIndex()) {
    let score = 0;
    let ok = true;
    for (const t of tokens) {
      const alts = synonyms[t] ?? [t];
      const inName = alts.some((a) => it.name.includes(a));
      const inStrong = alts.some((a) => it.strong.includes(a));
      const inWeak = alts.some((a) => it.weak.includes(a));
      if (!inStrong && !inWeak) {
        ok = false;
        break;
      }
      score += inName ? 6 : inStrong ? 4 : 1;
      if (alts.some((a) => new RegExp(`(^| )${a.replace(/[+]/g, "\\+")}( |$)`).test(it.strong))) score += 2;
    }
    if (ok) scored.push({ p: it.p, score: score + (it.p.featured ? 0.5 : 0) });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.p);
}

/** Produtos relacionados: compatíveis primeiro, depois mesma categoria/marca. */
export function relatedProducts(p: Product, limit = 4): Product[] {
  const picked = new Map<string, Product>();
  const eq = equipmentOf(p);
  if (eq) partsFor(eq.brand, eq.model).forEach(({ product }) => picked.set(product.slug, product));
  if (p.compatibleWith.length)
    for (const c of p.compatibleWith)
      for (const m of c.models) {
        const pu = purifierFor(c.brand, m);
        if (pu) picked.set(pu.slug, pu);
      }
  const rest = products
    .filter((x) => x.slug !== p.slug && !picked.has(x.slug))
    .map((x) => ({ x, s: (x.category === p.category ? 2 : 0) + (x.brand === p.brand ? 1 : 0) + (x.featured ? 0.5 : 0) }))
    .sort((a, b) => b.s - a.s)
    .map((r) => r.x);
  return [...picked.values()].filter((x) => x.slug !== p.slug).concat(rest).slice(0, limit);
}

/* ------------------------------------------------------------------ */
export const formatPrice = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const availabilityLabel: Record<Product["availability"], string> = {
  "em-estoque": "Pronta entrega",
  "sob-encomenda": "Sob encomenda",
  consultar: "Consultar disponibilidade",
};

/** Mensagem do WhatsApp com nome, marca e modelo do produto. */
export function productWhatsappMessage(p: Product, color?: string) {
  const ref = p.references.length ? ` · Ref.: ${p.references.join(" / ")}` : "";
  const cor = color ? ` · Cor: ${color}` : "";
  return `Olá! Encontrei o produto ${p.name} da marca ${brandName(p)} (modelo ${p.model}${cor}${ref}) no site da PH Filtros e gostaria de mais informações.`;
}

export const coolingLabel: Record<NonNullable<Product["cooling"]>, string> = {
  compressor: "Compressor",
  eletronica: "Eletrônica",
  "sem-refrigeracao": "Sem refrigeração",
};
