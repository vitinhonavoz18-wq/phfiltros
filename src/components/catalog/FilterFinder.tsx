"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useEffect } from "react";
import { equipmentTree, partsFor, purifierFor, productUrl, normalize } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { track } from "@/lib/analytics";

const brandNotes: Record<string, string> = {
  IBBL: "Purificadores IBBL: FR600, Due, E-Due, Viváx, Atlantis, Avanti e outros.",
  "Soft Everest": "Purificadores Soft Everest: Star, Plus, Slim e Fit.",
  Superzon: "Purificadores e ozonizadores Superzon.",
  Consul: "Purificadores Consul (elementos de reposição Superzon).",
};

/**
 * Localizador de filtros: marca → modelo → refis compatíveis.
 * Mostra SOMENTE compatibilidades publicadas pelos fabricantes.
 */
export function FilterFinder({ compact = false }: { compact?: boolean }) {
  const tree = useMemo(() => equipmentTree(), []);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [filter, setFilter] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const models = tree.find((t) => t.brand === brand)?.models ?? [];
  const shown = filter ? models.filter((m) => normalize(m).includes(normalize(filter))) : models;
  const results = brand && model ? partsFor(brand, model) : [];
  const purifier = brand && model ? purifierFor(brand, model) : undefined;

  useEffect(() => {
    if (brand && model) {
      track("product_view", { location: "filter_finder", label: `${brand} ${model}` });
      if (window.innerWidth < 1024) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [brand, model]);

  const step = !brand ? 1 : !model ? 2 : 3;

  return (
    <div className="rounded-[28px] border border-ink/[.07] bg-white p-5 shadow-[0_40px_90px_-50px_rgba(4,20,38,.45)] md:p-8">
      <ol className="flex items-center gap-2 text-xs font-semibold text-slate md:gap-3 md:text-sm" aria-label="Etapas">
        {["Marca do equipamento", "Modelo", "Filtros compatíveis"].map((t, i) => (
          <li key={t} className="flex items-center gap-2 md:gap-3">
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-[0.75rem] transition-colors ${
                step > i + 1 ? "bg-brand text-white" : step === i + 1 ? "bg-ink text-white" : "bg-ice text-slate"
              }`}
            >
              {step > i + 1 ? <Icon name="check" className="size-4" strokeWidth={2.4} /> : i + 1}
            </span>
            <span className={`${step === i + 1 ? "text-ink" : ""} ${i === 2 ? "hidden sm:inline" : ""}`}>{t}</span>
            {i < 2 && <span className="h-px w-4 bg-ink/15 md:w-8" />}
          </li>
        ))}
      </ol>

      {/* 1. Marca */}
      <fieldset className="mt-7">
        <legend className="font-display text-lg font-semibold text-ink md:text-xl">Qual é a marca do seu purificador?</legend>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {tree.map((t) => {
            const on = brand === t.brand;
            return (
              <button
                key={t.brand}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setBrand(t.brand);
                  setModel("");
                  setFilter("");
                }}
                className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                  on ? "border-brand bg-brand/[.06] shadow-[0_0_0_3px_rgba(0,123,219,.15)]" : "border-ink/10 hover:border-brand/50"
                }`}
              >
                <span className="block font-display text-[1.05rem] font-semibold text-ink">{t.brand}</span>
                <span className="mt-1 block text-xs text-slate">{t.models.length} modelos</span>
              </button>
            );
          })}
        </div>
        {brand && !compact && <p className="mt-3 text-sm text-slate">{brandNotes[brand]}</p>}
      </fieldset>

      {/* 2. Modelo */}
      {brand && (
        <fieldset className="reveal-fade mt-8">
          <legend className="font-display text-lg font-semibold text-ink md:text-xl">Qual é o modelo?</legend>
          <p className="mt-1 text-sm text-slate">O nome do modelo costuma estar na frente do equipamento ou na etiqueta lateral.</p>
          {models.length > 8 && (
            <div className="relative mt-4 max-w-sm">
              <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand" />
              <label htmlFor="finder-filtro" className="sr-only">
                Filtrar modelos
              </label>
              <input
                id="finder-filtro"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Digite o modelo (ex.: FR600)"
                className="h-11 w-full rounded-xl border border-ink/15 pl-10 pr-3 text-[0.95rem] text-ink outline-none focus:border-brand"
              />
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {shown.map((m) => {
              const on = model === m;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setModel(m)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    on ? "border-ink bg-ink text-white" : "border-ink/12 text-ink hover:border-brand hover:text-brand"
                  }`}
                >
                  {m}
                </button>
              );
            })}
            {shown.length === 0 && <p className="text-sm text-slate">Nenhum modelo com esse nome. Fale com a gente pelo WhatsApp.</p>}
          </div>
        </fieldset>
      )}

      {/* 3. Resultado */}
      <div ref={resultRef} className="scroll-mt-32">
        {brand && model && (
          <div className="reveal-fade mt-10 border-t border-ink/10 pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-[0.68rem] text-brand">Resultado</p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-ink">
                  {results.length > 0
                    ? `${results.length} ${results.length === 1 ? "item compatível" : "itens compatíveis"} com ${brand} ${model}`
                    : `Ainda não temos compatibilidade confirmada para ${brand} ${model}`}
                </h3>
                {purifier && (
                  <Link href={productUrl(purifier)} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                    Ver ficha do purificador {purifier.name}
                    <Icon name="arrow" className="size-3.5" />
                  </Link>
                )}
              </div>
              <WhatsAppLink
                location="filter_finder"
                label={`${brand} ${model}`}
                message={`Olá! Tenho um purificador ${brand} modelo ${model} e gostaria de confirmar qual refil é compatível e o valor da troca.`}
                interest={`Refil para ${brand} ${model}`}
                className="btn btn-wa min-h-12 shrink-0 px-5 text-sm"
              >
                <WhatsAppGlyph className="size-5" />
                Confirmar com um especialista
              </WhatsAppLink>
            </div>
            {results.length > 0 ? (
              <>
                <ul className={`mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 ${compact ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4"}`}>
                  {results.map(({ product }) => (
                    <li key={product.slug}>
                      <ProductCard product={product} />
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate">
                  <Icon name="shield" className="mt-px size-4 shrink-0 text-brand" />
                  Compatibilidade conforme informação publicada pelos fabricantes ({[...new Set(results.map((r) => r.source))].join(" · ")}). Em caso de dúvida, confirme
                  conosco antes da compra.
                </p>
              </>
            ) : (
              <p className="mt-4 max-w-xl text-slate">
                Não vamos arriscar uma indicação sem confirmação do fabricante. Envie uma foto da etiqueta do seu equipamento pelo WhatsApp e respondemos com o refil
                certo.
              </p>
            )}
          </div>
        )}
      </div>

      {!brand && (
        <p className="mt-8 flex items-start gap-2 rounded-2xl bg-ice p-4 text-sm text-slate">
          <Icon name="info" className="mt-px size-4 shrink-0 text-brand" />
          Seu purificador é de outra marca ou você não sabe o modelo? Mande uma foto do equipamento pelo WhatsApp que a gente identifica para você.
        </p>
      )}
    </div>
  );
}
