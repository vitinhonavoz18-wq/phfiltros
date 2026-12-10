import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { FINDER_HREF } from "@/components/layout/nav";

/** Chamada para o localizador: “Não sabe qual filtro é compatível?” */
export function FinderBand() {
  return (
    <section aria-labelledby="finder-band-title" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="grain relative isolate overflow-hidden rounded-[32px] bg-deep px-6 py-12 text-white md:px-14 md:py-16">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[420px] rounded-full bg-crystal/25 blur-[110px]" />
          <div aria-hidden className="absolute -bottom-32 left-1/3 -z-10 size-[360px] rounded-full bg-brand/30 blur-[120px]" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="eyebrow text-crystal">Localizador de filtros</p>
              <h2 id="finder-band-title" className="font-display mt-4 text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.06]">
                Não sabe qual filtro é compatível com seu purificador?
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                Escolha a marca e o modelo do equipamento. Mostramos só os refis com compatibilidade confirmada pelo fabricante — sem chute.
              </p>
              <Link href={FINDER_HREF} className="btn btn-primary mt-8 min-h-14 px-7 text-base">
                <Icon name="cartridge" className="size-5" />
                Encontre o filtro ideal
              </Link>
            </div>
            <ol className="grid gap-3 text-[0.95rem]">
              {[
                ["Marca", "IBBL, Soft Everest, Superzon ou Consul"],
                ["Modelo", "FR600, Due, E-Due, Star, Slim, Atlantis…"],
                ["Resultado", "Refis compatíveis e orçamento na hora"],
              ].map(([t, d], i) => (
                <li key={t} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.04] p-4 backdrop-blur-sm">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-crystal to-brand font-display font-semibold">{i + 1}</span>
                  <span>
                    <strong className="block font-display font-semibold">{t}</strong>
                    <span className="text-sm text-white/60">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
