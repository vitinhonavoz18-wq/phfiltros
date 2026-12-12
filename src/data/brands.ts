import type { BrandSlug } from "./types";

/**
 * Marcas trabalhadas pela PH Filtros.
 * Textos baseados nos sites oficiais. Não afirmar "revenda autorizada"
 * ou parcerias sem confirmação documental da PH Filtros.
 */
export type Brand = {
  slug: BrandSlug;
  name: string;
  /** Nome curto para chips e filtros. */
  short: string;
  tagline: string;
  intro: string;
  lines: { title: string; text: string }[];
  /** Cor de acento usada nos selos tipográficos da marca. */
  accent: string;
  heroImage: string;
  officialUrl: string;
};

export const brands: Brand[] = [
  {
    slug: "ibbl",
    name: "IBBL",
    short: "IBBL",
    tagline: "Purificadores com compressor e eletrônicos, refis Girou Trocou e bebedouros.",
    intro:
      "A linha IBBL reúne purificadores refrigerados por compressor (FR600, Due, Viváx), modelos eletrônicos compactos da família E-Due, purificadores de água natural e refis originais com o sistema “Girou Trocou”, que dispensa ferramentas na troca.",
    lines: [
      { title: "Refrigerados por compressor", text: "FR600 Speciale, FR600 Exclusive, Due, Viváx Pro, Viváx Touch e Viváx Defense." },
      { title: "Eletrônicos e compactos", text: "E-Due, Novo E-Due, E-Due Touch, E-Due Freedom, E-Due Equilibrium e Due Electronic." },
      { title: "Refis originais", text: "Natural C+3, Protection CZ+7, Pure A+1, Balance, Natural Max, Natural Plus e linha Mini." },
    ],
    accent: "#0a6fd0",
    heroImage: "/produtos/ibbl-fr600-exclusive-prata-1.webp",
    officialUrl: "https://www.ibbl.com.br/",
  },
  {
    slug: "soft",
    name: "Soft Everest",
    short: "Soft",
    tagline: "Purificadores Soft Everest em várias cores, refil original 2 em 1 e acessórios.",
    intro:
      "A marca Soft passou a se chamar Soft Everest. A linha combina purificadores com compressor (Star, Plus, Slim, Fit e Foz), o compacto Baby de água natural, o Refil Original 2 em 1 e acessórios como pré-filtro, válvula reguladora de pressão e mangueira atóxica.",
    lines: [
      { title: "Água gelada com compressor", text: "Star, Plus, Slim, Fit e Foz — este último com Selo Classe A de eficiência energética." },
      { title: "Água natural sem energia", text: "Soft Everest Baby: compacto, fluxo contínuo e zero consumo de energia elétrica." },
      { title: "Refil e acessórios", text: "Refil Original 2 em 1, pré-filtro, válvula reguladora de pressão e mangueira atóxica." },
    ],
    accent: "#c8102e",
    heroImage: "/produtos/soft-star-cereja-1.webp",
    officialUrl: "https://www.softpurificador.com.br/",
  },
  {
    slug: "superzon",
    name: "Superzon",
    short: "Superzon",
    tagline: "Purificadores com água alcalina e ozônio e elementos filtrantes de reposição.",
    intro:
      "A Superzon oferece purificadores com refil alcalino e função de ozonização da água (Toplife, BlueOxi e Prime) e uma linha de elementos filtrantes de reposição para diversos equipamentos, como FR 600, Atlantis, Avanti e Consul.",
    lines: [
      { title: "Água alcalina e ozônio", text: "Toplife (gelada), BlueOxi (natural) e Prime, com botão de ozonização." },
      { title: "Elementos de reposição", text: "FR 600, FRQ 600, Atlantis, Avanti, Consul, Consul Facilite, CZ+7 e outros." },
      { title: "Refil Alcalino", text: "Eleva o pH da água para a faixa de 8,5 a 9,5, segundo o fabricante." },
    ],
    accent: "#1597d4",
    heroImage: "/produtos/superzon-toplife-preto-1.webp",
    officialUrl: "https://www.superzonbrasil.com.br/",
  },
];

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b])) as Record<BrandSlug, Brand>;
