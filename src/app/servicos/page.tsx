import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { Faq } from "@/components/sections/Faq";
import { MaintenanceCta } from "@/components/sections/MaintenanceCta";
import { AssistanceProcess } from "@/components/sections/AssistanceProcess";
import { ViewTracker } from "@/components/tracking/ViewTracker";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { services } from "@/config/content";
import { site } from "@/config/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FINDER_HREF } from "@/components/layout/nav";

export const metadata: Metadata = {
  title: "Assistência Técnica de Purificadores de Água em Salvador",
  description:
    "Assistência técnica em purificadores de água em Salvador e região: manutenção preventiva e corretiva, reparo, troca de refil, troca de peças e instalação. Solicite pelo WhatsApp.",
  alternates: { canonical: "/servicos" },
  openGraph: { url: "/servicos", title: "Assistência Técnica de Purificadores | PH Filtros" },
};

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
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Assistência Técnica", path: "/servicos" }])} />
      <JsonLd data={serviceLd} />
      <PageHero
        compact
        eyebrow="Assistência técnica em purificadores"
        title="Seu purificador precisa de manutenção?"
        intro="Conte com a PH Filtros para cuidar do seu equipamento e manter seu sistema de purificação funcionando adequadamente — da instalação à troca de refil."
        crumbs={[{ href: "/", label: "Início" }, { label: "Assistência Técnica" }]}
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

      <AssistanceProcess />

      <MaintenanceCta />
      <QuoteWizard />
      <Faq />
    </>
  );
}
