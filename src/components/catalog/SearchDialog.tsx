"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { searchProducts, productUrl, brandName, categoryName } from "@/data/catalog";
import { FINDER_HREF } from "@/components/layout/nav";
import { track } from "@/lib/analytics";

export const OPEN_SEARCH_EVENT = "ph:open-search";
export const openSearch = () => window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT));

const suggestions = ["Refil IBBL", "Soft Everest Star", "E-Due", "Água alcalina", "Refil para Consul", "Válvula de pressão"];

/** Busca instantânea por nome, marca, modelo, referência e compatibilidade. */
export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener(OPEN_SEARCH_EVENT, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH_EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => input.current?.focus(), 30);
  }, [open]);

  const results = useMemo(() => (q.trim() ? searchProducts(q).slice(0, 7) : []), [q]);
  useEffect(() => setActive(0), [q]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };
  const seeAll = () => {
    track("product_view", { location: "search", label: q });
    go(`/produtos?q=${encodeURIComponent(q.trim())}`);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-abyss/70 px-3 pt-[max(1rem,8vh)] backdrop-blur-md" onMouseDown={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar produtos"
        className="reveal-fade w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.7)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (results[active] && q.trim()) go(productUrl(results[active]));
            else if (q.trim()) seeAll();
          }}
          className="flex items-center gap-3 border-b border-ink/10 px-5"
        >
          <Icon name="search" className="size-5 shrink-0 text-brand" />
          <label htmlFor="busca-global" className="sr-only">
            Buscar por produto, marca ou modelo
          </label>
          <input
            ref={input}
            id="busca-global"
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              }
            }}
            placeholder="Busque por produto, marca, modelo ou refil…"
            className="h-16 w-full bg-transparent text-base text-ink outline-none placeholder:text-slate/70 md:text-lg"
          />
          <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-ink/10 px-2 py-1 text-xs font-semibold text-slate hover:text-ink">
            Esc
          </button>
        </form>

        <div className="max-h-[62vh] overflow-y-auto p-3">
          {!q.trim() && (
            <div className="p-3">
              <p className="eyebrow text-[0.68rem] text-slate">Buscas frequentes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full border border-ink/10 px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand">
                    {s}
                  </button>
                ))}
              </div>
              <Link href={FINDER_HREF} onClick={() => setOpen(false)} className="mt-5 flex items-center gap-4 rounded-2xl bg-ice p-4 transition-colors hover:bg-mist">
                <span className="grid size-11 place-items-center rounded-xl bg-brand text-white">
                  <Icon name="cartridge" className="size-5" />
                </span>
                <span>
                  <strong className="block font-display font-semibold text-ink">Não sabe qual refil comprar?</strong>
                  <span className="text-sm text-slate">Encontre pelo modelo do seu purificador.</span>
                </span>
                <Icon name="arrow" className="ml-auto size-5 text-brand" />
              </Link>
            </div>
          )}

          {q.trim() && results.length === 0 && (
            <div className="p-6 text-center">
              <p className="font-display text-lg font-semibold text-ink">Nenhum produto encontrado para “{q}”.</p>
              <p className="mt-2 text-sm text-slate">Tente o nome do modelo (ex.: “Star”, “FR600”) ou fale com a gente: encontramos para você.</p>
              <Link href={FINDER_HREF} onClick={() => setOpen(false)} className="btn btn-primary mt-5 min-h-11 text-sm">
                Encontrar pelo meu purificador
              </Link>
            </div>
          )}

          {results.length > 0 && (
            <ul role="listbox" aria-label="Resultados">
              {results.map((p, i) => (
                <li key={p.slug} role="option" aria-selected={i === active}>
                  <Link
                    href={productUrl(p)}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-4 rounded-2xl p-2.5 transition-colors ${i === active ? "bg-ice" : ""}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.images[0]} alt="" width={56} height={56} className="size-14 shrink-0 rounded-xl border border-ink/5 bg-white object-contain" />
                    <span className="min-w-0">
                      <span className="block truncate font-display font-semibold text-ink">{p.name}</span>
                      <span className="block truncate text-sm text-slate">
                        {brandName(p)} · {categoryName(p)}
                      </span>
                    </span>
                    <Icon name="arrow" className="ml-auto size-4 shrink-0 text-brand" />
                  </Link>
                </li>
              ))}
              <li>
                <button type="button" onClick={seeAll} className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl p-3 text-sm font-semibold text-brand hover:bg-ice">
                  Ver todos os resultados para “{q}”
                  <Icon name="arrow" className="size-4" />
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
