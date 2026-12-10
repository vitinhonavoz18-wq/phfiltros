import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { CategoryPills } from "@/components/catalog/CategoryPills";
import { HelpBand } from "@/components/catalog/HelpBand";
import { FinderBand } from "@/components/catalog/FinderBand";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { categories, categoryBySlug } from "@/data/categories";
import { productsByCategory, productUrl } from "@/data/catalog";
import type { CategorySlug } from "@/data/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const { categoria } = await params;
  const c = categoryBySlug[categoria as CategorySlug];
  if (!c) return {};
  return {
    title: c.seoTitle,
    description: c.seoDescription,
    alternates: { canonical: `/produtos/${c.slug}` },
    openGraph: { url: `/produtos/${c.slug}`, title: `${c.seoTitle} | PH Filtros`, description: c.seoDescription, images: [{ url: c.image, width: 900, height: 900, alt: c.name }] },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const c = categoryBySlug[categoria as CategorySlug];
  if (!c) notFound();
  const list = productsByCategory(c.slug);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Produtos", path: "/produtos" }, { name: c.name, path: `/produtos/${c.slug}` }])} />
      <JsonLd data={itemListJsonLd(c.name, list.map(productUrl))} />
      <PageHero compact eyebrow={`${list.length} ${list.length === 1 ? "produto" : "produtos"}`} title={c.headline} intro={c.intro} crumbs={[{ href: "/", label: "Início" }, { href: "/produtos", label: "Produtos" }, { label: c.name }]}>
        <CategoryPills active={c.slug} />
      </PageHero>
      <section className="bg-ice py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Suspense fallback={<div className="h-96" />}>
            <CatalogBrowser fixedCategory={c.slug} />
          </Suspense>
        </div>
      </section>
      {c.slug === "filtros-e-refis" || c.slug === "purificadores" ? <FinderBand /> : null}
      <HelpBand category={c.slug} />
    </>
  );
}
