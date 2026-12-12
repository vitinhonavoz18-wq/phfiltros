import Link from "next/link";
import type { Product } from "@/data/types";
import { brandBySlug } from "@/data/brands";
import { productUrl, formatPrice, productWhatsappMessage, coolingLabel } from "@/data/catalog";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

const swatch: Record<string, string> = {
  Branco: "#f4f6f8",
  Prata: "#c3c9d0",
  Grafite: "#3b4048",
  Preto: "#111418",
  Cereja: "#b3132c",
  Vermelho: "#c8102e",
  Cinza: "#8b929b",
};

export function ProductCard({ product: p, priority = false, compact = false }: { product: Product; priority?: boolean; compact?: boolean }) {
  const brand = brandBySlug[p.brand];
  const href = productUrl(p);
  const colors = p.variants.map((v) => v.color).filter(Boolean);
  const chips = [
    p.waterTypes.includes("gelada") ? "Natural e gelada" : p.waterTypes.includes("natural") ? "Água natural" : null,
    p.cooling && p.cooling !== "sem-refrigeracao" ? coolingLabel[p.cooling] : null,
    p.compatibleWith.length ? "Compatibilidade confirmada" : null,
  ].filter(Boolean) as string[];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-ink/[.07] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_30px_60px_-30px_rgba(4,20,38,.35)]">
      <Link href={href} className="relative block aspect-square overflow-hidden bg-[radial-gradient(120%_90%_at_50%_10%,#ffffff_0%,#f1f5f9_70%)]" tabIndex={-1} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.images[0]}
          alt=""
          width={600}
          height={600}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="size-full object-contain p-6 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-water)] group-hover:scale-[1.05]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-display text-[0.7rem] font-semibold tracking-wide text-ink shadow-sm backdrop-blur">
          <span className="mr-1.5 inline-block size-1.5 -translate-y-px rounded-full align-middle" style={{ background: brand.accent }} />
          {brand.name}
        </span>
        {p.bestSeller && <span className="absolute right-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-white">Destaque</span>}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {p.name}
          </Link>
        </h3>
        {!compact && <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate">{p.subtitle}</p>}

        {!compact && chips.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <li key={c} className="rounded-full bg-ice px-2.5 py-1 text-[0.7rem] font-semibold text-slate">
                {c}
              </li>
            ))}
          </ul>
        )}

        {colors.length > 1 && (
          <p className="mt-3 flex items-center gap-1.5" aria-label={`Cores: ${colors.join(", ")}`}>
            {colors.map((c) => (
              <span key={c} title={c} className="size-4 rounded-full border border-ink/15 shadow-inner" style={{ background: swatch[c] ?? "#ccc" }} />
            ))}
            <span className="ml-1 text-xs text-slate">{colors.length} cores</span>
          </p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {p.price != null ? (
              <p className="font-display text-xl font-semibold text-ink">{formatPrice(p.price)}</p>
            ) : (
              <p className="text-sm font-semibold text-brand-600">Consultar preço</p>
            )}
            <p className="mt-0.5 text-xs text-slate">Ref.: {p.references[0] ?? p.model}</p>
          </div>
          <span className="relative z-10 flex items-center gap-2">
            <WhatsAppLink
              location="product_card"
              label={p.name}
              message={productWhatsappMessage(p)}
              interest={`${p.name} (${brand.name})`}
              ariaLabel={`Pedir orçamento de ${p.name} pelo WhatsApp`}
              className="grid size-11 place-items-center rounded-full bg-wa text-white transition-transform duration-300 hover:scale-105"
            >
              <WhatsAppGlyph className="size-5" />
            </WhatsAppLink>
            <span aria-hidden className="grid size-11 place-items-center rounded-full border border-ink/10 text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <Icon name="arrow" className="size-4" />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
