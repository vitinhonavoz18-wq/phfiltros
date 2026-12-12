"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { navItems, FINDER_HREF, ASSISTANCE_MESSAGE } from "./nav";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { PromoBar } from "@/components/campaign/PromoBar";
import { openSearch } from "@/components/catalog/SearchDialog";
import { getBuildCampaign } from "@/config/campaigns";
import { site } from "@/config/site";

const campaign = getBuildCampaign();

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  // Páginas de produto começam com fundo claro: o cabeçalho fica sempre sólido.
  const lightTop = /^\/produtos\/[^/]+\/[^/]+/.test(pathname);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open || lightTop ? "border-b border-white/[.07] bg-abyss/95 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      {campaign && <PromoBar campaign={campaign} />}

      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-5 md:px-8">
        <Logo priority />

        {/* Busca (desktop): parece um campo, abre a busca instantânea */}
        <button
          type="button"
          onClick={openSearch}
          className="group ml-4 hidden h-11 flex-1 items-center gap-3 rounded-full border border-white/12 bg-white/[.05] px-5 text-left text-sm text-white/55 transition-colors hover:border-crystal/50 hover:bg-white/[.08] lg:flex xl:ml-10 xl:max-w-xl"
        >
          <Icon name="search" className="size-4 text-crystal" />
          Buscar por produto, marca, modelo ou refil
          <kbd className="ml-auto hidden rounded-md border border-white/15 px-1.5 py-0.5 font-sans text-[0.7rem] text-white/45 xl:inline">Ctrl K</kbd>
        </button>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href={FINDER_HREF}
            className="hidden h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white/80 transition-colors hover:text-white xl:inline-flex"
          >
            <Icon name="cartridge" className="size-4 text-crystal" />
            Encontre seu filtro
          </Link>
          <WhatsAppLink location="header" label="Solicitar assistência" message={ASSISTANCE_MESSAGE} interest="Assistência técnica" className="btn btn-primary hidden min-h-11 px-5 text-sm md:inline-flex">
            <WhatsAppGlyph className="size-4" />
            <span className="cmp-off">Solicitar assistência</span>
            <span className="cmp-on">Quero 30% OFF</span>
          </WhatsAppLink>
          <button
            type="button"
            onClick={openSearch}
            aria-label="Buscar produtos"
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            <Icon name="search" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      {/* Menu principal (desktop) */}
      <nav aria-label="Principal" className="hidden border-t border-white/[.06] lg:block">
        <ul className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-2 px-8 text-[0.86rem] font-medium text-white/70 xl:justify-start xl:gap-9">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap py-3 transition-colors hover:text-white ${active ? "text-white" : ""}`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 -bottom-px h-0.5 origin-left rounded-full bg-gradient-to-r from-crystal to-brand transition-transform duration-500 ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {open && (
        <div id="menu-mobile" className="h-[calc(100svh-72px-var(--promo-h))] overflow-y-auto bg-abyss px-5 pb-10 pt-5 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openSearch();
            }}
            className="flex h-13 w-full items-center gap-3 rounded-2xl border border-white/12 bg-white/[.05] px-4 py-3.5 text-left text-white/60"
          >
            <Icon name="search" className="size-5 text-crystal" />
            Buscar produto, marca ou modelo
          </button>
          <nav aria-label="Menu móvel" className="mt-4">
            <ul className="divide-y divide-white/[.07] border-y border-white/[.07]">
              {navItems.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="flex items-center justify-between py-4 font-display text-xl font-semibold text-white aria-[current=page]:text-crystal"
                  >
                    <span>
                      <span className="mr-4 text-sm font-medium tabular-nums text-crystal/80">{String(i + 1).padStart(2, "0")}</span>
                      {item.label}
                    </span>
                    <Icon name="arrow" className="size-5 text-white/40" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={FINDER_HREF} onClick={() => setOpen(false)} className="mt-6 flex items-center gap-4 rounded-2xl border border-crystal/25 bg-crystal/[.07] p-4 text-white">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-crystal to-brand">
              <Icon name="cartridge" className="size-5" />
            </span>
            <span>
              <strong className="block font-display font-semibold">Encontre o filtro ideal</strong>
              <span className="text-sm text-white/60">Pelo modelo do seu purificador</span>
            </span>
          </Link>
          <WhatsAppLink location="menu_mobile" label="Solicitar assistência técnica" message={ASSISTANCE_MESSAGE} interest="Assistência técnica" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full">
            <WhatsAppGlyph className="size-5" />
            Solicitar assistência técnica
          </WhatsAppLink>
          <p className="mt-6 text-center text-sm text-white/50">
            Mais de {site.yearsOfExperience} anos de experiência · {site.region}
          </p>
        </div>
      )}
    </header>
  );
}
