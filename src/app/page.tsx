import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { CredibilityBar } from "@/components/sections/CredibilityBar";
import { FiltrationExperience } from "@/components/sections/FiltrationExperience";
import { Authority } from "@/components/sections/Authority";
import { Services } from "@/components/sections/Services";
import { AssistanceProcess } from "@/components/sections/AssistanceProcess";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { SocialProof } from "@/components/sections/SocialProof";
import { Regional } from "@/components/sections/Regional";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { CampaignHero } from "@/components/campaign/CampaignHero";
import { PromoTicker } from "@/components/campaign/PromoTicker";
import { getBuildCampaign } from "@/config/campaigns";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomeSolutions } from "@/components/home/HomeSolutions";
import { ProductRail } from "@/components/home/ProductRail";
import { FinderBand } from "@/components/catalog/FinderBand";
import { BrandsShowcase } from "@/components/catalog/BrandsShowcase";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/data/catalog";

const campaign = getBuildCampaign();
/** Intercala as marcas para a vitrine não ficar concentrada em uma só. */
function mixBrands<T extends { brand: string }>(list: T[]) {
  const groups = new Map<string, T[]>();
  list.forEach((p) => groups.set(p.brand, [...(groups.get(p.brand) ?? []), p]));
  const out: T[] = [];
  while (out.length < list.length) groups.forEach((g) => g.length && out.push(g.shift()!));
  return out;
}
const featured = mixBrands(products.filter((p) => p.featured)).slice(0, 8);
const recommended = products.filter((p) => p.bestSeller).slice(0, 4);

export default function Home() {
  return (
    <>
      {campaign && <CampaignHero campaign={campaign} />}
      <div className="cmp-off">
        <Hero />
      </div>
      {campaign && <PromoTicker campaign={campaign} />}
      <CredibilityBar />
      {/* 1º — Assistência técnica (foco principal) */}
      <Services />
      <AssistanceProcess />
      {/* 2º — Catálogo para compra */}
      <HomeCategories />
      <ProductRail
        id="destaques"
        tone="ice"
        eyebrow="Produtos em destaque"
        title="Purificadores e refis das marcas que você já conhece."
        intro="Fotos e especificações oficiais dos fabricantes. Escolha o modelo e fale com a gente para receber preço e disponibilidade."
        products={featured}
        cta={{ href: "/produtos", label: "Ver todos os produtos" }}
      />
      <FinderBand />
      <section id="marcas" aria-labelledby="marcas-title" className="relative bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div data-reveal className="max-w-2xl">
              <p className="eyebrow text-brand">Marcas disponíveis</p>
              <h2 id="marcas-title" className="font-display mt-3 text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.06] text-ink">
                IBBL, Soft Everest e Superzon. Compare e escolha com orientação.
              </h2>
            </div>
            <Link data-reveal href="/marcas" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-600">
              Conhecer as marcas <Icon name="arrow" className="size-4" />
            </Link>
          </div>
          <div className="mt-10">
            <BrandsShowcase />
          </div>
        </div>
      </section>
      <HomeSolutions />
      <FiltrationExperience />
      <Authority />
      <ProductRail
        id="recomendados"
        eyebrow="Recomendados pela PH Filtros"
        title="Os itens que mais indicamos no atendimento."
        intro="Uma seleção para começar: refis de reposição frequente e purificadores versáteis para casa e empresa."
        products={recommended}
        cta={{ href: "/produtos/filtros-e-refis", label: "Ver filtros e refis" }}
      />
      <QuoteWizard />
      <SocialProof />
      <Regional />
      <Faq />
      <FinalCta />
    </>
  );
}
