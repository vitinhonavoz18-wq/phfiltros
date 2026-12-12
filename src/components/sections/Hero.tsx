import Link from "next/link";
import { WaterCanvas } from "@/components/visuals/WaterCanvas";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { HeroShowcase } from "@/components/visuals/HeroShowcase";
import { heroVariants, activeHeroVariant } from "@/config/content";
import { CATALOG_HREF } from "@/components/layout/nav";

/** Problemas mais comuns: cada um abre o WhatsApp com a mensagem pronta. */
const symptoms = [
  { label: "Não está gelando", msg: "Olá! Meu purificador não está gelando. Marca/modelo: " },
  { label: "Vazamento", msg: "Olá! Meu purificador está vazando. Marca/modelo: " },
  { label: "Vazão fraca", msg: "Olá! A água do meu purificador está saindo fraca. Marca/modelo: " },
  { label: "Troca de refil", msg: "Olá! Preciso trocar o refil do meu purificador. Marca/modelo: " },
  { label: "Instalação", msg: "Olá! Gostaria de instalar um purificador. Marca/modelo: " },
];

export function Hero() {
  const copy = heroVariants[activeHeroVariant];
  return (
    <section className="grain relative isolate overflow-hidden bg-abyss pt-[calc(var(--header-h)+var(--promo-h))] text-white" aria-labelledby="hero-title">
      {/* Fundo cinematográfico */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_75%_30%,#0a3a6e_0%,#041426_42%,#020810_75%)]" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-brand/20 blur-[120px]" />
      <WaterCanvas className="-z-10 opacity-60 mix-blend-screen" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-abyss" />

      <div className="mx-auto grid min-h-[calc(100svh-var(--header-h)-var(--promo-h))] max-w-7xl items-center gap-2 px-5 pb-12 pt-2 md:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-16 lg:pt-6">
        <div className="relative z-10 max-w-2xl">
          <p className="reveal-fade inline-flex items-center gap-3 rounded-full border border-crystal/25 bg-crystal/[.06] py-1.5 pl-1.5 pr-4 backdrop-blur-sm" style={{ animationDelay: "80ms" }}>
            <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-crystal to-brand">
              <Icon name="tool" className="size-4 text-white" />
            </span>
            <span className="eyebrow text-[0.68rem] text-white/90">{copy.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="font-display mt-6 text-[clamp(2.1rem,5.4vw,4.2rem)] font-semibold leading-[1.03]">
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
            <WhatsAppLink
              location="hero"
              label="Solicitar assistência técnica"
              message="Olá! Preciso de assistência técnica para o meu purificador. Marca/modelo e o que está acontecendo: "
              interest="Assistência técnica"
              className="btn btn-primary min-h-14 px-7 text-base"
            >
              <WhatsAppGlyph className="size-5" />
              Solicitar assistência técnica
            </WhatsAppLink>
            <Link href={CATALOG_HREF} className="btn btn-ghost-dark min-h-14 px-7 text-base">
              Comprar purificador ou refil
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>

          <div className="reveal-fade mt-8 border-t border-white/10 pt-6" style={{ animationDelay: "820ms" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Qual é o problema do seu purificador?</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {symptoms.map((s) => (
                <li key={s.label}>
                  <WhatsAppLink
                    location="hero_symptom"
                    label={s.label}
                    message={s.msg}
                    interest="Assistência técnica"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.04] px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-crystal/50 hover:text-white"
                  >
                    {s.label}
                    <Icon name="arrowUpRight" className="size-3.5 text-crystal" />
                  </WhatsAppLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal-fade relative order-first mx-auto w-[min(60vw,250px)] lg:order-none lg:w-full" style={{ animationDelay: "200ms" }}>
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
