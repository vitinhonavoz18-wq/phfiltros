"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/data/types";
import { brandBySlug } from "@/data/brands";
import { formatPrice, productWhatsappMessage, availabilityLabel } from "@/data/catalog";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FINDER_HREF } from "@/components/layout/nav";
import { track } from "@/lib/analytics";

const swatch: Record<string, string> = {
  Branco: "#f4f6f8",
  Prata: "#c3c9d0",
  Grafite: "#3b4048",
  Preto: "#111418",
  Cereja: "#b3132c",
  Vermelho: "#c8102e",
  Cinza: "#8b929b",
};

/** Galeria + caixa de compra (cor selecionada vai para a mensagem do WhatsApp). */
export function ProductView({ product: p }: { product: Product }) {
  const [vi, setVi] = useState(0);
  const [img, setImg] = useState(0);
  const [barVisible, setBarVisible] = useState(false);
  const v = p.variants[vi];
  const images = v.images.length ? v.images : p.images;
  const brand = brandBySlug[p.brand];
  const color = v.color || undefined;
  const message = productWhatsappMessage({ ...p, references: v.sku ? [v.sku] : p.references }, color);
  const isPart = p.category !== "purificadores" && p.category !== "bebedouros";

  useEffect(() => {
    track("product_view", { location: "product_page", label: p.name });
  }, [p.name]);

  useEffect(() => {
    const onScroll = () => setBarVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-14">
      {/* Galeria */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+var(--promo-h)+24px)] lg:self-start">
        <div className="relative overflow-hidden rounded-[28px] border border-ink/[.06] bg-[radial-gradient(120%_90%_at_50%_10%,#ffffff_0%,#eef3f8_75%)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={images[img]}
            src={images[img] ?? images[0]}
            alt={`${p.name}${color ? ` na cor ${color}` : ""}`}
            width={900}
            height={900}
            fetchPriority="high"
            className="reveal-fade aspect-square w-full object-contain p-8 mix-blend-multiply md:p-12"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 font-display text-xs font-semibold text-ink shadow-sm">
            <span className="mr-1.5 inline-block size-2 rounded-full align-middle" style={{ background: brand.accent }} />
            {brand.name}
          </span>
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex gap-3" role="group" aria-label="Fotos do produto">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setImg(i)}
                aria-label={`Foto ${i + 1}`}
                aria-pressed={img === i}
                className={`size-20 overflow-hidden rounded-2xl border bg-white transition-all ${img === i ? "border-brand shadow-[0_0_0_3px_rgba(0,123,219,.15)]" : "border-ink/10 hover:border-brand/50"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" width={80} height={80} loading="lazy" className="size-full object-contain p-1.5 mix-blend-multiply" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Informações e compra */}
      <div>
        <p className="eyebrow text-[0.7rem] text-brand">
          <Link href={`/marcas/${brand.slug}`} className="hover:underline">
            {brand.name}
          </Link>{" "}
          · Modelo {p.model}
        </p>
        <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] tracking-tight text-ink">{p.name}</h1>
        <p className="mt-3 text-lg text-slate">{p.subtitle}</p>

        <p className="mt-6 text-[1.05rem] leading-relaxed text-ink/85">{p.summary}</p>

        {p.variants.length > 1 && (
          <div className="mt-7">
            <p className="text-sm font-semibold text-ink">
              Cor: <span className="font-normal text-slate">{v.color}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Escolha a cor">
              {p.variants.map((variant, i) => (
                <button
                  key={variant.color}
                  type="button"
                  role="radio"
                  aria-checked={vi === i}
                  onClick={() => {
                    setVi(i);
                    setImg(0);
                  }}
                  className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-all ${
                    vi === i ? "border-ink text-ink shadow-[0_0_0_3px_rgba(11,27,46,.08)]" : "border-ink/12 text-slate hover:border-ink/40"
                  }`}
                >
                  <span className="size-6 rounded-full border border-ink/15 shadow-inner" style={{ background: swatch[variant.color] ?? "#ccc" }} />
                  {variant.color}
                </button>
              ))}
            </div>
          </div>
        )}

        <dl className="mt-7 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-ice p-4">
            <dt className="text-slate">Referência</dt>
            <dd className="mt-1 font-display font-semibold text-ink">{v.sku || p.references[0] || p.model}</dd>
          </div>
          <div className="rounded-2xl bg-ice p-4">
            <dt className="text-slate">Disponibilidade</dt>
            <dd className="mt-1 font-display font-semibold text-ink">{availabilityLabel[p.availability]}</dd>
          </div>
        </dl>

        <div className="mt-7 rounded-3xl border border-ink/[.08] bg-white p-5 shadow-[0_30px_70px_-45px_rgba(4,20,38,.5)] md:p-6">
          {p.price != null ? (
            <p className="font-display text-3xl font-semibold text-ink">{formatPrice(p.price)}</p>
          ) : (
            <>
              <p className="font-display text-2xl font-semibold text-ink">Consulte o preço</p>
              <p className="mt-1 text-sm text-slate">Valor, prazo e condições informados na hora pelo WhatsApp, com a instalação se você precisar.</p>
            </>
          )}
          <div className="mt-5 grid gap-3">
            <WhatsAppLink location="product_buy" label={p.name} message={message} interest={`${p.name} (${brand.name})`} className="btn btn-wa min-h-14 w-full text-base">
              <WhatsAppGlyph className="size-5" />
              {p.price != null ? "Comprar pelo WhatsApp" : "Solicitar orçamento"}
            </WhatsAppLink>
            <div className="grid gap-3 sm:grid-cols-2">
              <WhatsAppLink
                location="product_compat"
                label={p.name}
                message={`Olá! Tenho uma dúvida sobre compatibilidade do produto ${p.name} da marca ${brand.name} (modelo ${p.model}). Meu equipamento é: `}
                className="btn btn-ghost-light min-h-12 text-sm"
              >
                <Icon name="chat" className="size-4" />
                Dúvida de compatibilidade
              </WhatsAppLink>
              <WhatsAppLink
                location="product_install"
                label={p.name}
                message={`Olá! Gostaria de solicitar ${isPart ? "a troca/instalação" : "a instalação"} do produto ${p.name} da marca ${brand.name} (modelo ${p.model}).`}
                className="btn btn-ghost-light min-h-12 text-sm"
              >
                <Icon name="wrench" className="size-4" />
                {isPart ? "Solicitar troca" : "Solicitar instalação"}
              </WhatsAppLink>
            </div>
          </div>
          {isPart && (
            <Link href={FINDER_HREF} className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              <Icon name="cartridge" className="size-4" />
              Não tem certeza se serve no seu purificador? Use o localizador
            </Link>
          )}
        </div>

        {p.highlights.length > 0 && (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-[0.95rem] text-ink">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon name="check" className="size-3.5" strokeWidth={2.2} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Barra fixa (mobile) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-ink/10 bg-white/95 px-4 pb-[max(.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-transform duration-500 md:hidden ${
          barVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[0]} alt="" width={44} height={44} className="size-11 shrink-0 rounded-xl border border-ink/10 object-contain" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
          <span className="block text-xs text-slate">{p.price != null ? formatPrice(p.price) : "Consultar preço"}</span>
        </span>
        <WhatsAppLink location="product_sticky" label={p.name} message={message} interest={`${p.name} (${brand.name})`} className="btn btn-wa min-h-11 shrink-0 px-4 text-sm">
          <WhatsAppGlyph className="size-4" />
          {p.price != null ? "Comprar" : "Orçamento"}
        </WhatsAppLink>
      </div>
    </div>
  );
}
