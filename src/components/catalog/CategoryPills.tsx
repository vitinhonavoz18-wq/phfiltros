import Link from "next/link";
import { categories } from "@/data/categories";
import { productsByCategory } from "@/data/catalog";
import { Icon } from "@/components/ui/Icon";
import { FINDER_HREF } from "@/components/layout/nav";

/** Atalhos de categoria exibidos no topo das páginas do catálogo. */
export function CategoryPills({ active }: { active?: string }) {
  return (
    <nav aria-label="Categorias" className="no-scrollbar reveal-fade -mx-5 mt-9 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" style={{ animationDelay: "380ms" }}>
      <Link
        href="/produtos"
        aria-current={!active ? "page" : undefined}
        className="shrink-0 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-crystal aria-[current=page]:border-crystal aria-[current=page]:bg-crystal aria-[current=page]:text-abyss"
      >
        Todos
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/produtos/${c.slug}`}
          aria-current={active === c.slug ? "page" : undefined}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-crystal aria-[current=page]:border-crystal aria-[current=page]:bg-crystal aria-[current=page]:text-abyss"
        >
          <Icon name={c.icon} className="size-4" />
          {c.name}
          <span className="text-xs opacity-60">{productsByCategory(c.slug).length}</span>
        </Link>
      ))}
      <Link href={FINDER_HREF} className="flex shrink-0 items-center gap-2 rounded-full bg-white/[.08] px-4 py-2.5 text-sm font-semibold text-crystal transition-colors hover:bg-white/[.14]">
        <Icon name="cartridge" className="size-4" />
        Encontre seu filtro
      </Link>
    </nav>
  );
}
