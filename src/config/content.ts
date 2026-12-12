import { site } from "./site";

/**
 * ============================================================
 *  CONTEÚDO EDITÁVEL — serviços, FAQ e depoimentos
 * ============================================================
 *  Produtos, marcas e categorias ficam em src/data/.
 *
 *  `confirmed: false` = serviço sugerido, ainda não validado
 *  com a PH Filtros. Revise antes de publicar (ver PENDENCIAS.md).
 * ============================================================
 */

export type IconKey =
  | "faucet"
  | "purifier"
  | "building"
  | "system"
  | "cartridge"
  | "wrench"
  | "chat"
  | "install"
  | "calendar"
  | "refresh"
  | "sliders"
  | "home"
  | "tool";

export type Service = {
  slug: string;
  name: string;
  /** Frase curta: o problema que o serviço resolve. */
  pain: string;
  description: string;
  includes: string[];
  icon: IconKey;
  whatsappMessage: string;
  confirmed: boolean;
};

/**
 * SERVIÇOS — ⚠️ confirmar com a PH Filtros quais são oferecidos (campo `confirmed`)
 * e se há marcas/modelos que não são atendidos.
 */
export const services: Service[] = [
  {
    slug: "manutencao-de-purificadores",
    name: "Manutenção de purificadores",
    pain: "Água com gosto diferente, vazão fraca ou gelando pouco?",
    description:
      "Avaliamos o equipamento, identificamos a causa e fazemos a manutenção. A manutenção preventiva ajuda a manter o desempenho e evitar surpresas.",
    includes: ["Diagnóstico do equipamento", "Higienização conforme o fabricante", "Verificação de vazão e refrigeração", "Relatório do que foi feito"],
    icon: "calendar",
    whatsappMessage: "Olá! Meu purificador precisa de manutenção. Marca/modelo e o que está acontecendo: ",
    confirmed: false,
  },
  {
    slug: "reparo-de-equipamentos",
    name: "Reparo de equipamentos",
    pain: "Purificador vazando, sem gelar ou sem ligar?",
    description:
      "Fazemos o diagnóstico e apresentamos o orçamento do reparo antes de qualquer serviço. Você decide com o valor em mãos.",
    includes: ["Diagnóstico técnico", "Orçamento antes do reparo", "Peças compatíveis com o modelo", "Teste final"],
    icon: "wrench",
    whatsappMessage: "Olá! Preciso de reparo no meu purificador. Marca/modelo e o defeito: ",
    confirmed: false,
  },
  {
    slug: "troca-de-refis",
    name: "Troca de refis",
    pain: "Perdeu a conta de quando trocou o refil pela última vez?",
    description:
      "Levamos o refil compatível com o seu modelo e fazemos a troca no prazo indicado pelo fabricante. Você não precisa descobrir sozinho qual refil comprar.",
    includes: ["Refil compatível com o seu modelo", "Troca e teste de funcionamento", "Avaliação da mangueira e conexões", "Lembrete do próximo prazo"],
    icon: "refresh",
    whatsappMessage: "Olá! Preciso trocar o refil do meu purificador. Marca/modelo: ",
    confirmed: false,
  },
  {
    slug: "substituicao-de-componentes",
    name: "Substituição de componentes",
    pain: "Torneira, bica, válvula ou mangueira com defeito?",
    description:
      "Substituímos componentes como mangueiras, válvulas reguladoras de pressão, torneiras e conexões, conforme a disponibilidade de peças para o seu modelo.",
    includes: ["Identificação da peça", "Verificação de disponibilidade", "Substituição e teste", "Orientação de uso"],
    icon: "tool",
    whatsappMessage: "Olá! Preciso substituir uma peça do meu purificador. Marca/modelo e peça: ",
    confirmed: false,
  },
  {
    slug: "instalacao-de-purificadores",
    name: "Instalação de purificadores",
    pain: "Comprou o purificador e não quer correr risco de vazamento?",
    description:
      "Instalamos seu purificador na bancada ou na parede, conectado à rede de água, seguindo o manual do fabricante. Verificamos a pressão e indicamos a válvula reguladora quando necessário.",
    includes: ["Ligação à rede hidráulica", "Fixação em bancada ou parede", "Verificação de pressão e vazamentos", "Orientação de uso"],
    icon: "install",
    whatsappMessage: "Olá! Gostaria de agendar a instalação de um purificador. Marca/modelo: ",
    confirmed: false,
  },
  {
    slug: "orientacao-manutencao-preventiva",
    name: "Orientação sobre manutenção preventiva",
    pain: "Quer que o equipamento dure mais e funcione sempre bem?",
    description:
      "Explicamos os cuidados do dia a dia, os prazos de troca do seu refil e os sinais de que algo precisa de atenção — para residências e empresas.",
    includes: ["Prazos de troca do seu modelo", "Cuidados de higienização", "Sinais de alerta", "Plano para empresas"],
    icon: "chat",
    whatsappMessage: "Olá! Gostaria de orientação sobre a manutenção preventiva do meu purificador. Marca/modelo: ",
    confirmed: false,
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Como descubro qual refil serve no meu purificador?",
    a: "Use o localizador “Encontre o filtro ideal”: escolha a marca e o modelo do equipamento e mostramos os refis com compatibilidade confirmada pelo fabricante. Se o seu modelo não aparecer, envie uma foto da etiqueta pelo WhatsApp e identificamos para você.",
  },
  {
    q: "Quando devo trocar o refil?",
    a: "Cada fabricante indica um prazo: os refis IBBL, por exemplo, variam de 3.000 litros ou 6 meses até 6.000 litros, conforme o modelo; o refil Soft Everest tem até 4.000 litros, com troca recomendada entre 9 e 12 meses. Vazão mais fraca ou mudança de gosto e odor também indicam que é hora de trocar.",
  },
  {
    q: "Qual a diferença entre refrigeração por compressor e eletrônica?",
    a: "O compressor funciona como o de uma geladeira e costuma gelar mais água por hora — indicado para famílias maiores e empresas. A refrigeração eletrônica (termoelétrica) é mais compacta e silenciosa, com menor capacidade de água gelada. Na ficha de cada produto você vê a capacidade informada pelo fabricante.",
  },
  {
    q: "Vocês instalam o purificador?",
    a: "Sim. Fazemos a instalação em bancada ou parede, com verificação de pressão e vazamentos. Também fazemos troca de refil, manutenção e reparo. Solicite pelo WhatsApp informando a marca e o modelo.",
  },
  {
    q: "Quais marcas vocês trabalham?",
    a: "No site você encontra produtos IBBL, Soft Everest e Superzon, além de elementos filtrantes de reposição para outros equipamentos, como Consul. Se procura outra marca, consulte a gente.",
  },
  {
    q: "Como faço o pedido ou peço um orçamento?",
    a: "Clique em “Solicitar orçamento” na página do produto: a mensagem já chega no WhatsApp com o nome, a marca e o modelo, e respondemos com preço, disponibilidade e prazo.",
  },
  {
    q: "Vocês atendem Salvador e região?",
    a: "Sim. A PH Filtros atende Salvador e região. Para confirmar o atendimento no seu bairro ou cidade, fale com a gente pelo WhatsApp.",
  },
  {
    q: "Atendem empresas?",
    a: "Sim. Indicamos equipamentos de maior capacidade, como os modelos com compressor e bebedouros, e organizamos a rotina de troca de refis e manutenção da sua empresa.",
  },
];

