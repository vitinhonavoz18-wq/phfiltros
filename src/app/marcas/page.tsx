import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BrandsShowcase } from "@/components/catalog/BrandsShowcase";
import { FinderBand } from "@/components/catalog/FinderBand";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Marcas: IBBL, Soft Everest e Superzon em Salvador",
  description: "Purificadores, refis e acessórios IBBL, Soft Everest e Superzon na PH Filtros. Compare linhas e modelos e peça orçamento com instalação em Salvador.",
  alternates: { canonical: "/marcas" },
  openGraph: { url: "/marcas", title: "Marcas | PH Filtros" },
};

export default function BrandsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Marcas", path: "/marcas" }])} />
      <PageHero
        compact
        eyebrow="Marcas"
        title="Três marcas. Uma equipe para indicar a certa."
        intro="Na PH Filtros você compara IBBL, Soft Everest e Superzon lado a lado — e recebe a indicação de quem instala e faz manutenção desses equipamentos."
        crumbs={[{ href: "/", label: "Início" }, { label: "Marcas" }]}
      />
      <section className="bg-ice py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <BrandsShowcase headingLevel="h2" />
          <p className="mt-8 text-xs text-slate">IBBL, Soft Everest e Superzon são marcas de seus respectivos fabricantes. Informações técnicas conforme os sites oficiais.</p>
        </div>
      </section>
      <FinderBand />
    </>
  );
}
