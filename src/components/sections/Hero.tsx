import Link from "next/link";
import { WaterCanvas } from "@/components/visuals/WaterCanvas";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { HeroProducts } from "@/components/visuals/HeroProducts";
import { site } from "@/config/site";
import { heroVariants, activeHeroVariant } from "@/config/content";
import { brands } from "@/data/brands";
import { CATALOG_HREF, FINDER_HREF } from "@/components/layout/nav";

export function Hero() {
  const copy = heroVariants[activeHeroVariant];
  return (
    <section className="grain relative isolate overflow-hidden bg-abyss pt-[calc(var(--header-h)+var(--promo-h))] text-white" aria-labelledby="hero-title">
      {/* Fundo cinematográfico */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_75%_30%,#0a3a6e_0%,#041426_42%,#020810_75%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-brand/20 blur-[120px]" />
      <WaterCanvas className="-z-10 opacity-80 mix-blend-screen" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-abyss" />

      <div className="mx-auto grid min-h-[calc(100svh-var(--header-h)-var(--promo-h))] max-w-7xl items-center gap-10 px-5 pb-14 pt-8 md:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:pb-20">
        <div className="relative z-10 max-w-2xl">
          <p className="reveal-fade inline-flex items-center gap-3 rounded-full border border-crystal/25 bg-crystal/[.06] py-1.5 pl-1.5 pr-4 backdrop-blur-sm" style={{ animationDelay: "80ms" }}>
            <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-crystal to-brand">
              <Icon name="drop" className="size-4 text-white" />
            </span>
            <span className="eyebrow text-[0.68rem] text-white/90">{copy.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="font-display mt-6 text-[clamp(2.4rem,6.4vw,4.9rem)] font-semibold leading-[1.03]">
            <span className="reveal-line">
              <span style={{ animationDelay: "150ms" }}>{copy.titleA}</span>
            </span>
            <span className="reveal-line">
              <span className="text-water" style={{ animationDelay: "300ms" }}>
                {copy.titleB}
              </span>
            </span>
          </h1>

          <p className="reveal-fade mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/72 md:text-lg" style={{ animationDelay: "520ms" }}>
            {copy.subtitle}
          </p>

          <div className="reveal-fade mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "680ms" }}>
            <Link href={CATALOG_HREF} className="btn btn-primary min-h-14 px-7 text-base">
              Conheça nossos produtos
              <Icon name="arrow" className="size-4" />
            </Link>
            <WhatsAppLink
              location="hero"
              label="Solicite um orçamento"
              message="Olá! Vim pelo site da PH Filtros e gostaria de solicitar um orçamento."
              className="btn btn-ghost-dark min-h-14 px-7 text-base"
            >
              <WhatsAppGlyph className="size-5" />
              Solicite um orçamento
            </WhatsAppLink>
          </div>

          <Link
            href={FINDER_HREF}
            className="reveal-fade group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-crystal hover:text-white"
            style={{ animationDelay: "760ms" }}
          >
            <Icon name="search" className="size-4" />
            Não sabe qual refil comprar? Encontre o filtro ideal
            <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <div className="reveal-fade mt-10 border-t border-white/10 pt-6" style={{ animationDelay: "840ms" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Marcas no catálogo</p>
            <ul className="mt-3 flex flex-wrap items-center gap-2">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/marcas/${b.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.04] px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-crystal/50 hover:text-white"
                  >
                    <span aria-hidden className="size-2 rounded-full" style={{ background: b.accent }} />
                    {b.name}
                  </Link>
                </li>
              ))}
              <li className="flex items-center gap-2 pl-1 text-sm text-white/55">
                <Icon name="pin" className="size-4 text-crystal" /> {site.region}
              </li>
            </ul>
          </div>
        </div>

        <div className="reveal-fade relative" style={{ animationDelay: "400ms" }}>
          <HeroProducts />
        </div>
      </div>
    </section>
  );
}
