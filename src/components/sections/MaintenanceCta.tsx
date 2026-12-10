import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import Link from "next/link";

/** Faixa “Seu purificador precisa de manutenção?” */
export function MaintenanceCta({ withLink = false }: { withLink?: boolean }) {
  return (
    <section aria-labelledby="manutencao-cta" className="grain relative isolate overflow-hidden bg-deep py-20 text-white md:py-24">
      <div aria-hidden className="absolute -left-24 top-0 -z-10 size-[460px] rounded-full bg-brand/30 blur-[130px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.3fr_.7fr]">
        <div data-reveal>
          <p className="eyebrow text-crystal">Assistência PH Filtros</p>
          <h2 id="manutencao-cta" className="font-display mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]">
            Seu purificador precisa de manutenção?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Conte com a PH Filtros para cuidar do seu equipamento e manter seu sistema de purificação funcionando adequadamente.
          </p>
        </div>
        <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className="flex flex-col gap-3 lg:items-end">
          <WhatsAppLink
            location="maintenance_cta"
            label="Solicitar atendimento"
            message="Olá! Meu purificador precisa de manutenção. Marca/modelo e o que está acontecendo: "
            className="btn btn-primary min-h-16 px-9 text-lg"
          >
            <WhatsAppGlyph className="size-6" />
            Solicitar atendimento
          </WhatsAppLink>
          {withLink && (
            <Link href="/servicos" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
              Conhecer todos os serviços
              <Icon name="arrow" className="size-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
