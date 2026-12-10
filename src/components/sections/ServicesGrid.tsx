import { services } from "@/config/content";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/** Cartões de serviço com dor do cliente, o que inclui e CTA de atendimento. */
export function ServicesGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {services.map((s, i) => (
        <li
          key={s.slug}
          id={s.slug}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}
          className="group flex scroll-mt-40 flex-col rounded-[28px] border border-ink/[.07] bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-45px_rgba(4,20,38,.5)]"
        >
          <span className="grid size-13 place-items-center rounded-2xl bg-gradient-to-br from-brand to-crystal text-white shadow-[0_14px_30px_-12px_rgba(0,123,219,.7)]">
            <Icon name={s.icon} className="size-6" />
          </span>
          <p className="mt-6 text-sm font-semibold text-brand-600">{s.pain}</p>
          <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-ink">{s.name}</h3>
          <p className="mt-3 leading-relaxed text-slate">{s.description}</p>
          <ul className="mt-5 space-y-2 border-t border-ink/[.07] pt-5">
            {s.includes.map((it) => (
              <li key={it} className="flex items-start gap-2.5 text-[0.93rem] text-ink">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2.2} />
                {it}
              </li>
            ))}
          </ul>
          <WhatsAppLink location="service_card" label={s.name} message={s.whatsappMessage} interest={s.name} className="btn btn-ghost-light mt-7 self-start group-hover:border-brand group-hover:text-brand">
            Solicitar atendimento
            <Icon name="arrowUpRight" className="size-4" />
          </WhatsAppLink>
        </li>
      ))}
    </ul>
  );
}
