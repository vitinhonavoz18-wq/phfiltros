import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { FINDER_HREF } from "@/components/layout/nav";

/**
 * “Soluções para purificação de água” — o cliente escolhe pela necessidade
 * e cai no catálogo já filtrado.
 */
const needs = [
  {
    icon: "snow",
    title: "Quero água gelada em casa",
    text: "Purificadores com refrigeração por compressor ou eletrônica, para natural e gelada no mesmo aparelho.",
    href: "/produtos/purificadores?agua=gelada",
    cta: "Ver purificadores com água gelada",
  },
  {
    icon: "drop",
    title: "Só preciso de água natural filtrada",
    text: "Modelos compactos, sem refrigeração, que ocupam pouco espaço e consomem menos energia.",
    href: "/produtos/purificadores?agua=natural",
    cta: "Ver purificadores de água natural",
  },
  {
    icon: "cartridge",
    title: "Chegou a hora de trocar o refil",
    text: "Diga a marca e o modelo do seu purificador e mostramos apenas os refis com compatibilidade confirmada.",
    href: FINDER_HREF,
    cta: "Encontrar meu refil",
  },
  {
    icon: "building",
    title: "Água para escritório e comércio",
    text: "Bebedouros e purificadores de maior vazão para equipes, recepções e áreas de atendimento.",
    href: "/produtos?uso=comercial",
    cta: "Ver opções para empresas",
  },
  {
    icon: "gear",
    title: "Faltou uma peça ou acessório",
    text: "Mangueiras atóxicas, válvulas e pré-filtros para instalar ou recuperar o seu equipamento.",
    href: "/produtos/pecas-e-componentes",
    cta: "Ver peças e acessórios",
  },
  {
    icon: "tool",
    title: "Meu purificador parou de funcionar bem",
    text: "Vazão baixa, gosto estranho ou água sem gelar? Nossa equipe avalia e indica o reparo adequado.",
    href: "/servicos",
    cta: "Ver manutenção e reparo",
  },
];

export function HomeSolutions() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="relative overflow-hidden bg-ice py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow text-brand">Soluções para purificação de água</p>
          <h2 id="solucoes-title" className="font-display mt-3 text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.06] text-ink">
            Comece pelo que você precisa resolver.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate">Escolha a situação mais parecida com a sua e vá direto às opções certas — sem precisar entender de especificação técnica.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {needs.map((n, i) => (
            <li key={n.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}>
              <Link
                href={n.href}
                className="group flex h-full flex-col rounded-[24px] border border-ink/[.06] bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_70px_-40px_rgba(4,20,38,.45)] md:p-7"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-crystal text-white shadow-[0_12px_24px_-10px_rgba(0,123,219,.6)]">
                  <Icon name={n.icon} className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">{n.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{n.text}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand">
                  {n.cta} <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
