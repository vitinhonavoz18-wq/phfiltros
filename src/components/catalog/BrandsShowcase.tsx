import Link from "next/link";
import { brands } from "@/data/brands";
import { productsByBrand } from "@/data/catalog";
import { Icon } from "@/components/ui/Icon";

/** Vitrine das marcas: imagem real do produto + linhas disponíveis. */
export function BrandsShowcase({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {brands.map((b, i) => {
        const count = productsByBrand(b.slug).length;
        return (
          <li key={b.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
            <Link
              href={`/marcas/${b.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/[.07] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(4,20,38,.45)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[radial-gradient(100%_100%_at_50%_0%,#ffffff_0%,#e9f0f6_80%)]">
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: b.accent }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.heroImage}
                  alt={`Produto ${b.name}`}
                  width={600}
                  height={600}
                  loading="lazy"
                  className="absolute inset-0 m-auto h-[88%] w-auto object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <H className="font-display text-2xl font-semibold tracking-tight text-ink">{b.name}</H>
                  <span className="rounded-full bg-ice px-3 py-1 text-xs font-semibold text-slate">{count} itens</span>
                </div>
                <p className="mt-3 leading-relaxed text-slate">{b.tagline}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand">
                  Ver linha {b.name}
                  <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
