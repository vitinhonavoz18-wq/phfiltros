import { services } from "@/config/content";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { ViewTracker } from "@/components/tracking/ViewTracker";
import Link from "next/link";

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="grain relative overflow-hidden bg-deep py-24 text-white md:py-32">
      <ViewTracker event="service_view" label="servicos_home" />
      <div aria-hidden className="absolute -right-32 -top-32 size-[480px] rounded-full bg-brand/25 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-reveal>
            <p className="eyebrow text-crystal">Assistência técnica PH Filtros</p>
            <h2 id="servicos-title" className="font-display mt-4 max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.05]">
              Assistência técnica completa para o seu purificador.
            </h2>
          </div>
          <p data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className="max-w-sm text-white/60">
            Seu purificador precisa de manutenção? Conte com a PH Filtros para cuidar do seu equipamento e manter seu sistema de purificação funcionando adequadamente.
          </p>
        </div>

        <ul className="mt-14 border-t border-white/10">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }} className="group relative border-b border-white/10">
              <span aria-hidden className="absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-crystal/[.09] to-transparent transition-all duration-700 group-hover:w-full" />
              <div className="relative grid gap-4 py-7 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-center md:gap-8 md:py-8">
                <span className="font-display hidden text-sm font-semibold tabular-nums text-white/30 md:block">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="flex items-center gap-4 font-display text-xl font-semibold tracking-tight md:text-2xl">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-crystal transition-colors duration-500 group-hover:border-crystal/40">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  {s.name}
                </h3>
                <p className="leading-relaxed text-white/60">{s.description}</p>
                <WhatsAppLink
                  location="service_row"
                  label={s.name}
                  message={s.whatsappMessage}
                  interest={s.name}
                  className="inline-flex items-center gap-2 justify-self-start rounded-full bg-wa px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(18,122,64,.7)] transition-all duration-500 hover:bg-[#0e6634] md:justify-self-end"
                >
                  Solicitar atendimento
                  <Icon name="arrowUpRight" className="size-4" />
                </WhatsAppLink>
              </div>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/60">Quer saber como funciona cada atendimento e o que está incluso?</p>
          <Link href="/servicos" className="btn btn-ghost-dark min-h-12 px-6 text-sm">
            Ver assistência técnica <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
