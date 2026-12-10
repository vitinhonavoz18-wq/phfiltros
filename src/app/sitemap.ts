export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products, productUrl } from "@/data/catalog";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/produtos", 0.9, "weekly"),
    ...categories.map((c) => page(`/produtos/${c.slug}`, 0.9, "weekly")),
    ...products.map((p) => page(productUrl(p), 0.8)),
    page("/encontre-seu-filtro", 0.8),
    page("/servicos", 0.9),
    page("/marcas", 0.7),
    ...brands.map((b) => page(`/marcas/${b.slug}`, 0.7)),
    page("/contato", 0.7),
    page("/a-empresa", 0.6, "yearly"),
    page("/politica-de-privacidade", 0.2, "yearly"),
  ];
}
