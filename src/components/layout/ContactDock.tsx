"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppGlyph, Icon } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { openSearch } from "@/components/catalog/SearchDialog";
import { FINDER_HREF, ASSISTANCE_MESSAGE } from "./nav";
import { track } from "@/lib/analytics";

/**
 * Desktop: botão flutuante de WhatsApp.
 * Mobile: barra fixa inferior com busca, localizador de filtros e WhatsApp.
 * Aparece depois que o visitante começa a rolar a página. Nas páginas de
 * produto, a barra própria do produto (com a mensagem do item) assume o lugar.
 */
export function ContactDock() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname() || "/";
  const onProductPage = /^\/produtos\/[^/]+\/[^/]+/.test(pathname);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop */}
      <div
        className={`fixed bottom-6 right-6 z-40 hidden transition-all duration-500 md:block ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <WhatsAppLink
          location="floating_button"
          ariaLabel="Falar com a PH Filtros pelo WhatsApp"
          className="group relative flex items-center gap-3 rounded-full bg-wa py-3 pl-3 pr-3 text-white shadow-[0_18px_40px_-12px_rgba(18,122,64,.7)] transition-all duration-500 hover:pr-5"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-wa/50 animate-pulse-ring" aria-hidden="true" />
          <span className="cmp-on tag-off absolute -top-3 -left-2 z-10" aria-hidden="true">30% OFF</span>
          <span className="grid size-10 place-items-center">
            <WhatsAppGlyph className="size-7" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-48">
            <span className="cmp-off">Fale com um especialista</span>
            <span className="cmp-on">Aproveitar 30% OFF</span>
          </span>
        </WhatsAppLink>
      </div>

      {/* Mobile */}
      {!onProductPage && (
        <div
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-abyss/92 px-3 pb-[max(.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-transform duration-500 md:hidden ${
            visible ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="flex items-stretch gap-2">
            <button type="button" onClick={openSearch} className="flex min-h-12 w-14 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.68rem] font-semibold text-white/75">
              <Icon name="search" className="size-5 text-crystal" />
              Buscar
            </button>
            <Link
              href={FINDER_HREF}
              onClick={() => track("contact_click", { location: "mobile_bar_finder" })}
              className="flex min-h-12 w-16 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.68rem] font-semibold text-white/75"
            >
              <Icon name="cartridge" className="size-5 text-crystal" />
              Meu refil
            </Link>
            <WhatsAppLink location="mobile_bar" label="Pedir assistência" message={ASSISTANCE_MESSAGE} interest="Assistência técnica" className="btn btn-wa min-h-12 flex-1 whitespace-nowrap px-3 text-sm">
              <WhatsAppGlyph className="size-5" />
              <span className="cmp-off">Pedir assistência</span>
              <span className="cmp-on">Quero 30% OFF</span>
            </WhatsAppLink>
          </div>
        </div>
      )}
    </>
  );
}
