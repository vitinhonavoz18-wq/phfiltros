import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCard } from "@/components/catalog/ProductCard";
import { HelpBand } from "@/components/catalog/HelpBand";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { brands, brandBySlug } from "@/data/brands";
import { categories } from "@/data/categories";
import { productsByBrand, productUrl } from "@/data/catalog";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import type { BrandSlug } from "@/data/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ marca: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ marca: string }> }): Promise<Metadata> {
  const { marca } = await params;
  const b = brandBySlug[marca as BrandSlug];
  if (!b) return {};
  const title = `${b.name} em Salvador: Purificadores, Refis e Acessórios`;
  const description = `${b.tagline} Veja modelos ${b.name}, fichas técnicas e peça orçamento com instalação pela PH Filtros em Salvador.`.slice(0, 158);
  return {
    title,
    description,
    alternates: { canonical: `/marcas/${b.slug}` },
    openGraph: { url: `/marcas/${b.slug}`, title: `${title} | PH Filtros`, description, images: [{ url: b.heroImage, width: 900, height: 900, alt: b.name }] },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ marca: string }> }) {
  const { marca } = await params;
  const b = brandBySlug[marca as BrandSlug];
  if (!b) notFound();
  const list = productsByBrand(b.slug);
  const groups = categories.map((c) => ({ c, items: list.filter((p) => p.category === c.slug) })).filter((g) => g.items.length);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Marcas", path: "/marcas" }, { name: b.name, path: `/marcas/${b.slug}` }])} />
      <JsonLd data={itemListJsonLd(`Produtos ${b.name}`, list.map(productUrl))} />
      <PageHero compact eyebrow={`Marca · ${list.length} itens`} title={b.name} intro={b.intro} crumbs={[{ href: "/", label: "Início" }, { href: "/marcas", label: "Marcas" }, { label: b.name }]}>
        <div className="reveal-fade mt-9 flex flex-wrap gap-3" style={{ animationDelay: "380ms" }}>
          <WhatsAppLink
            location="brand_page"
            label={b.name}
            message={`Olá! Gostaria de ajuda para escolher um produto ${b.name} no site da PH Filtros.`}
            className="btn btn-primary"
          >
            <WhatsAppGlyph className="size-5" />
            Ajuda para escolher {b.short}
          </WhatsAppLink>
          <Link href={`/produtos?marca=${b.slug}`} className="btn btn-ghost-dark">
            Filtrar no catálogo
            <Icon name="filter" className="size-4" />
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-14 md:py-16">
        <ul className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-3 md:px-8">
          {b.lines.map((l, i) => (
            <li key={l.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="rounded-3xl bg-ice p-6">
              <span className="font-display text-sm font-semibold tabular-nums" style={{ color: b.accent }}>
                0{i + 1}
              </span>
              <h2 className="font-display mt-2 text-xl font-semibold tracking-tight text-ink">{l.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">{l.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {groups.map(({ c, items }) => (
        <section key={c.slug} className="bg-ice py-14 odd:bg-white md:py-16" aria-labelledby={`g-${c.slug}`}>
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex items-end justify-between gap-4">
              <h2 id={`g-${c.slug}`} className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {c.name} {b.name}
              </h2>
              <Link href={`/produtos/${c.slug}?marca=${b.slug}`} className="hidden items-center gap-1.5 text-sm font-semibold text-brand hover:underline sm:inline-flex">
                Ver com filtros
                <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <ul className="mt-7 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
              {items.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section className="bg-white pt-12">
        <p className="mx-auto max-w-7xl px-5 text-xs text-slate md:px-8">
          {b.name} é marca de seu respectivo fabricante. Informações técnicas conforme o{" "}
          <a href={b.officialUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline">
            site oficial
          </a>
          .
        </p>
      </section>
      <HelpBand />
    </>
  );
}
