import Link from "next/link";
import Image from "next/image";
import { site, instagramUrl, phoneHref } from "@/config/site";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { services } from "@/config/content";
import { FINDER_HREF } from "./nav";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { CookiePreferencesButton } from "@/components/tracking/CookieConsent";
import { getBuildCampaign } from "@/config/campaigns";

const campaign = getBuildCampaign();

export function Footer() {
  const year = new Date().getFullYear();
  const a = site.address;
  return (
    <footer className="relative overflow-hidden bg-abyss pb-28 pt-20 text-white/70 md:pb-12">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crystal/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" aria-label="PH Filtros — página inicial" className="inline-flex items-center gap-3">
              <Image src="/brand/ph-drop.webp" alt="" width={160} height={240} className="h-12 w-auto" />
              <Image src="/brand/ph-wordmark.webp" alt="PH Filtros" width={560} height={95} className="h-7 w-auto" />
            </Link>
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">
              Purificadores, refis, peças e manutenção para a sua água. Mais de {site.yearsOfExperience} anos de experiência em filtragem, com atendimento em {site.region}.
            </p>
            <WhatsAppLink location="footer" className="btn btn-wa mt-7 min-h-12 px-5 text-sm">
              <WhatsAppGlyph className="size-5" />
              Falar no WhatsApp
            </WhatsAppLink>
          </div>

          <nav aria-label="Produtos">
            <h2 className="eyebrow text-white/60">Produtos</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/produtos/${c.slug}`} className="link-flow hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={FINDER_HREF} className="link-flow hover:text-white">
                  Encontre seu filtro
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Assistência técnica">
            <h2 className="eyebrow text-white/60">Assistência técnica</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos#${s.slug}`} className="link-flow hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Marcas e empresa">
            <h2 className="eyebrow text-white/60">Marcas</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link href={`/marcas/${b.slug}`} className="link-flow hover:text-white">
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mt-8 text-white/60">Institucional</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              <li>
                <Link href="/a-empresa" className="link-flow hover:text-white">
                  A empresa
                </Link>
              </li>
              <li>
                <Link href="/contato" className="link-flow hover:text-white">
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="eyebrow text-white/60">Atendimento</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li className="flex gap-3">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-crystal" />
                <span>
                  {a.street ? (
                    <>
                      {a.street}
                      {a.district && ` — ${a.district}`}
                      <br />
                      {a.city}/{a.state}
                    </>
                  ) : (
                    <>Atendimento em {site.region}</>
                  )}
                </span>
              </li>
              {site.openingHours && (
                <li className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-crystal" />
                  <span>{site.openingHours}</span>
                </li>
              )}
              {site.phone && (
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 size-5 shrink-0 text-crystal" />
                  <TrackedLink href={phoneHref} event="phone_click" location="footer" className="link-flow hover:text-white">
                    {site.phone}
                  </TrackedLink>
                </li>
              )}
              {instagramUrl && (
                <li className="flex gap-3">
                  <Icon name="instagram" className="mt-0.5 size-5 shrink-0 text-crystal" />
                  <TrackedLink href={instagramUrl} event="instagram_click" location="footer" external className="link-flow hover:text-white">
                    @{site.instagram.handle.replace("@", "")}
                  </TrackedLink>
                </li>
              )}
              {site.email && (
                <li className="flex gap-3">
                  <Icon name="chat" className="mt-0.5 size-5 shrink-0 text-crystal" />
                  <TrackedLink href={`mailto:${site.email}`} event="contact_click" location="footer_email" className="link-flow break-all hover:text-white">
                    {site.email}
                  </TrackedLink>
                </li>
              )}
            </ul>
          </div>
        </div>

        {campaign && (
          <p className="cmp-on mt-14 rounded-2xl border border-white/[.08] bg-white/[.03] p-5 text-sm leading-relaxed text-white/70">
            <span className="tag-off mr-2 align-middle">Black Friday</span>
            {campaign.texts.finePrint}
          </p>
        )}
        <p className="mt-14 max-w-4xl text-xs leading-relaxed text-white/45">
          IBBL, Soft Everest e Superzon são marcas de seus respectivos fabricantes, citadas para identificar produtos e compatibilidades. Fotos,
          especificações e compatibilidades conforme informações publicadas pelos fabricantes; preços e disponibilidade são confirmados no atendimento.
        </p>
        <div className="mt-8 flex flex-col gap-5 border-t border-white/[.07] pt-8 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}
            {site.cnpj && ` · CNPJ ${site.cnpj}`}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/politica-de-privacidade" className="link-flow hover:text-white">
              Política de privacidade
            </Link>
            <CookiePreferencesButton className="link-flow hover:text-white" />
            <span>
              Desenvolvido pela{" "}
              {site.credits.url ? (
                <a href={site.credits.url} target="_blank" rel="noopener" className="font-semibold text-white/70 hover:text-white">
                  {site.credits.label}
                </a>
              ) : (
                <span className="font-semibold text-white/70">{site.credits.label}</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
