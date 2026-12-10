import Link from "next/link";
import { brandName, getProduct, productUrl } from "@/data/catalog";
import { Icon } from "@/components/ui/Icon";

/**
 * Composição do hero com fotos reais de produtos do catálogo
 * (uma de cada marca). Cartões claros sobre o fundo escuro com
 * leve flutuação — leve, sem vídeo e sem bibliotecas extras.
 */
const PICKS = [
  { slug: "purificador-ibbl-fr600-exclusive", image: "/produtos/ibbl-fr600-exclusive-prata-1.webp" },
  { slug: "purificador-soft-everest-star", image: "/produtos/soft-star-preto-1.webp" },
  { slug: "purificador-superzon-toplife-alcalina-gelada", image: "/produtos/superzon-toplife-branco-1.webp" },
];

export function HeroProducts() {
  const items = PICKS.map((p) => ({ ...p, product: getProduct(p.slug) })).filter((p) => p.product);
  const [main, left, right] = items;
  if (!main) return null;
  return (
    <div className="relative mx-auto aspect-[1/.82] w-full max-w-[560px] select-none sm:aspect-square">
      <div aria-hidden className="absolute left-1/2 top-1/2 size-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,200,245,.22),rgba(0,123,219,.10)_50%,transparent_72%)]" />

      {/* Cartão principal */}
      <HeroCard item={main} className="absolute left-1/2 top-0 w-[46%] -translate-x-1/2 sm:top-[6%] sm:w-[54%]" priority />
      {left && <HeroCard item={left} className="absolute bottom-0 left-0 w-[36%] sm:bottom-[4%] sm:w-[40%] animate-float [animation-delay:-2s]" />}
      {right && <HeroCard item={right} className="absolute bottom-[6%] right-0 w-[34%] sm:bottom-[12%] sm:w-[38%] animate-float [animation-delay:-4.5s]" />}

      {/* Selos factuais */}
      <div className="absolute left-[2%] top-[14%] hidden items-center gap-2 rounded-2xl border border-white/10 bg-abyss/70 px-3.5 py-2.5 text-xs font-semibold text-white/85 shadow-xl backdrop-blur-md sm:flex">
        <span className="grid size-7 place-items-center rounded-lg bg-crystal/15 text-crystal">
          <Icon name="link" className="size-4" />
        </span>
        Compatibilidade confirmada
      </div>
      <div className="absolute right-[1%] top-[30%] hidden items-center gap-2 rounded-2xl border border-white/10 bg-abyss/70 px-3.5 py-2.5 text-xs font-semibold text-white/85 shadow-xl backdrop-blur-md sm:flex">
        <span className="grid size-7 place-items-center rounded-lg bg-crystal/15 text-crystal">
          <Icon name="tool" className="size-4" />
        </span>
        Instalação e manutenção
      </div>
    </div>
  );
}

type Item = { slug: string; image: string; product: ReturnType<typeof getProduct> };

function HeroCard({ item, className = "", priority = false }: { item: Item; className?: string; priority?: boolean }) {
  const p = item.product!;
  const brand = brandName(p);
  return (
    <Link
      href={productUrl(p)}
      className={`group block rounded-[20px] bg-white p-2 shadow sm:rounded-[26px] sm:p-3-[0_40px_90px_-30px_rgba(0,0,0,.7)] ring-1 ring-white/20 transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-[18px] bg-[radial-gradient(100%_100%_at_50%_0%,#ffffff_0%,#eaf1f7_85%)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={`${p.name} — ${brand}`}
          width={900}
          height={900}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className="h-full w-full object-contain p-2 mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-center gap-2 px-1 pb-0.5 pt-2 sm:justify-between sm:px-1.5 sm:pt-2.5">
        <span className="hidden truncate font-display text-sm font-semibold text-ink sm:block">{p.model}</span>
        <span className="shrink-0 rounded-full bg-ice px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-slate sm:text-[0.65rem]">{brand}</span>
      </div>
    </Link>
  );
}
