import Link from "next/link";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

const copy: Record<string, { title: string; text: string; message: string }> = {
  default: {
    title: "Não encontrou o que procurava?",
    text: "Trabalhamos com mais itens do que cabem no site. Envie o nome, o modelo ou uma foto e respondemos com disponibilidade e preço.",
    message: "Olá! Não encontrei no site o produto que procuro. Vocês podem me ajudar? Procuro: ",
  },
  "pecas-e-componentes": {
    title: "Precisa de outra peça?",
    text: "Torneira, bica, registro, reservatório, componente elétrico: envie o modelo do purificador e a foto da peça. Verificamos a reposição e, se precisar, fazemos a troca.",
    message: "Olá! Preciso de uma peça para o meu purificador. Modelo: ",
  },
  "mangueiras-e-acessorios": {
    title: "Vai instalar ou trocar o refil?",
    text: "Avaliamos a mangueira, as conexões e a pressão da rede na visita, para o seu purificador funcionar sem vazamentos.",
    message: "Olá! Preciso de mangueira/acessórios para o meu purificador. Modelo: ",
  },
};

/** Faixa de ajuda ao final das páginas do catálogo. */
export function HelpBand({ category = "default" }: { category?: string }) {
  const c = copy[category] ?? copy.default;
  return (
    <section className="bg-white pb-20 pt-4 md:pb-24">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-2 md:px-8">
        <div data-reveal className="flex flex-col rounded-[28px] bg-ice p-7 md:p-9">
          <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand shadow-sm">
            <Icon name="chat" className="size-6" />
          </span>
          <h2 className="font-display mt-5 text-2xl font-semibold tracking-tight text-ink">{c.title}</h2>
          <p className="mt-3 leading-relaxed text-slate">{c.text}</p>
          <WhatsAppLink location="help_band" label={c.title} message={c.message} className="btn btn-wa mt-7 self-start">
            <WhatsAppGlyph className="size-5" />
            Falar com um especialista
          </WhatsAppLink>
        </div>
        <div data-reveal style={{ ["--reveal-delay" as string]: "100ms" }} className="flex flex-col rounded-[28px] bg-ink p-7 text-white md:p-9">
          <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-crystal">
            <Icon name="wrench" className="size-6" />
          </span>
          <h2 className="font-display mt-5 text-2xl font-semibold tracking-tight">Instalação, troca de refil e manutenção</h2>
          <p className="mt-3 leading-relaxed text-white/65">Compre e instale com quem conhece o equipamento. Atendimento em Salvador e região.</p>
          <Link href="/servicos" className="btn btn-ghost-dark mt-7 self-start">
            Ver serviços
            <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
