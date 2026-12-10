import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { Regional } from "@/components/sections/Regional";
import { Faq } from "@/components/sections/Faq";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { site, instagramUrl, phoneHref } from "@/config/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { FINDER_HREF } from "@/components/layout/nav";

export const metadata: Metadata = {
  title: "Contato e Orçamento | Filtros e Purificadores em Salvador",
  description:
    "Fale com a PH Filtros pelo WhatsApp: orçamento de purificadores e refis, dúvidas de compatibilidade, instalação e manutenção em Salvador e região.",
  alternates: { canonical: "/contato" },
  openGraph: { url: "/contato", title: "Contato | PH Filtros" },
};

const channels = [
  {
    icon: "cart",
    title: "Comprar ou pedir orçamento",
    text: "Diga o produto ou a necessidade e receba preço e disponibilidade.",
    message: "Olá! Vim pelo site da PH Filtros e gostaria de um orçamento.",
    cta: "Pedir orçamento",
  },
  {
    icon: "link",
    title: "Dúvida de compatibilidade",
    text: "Envie a marca e o modelo do seu purificador (uma foto da etiqueta ajuda).",
    message: "Olá! Quero confirmar qual refil é compatível com o meu purificador. Marca/modelo: ",
    cta: "Confirmar meu refil",
  },
  {
    icon: "tool",
    title: "Instalação e manutenção",
    text: "Conte o que está acontecendo com o equipamento e agende o atendimento.",
    message: "Olá! Gostaria de solicitar instalação/manutenção. Marca/modelo e o que está acontecendo: ",
    cta: "Solicitar atendimento",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Contato", path: "/contato" }])} />
      <PageHero
        compact
        eyebrow="Contato"
        title="Fale com quem entende de filtragem."
        intro="O atendimento da PH Filtros é feito pelo WhatsApp: rápido, com mensagem pronta e sem compromisso. Escolha o assunto abaixo."
        crumbs={[{ href: "/", label: "Início" }, { label: "Contato" }]}
      >
        <div className="reveal-fade mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "380ms" }}>
          <WhatsAppLink location="contact_hero" label="Falar no WhatsApp" className="btn btn-primary min-h-14 px-7">
            <WhatsAppGlyph className="size-5" />
            Falar no WhatsApp
          </WhatsAppLink>
          <a href="#orcamento" className="btn btn-ghost-dark min-h-14 px-7">
            Montar meu orçamento
            <Icon name="arrow" className="size-4" />
          </a>
        </div>
      </PageHero>

      <section aria-labelledby="canais-title" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 id="canais-title" data-reveal className="font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold leading-tight text-ink">
            Como podemos ajudar?
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {channels.map((c, i) => (
              <li key={c.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="flex flex-col rounded-[24px] border border-ink/[.07] bg-ice/60 p-6 md:p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm ring-1 ring-ink/5">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{c.text}</p>
                <WhatsAppLink location="contact_channel" label={c.cta} message={c.message} interest={c.title} className="btn btn-wa mt-6 min-h-12 self-start px-5 text-sm">
                  <WhatsAppGlyph className="size-5" />
                  {c.cta}
                </WhatsAppLink>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <div data-reveal className="rounded-[24px] border border-ink/[.07] p-6 md:p-7">
              <h3 className="font-display text-lg font-semibold text-ink">Outros canais</h3>
              <ul className="mt-4 space-y-3 text-slate">
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand" />
                  {site.address.street ? `${site.address.street}${site.address.district ? ` — ${site.address.district}` : ""}, ${site.address.city}/${site.address.state}` : `Atendimento em ${site.region}`}
                </li>
                {site.openingHours && (
                  <li className="flex gap-3">
                    <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-brand" />
                    {site.openingHours}
                  </li>
                )}
                {site.phone && (
                  <li className="flex gap-3">
                    <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-brand" />
                    <TrackedLink href={phoneHref} event="phone_click" location="contact_page" className="link-flow">
                      {site.phone}
                    </TrackedLink>
                  </li>
                )}
                {site.email && (
                  <li className="flex gap-3">
                    <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-brand" />
                    <TrackedLink href={`mailto:${site.email}`} event="contact_click" location="contact_page_email" className="link-flow break-all">
                      {site.email}
                    </TrackedLink>
                  </li>
                )}
                {instagramUrl && (
                  <li className="flex gap-3">
                    <Icon name="instagram" className="mt-0.5 size-5 shrink-0 text-brand" />
                    <TrackedLink href={instagramUrl} event="instagram_click" location="contact_page" external className="link-flow">
                      @{site.instagram.handle.replace("@", "")}
                    </TrackedLink>
                  </li>
                )}
              </ul>
            </div>
            <div data-reveal style={{ ["--reveal-delay" as string]: "100ms" }} className="flex flex-col rounded-[24px] bg-deep p-6 text-white md:p-7">
              <h3 className="font-display text-lg font-semibold">Ainda não sabe qual refil é o seu?</h3>
              <p className="mt-2 leading-relaxed text-white/65">Selecione a marca e o modelo do purificador e veja só os refis com compatibilidade confirmada pelo fabricante.</p>
              <Link href={FINDER_HREF} className="btn btn-primary mt-6 min-h-12 self-start px-5 text-sm">
                Encontre o filtro ideal
                <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <QuoteWizard />
      <Regional />
      <Faq />
    </>
  );
}
