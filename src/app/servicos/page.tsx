import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { Faq } from "@/components/sections/Faq";
import { MaintenanceCta } from "@/components/sections/MaintenanceCta";
import { ViewTracker } from "@/components/tracking/ViewTracker";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { services } from "@/config/content";
import { site } from "@/config/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FINDER_HREF } from "@/components/layout/nav";

export const metadata: Metadata = {
  title: "Instalação, Troca de Refil e Manutenção de Purificadores em Salvador",
  description:
    "Instalação de purificadores, troca de refil, manutenção preventiva e corretiva, reparo e troca de peças em Salvador e região. Solicite atendimento pelo WhatsApp.",
  alternates: { canonical: "/servicos" },
  openGraph: { url: "/servicos", title: "Manutenção e Serviços | PH Filtros" },
};

const steps = [
  { t: "Conte o que precisa", d: "Pelo WhatsApp: marca, modelo e o que está acontecendo. Uma foto ajuda muito." },
  { t: "Receba a orientação", d: "Indicamos o serviço, o refil ou a peça certa e informamos o valor antes de agendar." },
  { t: "Agende o atendimento", d: "Combinamos o melhor dia e horário para você, em Salvador e região." },
  { t: "Equipamento funcionando", d: "Serviço feito, testado e com orientação sobre os próximos cuidados." },
];

const signs = ["Água com gosto ou cheiro diferente", "Vazão mais fraca que o normal", "Purificador gelando pouco", "Vazamento ou gotejamento", "Refil vencido ou sem data de troca", "LED de troca de filtro aceso"];

export default function ServicesPage() {
  const serviceLd = services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    provider: { "@id": `${site.url}/#empresa` },
    areaServed: { "@type": "City", name: site.city },
  }));
  return (
    <>
      <ViewTracker event="service_view" label="pagina_servicos" />
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Manutenção e Serviços", path: "/servicos" }])} />
      <JsonLd data={serviceLd} />
      <PageHero
        compact
        eyebrow="Manutenção e Serviços"
        title="Seu purificador precisa de manutenção?"
        intro="Conte com a PH Filtros para cuidar do seu equipamento e manter seu sistema de purificação funcionando adequadamente — da instalação à troca de refil."
        crumbs={[{ href: "/", label: "Início" }, { label: "Manutenção e Serviços" }]}
      >
        <div className="reveal-fade mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "380ms" }}>
          <WhatsAppLink location="services_hero" label="Solicitar atendimento" message="Olá! Gostaria de solicitar um atendimento técnico para o meu purificador. Marca/modelo: " className="btn btn-primary min-h-14 px-7">
            <WhatsAppGlyph className="size-5" />
            Solicitar atendimento
          </WhatsAppLink>
          <Link href={FINDER_HREF} className="btn btn-ghost-dark min-h-14 px-7">
            <Icon name="cartridge" className="size-5" />
            Descobrir meu refil
          </Link>
        </div>
      </PageHero>

      <section className="bg-ice py-16 md:py-24" aria-labelledby="lista-servicos">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="lista-servicos" className="sr-only">
            Serviços
          </h2>
          <ServicesGrid />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="sinais-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <p className="eyebrow text-brand">Sinais de alerta</p>
            <h2 id="sinais-title" className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] text-ink">
              Quando chamar a manutenção?
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">Se você notou algum destes sinais, vale uma avaliação. Quanto antes, mais simples costuma ser a solução.</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {signs.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-2xl bg-ice p-4 text-[0.95rem] font-medium text-ink">
                  <Icon name="drop" className="mt-0.5 size-5 shrink-0 text-brand" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="eyebrow text-brand">Como funciona</p>
            <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] text-ink">Do primeiro contato ao equipamento funcionando.</h2>
            <ol className="relative mt-8 space-y-6 border-l border-ink/10 pl-8">
              {steps.map((s, i) => (
                <li key={s.t} className="relative">
                  <span className="absolute -left-[49px] grid size-9 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-white ring-4 ring-white">{i + 1}</span>
                  <h3 className="font-display text-lg font-semibold text-ink">{s.t}</h3>
                  <p className="mt-1 text-slate">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <MaintenanceCta />
      <QuoteWizard />
      <Faq />
    </>
  );
}
