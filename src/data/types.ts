export type BrandSlug = "ibbl" | "soft" | "superzon";

export type CategorySlug = "purificadores" | "bebedouros" | "filtros-e-refis" | "mangueiras-e-acessorios" | "pecas-e-componentes";

export type Application = "residencial" | "comercial";
export type WaterType = "natural" | "gelada";
export type Cooling = "compressor" | "eletronica" | "sem-refrigeracao";
export type Availability = "em-estoque" | "sob-encomenda" | "consultar";

export type Variant = {
  /** Cor do acabamento ("" quando o produto não tem variação). */
  color: string;
  /** Código/referência do fabricante, quando publicado. */
  sku: string;
  images: string[];
};

export type Compatibility = {
  /** Marca do equipamento (ex.: "IBBL", "Soft Everest", "Consul"). */
  brand: string;
  models: string[];
  /** De onde veio a informação — exibido ao cliente. */
  source: string;
};

export type Product = {
  slug: string;
  brand: BrandSlug;
  category: CategorySlug;
  /** Nome comercial. */
  name: string;
  model: string;
  subtitle: string;
  summary: string;
  description: string[];
  highlights: string[];
  specs: { label: string; value: string }[];
  variants: Variant[];
  images: string[];
  references: string[];
  /** Somente para refis, filtros e peças: equipamentos compatíveis confirmados. */
  compatibleWith: Compatibility[];
  applications: Application[];
  waterTypes: WaterType[];
  cooling: Cooling | null;
  /** Preço da PH Filtros (R$). null = "Consultar preço". */
  price: number | null;
  availability: Availability;
  featured: boolean;
  bestSeller: boolean;
  source: { label: string; url: string };
};
