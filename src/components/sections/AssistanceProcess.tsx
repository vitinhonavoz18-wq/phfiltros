import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

/** Sinais de que o purificador precisa de assistência + como funciona o atendimento. */
const signs = [
  { t: "Água com gosto ou cheiro diferente", m: "Olá! A água do meu purificador está com gosto/cheiro diferente. Marca/modelo: " },
  { t: "Vazão mais fraca que o normal", m: "Olá! A água do meu purificador está saindo fraca. Marca/modelo: " },
  { t: "Purificador gelando pouco", m: "Olá! Meu purificador está gelando pouco. Marca/modelo: " },
  { t: "Vazamento ou gotejamento", m: "Olá! Meu purificador está vazando/gotejando. Marca/modelo: " },
  { t: "Refil vencido ou sem data de troca", m: "Olá! Preciso trocar o refil do meu purificador. Marca/modelo: " },
  { t: "LED de troca de filtro aceso", m: "Olá! O aviso de troca de filtro do meu purificador acendeu. Marca/modelo: " },
];

const steps = [
  { t: "Conte o que está acontecendo", d: "Pelo WhatsApp: marca, modelo e o problema. Uma foto ou vídeo curto ajuda muito." },
  { t: "Receba a orientação", d: "Indicamos o serviço, o refil ou a peça certa e informamos o valor antes de agendar." },
  { t: "Agende o atendimento", d: "Combinamos o melhor dia e horário para você, em Salvador e região." },
  { t: "Purificador funcionando", d: "Serviço feito, testado e com orientação sobre os próximos cuidados." },
];

export function AssistanceProcess() {
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="sinais-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="eyebrow text-brand">Sinais de alerta</p>
          <h2 id="sinais-title" className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] text-ink">
            Quando chamar a assistência técnica?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">Toque no sintoma para falar com a gente já com a mensagem pronta. Quanto antes, mais simples costuma ser a solução.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {signs.map((s) => (
              <li key={s.t}>
                <WhatsAppLink
                  location="assistance_sign"
                  label={s.t}
                  message={s.m}
                  interest="Assistência técnica"
                  className="group flex h-full items-start gap-3 rounded-2xl border border-wa/15 bg-wa/[.06] p-4 text-[0.95rem] font-medium text-ink transition-colors hover:bg-wa hover:text-white"
                >
                  <WhatsAppGlyph className="mt-0.5 size-5 shrink-0 text-wa group-hover:text-white" />
                  <span className="flex-1">{s.t}</span>
                  <Icon name="arrowUpRight" className="mt-0.5 size-4 shrink-0 text-wa/70 group-hover:text-white" />
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <p className="eyebrow text-brand">Como funciona</p>
          <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.06] text-ink">Do primeiro contato ao purificador funcionando.</h2>
          <ol className="relative mt-8 space-y-6 border-l border-ink/10 pl-8">
            {steps.map((s, i) => (
              <li key={s.t} className="relative">
                <span className="absolute -left-[49px] grid size-9 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-white ring-4 ring-white">{i + 1}</span>
                <h3 className="font-display text-lg font-semibold text-ink">{s.t}</h3>
                <p className="mt-1 text-slate">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
