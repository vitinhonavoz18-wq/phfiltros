import Link from "next/link";
import type { Product } from "@/data/types";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Icon } from "@/components/ui/Icon";

/** Vitrine horizontal no celular, grade no desktop. */
export function ProductRail({
  id,
  eyebrow,
  title,
  intro,
  products,
  cta,
  tone = "white",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  products: Product[];
  cta?: { href: string; label: string };
  tone?: "white" | "ice";
}) {
  if (!products.length) return null;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 md:py-28 ${tone === "ice" ? "bg-ice" : "bg-white"}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div data-reveal className="max-w-2xl">
            <p className="eyebrow text-brand">{eyebrow}</p>
            <h2 id={`${id}-title`} className="font-display mt-3 text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.06] text-ink">
              {title}
            </h2>
            {intro && <p className="mt-4 text-lg leading-relaxed text-slate">{intro}</p>}
          </div>
          {cta && (
            <Link data-reveal href={cta.href} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-600">
              {cta.label} <Icon name="arrow" className="size-4" />
            </Link>
          )}
        </div>
        <ul data-reveal className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {products.map((p) => (
            <li key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
