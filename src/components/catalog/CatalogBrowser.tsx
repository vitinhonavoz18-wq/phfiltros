"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { products, searchProducts, equipmentTree, partsFor, ALL_MODELS } from "@/data/catalog";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import type { CategorySlug, Product } from "@/data/types";
import { ProductCard } from "./ProductCard";
import { Icon } from "@/components/ui/Icon";
import { FINDER_HREF } from "@/components/layout/nav";

type Filters = {
  q: string;
  categoria: string;
  marca: string[];
  uso: string;
  agua: string;
  refrigeracao: string;
  compat: string;
  ordem: string;
};

const sorts = [
  { value: "relevancia", label: "Relevância" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "nome", label: "Nome (A–Z)" },
];

const read = (sp: URLSearchParams, fixed?: CategorySlug): Filters => ({
  q: sp.get("q") ?? "",
  categoria: fixed ?? sp.get("categoria") ?? "",
  marca: (sp.get("marca") ?? "").split(",").filter(Boolean),
  uso: sp.get("uso") ?? "",
  agua: sp.get("agua") ?? "",
  refrigeracao: sp.get("refrigeracao") ?? "",
  compat: sp.get("compat") ?? "",
  ordem: sp.get("ordem") ?? "relevancia",
});

function apply(f: Filters): Product[] {
  let list = f.q.trim() ? searchProducts(f.q) : [...products];
  if (f.categoria) list = list.filter((p) => p.category === f.categoria);
  if (f.marca.length) list = list.filter((p) => f.marca.includes(p.brand));
  if (f.uso) list = list.filter((p) => p.applications.includes(f.uso as Product["applications"][number]));
  if (f.agua === "gelada") list = list.filter((p) => p.waterTypes.includes("gelada"));
  if (f.agua === "natural") list = list.filter((p) => p.waterTypes.length && !p.waterTypes.includes("gelada"));
  if (f.refrigeracao) list = list.filter((p) => p.cooling === f.refrigeracao);
  if (f.compat) {
    const [b, m] = f.compat.split("|");
    const ok = new Set(partsFor(b, m).map((x) => x.product.slug));
    list = list.filter((p) => ok.has(p.slug));
  }
  const byPrice = (dir: 1 | -1) => (a: Product, b: Product) => {
    if (a.price == null && b.price == null) return 0;
    if (a.price == null) return 1;
    if (b.price == null) return -1;
    return (a.price - b.price) * dir;
  };
  if (f.ordem === "menor-preco") list.sort(byPrice(1));
  else if (f.ordem === "maior-preco") list.sort(byPrice(-1));
  else if (f.ordem === "nome") list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  else if (!f.q.trim()) list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller));
  return list;
}

