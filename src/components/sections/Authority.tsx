import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { getBuildCampaign } from "@/config/campaigns";

const campaign = getBuildCampaign();

const reasons = [
  {
    icon: "medal",
    title: `Mais de ${site.yearsOfExperience} anos cuidando de purificadores`,
    text: "Experiência para diagnosticar o problema e indicar a solução certa: do reparo à troca do refil.",
  },
  {
    icon: "grid",
    title: "Várias marcas em um só lugar",
    text: "Compare purificadores e refis IBBL, Soft Everest e Superzon sem precisar visitar vários sites.",
  },
  {
    icon: "link",
    title: "Compatibilidade sem achismo",
    text: "Só indicamos refil e elemento filtrante com compatibilidade informada pelo fabricante. Na dúvida, confirmamos antes da compra.",
  },
  {
    icon: "tool",
    title: "Do produto ao serviço",
    text: "Instalação, troca de refil e manutenção com a mesma equipe que ajudou você a escolher.",
  },
];

export function Authority() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden bg-white py-24 md:py-36">
      {/* Linhas líquidas de fundo */}
      <svg aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[620px] w-[900px] text-brand/[.07]" viewBox="0 0 900 620" fill="none">
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M0 ${120 + i * 48} C 220 ${40 + i * 48}, 420 ${220 + i * 48}, 900 ${90 + i * 48}`} stroke="currentColor" strokeWidth="1.5" />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <div data-reveal="left" className="relative">
          <p className="eyebrow text-brand">Nossa trajetória</p>
          <div className="relative mt-4">
            <span className="font-display block select-none text-[clamp(9rem,26vw,19rem)] font-semibold leading-[.82] tracking-[-0.06em] text-water-deep" aria-hidden="true">
              {site.yearsOfExperience}+
            </span>
            <span className="sr-only">Mais de {site.yearsOfExperience} anos</span>
          </div>
          <p className="mt-6 max-w-sm border-l-2 border-crystal pl-5 text-lg font-medium leading-snug text-ink">
            anos dedicados à filtragem de água em Salvador e região.
          </p>
          {campaign && (
            <p className="cmp-on mt-6 inline-flex items-center gap-3 rounded-2xl bg-[var(--cmp-surface)] px-5 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,.6)]">
              <span className="tag-off">{campaign.discountPercent}% OFF</span>
              {campaign.texts.authority}
            </p>
          )}
        </div>

        <div>
          <p data-reveal className="eyebrow text-brand">Por que escolher a PH Filtros?</p>
          <h2 id="sobre-title" data-reveal className="font-display mt-3 text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.06] text-ink">
            Experiência para indicar certo. Estrutura para resolver tudo.
          </h2>
          <ul data-reveal style={{ ["--reveal-delay" as string]: "120ms" }} className="mt-8 space-y-5">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-4">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-ice text-brand">
                  <Icon name={r.icon} className="size-5" />
                </span>
                <span>
                  <strong className="block font-display text-lg font-semibold tracking-tight text-ink">{r.title}</strong>
                  <span className="mt-1 block leading-relaxed text-slate">{r.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div data-reveal style={{ ["--reveal-delay" as string]: "220ms" }} className="mt-10">
            <Link href="/a-empresa" className="btn btn-ghost-light">
              Conheça a PH Filtros
              <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
