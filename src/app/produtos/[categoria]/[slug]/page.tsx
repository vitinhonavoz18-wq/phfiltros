import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct, productUrl, relatedProducts, equipmentOf, partsFor, purifierFor, brandName } from "@/data/catalog";
import { categoryBySlug } from "@/data/categories";
import { brandBySlug } from "@/data/brands";
import { ProductView } from "@/components/catalog/ProductView";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { FINDER_HREF } from "@/components/layout/nav";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ categoria: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const brand = brandName(p);
  const title = p.name.toLowerCase().includes(brand.toLowerCase()) ? p.name : `${p.name} ${brand}`;
  const description = `${p.summary} Ficha técnica do fabricante, cores e orçamento pelo WhatsApp com a PH Filtros em Salvador.`.slice(0, 158);
  const url = productUrl(p);
  return {
    title: `${title} – Preço e Ficha Técnica`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${p.name} | PH Filtros`, description, images: [{ url: p.images[0], width: 900, height: 900, alt: p.name }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ categoria: string; slug: string }> }) {
  const { categoria, slug } = await params;
  const p = getProduct(slug);
  if (!p || p.category !== categoria) notFound();
  const cat = categoryBySlug[p.category];
  const brand = brandBySlug[p.brand];
  const eq = equipmentOf(p);
  const parts = eq ? partsFor(eq.brand, eq.model) : [];
  const related = relatedProducts(p, 4);
  const url = productUrl(p);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: cat.name, path: `/produtos/${cat.slug}` },
          { name: p.name, path: url },
        ])}
      />
      <JsonLd
        data={productJsonLd({
          name: p.name,
          brand: brand.name,
          model: p.model,
          sku: p.references[0],
          description: [p.summary, ...p.description].join(" "),
          images: p.variants.flatMap((v) => v.images).slice(0, 6),
          url,
          price: p.price,
          availability: p.availability,
          category: cat.name,
        })}
      />

      <section className="bg-white pb-16 pt-[calc(var(--header-h)+var(--promo-h)+28px)] md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav aria-label="Você está em" className="mb-7 text-sm text-slate">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-brand">
                  Início
                </Link>
              </li>
              <Icon name="chevronRight" className="size-3.5" />
              <li>
                <Link href={`/produtos/${cat.slug}`} className="hover:text-brand">
                  {cat.name}
                </Link>
              </li>
              <Icon name="chevronRight" className="size-3.5" />
              <li aria-current="page" className="max-w-[60vw] truncate text-ink">
                {p.name}
              </li>
            </ol>
          </nav>
          <ProductView product={p} />
        </div>
      </section>

      {/* Descrição + ficha técnica */}
      <section className="bg-ice py-16 md:py-24" aria-labelledby="detalhes-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brand">Sobre o produto</p>
            <h2 id="detalhes-title" className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {p.subtitle}
            </h2>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-slate">
              {p.description.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            {p.applications.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-semibold text-ink">Indicado para</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.applications.map((a) => (
                    <span key={a} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm">
                      <Icon name={a === "comercial" ? "building" : "home"} className="size-4 text-brand" />
                      {a === "comercial" ? "Empresas e comércio" : "Residências"}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">Características técnicas</h2>
            <dl className="mt-5 overflow-hidden rounded-3xl border border-ink/[.07] bg-white">
              {p.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] gap-4 border-b border-ink/[.06] px-5 py-3.5 text-[0.95rem] last:border-0">
                  <dt className="text-slate">{s.label}</dt>
                  <dd className="font-semibold text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate">
              <Icon name="info" className="mt-px size-4 shrink-0 text-brand" />
              <span>
                Informações técnicas conforme o fabricante ({" "}
                <a href={p.source.url} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-brand">
                  {p.source.label}
                </a>
                ). Podem mudar sem aviso; confirme conosco antes da compra.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Compatibilidade */}
      {(p.compatibleWith.length > 0 || eq) && (
        <section className="bg-white py-16 md:py-20" aria-labelledby="compat-title">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-brand">Compatibilidade</p>
                <h2 id="compat-title" className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink">
                  {p.compatibleWith.length ? "Serve nos seguintes equipamentos" : "Refis e itens compatíveis com este purificador"}
                </h2>
              </div>
              <Link href={FINDER_HREF} className="btn btn-ghost-light self-start md:self-auto">
                <Icon name="cartridge" className="size-4" />
                Encontre o filtro ideal
              </Link>
            </div>

            {p.compatibleWith.length > 0 && (
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {p.compatibleWith.map((c) => (
                  <div key={c.brand + c.source} className="rounded-3xl border border-ink/[.08] p-6">
                    <p className="font-display text-lg font-semibold text-ink">{c.brand}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {c.models.map((m) => {
                        const pu = purifierFor(c.brand, m);
                        return (
                          <li key={m}>
                            {pu ? (
                              <Link href={productUrl(pu)} className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1.5 text-sm font-semibold text-brand-600 hover:bg-brand/15">
                                {m}
                                <Icon name="arrowUpRight" className="size-3.5" />
                              </Link>
                            ) : (
                              <span className="inline-block rounded-full bg-ice px-3.5 py-1.5 text-sm font-semibold text-ink">{m}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="mt-4 flex items-start gap-2 text-xs text-slate">
                      <Icon name="shield" className="mt-px size-4 shrink-0 text-brand" />
                      Fonte: {c.source}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {eq && parts.length > 0 && (
              <ul className="mt-8 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
                {parts.slice(0, 8).map(({ product }) => (
                  <li key={product.slug}>
                    <ProductCard product={product} compact />
                  </li>
                ))}
              </ul>
            )}
            {eq && parts.length === 0 && <p className="mt-6 text-slate">Consulte o refil compatível com nossa equipe pelo WhatsApp.</p>}
          </div>
        </section>
      )}

      {/* Relacionados */}
      <section className="border-t border-ink/[.06] bg-white py-16 md:py-20" aria-labelledby="rel-title">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 id="rel-title" className="font-display text-3xl font-semibold tracking-tight text-ink">
              Produtos relacionados
            </h2>
            <Link href={`/produtos/${cat.slug}`} className="hidden items-center gap-1.5 text-sm font-semibold text-brand hover:underline sm:inline-flex">
              Ver todos em {cat.name}
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