export function CatalogBrowser({ fixedCategory }: { fixedCategory?: CategorySlug }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [f, setF] = useState<Filters>(() => read(new URLSearchParams(sp.toString()), fixedCategory));
  const [drawer, setDrawer] = useState(false);
  const [qInput, setQInput] = useState(f.q);

  // Mantém o estado em sincronia com a URL (voltar/avançar e links externos).
  useEffect(() => {
    const next = read(new URLSearchParams(sp.toString()), fixedCategory);
    setF(next);
    // Não apaga o espaço que o cliente acabou de digitar.
    setQInput((prev) => (prev.trim() === next.q.trim() ? prev : next.q));
  }, [sp, fixedCategory]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const update = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next);
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (!fixedCategory && next.categoria) params.set("categoria", next.categoria);
    if (next.marca.length) params.set("marca", next.marca.join(","));
    if (next.uso) params.set("uso", next.uso);
    if (next.agua) params.set("agua", next.agua);
    if (next.refrigeracao) params.set("refrigeracao", next.refrigeracao);
    if (next.compat) params.set("compat", next.compat);
    if (next.ordem !== "relevancia") params.set("ordem", next.ordem);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Debounce da busca digitada
  useEffect(() => {
    if (qInput.trim() === f.q.trim()) return;
    const t = setTimeout(() => update({ q: qInput }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInput]);

  const list = useMemo(() => apply(f), [f]);
  const tree = useMemo(() => equipmentTree(), []);
  const scope = f.categoria || fixedCategory;
  const showPurifierFilters = !scope || scope === "purificadores" || scope === "bebedouros";
  const showCompat = !scope || scope === "filtros-e-refis" || scope === "pecas-e-componentes" || scope === "mangueiras-e-acessorios";

  const activeCount =
    f.marca.length + (f.uso ? 1 : 0) + (f.agua ? 1 : 0) + (f.refrigeracao ? 1 : 0) + (f.compat ? 1 : 0) + (!fixedCategory && f.categoria ? 1 : 0);
  const clear = () => update({ categoria: fixedCategory ?? "", marca: [], uso: "", agua: "", refrigeracao: "", compat: "", q: "" });

  const brandCounts = (slug: string) => apply({ ...f, marca: [slug] }).length;

  const filtersUi = (
    <div className="space-y-8">
      {!fixedCategory && (
        <FilterGroup title="Categoria">
          <Radio name="categoria" value="" current={f.categoria} onChange={(v) => update({ categoria: v })} label="Todas" />
          {categories.map((c) => (
            <Radio key={c.slug} name="categoria" value={c.slug} current={f.categoria} onChange={(v) => update({ categoria: v })} label={c.name} />
          ))}
        </FilterGroup>
      )}
      <FilterGroup title="Fabricante">
        {brands.map((b) => {
          const checked = f.marca.includes(b.slug);
          return (
            <label key={b.slug} className="flex cursor-pointer items-center gap-3 py-1.5 text-[0.95rem] text-ink">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => update({ marca: checked ? f.marca.filter((m) => m !== b.slug) : [...f.marca, b.slug] })}
                className="size-[18px] accent-[var(--color-brand)]"
              />
              {b.name}
              <span className="ml-auto text-xs tabular-nums text-slate">{brandCounts(b.slug)}</span>
            </label>
          );
        })}
      </FilterGroup>
      {showPurifierFilters && (
        <>
          <FilterGroup title="Tipo de água">
            <Radio name="agua" value="" current={f.agua} onChange={(v) => update({ agua: v })} label="Todas" />
            <Radio name="agua" value="gelada" current={f.agua} onChange={(v) => update({ agua: v })} label="Natural e gelada" />
            <Radio name="agua" value="natural" current={f.agua} onChange={(v) => update({ agua: v })} label="Somente natural" />
          </FilterGroup>
          <FilterGroup title="Refrigeração">
            <Radio name="refrigeracao" value="" current={f.refrigeracao} onChange={(v) => update({ refrigeracao: v })} label="Todas" />
            <Radio name="refrigeracao" value="compressor" current={f.refrigeracao} onChange={(v) => update({ refrigeracao: v })} label="Compressor" />
            <Radio name="refrigeracao" value="eletronica" current={f.refrigeracao} onChange={(v) => update({ refrigeracao: v })} label="Eletrônica (termoelétrica)" />
            <Radio name="refrigeracao" value="sem-refrigeracao" current={f.refrigeracao} onChange={(v) => update({ refrigeracao: v })} label="Sem refrigeração" />
          </FilterGroup>
        </>
      )}
      <FilterGroup title="Aplicação">
        <Radio name="uso" value="" current={f.uso} onChange={(v) => update({ uso: v })} label="Todas" />
        <Radio name="uso" value="residencial" current={f.uso} onChange={(v) => update({ uso: v })} label="Residencial" />
        <Radio name="uso" value="comercial" current={f.uso} onChange={(v) => update({ uso: v })} label="Empresas e comércio" />
      </FilterGroup>
      {showCompat && (
        <FilterGroup title="Compatível com o purificador">
          <label htmlFor={`compat-${fixedCategory ?? "all"}`} className="sr-only">
            Modelo do purificador
          </label>
          <select
            id={`compat-${fixedCategory ?? "all"}`}
            value={f.compat}
            onChange={(e) => update({ compat: e.target.value })}
            className="h-12 w-full rounded-xl border border-ink/15 bg-white px-3 text-[0.95rem] text-ink"
          >
            <option value="">Qualquer modelo</option>
            {tree.map((g) => (
              <optgroup key={g.brand} label={g.brand}>
                {g.models
                  .filter((m) => m !== ALL_MODELS)
                  .map((m) => (
                    <option key={m} value={`${g.brand}|${m}`}>
                      {g.brand} {m}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <Link href={FINDER_HREF} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            Usar o localizador passo a passo
            <Icon name="arrow" className="size-3.5" />
          </Link>
        </FilterGroup>
      )}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      {/* Filtros — desktop */}
      <aside aria-label="Filtros" className="hidden lg:block">
        <div className="sticky top-[calc(var(--header-h)+var(--promo-h)+24px)] max-h-[calc(100vh-var(--header-h)-48px)] overflow-y-auto pb-6 pr-2">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-ink">Filtrar</p>
            {activeCount > 0 && (
              <button type="button" onClick={clear} className="text-sm font-semibold text-brand hover:underline">
                Limpar ({activeCount})
              </button>
            )}
          </div>
          {filtersUi}
        </div>
      </aside>

      <div>
        {/* Barra de busca + ordenação */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brand" />
            <label htmlFor="busca-catalogo" className="sr-only">
              Buscar no catálogo
            </label>
            <input
              id="busca-catalogo"
              type="search"
              value={qInput}
              onChange={(e) => setQInput(e.target.value)}
              placeholder="Nome, marca, modelo ou referência"
              enterKeyHint="search"
              className="h-13 w-full rounded-2xl border border-ink/12 bg-white pl-12 pr-4 text-base text-ink shadow-[0_10px_30px_-20px_rgba(4,20,38,.4)] outline-none transition-colors placeholder:text-slate/70 focus:border-brand"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="flex h-13 flex-1 items-center justify-center gap-2 rounded-2xl border border-ink/12 bg-white px-4 text-sm font-semibold text-ink lg:hidden"
            >
              <Icon name="filter" className="size-4 text-brand" />
              Filtros{activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-brand text-[0.7rem] text-white">{activeCount}</span>}
            </button>
            <label className="relative flex h-13 flex-1 items-center rounded-2xl border border-ink/12 bg-white sm:flex-none">
              <span className="sr-only">Ordenar por</span>
              <Icon name="sort" className="pointer-events-none absolute left-3.5 size-4 text-brand" />
              <select value={f.ordem} onChange={(e) => update({ ordem: e.target.value })} className="h-full w-full appearance-none rounded-2xl bg-transparent pl-10 pr-9 text-sm font-semibold text-ink">
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <Icon name="chevronDown" className="pointer-events-none absolute right-3 size-4 text-slate" />
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate" aria-live="polite">
          <span>
            <strong className="text-ink">{list.length}</strong> {list.length === 1 ? "produto" : "produtos"}
            {f.q.trim() && (
              <>
                {" "}
                para “<strong className="text-ink">{f.q.trim()}</strong>”
              </>
            )}
          </span>
          {f.compat && (
            <Chip onClear={() => update({ compat: "" })}>Compatível com {f.compat.replace("|", " ")}</Chip>
          )}
          {f.marca.map((m) => (
            <Chip key={m} onClear={() => update({ marca: f.marca.filter((x) => x !== m) })}>
              {brands.find((b) => b.slug === m)?.name}
            </Chip>
          ))}
          {f.agua && <Chip onClear={() => update({ agua: "" })}>{f.agua === "gelada" ? "Natural e gelada" : "Somente natural"}</Chip>}
          {f.refrigeracao && <Chip onClear={() => update({ refrigeracao: "" })}>Refrigeração: {f.refrigeracao.replace("sem-refrigeracao", "sem").replace("eletronica", "eletrônica")}</Chip>}
          {f.uso && <Chip onClear={() => update({ uso: "" })}>{f.uso === "comercial" ? "Empresas" : "Residencial"}</Chip>}
        </div>

        {list.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:gap-5 xl:grid-cols-3">
            {list.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} priority={i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-ink/15 bg-white p-10 text-center">
            <p className="font-display text-xl font-semibold text-ink">Nenhum produto com esses filtros.</p>
            <p className="mx-auto mt-2 max-w-md text-slate">Remova algum filtro ou envie o modelo do seu equipamento pelo WhatsApp — verificamos a disponibilidade para você.</p>
            <button type="button" onClick={clear} className="btn btn-ghost-light mt-6">
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      {/* Filtros — gaveta mobile */}
      {drawer && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-abyss/60 backdrop-blur-sm" onClick={() => setDrawer(false)} />
          <div className="reveal-fade absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-[28px] bg-white">
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <p className="font-display text-lg font-semibold text-ink">Filtrar produtos</p>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Fechar filtros" className="grid size-10 place-items-center rounded-full border border-ink/10 text-ink">
                <Icon name="close" className="size-5" />
              </button>
            </div>
            <div className="overflow-y-auto px-5 py-6">{filtersUi}</div>
            <div className="flex gap-3 border-t border-ink/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={clear} className="btn btn-ghost-light min-h-12 flex-1 text-sm">
                Limpar
              </button>
              <button type="button" onClick={() => setDrawer(false)} className="btn btn-primary min-h-12 flex-[1.6] text-sm">
                Ver {list.length} {list.length === 1 ? "produto" : "produtos"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-[0.68rem] text-slate">{title}</legend>
      {children}
    </fieldset>
  );
}

function Radio({ name, value, current, onChange, label }: { name: string; value: string; current: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-[0.95rem] text-ink">
      <input type="radio" name={name} value={value} checked={current === value} onChange={() => onChange(value)} className="size-[18px] accent-[var(--color-brand)]" />
      {label}
    </label>
  );
}

function Chip({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <button type="button" onClick={onClear} className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-[0.8rem] font-semibold text-brand-600 hover:bg-brand/15">
      {children}
      <Icon name="close" className="size-3.5" />
      <span className="sr-only">remover filtro</span>
    </button>
  );
}
