import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { CategoryPills } from "@/components/catalog/CategoryPills";
import { HelpBand } from "@/components/catalog/HelpBand";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { products } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Produtos: Purificadores, Refis e Acessórios IBBL, Soft e Superzon",
  description: `Catálogo PH Filtros com ${products.length} produtos: purificadores, refis, bebedouros, mangueiras e peças IBBL, Soft Everest e Superzon. Busque por modelo e peça orçamento em Salvador.`,
  alternates: { canonical: "/produtos" },
  openGraph: { url: "/produtos", title: "Catálogo PH Filtros — purificadores, refis e acessórios" },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Produtos", path: "/produtos" }])} />
      <PageHero
        compact
        eyebrow="Catálogo completo"
        title="Tudo para a sua água, em um só lugar."
        intro="Purificadores, refis, bebedouros, mangueiras e peças das marcas IBBL, Soft Everest e Superzon — com ficha técnica do fabricante e orçamento direto pelo WhatsApp."
        crumbs={[{ href: "/", label: "Início" }, { label: "Produtos" }]}
      >
        <CategoryPills />
      </PageHero>
      <section className="bg-ice py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Suspense fallback={<div className="h-96" />}>
            <CatalogBrowser />
          </Suspense>
        </div>
      </section>
      <HelpBand />
    </>
  );
}
