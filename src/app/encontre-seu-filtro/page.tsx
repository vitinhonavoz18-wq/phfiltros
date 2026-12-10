import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FilterFinder } from "@/components/catalog/FilterFinder";
import { HelpBand } from "@/components/catalog/HelpBand";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Encontre o Refil Compatível com o Seu Purificador",
  description:
    "Descubra qual refil serve no seu purificador IBBL, Soft Everest, Superzon ou Consul. Compatibilidade confirmada pelo fabricante e troca de refil em Salvador.",
  alternates: { canonical: "/encontre-seu-filtro" },
  openGraph: { url: "/encontre-seu-filtro", title: "Encontre o filtro ideal para o seu purificador | PH Filtros" },
};

const tips = [
  { icon: "purifier", t: "Frente do aparelho", d: "Muitos modelos trazem o nome logo abaixo do logotipo (ex.: Due, Star, FR600)." },
  { icon: "info", t: "Etiqueta lateral ou traseira", d: "A etiqueta técnica informa marca, modelo e tensão." },
  { icon: "cartridge", t: "No refil antigo", d: "O nome do refil atual (ex.: C+3, CZ+7, 2 em 1) também ajuda a identificar." },
];

export default function FinderPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Encontre seu filtro", path: "/encontre-seu-filtro" }])} />
      <PageHero
        compact
        eyebrow="Localizador de filtros"
        title="Encontre o filtro ideal em 3 passos."
        intro="Escolha a marca e o modelo do seu purificador. Mostramos apenas refis e peças com compatibilidade confirmada pelo fabricante."
        crumbs={[{ href: "/", label: "Início" }, { label: "Encontre seu filtro" }]}
      />
      <section className="bg-ice py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 xl:grid-cols-[minmax(0,1fr)_300px]">
          <FilterFinder />
          <aside className="space-y-3">
            <p className="font-display text-lg font-semibold text-ink">Onde encontro o modelo?</p>
            {tips.map((t) => (
              <div key={t.t} className="flex gap-4 rounded-2xl bg-white p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ice text-brand">
                  <Icon name={t.icon} className="size-5" />
                </span>
                <span>
                  <strong className="block text-sm font-semibold text-ink">{t.t}</strong>
                  <span className="text-sm text-slate">{t.d}</span>
                </span>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <HelpBand />
    </>
  );
}