/**
 * DEPOIMENTOS — preencha SOMENTE com avaliações reais e autorizadas.
 * Enquanto a lista estiver vazia, a seção de prova social fica oculta.
 */
export const testimonials: { name: string; text: string; source: string; rating?: number }[] = [];

/**
 * Textos da primeira dobra da página inicial.
 * Troque `activeHeroVariant` para "principal" (loja) ou "marcas" para usar a comunicação que destaca
 * a variedade de marcas (útil em campanhas de mídia paga por marca).
 */
export const heroVariants = {
  assistencia: {
    eyebrow: "Assistência técnica em purificadores de água",
    titleA: "Assistência técnica",
    titleB: "para o seu purificador de água.",
    subtitle:
      `Manutenção, reparo, troca de refil e instalação em Salvador e região, com mais de ${site.yearsOfExperience} anos de experiência em filtragem. Conte o problema pelo WhatsApp e receba a orientação de um especialista.`,
  },
  principal: {
    eyebrow: "Purificadores, refis, peças e manutenção",
    titleA: "Água pura, qualidade",
    titleB: "e confiança em cada detalhe.",
    subtitle:
      "Encontre filtros, refis, purificadores, acessórios e serviços especializados para manter sua água sempre bem cuidada.",
  },
  marcas: {
    eyebrow: "IBBL · Soft Everest · Superzon",
    titleA: "As marcas que você procura.",
    titleB: "O refil certo para o seu aparelho.",
    subtitle:
      "Purificadores, refis originais e elementos compatíveis das principais marcas, com orientação de quem entende de filtragem para você comprar sem erro.",
  },
} as const;

export const activeHeroVariant: keyof typeof heroVariants = "assistencia";
