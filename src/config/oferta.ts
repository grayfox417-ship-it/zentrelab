export type PlanId = "base" | "pro" | "masivo";

export interface PlanDefinition {
  id: PlanId;
  code: string;
  name: string;
  subtitle: string;
  skuScope: string;
  listPriceClp: number;
  listPlus?: boolean;
  founderPriceClp: number;
  depositClp: number | null;
  depositLabel: string;
  badge?: string;
  featured?: boolean;
  anchorRole?: boolean;
  deliveryEstimate: string;
  features: string[];
  ctaLabel: string;
}

export interface ShopifyPreset {
  id: string;
  label: string;
  description: string;
  shopifyMonthlyUsd: number;
  appsMonthlyUsd: number;
  fxUsdClp: number;
  monthlySalesClp: number;
  extraPlatformFeePct: number;
  notes: string;
}

export interface QualifierOption {
  value: string;
  label: string;
  hint: string;
  weight?: PlanId;
}

export interface QualifierStep {
  id: "skus" | "urgencia" | "negocio";
  stepNumber: string;
  question: string;
  helper: string;
  options: QualifierOption[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VaultStylePreview {
  id: string;
  name: string;
  idealFor: string;
  swatches: readonly string[];
  refs: string;
}

export interface LabNode {
  id: "trafico" | "pagos" | "correos" | "metricas";
  code: string;
  label: string;
  zenBenefit: string;
  centralOutcome: string;
  techMetric: string;
  stackTag: string;
}

/**
 * Configuración interna de stock (NO exponer stockCap en rutas públicas; solo en /admin).
 */
export const STOCK_CONFIG = {
  stockCap: 3,
  lowStockAlertThreshold: 1,
  reservationTtlSeconds: 120,
} as const;

export const SITE_CONFIG = {
  brand: "Zentrelab",
  tagline: "Diseño web enfocado en ventas directas",
  location: "Antofagasta, Chile · Cobertura 100% remota todo Chile",
  enableAdPixels: false,
  maintenanceMonthlyClp: 45000,
  demoUrls: {
    fwp24b: "https://fwp-24b.vercel.app/",
    forjax: "#demo-forjax",
  },
  publicContactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@zentrelab.cl",
  contactRefLabel: "ZENTRELAB-FUNDADOR",
  jsBudgetLabel: "Carga rápida 4G",
  hostingLabel: "$0/mes alojamiento inicial",
} as const;

export const LAB_IDENTITY = {
  duality: {
    zen: {
      label: "Zen",
      title: "Tranquilidad diaria",
      summary:
        "Una web que funciona siempre igual de bien, sin complementos que se rompan ni mensualidades infladas.",
    },
    central: {
      label: "Central",
      title: "Todo en un solo lugar",
      summary:
        "Visitas, pagos, avisos de pedido y números reales conectados en una misma página lista para vender.",
    },
  },
  manifesto:
    "Zentrelab crea páginas web claras y rápidas para emprendedores y empresas que quieren vender más sin enredos técnicos ni pagos mensuales inflados. Desde sitios directos para pocos productos hasta tiendas amplias con respuestas automáticas, todo queda ordenado para que cada visita pueda convertirse en un cliente real.",
  nodes: [
    {
      id: "trafico",
      code: "01",
      label: "Visitas",
      zenBenefit: "Abre al instante incluso con señal móvil 4G, sin recargar el celular.",
      centralOutcome:
        "Cada anuncio lleva a la página exacta y un filtro rápido separa curiosos de clientes reales.",
      techMetric: "Carga ágil en celular",
      stackTag: "Páginas por anuncio · Filtro",
    },
    {
      id: "pagos",
      code: "02",
      label: "Pagos",
      zenBenefit: "Precios protegidos, cupos controlados en automático y cero desvíos raros.",
      centralOutcome:
        "Mercado Pago integrado dentro de tu misma página para que nadie abandone al pagar.",
      techMetric: "Pago directo · Stock real",
      stackTag: "Mercado Pago integrado",
    },
    {
      id: "correos",
      code: "03",
      label: "Correos",
      zenBenefit: "Sin problemas de correos que se pierden ni contraseñas que caducan.",
      centralOutcome:
        "Comprobante automático para tu cliente, aviso inmediato para ti y alerta si quedan pocos cupos.",
      techMetric: "Avisos al instante",
      stackTag: "Confirmaciones automáticas",
    },
    {
      id: "metricas",
      code: "04",
      label: "Números",
      zenBenefit: "Sin carteles molestos de cookies mientras no actives anuncios con rastreadores.",
      centralOutcome:
        "Panel privado para ver visitas, clics y reservas reales sin pagar herramientas mensuales aparte.",
      techMetric: "$0/mes · Privado",
      stackTag: "Panel propio · Ley 21.719",
    },
  ] as LabNode[],
  engineeringPrinciples: [
    {
      code: "P01",
      title: "Rápida en celulares reales",
      detail:
        "Animaciones suaves y livianas pensadas para abrir rápido desde Instagram o Google en cualquier teléfono.",
    },
    {
      code: "P02",
      title: "Recomendación honesta según tu catálogo",
      detail:
        "Para 1 a 15 productos o servicios armamos tu web propia ($0/mes inicial). Si vendes de 16 a 300, te recomendamos Shopify o Jumpseller.",
    },
    {
      code: "P03",
      title: "Todo queda a tu nombre",
      detail:
        "Tu dominio, tu cuenta de Mercado Pago, tus correos y tu sitio son 100% tuyos. Sin amarras ni mantención obligatoria.",
    },
    {
      code: "P04",
      title: "Alcance y precios cerrados",
      detail:
        "Incluye 2 rondas de ajustes, valores netos claros desde el primer día y revisión completa antes de publicar.",
    },
  ],
} as const;

export const PLANS: PlanDefinition[] = [
  {
    id: "base",
    code: "01",
    name: "Pack Base",
    subtitle: "Tu página lista para cobrar online desde el primer día",
    skuScope: "1 a 15 productos o servicios",
    listPriceClp: 480000,
    founderPriceClp: 350000,
    depositClp: 175000,
    depositLabel: "Reserva 50%: $175.000 CLP",
    deliveryEstimate: "10–14 días hábiles",
    features: [
      "Diseño moderno a medida y carga rápida pensada para celular",
      "Pago con Mercado Pago dentro de tu misma página, sin salir del sitio",
      "Correos automáticos de confirmación y botón directo a WhatsApp",
      "Panel privado ($0/mes) para ver visitas, reservas y cupos disponibles",
      "Alojamiento inicial gratis ($0/mes) y todas las cuentas 100% a tu nombre",
    ],
    ctaLabel: "Reservar Cupo Base",
  },
  {
    id: "pro",
    code: "02",
    name: "Pack Embudo Pro",
    subtitle: "Página principal + páginas de campaña + filtro y respuestas automáticas",
    skuScope: "1 a 15 productos + campañas",
    listPriceClp: 750000,
    founderPriceClp: 550000,
    depositClp: 275000,
    depositLabel: "Reserva 50%: $275.000 CLP",
    badge: "Más elegido",
    featured: true,
    deliveryEstimate: "14–21 días hábiles",
    features: [
      "Todo lo del Pack Base (pagos, correos, panel privado y $0/mes inicial)",
      "2 páginas extra pensadas para campañas de anuncios o servicios clave",
      "Filtro rápido de 3 preguntas antes de WhatsApp para ahorrar tiempo",
      "Respuestas automáticas base en Instagram (ManyChat) para comentarios y mensajes",
      "Lista para crecer con anuncios y medición propia sin carteles invasivos",
    ],
    ctaLabel: "Reservar Cupo Pro",
  },
  {
    id: "masivo",
    code: "03",
    name: "Pack Catálogo Masivo — Opción B",
    subtitle: "Ideal para tiendas grandes con muchas tallas, colores o variantes",
    skuScope: "Hasta 300 productos (Shopify / Jumpseller)",
    listPriceClp: 1650000,
    listPlus: true,
    founderPriceClp: 1250000,
    depositClp: null,
    depositLabel: "Evaluación y reserva directa",
    badge: "Catálogo amplio",
    anchorRole: true,
    deliveryEstimate: "21–30 días hábiles",
    features: [
      "Tienda principal en Shopify o Jumpseller lista hasta 300 productos",
      "1 página rápida de campaña para impulsar tus productos estrella",
      "Respuestas automáticas base para dudas frecuentes de tu catálogo",
      "2 rondas cerradas de ajustes y entrega ordenada del panel",
      "Mensualidades de Shopify/Jumpseller, complementos y dominio a cargo del cliente",
    ],
    ctaLabel: "Solicitar evaluación Opción B",
  },
];

export const SCOPE_AGREEMENT_POINTS = [
  "Incluye 2 rondas cerradas de ajustes sobre la versión presentada (cambios adicionales se cotizan aparte).",
  "Los plazos empiezan cuando nos envías tu material completo (logo, textos base y fotos o videos).",
  "Todo queda a tu nombre: dominio, Mercado Pago, correos y cuentas externas.",
  "Todos los valores son netos. En Opción B, las mensualidades de plataformas externas las paga el cliente.",
] as const;

export const LEGAL_DISCLOSURES = {
  netPrices:
    "Todos los precios publicados en Zentrelab son valores netos en pesos chilenos (CLP).",
  thirdPartySubscriptions:
    "En el Pack Catálogo Masivo — Opción B, las suscripciones de plataformas externas (Shopify, Jumpseller, complementos y dominio) corren directamente por cuenta del cliente.",
  cookiesPolicy:
    "Mientras no activemos píxeles de anuncios externos, este sitio usa solo cookies técnicas necesarias, protección antifraude de pago y medición propia sin datos personales ni rastreadores de terceros (Ley N° 21.719 Chile).",
  noGuaranteedReturns:
    "Zentrelab entrega una web bien estructurada y lista para vender; el resultado comercial final depende de tu oferta, difusión, atención y operación.",
} as const;

export const SHOPIFY_COMPARISON_PRESETS: ShopifyPreset[] = [
  {
    id: "dtc-inicial",
    label: "Tienda pequeña (1–5 productos)",
    description: "Plan básico + 2 complementos (reseñas, botón WhatsApp o promos)",
    shopifyMonthlyUsd: 29,
    appsMonthlyUsd: 25,
    fxUsdClp: 950,
    monthlySalesClp: 1500000,
    extraPlatformFeePct: 2,
    notes: "Estimación con dólar a $950 CLP y 2% extra por usar medios de pago externos.",
  },
  {
    id: "dtc-activa",
    label: "Tienda con anuncios (6–15 productos)",
    description: "Plan básico + 4 complementos (packs, correos, avisos y pagos)",
    shopifyMonthlyUsd: 39,
    appsMonthlyUsd: 55,
    fxUsdClp: 950,
    monthlySalesClp: 3500000,
    extraPlatformFeePct: 2,
    notes: "Incluye suscripción mensual en dólares, complementos habituales y 2% extra por venta.",
  },
  {
    id: "servicios-ghl",
    label: "Negocio de servicios o empresas",
    description: "Herramienta de embudos + video externo (~$97 USD/mes)",
    shopifyMonthlyUsd: 97,
    appsMonthlyUsd: 19,
    fxUsdClp: 950,
    monthlySalesClp: 0,
    extraPlatformFeePct: 0,
    notes: "Referencia para negocios que pagan mensualidades solo para recibir cotizaciones.",
  },
];

export const QUALIFIER_STEPS: QualifierStep[] = [
  {
    id: "skus",
    stepNumber: "01",
    question: "¿Cuántos productos o servicios principales vendes?",
    helper: "Nuestra web propia ($0/mes inicial) rinde mejor con 1 a 15 opciones.",
    options: [
      {
        value: "1-5",
        label: "1 a 5 productos o servicios",
        hint: "Ideal para vender directo o ofrecer servicios de alto valor",
        weight: "base",
      },
      {
        value: "6-15",
        label: "6 a 15 productos o servicios",
        hint: "Calza muy bien con web propia + páginas por campaña",
        weight: "pro",
      },
      {
        value: "16-300",
        label: "16 a 300 productos con tallas o colores",
        hint: "Te recomendamos Shopify o Jumpseller (Opción B)",
        weight: "masivo",
      },
    ],
  },
  {
    id: "urgencia",
    stepNumber: "02",
    question: "¿Para cuándo quieres tener tu web lista?",
    helper: "Tomamos pocos cupos Fundador para cuidar cada entrega.",
    options: [
      {
        value: "ahora",
        label: "Este mes (prioridad alta)",
        hint: "Reserva el 50% para congelar el valor Fundador",
      },
      {
        value: "30-60",
        label: "En 30 a 60 días",
        hint: "Organizar textos, fotos y estructura con calma",
      },
      {
        value: "evaluando",
        label: "Solo estoy comparando opciones",
        hint: "Revisa el ahorro anual y los ejemplos en vivo",
      },
    ],
  },
  {
    id: "negocio",
    stepNumber: "03",
    question: "¿Cómo cierras tus ventas hoy?",
    helper: "Adaptamos el recorrido a pago en línea, agenda o WhatsApp.",
    options: [
      {
        value: "dtc",
        label: "Venta directa online (productos)",
        hint: "Mercado Pago dentro de tu web sin salir del sitio",
        weight: "base",
      },
      {
        value: "embudo",
        label: "Anuncios en Instagram + WhatsApp",
        hint: "Páginas por anuncio y respuestas automáticas",
        weight: "pro",
      },
      {
        value: "b2b",
        label: "Cotizaciones para empresas o servicios",
        hint: "Presentación clara + filtro antes de WhatsApp",
        weight: "pro",
      },
    ],
  },
];

export const PILOT_DEMOS = [
  {
    id: "fwp-24b",
    slotId: "demo-fwp24b",
    label: "Ejemplo 01 · En vivo",
    name: "fwp-24b",
    category: "Tienda directa",
    summary:
      "Página real de producto físico con pago Mercado Pago integrado, carga rápida en celular y panel propio de pedidos.",
    url: SITE_CONFIG.demoUrls.fwp24b,
    spokeHref: "/marcas-dtc",
    external: true,
    metrics: ["1–15 productos", "Pago en la web", "En vivo"],
  },
  {
    id: "forjax",
    slotId: "demo-forjax",
    label: "Ejemplo 02 · Próximamente",
    name: "FORJAX — Servicios Industriales",
    category: "Empresas · Antofagasta",
    summary:
      "Presentación corporativa con fichas claras de servicios, copia rápida del correo para cotizaciones y filtro de consultas.",
    url: SITE_CONFIG.demoUrls.forjax,
    spokeHref: "/servicios-industriales",
    external: false,
    metrics: ["Antofagasta", "Fichas rápidas", "Cotizaciones"],
  },
] as const;

export const VAULT_STYLES: VaultStylePreview[] = [
  {
    id: "editorial-mineral",
    name: "Mineral & Acero",
    idealFor: "Empresas industriales, construcción y marcas sobrias (estilo de Zentrelab).",
    swatches: ["#F4F2ED", "#111315", "#D94E1F", "#DCD8CE"],
    refs: "constructiondesourdy.com · locomotive.ca",
  },
  {
    id: "obsidiana-dtc",
    name: "Oscuro & Alto Contraste",
    idealFor: "Productos físicos llamativos, suplementos y campañas de anuncios.",
    swatches: ["#090B0E", "#12161C", "#C6F432", "#38BDF8"],
    refs: "drinklmnt.com · replo.app",
  },
  {
    id: "boutique-tinta",
    name: "Boutique & Elegante",
    idealFor: "Clínicas estéticas, asesorías y marcas gourmet o de cuidado personal.",
    swatches: ["#FAF8F4", "#122620", "#C58B3B", "#E6E1D6"],
    refs: "minifundi.coffee · onepagelove",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "¿Por qué dicen alojamiento inicial $0/mes? ¿Hay letra chica?",
    answer:
      "Armamos tu web sobre planes gratuitos de hosting, base de datos y correos que cubren sin problema la operación inicial de la mayoría de pymes (1 a 15 productos o servicios). Solo pagas tu dominio anual (~$10.000–$15.000 CLP al año) y la comisión normal de Mercado Pago por cada venta. Si creces mucho más adelante, puedes subir de plan sin perder nada porque todo está a tu nombre.",
  },
  {
    question: "¿Por qué limitan la web propia a 1–15 productos?",
    answer:
      "Porque así aseguramos carga rápida en celular, costo inicial $0/mes y cero mantenimiento complicado. Si manejas entre 16 y 300 productos con tallas, colores o mucho inventario, te derivamos de forma honesta al Pack Catálogo Masivo — Opción B (Shopify o Jumpseller + 1 página de campaña).",
  },
  {
    question: "¿Qué incluye la mantención opcional de $45.000 CLP/mes?",
    answer:
      "No es obligatoria y no ata tu sitio. Cubre cambios pequeños del mes (precios, textos, banners, cupos), revisión periódica de formularios/pagos y chequeo técnico general.",
  },
  {
    question: "¿Cómo funciona la reserva del 50% en los Cupos Fundador?",
    answer:
      "Al reservar Pack Base ($175.000 CLP) o Pack Embudo Pro ($275.000 CLP) congelas el precio Fundador y tu fecha de inicio. El 50% restante se paga cuando apruebas la web lista, antes de conectarla a tu dominio final. Todos los valores son netos.",
  },
  {
    question: "¿La página muestra carteles de cookies?",
    answer:
      "No mientras no actives anuncios con rastreadores externos (Meta, Google Ads, TikTok). Solo usamos cookies técnicas necesarias para que la web y el pago funcionen bien, más medición propia sin datos personales, explicado en /privacidad (Ley N° 21.719 Chile). Si después activas esos anuncios, añadimos un aviso simple de consentimiento.",
  },
  {
    question: "¿Qué pasa si quiero cambios extra después de aprobar el diseño?",
    answer:
      "Cada proyecto incluye 2 rondas cerradas de ajustes para terminar a tiempo. Si necesitas cambios grandes fuera de lo acordado o rondas adicionales, se cotizan por escrito antes de hacerlos.",
  },
];

export function formatClp(amount: number, plus = false): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}$${digits}${plus ? "+" : ""} CLP`;
}

export function getPlanById(id: PlanId): PlanDefinition {
  const found = PLANS.find((plan) => plan.id === id);
  return found ?? PLANS[0];
}

export function isValidPlanId(value: unknown): value is PlanId {
  return value === "base" || value === "pro" || value === "masivo";
}
