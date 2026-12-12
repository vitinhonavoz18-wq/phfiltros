/**
 * ============================================================
 *  CATÁLOGO DE PRODUTOS — PH FILTROS (gerado a partir dos sites oficiais)
 * ============================================================
 *  Fontes: ibbl.com.br, softpurificador.com.br e superzonbrasil.com.br
 *  (coleta em dezembro/2026). Cada produto traz o link da fonte em `source`.
 *
 *  CAMPOS ADMINISTRATIVOS (preencher pela PH Filtros):
 *   - price: preço de venda da PH Filtros em reais (ex.: 1299.9).
 *     null = o site mostra "Consultar preço" e o botão de orçamento.
 *   - availability: "em-estoque" | "sob-encomenda" | "consultar".
 *   - featured / bestSeller: destaques da página inicial.
 *
 *  NÃO invente especificações ou compatibilidades: use somente dados do
 *  fabricante. Fotos ficam em /public/produtos/.
 * ============================================================
 */
import type { Product } from "./types";

export const products: Product[] = [
  {
    "slug": "purificador-ibbl-fr600-speciale",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL FR600 Speciale",
    "model": "FR600 Speciale",
    "subtitle": "Água natural e gelada com compressor e grande vazão",
    "variants": [
      {
        "color": "Branco",
        "sku": "52011001",
        "images": [
          "/produtos/ibbl-fr600-speciale-branco-1.webp",
          "/produtos/ibbl-fr600-speciale-branco-2.webp",
          "/produtos/ibbl-fr600-speciale-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "52071001",
        "images": [
          "/produtos/ibbl-fr600-speciale-prata-1.webp"
        ]
      }
    ],
    "summary": "Robusto, com refrigeração por compressor e grande vazão: indicado pelo fabricante para grandes famílias e empresas.",
    "description": [
      "O FR600 Speciale é o modelo da IBBL pensado para quem consome muita água ao longo do dia. Tem refrigeração por compressor, água natural e gelada e grande vazão de acionamento.",
      "Segundo a IBBL, pode ser instalado em ambientes internos e externos e utiliza refil com sistema “Girou, Trocou”, que facilita a substituição.",
      "Atenção (fabricante): pressão mínima necessária de 4 m.c.a."
    ],
    "highlights": [
      "Água natural e gelada",
      "Grande Vazão de Água",
      "Alta capacidade de refrigeração",
      "Ambientes Internos e Externos",
      "Visor Transparente"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "FR600 Speciale"
      },
      {
        "label": "Capacidade interna",
        "value": "2,1L"
      },
      {
        "label": "Água gelada",
        "value": "1.24 L por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-fr-600-speciale-127v-60hz-tipo-domestico-prata-52071001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "bestSeller": false,
    "images": [
      "/produtos/ibbl-fr600-speciale-branco-1.webp",
      "/produtos/ibbl-fr600-speciale-branco-2.webp",
      "/produtos/ibbl-fr600-speciale-branco-3.webp"
    ],
    "references": [
      "52011001",
      "52071001"
    ]
  },
  {
    "slug": "purificador-ibbl-fr600-exclusive",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL FR600 Exclusive",
    "model": "FR600 Exclusive",
    "subtitle": "Compressor ecológico e aviso inteligente de troca do refil",
    "variants": [
      {
        "color": "Branco",
        "sku": "53011001",
        "images": [
          "/produtos/ibbl-fr600-exclusive-branco-1.webp",
          "/produtos/ibbl-fr600-exclusive-branco-2.webp",
          "/produtos/ibbl-fr600-exclusive-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "53071001",
        "images": [
          "/produtos/ibbl-fr600-exclusive-prata-1.webp"
        ]
      }
    ],
    "summary": "Água natural e gelada com Eco Compressor e LED que avisa a hora de trocar o refil.",
    "description": [
      "O FR600 Exclusive combina eficiência, praticidade e robustez para casa ou empresa, com água natural e gelada.",
      "Tem Troca de Refil Inteligente: o LED fica vermelho para avisar que o refil precisa ser trocado (informação do fabricante)."
    ],
    "highlights": [
      "Água natural e gelada",
      "Grande Vazão de Água",
      "Eco Compressor",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "FR600 Exclusive"
      },
      {
        "label": "Capacidade interna",
        "value": "2,1L"
      },
      {
        "label": "Água gelada",
        "value": "1,1L por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-fr-600-exclusive-127v-60hz-tipo-domestico-prata-53071001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "images": [
      "/produtos/ibbl-fr600-exclusive-branco-1.webp",
      "/produtos/ibbl-fr600-exclusive-branco-2.webp",
      "/produtos/ibbl-fr600-exclusive-branco-3.webp"
    ],
    "references": [
      "53011001",
      "53071001"
    ]
  },
  {
    "slug": "purificador-ibbl-due-compressor",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Due com Compressor",
    "model": "Due",
    "subtitle": "Gela de verdade, com alavanca única de temperatura e saída",
    "variants": [
      {
        "color": "Branco",
        "sku": "A10011001",
        "images": [
          "/produtos/ibbl-due-branco-1.webp",
          "/produtos/ibbl-due-branco-2.webp",
          "/produtos/ibbl-due-branco-3.webp"
        ]
      },
      {
        "color": "Grafite",
        "sku": "A10061001",
        "images": [
          "/produtos/ibbl-due-grafite-1.webp"
        ]
      }
    ],
    "summary": "Compressor ecológico, alavanca versátil e filtro Natural C+3 de fábrica.",
    "description": [
      "O Novo Due é um purificador completo, com compressor ecológico que, segundo a IBBL, economiza energia e gela a água de verdade.",
      "A alavanca de acionamento permite escolher a temperatura e liberar a água no mesmo lugar. Sai de fábrica com o filtro Natural C+3, que retém impurezas, reduz o cloro livre e elimina sabores e odores indesejados."
    ],
    "highlights": [
      "Refrigeração por compressor",
      "Alavanca Versátil",
      "Nanotecnologia",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Due"
      },
      {
        "label": "Capacidade interna",
        "value": "1,3L"
      },
      {
        "label": "Água gelada",
        "value": "940ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "bestSeller": true,
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-refrigerado-due-127-v-60-hz-grafite-a10061001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-due-branco-1.webp",
      "/produtos/ibbl-due-branco-2.webp",
      "/produtos/ibbl-due-branco-3.webp"
    ],
    "references": [
      "A10011001",
      "A10061001"
    ]
  },
  {
    "slug": "purificador-ibbl-due-electronic",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Due Electronic",
    "model": "Due Electronic",
    "subtitle": "Refrigeração termoelétrica e tensão Full Range",
    "variants": [
      {
        "color": "Branco",
        "sku": "A15013001",
        "images": [
          "/produtos/ibbl-due-electronic-branco-1.webp",
          "/produtos/ibbl-due-electronic-branco-2.webp",
          "/produtos/ibbl-due-electronic-branco-3.webp"
        ]
      },
      {
        "color": "Grafite",
        "sku": "A15063001",
        "images": [
          "/produtos/ibbl-due-electronic-grafite-1.webp"
        ]
      }
    ],
    "summary": "Lançamento IBBL com refrigeração eletrônica, alavanca versátil e sistema Girou Trocou.",
    "description": [
      "Versão com refrigeração termoelétrica (eletrônica) da linha Due, com água natural e gelada e alavanca versátil.",
      "Indicado para quem quer um purificador compacto, sem compressor, com a praticidade do refil Girou Trocou."
    ],
    "highlights": [
      "Refrigeração Termoelétrica",
      "Água natural e gelada",
      "Alavanca Versátil",
      "Sistema Girou Trocou"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Due Eletronic"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-de-agua-due-electronic-grafite-full-range/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-due-electronic-branco-1.webp",
      "/produtos/ibbl-due-electronic-branco-2.webp",
      "/produtos/ibbl-due-electronic-branco-3.webp"
    ],
    "references": [
      "A15013001",
      "A15063001"
    ]
  },
  {
    "slug": "purificador-ibbl-e-due",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL E-Due",
    "model": "E-due",
    "subtitle": "Modelo slim com refrigeração eletrônica e bica articulável",
    "variants": [
      {
        "color": "Prata",
        "sku": "79073001",
        "images": [
          "/produtos/ibbl-e-due-prata-1.webp",
          "/produtos/ibbl-e-due-prata-2.webp",
          "/produtos/ibbl-e-due-prata-3.webp"
        ]
      }
    ],
    "summary": "Slim e bivolt, com botão misturador, bica articulável e LED de troca de filtro.",
    "description": [
      "O E-Due tem refrigeração termoelétrica, design slim e bica articulável — ocupa pouco espaço na bancada.",
      "O botão misturador permite ajustar a temperatura da água e o LED indica a hora de trocar o filtro."
    ],
    "highlights": [
      "Refrigeração Termoelétrica",
      "Botão Misturador",
      "Bica Articulável",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "E-due"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-e-due-prata-full-range-79073001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-e-due-prata-1.webp",
      "/produtos/ibbl-e-due-prata-2.webp",
      "/produtos/ibbl-e-due-prata-3.webp"
    ],
    "references": [
      "79073001"
    ]
  },
  {
    "slug": "purificador-ibbl-novo-e-due",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Novo E-Due",
    "model": "Novo E-due",
    "subtitle": "Slim, Full Range e indicado para até 4 pessoas",
    "variants": [
      {
        "color": "Branco",
        "sku": "A02013001",
        "images": [
          "/produtos/ibbl-novo-e-due-branco-1.webp",
          "/produtos/ibbl-novo-e-due-branco-2.webp",
          "/produtos/ibbl-novo-e-due-branco-3.webp"
        ]
      }
    ],
    "summary": "Refrigeração eletrônica, refil bacteriostático e redução de cloro livre, em versão slim.",
    "description": [
      "Com refrigeração eletrônica e design slim, o Novo E-Due é indicado pela IBBL para atender às necessidades diárias de até 4 pessoas.",
      "Opera em tensão Full Range (127 V a 220 V), com controle eletrônico de temperatura."
    ],
    "highlights": [
      "Refrigeração eletrônica",
      "Refil bacteriostático",
      "Redução de cloro livre",
      "Tensão Full Range (127 V a 220 V)"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Novo E-due"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000L ou 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Mesa e Parede (Com Suporte Adicional)"
      },
      {
        "label": "Tensão",
        "value": "Full Range (127v a 220v)"
      },
      {
        "label": "Potência (W)",
        "value": "58"
      },
      {
        "label": "Consumo (kWh/mês)",
        "value": "8"
      },
      {
        "label": "Pressão de trabalho",
        "value": "5 a 50mca"
      },
      {
        "label": "Dimensões sem embalagem (mm)",
        "value": "374 x 160 x 465"
      },
      {
        "label": "Peso líquido (kg)",
        "value": "3,8"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      },
      {
        "label": "Temperatura de resfriamento",
        "value": "10°C / 50°F"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-novo-e-due-branco-full-range-a02013001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-novo-e-due-branco-1.webp",
      "/produtos/ibbl-novo-e-due-branco-2.webp",
      "/produtos/ibbl-novo-e-due-branco-3.webp"
    ],
    "references": [
      "A02013001"
    ]
  },
  {
    "slug": "purificador-ibbl-e-due-touch",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL E-Due Touch",
    "model": "E-Due Touch",
    "subtitle": "Painel touch e filtro Balance Equilibrium de fábrica",
    "variants": [
      {
        "color": "Branco",
        "sku": "A06013001",
        "images": [
          "/produtos/ibbl-e-due-touch-branco-1.webp",
          "/produtos/ibbl-e-due-touch-branco-2.webp"
        ]
      }
    ],
    "summary": "Um toque para escolher entre água natural ou gelada, com filtro que equilibra o pH.",
    "description": [
      "O E-Due Touch une tecnologia e praticidade: com o painel touch, basta um toque para escolher entre água natural ou gelada.",
      "Vem equipado com o Filtro Balance Equilibrium, que, segundo a IBBL, reduz o cloro, elimina impurezas, odores e sabores indesejáveis e equilibra o pH da água."
    ],
    "highlights": [
      "Refrigeração Termoelétrica",
      "Acionamento Touch",
      "Sistema Girou Trocou",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Novo E-due"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-de-agua-ibbl-e-due-touch-eletronico-branco-bivolt/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-e-due-touch-branco-1.webp",
      "/produtos/ibbl-e-due-touch-branco-2.webp"
    ],
    "references": [
      "A06013001"
    ]
  },
  {
    "slug": "purificador-ibbl-e-due-freedom",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL E-Due Freedom",
    "model": "E-due Freedom",
    "subtitle": "Com tanque de água: liberdade para instalar onde quiser",
    "variants": [
      {
        "color": "Branco",
        "sku": "A07013001",
        "images": [
          "/produtos/ibbl-e-due-freedom-branco-1.webp",
          "/produtos/ibbl-e-due-freedom-branco-2.webp",
          "/produtos/ibbl-e-due-freedom-branco-3.webp"
        ]
      },
      {
        "color": "Grafite",
        "sku": "A07063001",
        "images": [
          "/produtos/ibbl-e-due-freedom-grafite-1.webp"
        ]
      }
    ],
    "summary": "Refrigeração eletrônica, acionamento touch e exclusivo tanque de água.",
    "description": [
      "O E-Due Freedom tem refrigeração eletrônica, acionamento touch e a praticidade do tanque de água, em um modelo slim de design moderno.",
      "É o modelo destacado como “mais vendido” no site oficial da IBBL."
    ],
    "highlights": [
      "Refrigeração Termoelétrica",
      "Acionamento Touch",
      "Exclusivo Tanque de Água",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "E-due Freedom"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "bestSeller": true,
    "featured": true,
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-e-due-freedom-grafite-full-range-a07063001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-e-due-freedom-branco-1.webp",
      "/produtos/ibbl-e-due-freedom-branco-2.webp",
      "/produtos/ibbl-e-due-freedom-branco-3.webp"
    ],
    "references": [
      "A07013001",
      "A07063001"
    ]
  },
  {
    "slug": "purificador-ibbl-e-due-equilibrium",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL E-Due Equilibrium",
    "model": "E-due Equilibrium",
    "subtitle": "Refrigeração eletrônica e filtro que equilibra o pH",
    "variants": [
      {
        "color": "Branco",
        "sku": "A04013001",
        "images": [
          "/produtos/ibbl-e-due-equilibrium-branco-1.webp",
          "/produtos/ibbl-e-due-equilibrium-branco-2.webp",
          "/produtos/ibbl-e-due-equilibrium-branco-3.webp"
        ]
      },
      {
        "color": "Grafite",
        "sku": "A04063001",
        "images": [
          "/produtos/ibbl-e-due-equilibrium-grafite-1.webp"
        ]
      }
    ],
    "summary": "Botão misturador, sistema Girou Trocou e filtro que equilibra o pH da água.",
    "description": [
      "Purificador bivolt com refrigeração termoelétrica, botão misturador e sistema de troca de refil Girou Trocou.",
      "Instalação em mesa ou parede (com suporte adicional), conforme o fabricante."
    ],
    "highlights": [
      "Refrigeração Termoelétrica",
      "Botão Misturador",
      "Sistema Girou Trocou",
      "Equilibra o pH da água"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "E-due Equilibrium"
      },
      {
        "label": "Capacidade interna",
        "value": "800ml"
      },
      {
        "label": "Água gelada",
        "value": "250ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Mesa e Parede (Com Suporte Adicional)"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "eletronica",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-novo-e-due-equilibrium-branco-full-range-a04013001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-e-due-equilibrium-branco-1.webp",
      "/produtos/ibbl-e-due-equilibrium-branco-2.webp",
      "/produtos/ibbl-e-due-equilibrium-branco-3.webp"
    ],
    "references": [
      "A04013001",
      "A04063001"
    ]
  },
  {
    "slug": "purificador-ibbl-vivax-pro",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Viváx Pro",
    "model": "Viváx Pro",
    "subtitle": "Gela mais rápido e tem filtro de maior vida útil",
    "variants": [
      {
        "color": "Branco",
        "sku": "86011001",
        "images": [
          "/produtos/ibbl-vivax-pro-branco-1.webp",
          "/produtos/ibbl-vivax-pro-branco-2.webp",
          "/produtos/ibbl-vivax-pro-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "86071001",
        "images": [
          "/produtos/ibbl-vivax-pro-prata-1.webp"
        ]
      }
    ],
    "summary": "Compressor com 1,5 L/h de água gelada e filtro de até 4.500 litros ou 12 meses.",
    "description": [
      "O Viváx Pro tem alta capacidade de refrigeração por compressor e filtro com maior vida útil: até 4.500 litros ou 12 meses, segundo a IBBL.",
      "Uma opção para quem quer água gelada com menos trocas de refil ao longo do ano."
    ],
    "highlights": [
      "Água natural e gelada",
      "Alta capacidade de refrigeração",
      "Sistema Girou Trocou",
      "Maior Vida Útil do Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Viváx"
      },
      {
        "label": "Capacidade interna",
        "value": "1,3L"
      },
      {
        "label": "Água gelada",
        "value": "1,5L por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "4.500 litros ou até 12 meses"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-vivax-pro-127v-60hz-domestico-branco-86011001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-vivax-pro-branco-1.webp",
      "/produtos/ibbl-vivax-pro-branco-2.webp",
      "/produtos/ibbl-vivax-pro-branco-3.webp"
    ],
    "references": [
      "86011001",
      "86071001"
    ]
  },
  {
    "slug": "purificador-ibbl-vivax-touch",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Viváx Touch",
    "model": "Viváx Touch",
    "subtitle": "Compressor e acionamento por toque",
    "variants": [
      {
        "color": "Branco",
        "sku": "81011001",
        "images": [
          "/produtos/ibbl-vivax-touch-branco-1.webp",
          "/produtos/ibbl-vivax-touch-branco-2.webp",
          "/produtos/ibbl-vivax-touch-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "81071001",
        "images": [
          "/produtos/ibbl-vivax-touch-prata-1.webp"
        ]
      }
    ],
    "summary": "Água natural e gelada por compressor, acionamento touch e LED de troca de filtro.",
    "description": [
      "O Viváx Touch combina refrigeração por compressor e acionamento por toque, com instalação em mesa ou parede.",
      "O LED avisa quando é hora de trocar o filtro."
    ],
    "highlights": [
      "Refrigeração por compressor",
      "Água natural e gelada",
      "Acionamento Touch",
      "LED Trocar Filtro"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Viváx"
      },
      {
        "label": "Capacidade interna",
        "value": "1,3L"
      },
      {
        "label": "Água gelada",
        "value": "1,5L por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Mesa e Parede"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-de-agua-vivax-touch-127v-60hz-domestico-branco-81011001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-vivax-touch-branco-1.webp",
      "/produtos/ibbl-vivax-touch-branco-2.webp",
      "/produtos/ibbl-vivax-touch-branco-3.webp"
    ],
    "references": [
      "81011001",
      "81071001"
    ]
  },
  {
    "slug": "purificador-ibbl-vivax-defense",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Viváx Defense",
    "model": "Viváx Defense",
    "subtitle": "Compressor e eficiência bacteriológica",
    "variants": [
      {
        "color": "Prata",
        "sku": "85071001",
        "images": [
          "/produtos/ibbl-vivax-defense-prata-1.webp",
          "/produtos/ibbl-vivax-defense-prata-2.webp",
          "/produtos/ibbl-vivax-defense-prata-3.webp"
        ]
      }
    ],
    "summary": "Refrigeração por compressor, eficiência bacteriológica e visor transparente.",
    "description": [
      "O Viváx Defense tem refrigeração por compressor com alta capacidade e, segundo a IBBL, eficiência bacteriológica.",
      "Instalação em mesa ou parede e visor transparente."
    ],
    "highlights": [
      "Refrigeração por compressor",
      "Alta capacidade de refrigeração",
      "Eficiência Bacteriológica",
      "Visor Transparente"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Viváx"
      },
      {
        "label": "Capacidade interna",
        "value": "1,3L"
      },
      {
        "label": "Água gelada",
        "value": "940ml por hora"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "3.000L ou 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Mesa e Parede"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-vivax-defense127v-60hz-domestico-prata-85071001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-vivax-defense-prata-1.webp",
      "/produtos/ibbl-vivax-defense-prata-2.webp",
      "/produtos/ibbl-vivax-defense-prata-3.webp"
    ],
    "references": [
      "85071001"
    ]
  },
  {
    "slug": "purificador-ibbl-vivax",
    "brand": "ibbl",
    "category": "purificadores",
    "name": "Purificador IBBL Viváx (água natural)",
    "model": "Viváx",
    "subtitle": "Supercompacto, sem energia elétrica",
    "variants": [
      {
        "color": "Branco",
        "sku": "77010001",
        "images": [
          "/produtos/ibbl-vivax-branco-1.webp",
          "/produtos/ibbl-vivax-branco-2.webp",
          "/produtos/ibbl-vivax-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "77070001",
        "images": [
          "/produtos/ibbl-vivax-prata-1.webp"
        ]
      }
    ],
    "summary": "Água natural filtrada, design clean e supercompacto — não precisa de tomada.",
    "description": [
      "Purificador de água natural supercompacto, com design clean e moderno, que proporciona redução do cloro, retenção de partículas e eliminação de odores e sabores, segundo a IBBL.",
      "Não é elétrico: ideal para quem não precisa de água gelada."
    ],
    "highlights": [
      "Acionamento Up",
      "Pingadeira tipo Bandeja",
      "Visor Transparente"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Viváx"
      },
      {
        "label": "Capacidade interna",
        "value": "200ml"
      },
      {
        "label": "Classificação do filtro",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do filtro",
        "value": "2.000 litros ou até 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Mesa e Parede"
      },
      {
        "label": "Garantia",
        "value": "1 Ano"
      }
    ],
    "waterTypes": [
      "natural"
    ],
    "cooling": "sem-refrigeracao",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/purificador-vivax-tipo-domestico-nao-eletrico-branco-77010001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/ibbl-vivax-branco-1.webp",
      "/produtos/ibbl-vivax-branco-2.webp",
      "/produtos/ibbl-vivax-branco-3.webp"
    ],
    "references": [
      "77010001",
      "77070001"
    ]
  },
  {
    "slug": "bebedouro-ibbl-compact-fn2000",
    "brand": "ibbl",
    "category": "bebedouros",
    "name": "Bebedouro IBBL Compact FN2000",
    "model": "Compact FN2000",
    "subtitle": "Bebedouro de mesa para garrafão de 10 e 20 litros",
    "variants": [
      {
        "color": "Branco",
        "sku": "13011001",
        "images": [
          "/produtos/ibbl-compact-fn2000-branco-1.webp",
          "/produtos/ibbl-compact-fn2000-branco-2.webp",
          "/produtos/ibbl-compact-fn2000-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "13071001",
        "images": [
          "/produtos/ibbl-compact-fn2000-prata-1.webp"
        ]
      }
    ],
    "summary": "Água natural e gelada por compressor, ideal para locais sem ponto de água.",
    "description": [
      "Bebedouro de mesa para garrafões de 10 e 20 litros, com refrigeração por compressor e água natural e gelada.",
      "Indicado pelo fabricante para uso residencial e comercial, inclusive onde não há ponto de água."
    ],
    "highlights": [
      "Refrigeração por compressor",
      "Água natural e gelada",
      "Ideal a locais sem ponto de água",
      "Grande vazão de água"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Compact FN2000"
      },
      {
        "label": "Garrafão",
        "value": "10 e 20 litros"
      },
      {
        "label": "Água gelada",
        "value": "1,28 litros"
      },
      {
        "label": "Resfriamento",
        "value": "10 ºC"
      },
      {
        "label": "Potência (W)",
        "value": "90"
      },
      {
        "label": "Consumo (kWh/mês)",
        "value": "13 kWh"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/bebedouro-refrig--compact-127v-60hz-prata-13071001/p"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "images": [
      "/produtos/ibbl-compact-fn2000-branco-1.webp",
      "/produtos/ibbl-compact-fn2000-branco-2.webp",
      "/produtos/ibbl-compact-fn2000-branco-3.webp"
    ],
    "references": [
      "13011001",
      "13071001"
    ]
  },
  {
    "slug": "refil-ibbl-natural-c3",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Natural C+3",
    "model": "Natural C+3",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010051",
        "images": [
          "/produtos/refil-ibbl-natural-c3-1.webp",
          "/produtos/refil-ibbl-natural-c3-2.webp"
        ]
      }
    ],
    "summary": "O refil original mais versátil da IBBL, com máxima redução de cloro livre.",
    "description": [
      "Refil original IBBL com ação bacteriostática e máxima redução de cloro livre.",
      "É o filtro que acompanha o Due de fábrica. Troca sem ferramentas com o sistema Girou Trocou."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Máxima redução de cloro livre",
      "Bacteriostático"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Natural - C+3"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "3.000 L"
      },
      {
        "label": "Prazo de troca",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Atlantis",
          "Due",
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "Evolux",
          "FR600",
          "FR600 Exclusive",
          "FRQ600",
          "Innovare",
          "PFN2000",
          "PFQ2000",
          "Puripress",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": true,
    "bestSeller": true,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-natural-lacrado---c---3-24010051/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-natural-c3-1.webp",
      "/produtos/refil-ibbl-natural-c3-2.webp"
    ],
    "references": [
      "24010051"
    ]
  },
  {
    "slug": "refil-ibbl-protection-cz7",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Protection CZ+7",
    "model": "Protection CZ+7",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010054",
        "images": [
          "/produtos/refil-ibbl-protection-cz7-1.webp",
          "/produtos/refil-ibbl-protection-cz7-2.webp"
        ]
      }
    ],
    "summary": "7 etapas de purificação, com eficiência bacteriológica.",
    "description": [
      "Retém impurezas como barro, ferrugem e sedimentos, reduz o cloro e elimina sabores e odores indesejáveis.",
      "Segundo a IBBL, possui eficiência bacteriológica e ação bacteriostática. Pode ser usado em todos os purificadores refrigerados IBBL."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Retém Micropartículas",
      "Elimina 99,9% das bactérias E coli"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Protection - CZ+7"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "3.000 L"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Filtração Mecânica + Carvão Ativado"
      },
      {
        "label": "Composição",
        "value": "Carvão Vegetal, Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Atlantis",
          "Due",
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "Evolux",
          "FR600",
          "FR600 Exclusive",
          "FRQ600",
          "Innovare",
          "PFN2000",
          "PFQ2000",
          "Puripress",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": true,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-protection-lacrado---cz---7-24010054/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-protection-cz7-1.webp",
      "/produtos/refil-ibbl-protection-cz7-2.webp"
    ],
    "references": [
      "24010054"
    ]
  },
  {
    "slug": "refil-ibbl-pure-a1",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Pure A+1",
    "model": "Pure A+1",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24140001",
        "images": [
          "/produtos/refil-ibbl-pure-a1-1.webp",
          "/produtos/refil-ibbl-pure-a1-2.webp"
        ]
      }
    ],
    "summary": "Classe A em retenção de partículas e 4.000 litros de vida útil.",
    "description": [
      "Refil Classe A com tecnologia eletroadsortiva e manta impregnada com carvão ativado.",
      "Segundo a IBBL, elimina 99,9% das bactérias E. coli e tem ação bacteriostática."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Elimina 99,9% das bactérias E coli",
      "Bacteriostático"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Pure - A+1"
      },
      {
        "label": "Classificação",
        "value": "Classe A"
      },
      {
        "label": "Vida útil",
        "value": "4.000 L"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Tecnologia Eletroadsortivo + Manta impregnada com Carvão Ativado"
      },
      {
        "label": "Composição",
        "value": "Carvão Vegetal, Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Atlantis",
          "Due",
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "Evolux",
          "FR600",
          "FR600 Exclusive",
          "FRQ600",
          "Innovare",
          "PFN2000",
          "Puripress",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": true,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-pure-lacrado---a---1-24140001/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-pure-a1-1.webp",
      "/produtos/refil-ibbl-pure-a1-2.webp"
    ],
    "references": [
      "24140001"
    ]
  },
  {
    "slug": "refil-ibbl-balance-equilibrium",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Balance Equilibrium",
    "model": "Balance Equilibrium",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010055",
        "images": [
          "/produtos/refil-ibbl-balance-equilibrium-1.webp",
          "/produtos/refil-ibbl-balance-equilibrium-2.webp"
        ]
      }
    ],
    "summary": "Filtro bacteriostático que equilibra o pH da água.",
    "description": [
      "Refil original com filtração mecânica e carvão ativado, ação bacteriostática e equilíbrio do pH da água, segundo a IBBL.",
      "É o filtro que acompanha o E-Due Touch de fábrica."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Bacteriostático",
      "Equilibra o pH da água"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Balance - Equilibrium"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "3.000 L"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Filtração Mecânica + Carvão Ativado"
      },
      {
        "label": "Composição",
        "value": "Carvão Vegetal, Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Atlantis",
          "Due",
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "Evolux",
          "FR600",
          "FR600 Exclusive",
          "FRQ600",
          "Innovare",
          "PFN2000",
          "PFQ2000",
          "Puripress",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-balance-lacrado---equilibrium-24010055/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-balance-equilibrium-1.webp",
      "/produtos/refil-ibbl-balance-equilibrium-2.webp"
    ],
    "references": [
      "24010055"
    ]
  },
  {
    "slug": "refil-ibbl-natural-max-c3-max",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Natural Max C+3 Max",
    "model": "Natural Max C+3 Max",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010052",
        "images": [
          "/produtos/refil-ibbl-natural-max-c3-max-1.webp",
          "/produtos/refil-ibbl-natural-max-c3-max-2.webp"
        ]
      }
    ],
    "summary": "Até 4.500 litros ou 12 meses: menos trocas por ano.",
    "description": [
      "Versão de maior vida útil do Natural C+3: até 4.500 litros ou 12 meses, segundo a IBBL.",
      "Retém micropartículas e tem ação bacteriostática."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Retém Micropartículas",
      "Bacteriostático"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Natural Max - C+3 Max"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "4.500 L"
      },
      {
        "label": "Prazo de troca",
        "value": "4.500 litros ou até 12 meses"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Filtração Mecânica + Carvão Ativado"
      },
      {
        "label": "Composição",
        "value": "Carvão Vegetal, Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Due",
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "FR600",
          "FR600 Exclusive",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-natural-max-lacrado---c---3-max-24010052/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-natural-max-c3-max-1.webp",
      "/produtos/refil-ibbl-natural-max-c3-max-2.webp"
    ],
    "references": [
      "24010052"
    ]
  },
  {
    "slug": "refil-ibbl-natural-plus-c5",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Natural Plus C+5",
    "model": "Natural Plus C+5",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010053",
        "images": [
          "/produtos/refil-ibbl-natural-plus-c5-1.webp",
          "/produtos/refil-ibbl-natural-plus-c5-2.webp"
        ]
      }
    ],
    "summary": "6.000 litros de vida útil para quem consome mais água.",
    "description": [
      "Refil original com vida útil de 6.000 litros, filtração mecânica e carvão ativado.",
      "Retém micropartículas e tem ação bacteriostática."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Retém Micropartículas",
      "Bacteriostático"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Natural Plus - C+5"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "6.000 L"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Filtração Mecânica + Carvão Ativado"
      },
      {
        "label": "Composição",
        "value": "Carvão Vegetal, Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Due Immaginare",
          "E-due",
          "E-due Equilibrium",
          "E-due Freedom",
          "FR600",
          "FR600 Exclusive",
          "Speciale",
          "Viváx Defense",
          "Viváx Max",
          "Viváx Pro",
          "Viváx Sensor",
          "Viváx Sensor UV",
          "Viváx Touch"
        ],
        "source": "Lista oficial de compatibilidade IBBL"
      }
    ],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-natural-plus-lacrado---c---5-24010053/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-natural-plus-c5-1.webp",
      "/produtos/refil-ibbl-natural-plus-c5-2.webp"
    ],
    "references": [
      "24010053"
    ]
  },
  {
    "slug": "refil-ibbl-natural-mini-avanti",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Natural Mini (Avanti)",
    "model": "Natural Mini Avanti",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010058",
        "images": [
          "/produtos/refil-ibbl-natural-mini-avanti-1.webp",
          "/produtos/refil-ibbl-natural-mini-avanti-2.webp"
        ]
      }
    ],
    "summary": "Tripla filtração para purificadores IBBL de água natural.",
    "description": [
      "Tripla filtração: retém partículas de areia, barro e sedimentos e reduz o cloro, promovendo controle do nível microbiológico (IBBL).",
      "Indicado pela IBBL para os modelos Mio e Vivaquinho (Viváx de água natural)."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Máxima redução de cloro livre",
      "Bacteriostático"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Natural Mini - Avanti"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "2.000 L"
      },
      {
        "label": "Prazo de troca",
        "value": "2.000 litros ou até 6 meses"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Viváx (água natural / Vivaquinho)",
          "Mio"
        ],
        "source": "Indicação do fabricante IBBL: “Mio e Vivaquinho”"
      }
    ],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-natural-mini--avanti--lacrado-24010058/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-natural-mini-avanti-1.webp",
      "/produtos/refil-ibbl-natural-mini-avanti-2.webp"
    ],
    "references": [
      "24010058"
    ]
  },
  {
    "slug": "refil-ibbl-pure-mini-a1-mini",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Refil IBBL Pure Mini A+1 Mini",
    "model": "Pure Mini A+1 Mini",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "24010057",
        "images": [
          "/produtos/refil-ibbl-pure-mini-a1-mini-1.webp",
          "/produtos/refil-ibbl-pure-mini-a1-mini-2.webp"
        ]
      }
    ],
    "summary": "Classe A e eficiência bacteriológica para purificadores sem refrigeração.",
    "description": [
      "Classificação A em retenção de partículas (retém partículas de 0,5 µm), com eficiência bacteriológica e até 12 meses de duração, segundo a IBBL.",
      "Indicado pela IBBL para todos os purificadores IBBL sem refrigeração."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Máxima redução de cloro livre",
      "Retém Micropartículas",
      "Elimina 99,9% das bactérias E coli",
      "Elimina sabores e dores",
      "Para todos os purificadores IBBL sem refrigeração"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Pure Mini - A+1 Mini"
      },
      {
        "label": "Prazo de troca",
        "value": "2.000 litros ou até 6 meses"
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Viváx (água natural / Vivaquinho)",
          "Mio"
        ],
        "source": "Indicação do fabricante IBBL: “Para todos os purificadores IBBL sem refrigeração”"
      }
    ],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/filtro-de-agua-pure-mini-lacrado---a---1-mini-24010057/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-ibbl-pure-mini-a1-mini-1.webp",
      "/produtos/refil-ibbl-pure-mini-a1-mini-2.webp"
    ],
    "references": [
      "24010057"
    ]
  },
  {
    "slug": "pre-filtro-ibbl-cofilter",
    "brand": "ibbl",
    "category": "filtros-e-refis",
    "name": "Pré-filtro IBBL Cofilter (Pré C+3)",
    "model": "Cofilter Pré C+3",
    "subtitle": "Refil original IBBL · Sistema Girou Trocou",
    "variants": [
      {
        "color": "",
        "sku": "25010005",
        "images": [
          "/produtos/pre-filtro-ibbl-cofilter-1.webp",
          "/produtos/pre-filtro-ibbl-cofilter-2.webp"
        ]
      }
    ],
    "summary": "Pré-filtragem mecânica que protege o refil principal.",
    "description": [
      "Retém partículas de areia, barro e sedimentos antes que cheguem ao filtro principal.",
      "Recomendado para redes com muitos sedimentos. Confirme com nossa equipe a instalação no seu equipamento."
    ],
    "highlights": [
      "Sistema Girou Trocou",
      "Retém Micropartículas"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Cofilter - Pré C+3"
      },
      {
        "label": "Classificação",
        "value": "Classe C"
      },
      {
        "label": "Vida útil",
        "value": "6.000 L"
      },
      {
        "label": "Prazo de troca",
        "value": "3.000 litros ou até 6 meses"
      },
      {
        "label": "Vazão máxima",
        "value": "60 litros por hora"
      },
      {
        "label": "Etapas",
        "value": "Pré-Filtração Mecânica"
      },
      {
        "label": "Composição",
        "value": "Polipropileno e Borracha Nitrílica."
      },
      {
        "label": "Instalação",
        "value": "Sistema Girou Trocou"
      },
      {
        "label": "Garantia",
        "value": "30 dias"
      }
    ],
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "IBBL — site oficial",
      "url": "https://www.ibbl.com.br/cofilter-lacrado---pre-c---3-25010005/p"
    },
    "price": null,
    "availability": "consultar",
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/pre-filtro-ibbl-cofilter-1.webp",
      "/produtos/pre-filtro-ibbl-cofilter-2.webp"
    ],
    "references": [
      "25010005"
    ]
  },
  {
    "slug": "purificador-soft-everest-star",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Star",
    "model": "Star",
    "subtitle": "Um dos modelos mais robustos da linha, com compressor",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-star-branco-1.webp",
          "/produtos/soft-star-branco-2.webp",
          "/produtos/soft-star-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "",
        "images": [
          "/produtos/soft-star-prata-1.webp"
        ]
      },
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/soft-star-preto-1.webp"
        ]
      },
      {
        "color": "Cereja",
        "sku": "",
        "images": [
          "/produtos/soft-star-cereja-1.webp"
        ]
      }
    ],
    "summary": "Água gelada, natural ou misturada, reservatório de 2 L e instalação em bancada ou parede.",
    "description": [
      "O Soft Everest Star é um dos modelos mais robustos da linha, com refrigeração por compressor e ótima capacidade para uso diário em residências, escritórios, clínicas e comércios.",
      "O termostato interrompe o compressor quando a água atinge a temperatura programada. A água natural continua disponível mesmo sem energia elétrica."
    ],
    "highlights": [
      "Água gelada, natural ou misturada",
      "Refrigeração por compressor",
      "Água natural mesmo sem energia",
      "Bandeja e saída de água removíveis"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Soft Everest Star"
      },
      {
        "label": "Reservatório de água gelada",
        "value": "2,0 L"
      },
      {
        "label": "Refrigeração",
        "value": "Compressor"
      },
      {
        "label": "Dimensões (A × L × P)",
        "value": "39,5 × 30,5 × 37 cm"
      },
      {
        "label": "Instalação",
        "value": "Bancada ou parede"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V (60 Hz)"
      },
      {
        "label": "Pressão de trabalho",
        "value": "29 a 392 kPa (3 a 40 mca)"
      },
      {
        "label": "Refil",
        "value": "Refil Original Soft Everest"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/soft-star-branco-"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "bestSeller": false,
    "images": [
      "/produtos/soft-star-branco-1.webp",
      "/produtos/soft-star-branco-2.webp",
      "/produtos/soft-star-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-soft-everest-plus",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Plus",
    "model": "Plus",
    "subtitle": "Alta capacidade de água gelada para empresas",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-plus-branco-1.webp",
          "/produtos/soft-plus-branco-2.webp",
          "/produtos/soft-plus-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "",
        "images": [
          "/produtos/soft-plus-prata-1.webp"
        ]
      },
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/soft-plus-preto-1.webp"
        ]
      }
    ],
    "summary": "Reservatório de 2 L e capacidade para atender aproximadamente 30 pessoas por hora (fabricante).",
    "description": [
      "O Soft Everest Plus foi desenvolvido para ambientes com maior consumo de água gelada, como empresas e comércios.",
      "Segundo o fabricante, atende aproximadamente 30 pessoas por hora em condições adequadas de utilização."
    ],
    "highlights": [
      "Alta capacidade de refrigeração",
      "Indicado para empresas",
      "Pingadeira e saída removíveis",
      "Bancada ou parede"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Soft Everest Plus"
      },
      {
        "label": "Reservatório de água gelada",
        "value": "2 L"
      },
      {
        "label": "Refrigeração",
        "value": "Compressor"
      },
      {
        "label": "Dimensões (A × L × P)",
        "value": "39,5 × 30,5 × 37 cm"
      },
      {
        "label": "Peso líquido",
        "value": "13,5 kg"
      },
      {
        "label": "Vazão máxima recomendada",
        "value": "0,75 L/min"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V (60 Hz)"
      },
      {
        "label": "Pressão da rede",
        "value": "3 a 40 mca"
      },
      {
        "label": "Refil",
        "value": "Refil Original Soft Everest (até 4.000 L)"
      }
    ],
    "applications": [
      "comercial",
      "residencial"
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/soft-plus-branco-"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "images": [
      "/produtos/soft-plus-branco-1.webp",
      "/produtos/soft-plus-branco-2.webp",
      "/produtos/soft-plus-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-soft-everest-slim",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Slim",
    "model": "Slim",
    "subtitle": "Compacto e estreito: só 27,5 cm de largura",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-slim-branco-1.webp",
          "/produtos/soft-slim-branco-2.webp",
          "/produtos/soft-slim-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "",
        "images": [
          "/produtos/soft-slim-prata-1.webp"
        ]
      },
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/soft-slim-preto-1.webp"
        ]
      },
      {
        "color": "Cereja",
        "sku": "",
        "images": [
          "/produtos/soft-slim-cereja-1.webp"
        ]
      }
    ],
    "summary": "Água gelada, natural ou misturada em um modelo estreito, ideal para cozinhas menores.",
    "description": [
      "Modelo compacto e estreito, com refrigeração por compressor e reservatório de 1,8 L.",
      "O termostato desativa o compressor quando a água atinge 8 ºC, segundo o fabricante. Disponível em 4 cores."
    ],
    "highlights": [
      "Apenas 27,5 cm de largura",
      "Água gelada, natural ou misturada",
      "Água natural mesmo sem energia",
      "Bandeja e bico removíveis"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Soft Everest Slim"
      },
      {
        "label": "Reservatório de água gelada",
        "value": "1,8 L"
      },
      {
        "label": "Refrigeração",
        "value": "Compressor"
      },
      {
        "label": "Dimensões (A × L × P)",
        "value": "36 × 27,5 × 37 cm"
      },
      {
        "label": "Instalação",
        "value": "Bancada ou parede"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V (60 Hz)"
      },
      {
        "label": "Pressão de trabalho",
        "value": "29 a 392 kPa (3 a 40 mca)"
      },
      {
        "label": "Refil",
        "value": "Refil Original Soft Everest"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "bestSeller": true,
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/soft-slim-branco"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/soft-slim-branco-1.webp",
      "/produtos/soft-slim-branco-2.webp",
      "/produtos/soft-slim-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-soft-everest-fit",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Fit",
    "model": "Fit",
    "subtitle": "Compressor em apenas 28 cm de altura",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-fit-branco-1.webp",
          "/produtos/soft-fit-branco-2.webp",
          "/produtos/soft-fit-branco-3.webp"
        ]
      },
      {
        "color": "Prata",
        "sku": "",
        "images": [
          "/produtos/soft-fit-prata-1.webp"
        ]
      },
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/soft-fit-preto-1.webp"
        ]
      },
      {
        "color": "Cereja",
        "sku": "",
        "images": [
          "/produtos/soft-fit-cereja-1.webp"
        ]
      }
    ],
    "summary": "O compacto com compressor: cabe embaixo de armários e em bancadas pequenas.",
    "description": [
      "O Soft Everest Fit combina tamanho compacto com refrigeração por compressor — são apenas 28 cm de altura.",
      "Filtragem com retenção de partículas Classe C (5 a 15 micra) e redução de cloro livre. Eficiência bacteriológica: não possui (informação do fabricante)."
    ],
    "highlights": [
      "Apenas 28 cm de altura",
      "Refrigeração por compressor",
      "Fluxo contínuo de água",
      "Bancada ou parede"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Soft Everest Fit"
      },
      {
        "label": "Reservatório de água gelada",
        "value": "1,2 L"
      },
      {
        "label": "Refrigeração",
        "value": "Compressor"
      },
      {
        "label": "Dimensões (A × L × P)",
        "value": "28 × 30,5 × 37 cm"
      },
      {
        "label": "Peso",
        "value": "10,30 kg"
      },
      {
        "label": "Vazão máxima recomendada",
        "value": "45 L/h"
      },
      {
        "label": "Retenção de partículas",
        "value": "Classe C (5 a 15 micra)"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V"
      },
      {
        "label": "Pressão de trabalho",
        "value": "29 a 392 kPa (3 a 40 mca)"
      },
      {
        "label": "Refil",
        "value": "Refil Original Soft Everest"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/soft-fit-branco"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/soft-fit-branco-1.webp",
      "/produtos/soft-fit-branco-2.webp",
      "/produtos/soft-fit-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-soft-everest-foz",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Foz",
    "model": "Foz",
    "subtitle": "Selo Classe A de eficiência energética do Inmetro",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-foz-branco-1.webp",
          "/produtos/soft-foz-branco-2.webp",
          "/produtos/soft-foz-branco-3.webp"
        ]
      },
      {
        "color": "Cinza",
        "sku": "",
        "images": [
          "/produtos/soft-foz-cinza-1.webp"
        ]
      },
      {
        "color": "Grafite",
        "sku": "",
        "images": [
          "/produtos/soft-foz-grafite-1.webp"
        ]
      }
    ],
    "summary": "Compressor com baixo consumo (5,46 kWh/mês), luz noturna e aviso de troca do refil.",
    "description": [
      "O Everest Foz une design moderno, refrigeração por compressor e baixo consumo de energia, com Selo Classe A de eficiência energética do Inmetro.",
      "Tem luz na saída da água, aviso de troca do refil e reservatório hermético de 1,8 L. A água gelada pode chegar a até 8 ºC, conforme as condições de uso."
    ],
    "highlights": [
      "Selo Classe A de eficiência energética",
      "Luz noturna na saída",
      "Aviso de troca do refil",
      "Reservatório hermético de 1,8 L"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Everest Foz"
      },
      {
        "label": "Reservatório",
        "value": "1,8 L (hermético)"
      },
      {
        "label": "Água gelada",
        "value": "0,935 L/h"
      },
      {
        "label": "Potência",
        "value": "90 W"
      },
      {
        "label": "Consumo",
        "value": "5,460 kWh/mês"
      },
      {
        "label": "Vazão máxima recomendada",
        "value": "45 L/h"
      },
      {
        "label": "Retenção de partículas",
        "value": "Classe C"
      },
      {
        "label": "Vida útil do refil",
        "value": "Até 4.000 L (9 a 12 meses)"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V (60 Hz)"
      },
      {
        "label": "Pressão de trabalho",
        "value": "29 a 392 kPa (3 a 40 mca)"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/purificador-de-agua-everest-foz-branco-soft"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/soft-foz-branco-1.webp",
      "/produtos/soft-foz-branco-2.webp",
      "/produtos/soft-foz-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-soft-everest-baby",
    "brand": "soft",
    "category": "purificadores",
    "name": "Purificador Soft Everest Baby",
    "model": "Baby",
    "subtitle": "Água natural, zero consumo de energia",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/soft-baby-branco-1.webp",
          "/produtos/soft-baby-branco-2.webp",
          "/produtos/soft-baby-branco-3.webp"
        ]
      },
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/soft-baby-preto-1.webp"
        ]
      },
      {
        "color": "Cereja",
        "sku": "",
        "images": [
          "/produtos/soft-baby-cereja-1.webp"
        ]
      }
    ],
    "summary": "Compacto (19,5 cm de largura), fluxo contínuo e dupla filtragem, sem tomada.",
    "description": [
      "O Soft Everest Baby é a opção para quem quer água filtrada em temperatura natural: não usa compressor, reservatório nem energia elétrica.",
      "Dupla filtragem com retenção de partículas Classe C (5 a 15 micra) e redução de cloro livre. Eficiência bacteriológica: não possui (informação do fabricante)."
    ],
    "highlights": [
      "Zero consumo de energia",
      "Fluxo contínuo de água",
      "Dupla filtragem",
      "Instalação na parede"
    ],
    "specs": [
      {
        "label": "Modelo",
        "value": "Soft Everest Baby"
      },
      {
        "label": "Dimensões (A × L × P)",
        "value": "28 × 19,5 × 18,5 cm"
      },
      {
        "label": "Peso",
        "value": "1,30 kg"
      },
      {
        "label": "Refrigeração",
        "value": "Não possui"
      },
      {
        "label": "Vazão máxima recomendada",
        "value": "45 L/h"
      },
      {
        "label": "Vida útil do refil",
        "value": "Até 4.000 L (9 a 12 meses)"
      },
      {
        "label": "Retenção de partículas",
        "value": "Classe C (5 a 15 micra)"
      },
      {
        "label": "Instalação",
        "value": "Na parede"
      }
    ],
    "waterTypes": [
      "natural"
    ],
    "cooling": "sem-refrigeracao",
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/purificador-de-agua-soft-baby-branco"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/soft-baby-branco-1.webp",
      "/produtos/soft-baby-branco-2.webp",
      "/produtos/soft-baby-branco-3.webp"
    ],
    "references": []
  },
  {
    "slug": "refil-soft-everest-2-em-1",
    "brand": "soft",
    "category": "filtros-e-refis",
    "name": "Refil Original Soft Everest 2 em 1",
    "model": "Elemento filtrante 2 em 1",
    "subtitle": "Elemento filtrante original · embalagem lacrada",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/refil-soft-everest-2-em-1-1.webp",
          "/produtos/refil-soft-everest-2-em-1-2.webp"
        ]
      }
    ],
    "summary": "Até 4.000 litros (cerca de 200 garrafões de 20 L), com troca recomendada entre 9 e 12 meses.",
    "description": [
      "Refil original para purificadores Soft Everest: retém impurezas e reduz cloro, odores e sabores indesejáveis da água.",
      "O elemento filtrante 2 em 1 tem Selo de Conformidade (certificação voluntária pelo Bureau Veritas, com base na NBR 16.098:2012 e na Portaria 093 do Inmetro), segundo o fabricante.",
      "Mesmo sem alteração de vazão, gosto ou odor, o fabricante recomenda a troca entre 9 e 12 meses, por segurança."
    ],
    "highlights": [
      "Refil original com embalagem lacrada",
      "Até 4.000 litros de vida útil",
      "Reduz cloro, odor e sabor",
      "Selo de Conformidade (NBR 16.098)"
    ],
    "specs": [
      {
        "label": "Tipo",
        "value": "Elemento filtrante 2 em 1"
      },
      {
        "label": "Vida útil",
        "value": "Até 4.000 L"
      },
      {
        "label": "Prazo de troca",
        "value": "9 a 12 meses"
      },
      {
        "label": "Uso",
        "value": "Água potável (tratada por concessionária)"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Soft Everest",
        "models": [
          "Star",
          "Plus",
          "Slim",
          "Fit"
        ],
        "source": "Fichas oficiais dos purificadores (“utiliza Refil Original Soft Everest”)"
      }
    ],
    "featured": true,
    "bestSeller": true,
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/elemento-filtrante-2-em-1-refil"
    },
    "price": null,
    "availability": "consultar",
    "applications": [
      "residencial"
    ],
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-soft-everest-2-em-1-1.webp",
      "/produtos/refil-soft-everest-2-em-1-2.webp"
    ],
    "references": []
  },
  {
    "slug": "pre-filtro-soft-everest",
    "brand": "soft",
    "category": "filtros-e-refis",
    "name": "Pré-filtro Soft Everest",
    "model": "Pré-filtro",
    "subtitle": "Protege o refil 2 em 1 em redes com sedimentos",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/pre-filtro-soft-everest-1.webp",
          "/produtos/pre-filtro-soft-everest-2.webp"
        ]
      }
    ],
    "summary": "Para encanamentos antigos: retém barro, areia, limo e ferrugem antes do purificador.",
    "description": [
      "Desenvolvido para proteger o Filtro 2 em 1 dos purificadores Soft Everest, prevenindo a saturação precoce em redes com excesso de sedimentos.",
      "Uso externo (fica fora do purificador). Não inclui registro nem válvula de pressão."
    ],
    "highlights": [
      "Evita saturação precoce do refil",
      "Ideal para encanamentos antigos",
      "Vida útil de 4.000 litros",
      "Instalação externa"
    ],
    "specs": [
      {
        "label": "Vida útil",
        "value": "4.000 L (4 a 12 meses, conforme a água)"
      },
      {
        "label": "Composição",
        "value": "Polipropileno"
      },
      {
        "label": "Vazão recomendada",
        "value": "0,75 L/min"
      },
      {
        "label": "Dimensões",
        "value": "Altura 218 mm · largura 49 mm"
      },
      {
        "label": "Pressão da rede",
        "value": "3 a 40 mca"
      },
      {
        "label": "Peso",
        "value": "0,110 kg"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Soft Everest",
        "models": [
          "Star",
          "Plus",
          "Slim",
          "Fit"
        ],
        "source": "Fabricante: protege o Filtro 2 em 1 da linha Soft"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/pre-filtro-soft"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/pre-filtro-soft-everest-1.webp",
      "/produtos/pre-filtro-soft-everest-2.webp"
    ],
    "references": []
  },
  {
    "slug": "mangueira-atoxica-soft-everest",
    "brand": "soft",
    "category": "mangueiras-e-acessorios",
    "name": "Mangueira Atóxica para Purificador Soft Everest",
    "model": "Mangueira atóxica (por metro)",
    "subtitle": "Polietileno atóxico · vendida por metro",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/mangueira-atoxica-soft-everest-1.webp"
        ]
      }
    ],
    "summary": "Mangueira em polietileno atóxico para ligação do purificador à rede de água.",
    "description": [
      "Mangueira em polietileno atóxico, vendida por metro, para a ligação do purificador Soft Everest à rede hidráulica.",
      "Na troca de refil ou na instalação, avaliamos se a mangueira precisa ser substituída."
    ],
    "highlights": [
      "Polietileno atóxico",
      "Vendida por metro",
      "Ideal na instalação ou troca de refil"
    ],
    "specs": [
      {
        "label": "Material",
        "value": "Polietileno atóxico"
      },
      {
        "label": "Dimensões (mangueira grossa)",
        "value": "6,3 × 9,5 mm"
      },
      {
        "label": "Venda",
        "value": "Por metro"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Soft Everest",
        "models": [
          "Purificadores Soft Everest"
        ],
        "source": "Fabricante: “mangueira atóxica purificador Soft Everest”"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/mangueira-atoxica-purificador-soft-everest-vendida-por-metro"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/mangueira-atoxica-soft-everest-1.webp"
    ],
    "references": []
  },
  {
    "slug": "valvula-reguladora-pressao-soft-everest",
    "brand": "soft",
    "category": "pecas-e-componentes",
    "name": "Válvula Reguladora de Pressão Soft Everest",
    "model": "Válvula reguladora de pressão",
    "subtitle": "Protege o purificador contra excesso de pressão",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/valvula-reguladora-pressao-soft-everest-1.webp",
          "/produtos/valvula-reguladora-pressao-soft-everest-2.webp"
        ]
      }
    ],
    "summary": "Necessária quando a pressão da rede passa de 40 mca ou há risco de golpe de aríete.",
    "description": [
      "Os purificadores Everest trabalham com pressão de 3 a 40 mca. Acima disso, o equipamento pode ser danificado.",
      "A válvula trabalha em redes com pressão de até 70 mca, regulando manualmente a saída para 40 mca. Também é indicada quando há risco de elevação súbita de pressão (golpe de aríete). Produto certificado pelo Inmetro, segundo o fabricante."
    ],
    "highlights": [
      "Evita danos por excesso de pressão",
      "Proteção contra golpe de aríete",
      "Certificada pelo Inmetro"
    ],
    "specs": [
      {
        "label": "Pressão de entrada",
        "value": "Até 70 mca"
      },
      {
        "label": "Pressão de saída",
        "value": "Regulada manualmente a 40 mca"
      },
      {
        "label": "Cor",
        "value": "Branco"
      },
      {
        "label": "Peso",
        "value": "0,2 kg"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Soft Everest",
        "models": [
          "Purificadores Soft Everest"
        ],
        "source": "Fabricante: “desenvolvida especialmente para purificadores Everest”"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Soft Everest — site oficial",
      "url": "https://www.softpurificador.com.br/valvula-reguladora-de-pressao"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/valvula-reguladora-pressao-soft-everest-1.webp",
      "/produtos/valvula-reguladora-pressao-soft-everest-2.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-superzon-toplife-alcalina-gelada",
    "brand": "superzon",
    "category": "purificadores",
    "name": "Purificador Superzon Toplife — Água Gelada, Alcalina e Ozônio",
    "model": "Toplife",
    "subtitle": "Refrigerado, com água alcalina e função ozônio",
    "variants": [
      {
        "color": "Preto",
        "sku": "",
        "images": [
          "/produtos/superzon-toplife-preto-1.webp"
        ]
      },
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/superzon-toplife-branco-1.webp"
        ]
      },
      {
        "color": "Vermelho",
        "sku": "",
        "images": [
          "/produtos/superzon-toplife-vermelho-1.webp"
        ]
      }
    ],
    "summary": "Água gelada com pH alcalino acima de 8,5 e botão que ativa a ozonização da água (fabricante).",
    "description": [
      "Purificador refrigerado da Superzon que, segundo o fabricante, deixa a água com pH alcalino acima de 8,5, com quatro etapas de purificação.",
      "Ao acionar o botão, o aparelho libera ozônio na água — recurso que a Superzon indica também para a higienização de frutas, verduras e legumes. Destinado a água pré-tratada (potável)."
    ],
    "highlights": [
      "Água gelada e alcalina",
      "Função ozônio por botão",
      "Gás refrigerante R134a",
      "Tensão 127 V ou 220 V (não é bivolt)"
    ],
    "specs": [
      {
        "label": "Dimensões (A × L × P)",
        "value": "39 × 29 × 42 cm"
      },
      {
        "label": "Peso",
        "value": "15 kg"
      },
      {
        "label": "Capacidade de refrigeração",
        "value": "0,8 L/h (ambiente 32 ºC, água 27 ºC)"
      },
      {
        "label": "Gás refrigerante",
        "value": "R134a"
      },
      {
        "label": "Tensão",
        "value": "127 V ou 220 V (não é bivolt) – 60 Hz"
      },
      {
        "label": "Potência",
        "value": "100 W"
      },
      {
        "label": "Vazão máxima",
        "value": "0,75 L/min"
      },
      {
        "label": "Vida útil do refil",
        "value": "3.000 L"
      }
    ],
    "waterTypes": [
      "natural",
      "gelada"
    ],
    "cooling": "compressor",
    "featured": true,
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/purificador-de-agua-gelada-alcalina-ionizada-com-ozonio/"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/superzon-toplife-preto-1.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-superzon-blueoxi-alcalina-natural",
    "brand": "superzon",
    "category": "purificadores",
    "name": "Purificador Superzon BlueOxi — Água Natural, Alcalina e Ozônio",
    "model": "BlueOxi",
    "subtitle": "Água natural alcalina com função ozônio",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/superzon-blueoxi-1.webp",
          "/produtos/superzon-blueoxi-2.webp",
          "/produtos/superzon-blueoxi-3.webp"
        ]
      }
    ],
    "summary": "Deixa a água com pH entre 8,5 e 9,5 quando a entrada é neutra (pH 7), segundo o fabricante.",
    "description": [
      "Purificador de água natural da Superzon com refil alcalino: pH entre 8,5 e 9,5 quando a água de entrada tem pH 7 (informação do fabricante).",
      "Tem botão para ozonizar a água, recurso indicado pela Superzon para a higienização de alimentos. Compacto, com 20 cm de altura."
    ],
    "highlights": [
      "Água natural alcalina",
      "Função ozônio por botão",
      "Compacto: 20 × 28 × 22 cm",
      "Refil de 4.000 litros"
    ],
    "specs": [
      {
        "label": "Dimensões (A × L × P)",
        "value": "20 × 28 × 22 cm"
      },
      {
        "label": "Peso",
        "value": "2,09 kg"
      },
      {
        "label": "Vazão máxima",
        "value": "0,75 L/min"
      },
      {
        "label": "Vida útil do refil",
        "value": "4.000 L"
      },
      {
        "label": "Uso",
        "value": "Água pré-tratada (potável)"
      }
    ],
    "waterTypes": [
      "natural"
    ],
    "cooling": "sem-refrigeracao",
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/purificador-de-agua-natural-alcalina-ionizada-com-ozonio/"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/superzon-blueoxi-1.webp",
      "/produtos/superzon-blueoxi-2.webp",
      "/produtos/superzon-blueoxi-3.webp"
    ],
    "references": []
  },
  {
    "slug": "purificador-ozonizador-superzon-prime",
    "brand": "superzon",
    "category": "purificadores",
    "name": "Purificador e Ozonizador Superzon Prime",
    "model": "Prime",
    "subtitle": "Água filtrada ou filtrada e ozonizada",
    "variants": [
      {
        "color": "Branco",
        "sku": "",
        "images": [
          "/produtos/superzon-prime-1.webp"
        ]
      }
    ],
    "summary": "Sistema com 6 fases de purificação e botão de ozonização, com bica giratória.",
    "description": [
      "O Superzon Prime oferece duas opções: água filtrada e água filtrada ozonizada. O ozônio se mistura à água por sistema venturi e age imediatamente.",
      "Gabinete em ABS branco, bica cromada com movimento giratório e porta-copo. Em redes com mais de 40 mca, é necessária válvula reguladora de pressão (fabricante)."
    ],
    "highlights": [
      "6 fases de purificação",
      "Botão de ozonização",
      "Bica giratória",
      "Gabinete em ABS"
    ],
    "specs": [
      {
        "label": "Dimensões (L × A × P)",
        "value": "285 × 220 × 130 mm"
      },
      {
        "label": "Etapas",
        "value": "Polipropileno, dolomita, carvão ativado com prata coloidal, carvão ativado e fibra MeltBlow"
      },
      {
        "label": "Uso",
        "value": "Água potável, tratada por concessionária"
      },
      {
        "label": "Pressão",
        "value": "Acima de 40 mca exige válvula reguladora"
      }
    ],
    "waterTypes": [
      "natural"
    ],
    "cooling": "sem-refrigeracao",
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/purificador-e-ozonizador-de-agua-superzon-prime-agua-alcalina/"
    },
    "price": null,
    "availability": "consultar",
    "compatibleWith": [],
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "images": [
      "/produtos/superzon-prime-1.webp"
    ],
    "references": []
  },
  {
    "slug": "refil-alcalino-superzon",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Refil Alcalino Superzon",
    "model": "Refil Alcalino",
    "subtitle": "Eleva o pH da água para 8,5 a 9,5",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/refil-alcalino-superzon-1.webp",
          "/produtos/refil-alcalino-superzon-2.webp"
        ]
      }
    ],
    "summary": "Refil com etapas de filtragem, carvão ativado com prata coloidal e zeólita.",
    "description": [
      "Segundo a Superzon, eleva o pH da água para a faixa de 8,5 a 9,5, reduz o teor de cloro, remove impurezas e materiais orgânicos e preserva os sais minerais.",
      "Etapas: polipropileno de 25 micra, carvão ativado impregnado com prata coloidal, telas texturizadas de 150 micra, Zeolife e carvão ativado."
    ],
    "highlights": [
      "pH entre 8,5 e 9,5 (fabricante)",
      "Reduz o cloro",
      "Preserva sais minerais",
      "Eficiência bacteriológica (NBR 16098, fabricante)"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "6 etapas de filtração e purificação"
      },
      {
        "label": "Filtragem inicial",
        "value": "Polipropileno 25 micra"
      }
    ],
    "compatibleWith": [],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/refil-alcalino/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "applications": [
      "residencial"
    ],
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-alcalino-superzon-1.webp",
      "/produtos/refil-alcalino-superzon-2.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-fr600",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon FR 600",
    "model": "FR 600",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-fr600-1.webp"
        ]
      }
    ],
    "summary": "Reposição com tripla filtragem para purificadores FR 600.",
    "description": [
      "Sistema de tripla filtragem: microfibra de polipropileno de densidade graduada, carvão ativado com prata e nova etapa de microfibra para a purificação final.",
      "Retém barro, ferrugem e sedimentos, reduz o excesso de cloro e elimina sabores e odores indesejáveis. A Superzon recomenda a troca a cada 6 meses."
    ],
    "highlights": [
      "Tripla filtragem",
      "Carvão ativado com prata",
      "Sistema Girou Trocou",
      "Troca recomendada a cada 6 meses"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "Polipropileno + carvão ativado com prata + polipropileno"
      },
      {
        "label": "Prazo de troca",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Instalação",
        "value": "Girou Trocou"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "FR600"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-fr-600/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-fr600-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-frq600",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon FRQ 600 (água quente)",
    "model": "FRQ 600",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-frq600-1.webp"
        ]
      }
    ],
    "summary": "Reposição com tripla filtragem para purificadores FRQ 600.",
    "description": [
      "Sistema de tripla filtragem: microfibra de polipropileno de densidade graduada, carvão ativado com prata e nova etapa de microfibra para a purificação final.",
      "Retém barro, ferrugem e sedimentos, reduz o excesso de cloro e elimina sabores e odores indesejáveis. A Superzon recomenda a troca a cada 6 meses."
    ],
    "highlights": [
      "Tripla filtragem",
      "Carvão ativado com prata",
      "Sistema Girou Trocou",
      "Troca recomendada a cada 6 meses"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "Polipropileno + carvão ativado com prata + polipropileno"
      },
      {
        "label": "Prazo de troca",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Instalação",
        "value": "Girou Trocou"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "FRQ600"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-frq-600/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-frq600-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-atlantis",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon Atlantis",
    "model": "Atlantis",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-atlantis-1.webp"
        ]
      }
    ],
    "summary": "Reposição com tripla filtragem para purificadores Atlantis.",
    "description": [
      "Sistema de tripla filtragem: microfibra de polipropileno de densidade graduada, carvão ativado com prata e nova etapa de microfibra para a purificação final.",
      "Retém barro, ferrugem e sedimentos, reduz o excesso de cloro e elimina sabores e odores indesejáveis. A Superzon recomenda a troca a cada 6 meses."
    ],
    "highlights": [
      "Tripla filtragem",
      "Carvão ativado com prata",
      "Sistema Girou Trocou",
      "Troca recomendada a cada 6 meses"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "Polipropileno + carvão ativado com prata + polipropileno"
      },
      {
        "label": "Prazo de troca",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Instalação",
        "value": "Girou Trocou"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Atlantis"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-atlantis/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-atlantis-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-avanti",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon Avanti",
    "model": "Avanti",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-avanti-1.webp"
        ]
      }
    ],
    "summary": "Reposição com tripla filtragem para purificadores Avanti.",
    "description": [
      "Sistema de tripla filtragem: microfibra de polipropileno de densidade graduada, carvão ativado com prata e nova etapa de microfibra para a purificação final.",
      "Retém barro, ferrugem e sedimentos, reduz o excesso de cloro e elimina sabores e odores indesejáveis. A Superzon recomenda a troca a cada 6 meses."
    ],
    "highlights": [
      "Tripla filtragem",
      "Carvão ativado com prata",
      "Sistema Girou Trocou",
      "Troca recomendada a cada 6 meses"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "Polipropileno + carvão ativado com prata + polipropileno"
      },
      {
        "label": "Prazo de troca",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Instalação",
        "value": "Girou Trocou"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Avanti"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-avanti/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-avanti-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-consul",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon para Consul",
    "model": "Consul",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-consul-1.webp"
        ]
      }
    ],
    "summary": "Reposição para purificadores Consul, com bateria do LED de troca.",
    "description": [
      "Elemento filtrante com diferentes estágios de filtragem e carvão ativado, que reduz cor, sabor e excesso de cloro.",
      "Troca simples, sem ajuda de técnico (é só girar e trocar). Vida útil de 9 meses e certificação máxima do Inmetro, segundo a Superzon. Acompanha bateria para o LED de aviso de troca."
    ],
    "highlights": [
      "Certificação máxima do Inmetro (fabricante)",
      "Troca sem técnico",
      "Acompanha bateria do LED"
    ],
    "specs": [
      {
        "label": "Vida útil",
        "value": "9 meses (fabricante)"
      },
      {
        "label": "Troca recomendada",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Acompanha",
        "value": "Bateria para o LED de troca"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Consul",
        "models": [
          "Purificador Consul"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-consul/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-consul-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-consul-facilite",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon para Consul Facilite",
    "model": "Consul Facilite",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-consul-facilite-1.webp"
        ]
      }
    ],
    "summary": "Reposição para purificadores Consul Facilite, com eficiência bacteriológica.",
    "description": [
      "Elemento filtrante com diferentes estágios de filtragem e carvão ativado, que reduz cor, sabor e excesso de cloro.",
      "Troca simples, sem ajuda de técnico (é só girar e trocar). Vida útil de 9 meses e certificação máxima do Inmetro, segundo a Superzon. Acompanha bateria para o LED de aviso de troca."
    ],
    "highlights": [
      "Eficiência bacteriológica (fabricante)",
      "Troca sem técnico",
      "Acompanha bateria do LED"
    ],
    "specs": [
      {
        "label": "Vida útil",
        "value": "9 meses (fabricante)"
      },
      {
        "label": "Troca recomendada",
        "value": "6 meses (recomendação Superzon)"
      },
      {
        "label": "Acompanha",
        "value": "Bateria para o LED de troca"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Consul",
        "models": [
          "Consul Facilite"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-consul-facilite/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-consul-facilite-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-digital-premium",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon Digital Premium",
    "model": "Digital Premium",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-digital-premium-1.webp"
        ]
      }
    ],
    "summary": "5 estágios de filtragem com mix de minerais.",
    "description": [
      "Cinco estágios: polipropileno atóxico, mix de minerais (dolomita, feldspato e quartzo), disco de poliéster, carvão ativado com prata e etapa final de filtragem.",
      "A Superzon recomenda a troca a cada 6 meses."
    ],
    "highlights": [
      "5 estágios de filtragem",
      "Mix de minerais",
      "Carvão ativado com prata"
    ],
    "specs": [
      {
        "label": "Estágios",
        "value": "5"
      },
      {
        "label": "Prazo de troca",
        "value": "6 meses (recomendação Superzon)"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Superzon",
        "models": [
          "Digital Premium"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-digital-premium/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-digital-premium-1.webp"
    ],
    "references": []
  },
  {
    "slug": "elemento-filtrante-superzon-prime",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Elemento Filtrante Superzon Prime",
    "model": "Prime",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/elemento-filtrante-superzon-prime-1.webp"
        ]
      }
    ],
    "summary": "Reposição original para o Purificador e Ozonizador Superzon Prime.",
    "description": [
      "Elemento filtrante de reposição para o purificador Superzon Prime.",
      "Confirme o prazo de troca e o modelo do seu equipamento com nossa equipe."
    ],
    "highlights": [
      "Reposição original Superzon"
    ],
    "specs": [
      {
        "label": "Fabricante",
        "value": "Superzon"
      }
    ],
    "compatibleWith": [
      {
        "brand": "Superzon",
        "models": [
          "Prime"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/elemento-filtrante-superzon-prime/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/elemento-filtrante-superzon-prime-1.webp"
    ],
    "references": []
  },
  {
    "slug": "refil-superzon-cz7-evolux-expert-exclusive",
    "brand": "superzon",
    "category": "filtros-e-refis",
    "name": "Refil Superzon CZ+7 (Evolux, Expert e Exclusive)",
    "model": "CZ+7",
    "subtitle": "Elemento filtrante de reposição Superzon",
    "variants": [
      {
        "color": "",
        "sku": "",
        "images": [
          "/produtos/refil-superzon-cz7-evolux-expert-exclusive-1.webp"
        ]
      }
    ],
    "summary": "7 etapas de filtragem e sistema Girou Trocou.",
    "description": [
      "Retém barro, ferrugem e sedimentos, reduz o cloro e elimina sabores e odores indesejáveis; segundo o fabricante, tem eficiência bacteriológica e ação bacteriostática.",
      "Sistema Girou Trocou para substituição fácil."
    ],
    "highlights": [
      "7 etapas de filtragem",
      "Eficiência bacteriológica (fabricante)",
      "Sistema Girou Trocou"
    ],
    "specs": [
      {
        "label": "Etapas",
        "value": "7"
      },
      {
        "label": "Instalação",
        "value": "Girou Trocou"
      }
    ],
    "compatibleWith": [
      {
        "brand": "IBBL",
        "models": [
          "Evolux",
          "Expert",
          "Exclusive"
        ],
        "source": "Indicação do fabricante Superzon (nome e descrição do produto)"
      }
    ],
    "applications": [
      "residencial",
      "comercial"
    ],
    "source": {
      "label": "Superzon — site oficial",
      "url": "https://www.superzonbrasil.com.br/produtos/refil-elemento-filtrante-evolux-expert-e-exclusive-cz7/"
    },
    "price": null,
    "availability": "consultar",
    "featured": false,
    "bestSeller": false,
    "waterTypes": [],
    "cooling": null,
    "images": [
      "/produtos/refil-superzon-cz7-evolux-expert-exclusive-1.webp"
    ],
    "references": []
  }
];
