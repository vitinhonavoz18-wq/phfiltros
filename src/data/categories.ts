import type { CategorySlug } from "./types";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** Nome no singular, usado em frases. */
  singular: string;
  icon: string;
  headline: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  /** Imagem do card na página inicial. */
  image: string;
};

export const categories: Category[] = [
  {
    slug: "purificadores",
    name: "Purificadores",
    singular: "purificador",
    icon: "purifier",
    headline: "Purificadores de água para casa e empresa",
    intro:
      "Compare modelos com compressor, refrigeração eletrônica ou água natural das marcas IBBL, Soft Everest e Superzon. Filtre por tipo de água, refrigeração e uso — e fale com a gente para instalar.",
    seoTitle: "Purificadores de Água IBBL, Soft Everest e Superzon em Salvador",
    seoDescription:
      "Purificadores de água gelada e natural IBBL, Soft Everest e Superzon. Compare especificações oficiais, cores e modelos e solicite orçamento e instalação em Salvador.",
    image: "/produtos/soft-star-cereja-1.webp",
  },
  {
    slug: "filtros-e-refis",
    name: "Filtros e Refis",
    singular: "refil",
    icon: "cartridge",
    headline: "Filtros, refis e elementos filtrantes",
    intro:
      "Refis originais IBBL e Soft Everest e elementos de reposição Superzon, com compatibilidade informada pelo fabricante. Não sabe qual é o seu? Use o localizador de filtros.",
    seoTitle: "Refil para Purificador IBBL, Soft Everest e Superzon em Salvador",
    seoDescription:
      "Refis e elementos filtrantes para purificadores IBBL, Soft Everest, Superzon e Consul. Veja a compatibilidade oficial e solicite a troca do refil em Salvador.",
    image: "/produtos/refil-ibbl-natural-c3-1.webp",
  },
  {
    slug: "bebedouros",
    name: "Bebedouros",
    singular: "bebedouro",
    icon: "bottle",
    headline: "Bebedouros de garrafão",
    intro: "Água natural e gelada para onde não há ponto de água: bebedouros de mesa para garrafões de 10 e 20 litros.",
    seoTitle: "Bebedouro de Garrafão IBBL em Salvador",
    seoDescription: "Bebedouro de mesa IBBL Compact FN2000 para garrafões de 10 e 20 litros, com água natural e gelada. Solicite orçamento em Salvador.",
    image: "/produtos/ibbl-compact-fn2000-branco-1.webp",
  },
  {
    slug: "mangueiras-e-acessorios",
    name: "Mangueiras e Acessórios",
    singular: "acessório",
    icon: "hose",
    headline: "Mangueiras e acessórios para purificadores",
    intro: "Itens para instalar e manter o purificador funcionando bem, como mangueira atóxica vendida por metro.",
    seoTitle: "Mangueira para Purificador de Água e Acessórios em Salvador",
    seoDescription: "Mangueira atóxica para purificador e acessórios de instalação. Consulte disponibilidade e solicite instalação com a PH Filtros em Salvador.",
    image: "/produtos/mangueira-atoxica-soft-everest-1.webp",
  },
  {
    slug: "pecas-e-componentes",
    name: "Peças e Componentes",
    singular: "peça",
    icon: "gear",
    headline: "Peças e componentes de reposição",
    intro:
      "Componentes que protegem e mantêm o seu equipamento, como a válvula reguladora de pressão. Precisa de outra peça? Envie o modelo do purificador e verificamos para você.",
    seoTitle: "Peças para Purificador de Água e Válvula Reguladora em Salvador",
    seoDescription: "Peças e componentes para purificadores de água, como válvula reguladora de pressão. Consulte outras peças pelo WhatsApp da PH Filtros.",
    image: "/produtos/valvula-reguladora-pressao-soft-everest-1.webp",
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<CategorySlug, Category>;
