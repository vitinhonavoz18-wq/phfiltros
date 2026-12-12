import { site, instagramUrl } from "@/config/site";
import { faqs } from "@/config/content";

export const defaultTitle = "PH Filtros | Assistência Técnica de Purificadores de Água em Salvador";
export const defaultDescription = `Assistência técnica em purificadores de água: manutenção, reparo, troca de refil e instalação em Salvador e região. ${site.yearsOfExperience}+ anos de experiência. Catálogo de purificadores e refis IBBL, Soft Everest e Superzon.`;

/** Dados estruturados de empresa local (Schema.org). Só informa o que está confirmado. */
export function localBusinessJsonLd() {
  const a = site.address;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#empresa`,
    name: site.name,
    description: defaultDescription,
    url: site.url,
    logo: `${site.url}/brand/icon-512.png`,
    image: `${site.url}/opengraph-image.png`,
    areaServed: [
      { "@type": "City", name: "Salvador" },
      { "@type": "AdministrativeArea", name: "Região Metropolitana de Salvador" },
    ],
    knowsAbout: ["Filtros de água", "Purificadores de água", "Troca de refil", "Manutenção de filtros", "Filtragem de água"],
  };
  if (site.whatsapp || site.phone) data.telephone = site.phone || `+${site.whatsapp.replace(/\D/g, "")}`;
  if (site.email) data.email = site.email;
  if (a.street) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.postalCode || undefined,
      addressCountry: a.country,
    };
  }
  const sameAs = [instagramUrl].filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Trilha de navegação (BreadcrumbList) para o Google. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

/**
 * Dados estruturados de produto. A oferta (preço) só é informada quando a
 * PH Filtros cadastrar o preço — nunca com valor inventado.
 */
export function productJsonLd(p: {
  name: string;
  brand: string;
  model: string;
  sku?: string;
  description: string;
  images: string[];
  url: string;
  price: number | null;
  availability: string;
  category: string;
}) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    brand: { "@type": "Brand", name: p.brand },
    model: p.model,
    description: p.description,
    image: p.images.map((i) => `${site.url}${i}`),
    url: `${site.url}${p.url}`,
    category: p.category,
  };
  if (p.sku) data.sku = p.sku;
  if (p.price != null) {
    data.offers = {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: p.price.toFixed(2),
      availability: p.availability === "em-estoque" ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      url: `${site.url}${p.url}`,
      seller: { "@id": `${site.url}/#empresa` },
    };
  }
  return data;
}

/** Lista de itens (página de categoria/marca). */
export function itemListJsonLd(name: string, urls: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: urls.map((u, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}${u}` })),
  };
}
