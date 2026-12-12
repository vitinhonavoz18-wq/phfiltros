import Link from "next/link";
import { categories } from "@/data/categories";
import { productsByCategory } from "@/data/catalog";
import { Icon } from "@/components/ui/Icon";

/** “Categorias mais procuradas” — atalhos visuais para o catálogo. */
export function HomeCategories() {
  return (
    <section id="categorias" aria-labelledby="categorias-title" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <p className="eyebrow text-brand">Catálogo para compra</p>
            <h2 id="categorias-title" className="font-display mt-3 max-w-2xl text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.06] text-ink">
              Precisa comprar? Do purificador completo à peça que faltava.
            </h2>
          </div>
          <Link data-reveal href="/produtos" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-600">
            Ver catálogo completo <Icon name="arrow" className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((c, i) => {
            const count = productsByCategory(c.slug).length;
            const big = i < 2;
            return (
              <li key={c.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }} className={big ? "col-span-2 lg:col-span-3" : "col-span-1 lg:col-span-2"}>
                <Link
                  href={`/produtos/${c.slug}`}
                  className="group relative flex h-full min-h-[180px] overflow-hidden rounded-[24px] border border-ink/[.06] bg-[radial-gradient(120%_100%_at_100%_0%,#ffffff_0%,#eaf2f9_70%)] p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_-35px_rgba(4,20,38,.45)] md:p-7"
                >
                  <div className={`relative z-10 flex flex-col ${big ? "max-w-[58%]" : "w-full pt-16 md:max-w-[60%] md:pt-0"}`}>
                    <span className="grid size-10 place-items-center rounded-xl bg-white text-brand shadow-sm ring-1 ring-ink/5">
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <h3 className={`mt-4 font-display font-semibold leading-tight tracking-tight text-ink ${big ? "text-2xl md:text-[1.7rem]" : "text-lg md:text-xl"}`}>{c.name}</h3>
                    <span className="mt-1 text-sm text-slate">{count} {count === 1 ? "item" : "itens"}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
                      Ver produtos <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt=""
                    width={600}
                    height={600}
                    loading="lazy"
                    className={`pointer-events-none absolute bottom-0 right-0 object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105 ${big ? "h-[95%] w-[48%]" : "right-2 top-2 h-20 w-20 md:bottom-0 md:right-0 md:top-auto md:h-[85%] md:w-[55%]"}`}
                  />
                </Link>
              </li>
            );
          })}
          <li data-reveal style={{ ["--reveal-delay" as string]: "360ms" }} className="col-span-1 lg:col-span-2">
            <Link
              href="/servicos"
              className="group relative flex h-full min-h-[180px] flex-col overflow-hidden rounded-[24px] bg-deep p-5 text-white transition-all duration-500 hover:-translate-y-1 md:p-7"
            >
              <span aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/40 blur-3xl" />
              <span className="relative grid size-10 place-items-center rounded-xl bg-white/10 text-crystal">
                <Icon name="tool" className="size-5" />
              </span>
              <h3 className="relative mt-4 font-display text-lg font-semibold leading-tight md:text-xl">Assistência Técnica</h3>
              <span className="relative mt-1 text-sm text-white/60">Instalação, troca de refil e reparo</span>
              <span className="relative mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-crystal">
                Ver serviços <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
