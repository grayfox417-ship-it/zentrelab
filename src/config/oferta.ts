import type { MediaSlotId } from "./media";

export type PlanId = "base" | "pro" | "masivo";

export interface PlanDefinition {
  id: PlanId;
  code: string;
  name: string;
  subtitle: string;
  skuScope: string;
  listPriceClp: number;
  listPlus?: boolean;
  pricePrefix?: string;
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

export interface SavingsCompetitor {
  id: string;
  name: string;
  detail: string;
  monthlyLabel: string;
  year1Clp: number;
  year2ExtraClp: number;
}

export interface ZentrelabComparePlan {
  id: "base" | "pro";
  name: string;
  shortHint: string;
  oneTimeClp: number;
}

export interface SavingsOptionRow {
  name: string;
  setupClp: number;
  monthlyClp: number;
  year1Clp: number;
  year2Clp: number;
  total2YrClp: number;
  monthlyNote: string;
}

export interface SavingsScenario {
  id: string;
  label: string;
  description: string;
  alternatives: [SavingsOptionRow, SavingsOptionRow];
  zentrelab: {
    planName: string;
    setupClp: number;
    monthlyClp: number;
    year1Clp: number;
    year2Clp: number;
    total2YrClp: number;
    badge: string;
    punchline: string;
  };
  maxSavings2YrClp: number;
  vsShopify2YrClp: number;
}

export interface SavingsCarouselSlide {
  slotId: Extract<
    MediaSlotId,
    "savings-slide-01" | "savings-slide-02" | "savings-slide-03" | "savings-slide-04"
  >;
  code: string;
  eyebrow: string;
  title: string;
  summary: string;
  copyRole: string;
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
  fontVar?: string;
  fontLabel?: string;
  motionKind?: "glitch" | "morph";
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

export interface LabComparisonRow {
  before: string;
  after: string;
}

export type LabPillarId =
  | "eficiencia"
  | "velocidad"
  | "automatizacion"
  | "autonomia";

export interface LabPillar {
  id: LabPillarId;
  code: string;
  title: string;
  description: string;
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
  tagline: "Páginas web hechas para vender",
  location: "Chile · 100% remoto",
  enableAdPixels: false,
  maintenanceMonthlyClp: 49990,
  demoUrls: {
    fwp24b: "https://fwp-24b.vercel.app/",
    forjax: "#demo-forjax",
  },
  publicContactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@zentrelab.cl",
  socials: {
    whatsapp: "/wa",
    instagram:
      process.env.NEXT_PUBLIC_IG_URL?.trim() || "https://www.instagram.com/zentrelab.cl/",
    tiktok:
      process.env.NEXT_PUBLIC_TIKTOK_URL?.trim() || "https://www.tiktok.com/@zentrelab.cl",
    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() || "https://www.youtube.com/@zentrelab",
  },
  contactRefLabel: "ZENTRELAB-FUNDADOR",
  jsBudgetLabel: "Ultra rápida",
  hostingLabel: "Sin arriendo mensual",
} as const;

export const FOUNDER_OFFER = {
  deadlineIso: "2027-01-30T23:59:59-03:00",
  deadlineLabel: "30 de enero",
  limitedBadge: "Cupos limitados · hasta agotar cupos",
  expiredLabel: "Cierre Cupo Fundador alcanzado · Consulta disponibilidad vigente",
} as const;

export const LAB_COMPARISON_ROWS: LabComparisonRow[] = [
  {
    before: "Mensualidades en dólares",
    after: "Pago único, sin arriendo de plataforma",
  },
  {
    before: "Te sacan de tu web al pagar",
    after: "Cobros integrados con tu pasarela",
  },
  {
    before: "Cuentas en manos de otros",
    after: "100% todo a tu nombre",
  },
];

export const LAB_IDENTITY = {
  duality: {
    zen: {
      label: "Zen",
      title: "Sin enredos",
      summary: "Funciona siempre igual de bien, sin pagos sorpresa.",
    },
    central: {
      label: "Central",
      title: "Todo conectado",
      summary: "Visitas, pagos, avisos y números en un mismo lugar.",
    },
    lab: {
      label: "Lab",
      title: "Hecho a medida",
      summary: "Cada web se prueba y ajusta para tu negocio, sin plantillas genéricas.",
    },
  },
  manifesto:
    "Zentrelab crea páginas web claras y rápidas para emprendedores y empresas que quieren vender más sin enredos técnicos ni pagos mensuales inflados. Desde sitios directos para pocos productos hasta tiendas amplias con respuestas automáticas, todo queda ordenado para que cada visita pueda convertirse en un cliente real.",
  pillars: [
    {
      id: "eficiencia",
      code: "01",
      title: "Eficiencia económica",
      description: "Menos costos recurrentes y una inversión inicial definida.",
    },
    {
      id: "velocidad",
      code: "02",
      title: "Velocidad",
      description: "Desarrollo ágil y experiencia optimizada para dispositivos móviles.",
    },
    {
      id: "automatizacion",
      code: "03",
      title: "Automatización",
      description: "Pagos, filtros, notificaciones y procesos comerciales conectados.",
    },
    {
      id: "autonomia",
      code: "04",
      title: "Autonomía",
      description: "El cliente conserva la titularidad y administración de sus activos digitales.",
    },
  ] as readonly LabPillar[],
  nodes: [
    {
      id: "trafico",
      code: "01",
      label: "Visitas",
      zenBenefit: "Abre rápido en cualquier celular.",
      centralOutcome: "Filtra curiosos antes de escribirte.",
      techMetric: "Carga ágil",
      stackTag: "Páginas claras",
    },
    {
      id: "pagos",
      code: "02",
      label: "Pagos",
      zenBenefit: "Precios y cupos siempre al día.",
      centralOutcome: "Trabajamos con la pasarela de pagos que prefieras, integrada en tu web.",
      techMetric: "Pago directo",
      stackTag: "Todas las pasarelas",
    },
    {
      id: "correos",
      code: "03",
      label: "Correos",
      zenBenefit: "Sin correos perdidos ni caídas.",
      centralOutcome: "Avisos automáticos para ti y tu cliente.",
      techMetric: "Al instante",
      stackTag: "Confirmaciones",
    },
    {
      id: "metricas",
      code: "04",
      label: "Números",
      zenBenefit: "Sin carteles molestos al entrar.",
      centralOutcome: "Panel privado para ver visitas y reservas.",
      techMetric: "Control total",
      stackTag: "Panel privado",
    },
  ] as LabNode[],
  engineeringPrinciples: [
    {
      code: "01",
      title: "Rápida en celular",
      detail: "Pensada para abrir al instante desde Instagram, Facebook, TikTok o Google.",
    },
    {
      code: "02",
      title: "Recomendación honesta",
      detail: "Web propia para 1–15 productos; Pack Gran Escala si tienes un catálogo amplio o una gran empresa.",
    },
    {
      code: "03",
      title: "Todo a tu nombre",
      detail: "Dominio, pagos y cuentas son 100% tuyos, sin amarras.",
    },
    {
      code: "04",
      title: "Precio cerrado",
      detail: "2 rondas de ajustes y precios finales con IVA incluido desde el inicio.",
    },
  ],
} as const;

export const PLANS: PlanDefinition[] = [
  {
    id: "base",
    code: "01",
    name: "Pack Base",
    subtitle: "Tu negocio listo para vender online.",
    skuScope: "1 a 15 productos o servicios distintos",
    listPriceClp: 549990,
    founderPriceClp: 369990,
    depositClp: 185000,
    depositLabel: "Reserva 50%: $185.000 (IVA incl.)",
    deliveryEstimate: "Entrega estimada: 10–14 días",
    features: [
      "Diseño adaptado a tu marca rápido en celular",
      "Catálogo de 1 a 15 productos o servicios distintos (sin límite de ventas)",
      "Pagos online integrados en tu web",
      "Correos automáticos y panel privado con gestión de prospectos (Mini-CRM)",
    ],
    ctaLabel: "Reservar Pack Base",
  },
  {
    id: "pro",
    code: "02",
    name: "Pack Embudo Pro",
    subtitle: "Más que una web: un sistema para captar y cerrar clientes.",
    skuScope: "Todo lo del Pack Base, más:",
    listPriceClp: 849990,
    founderPriceClp: 549990,
    depositClp: 275000,
    depositLabel: "Reserva 50%: $275.000 (IVA incl.)",
    badge: "Más elegido",
    featured: true,
    deliveryEstimate: "Entrega estimada: 14–21 días",
    features: [
      "2 landing pages enfocadas en conversión",
      "Bot de respuestas y pre-filtro en WhatsApp e Instagram conectado a tu panel",
      "Calendario y agenda de reuniones o reservas online integrado",
      "Estructura preparada para campañas en Meta, TikTok y Google",
    ],
    ctaLabel: "Elegir Embudo Pro",
  },
  {
    id: "masivo",
    code: "03",
    name: "Pack Gran Escala",
    subtitle: "Una plataforma digital para operaciones más complejas.",
    skuScope: "Todo lo de Embudo Pro + hasta 300 productos o múltiples líneas",
    listPriceClp: 1990000,
    listPlus: true,
    pricePrefix: "Desde ",
    founderPriceClp: 1490000,
    depositClp: null,
    depositLabel: "Evaluación directa · IVA incl.",
    badge: "Gran escala",
    anchorRole: true,
    deliveryEstimate: "Entrega estimada: 21–30 días",
    features: [
      "Hasta 300 productos o múltiples líneas de servicio",
      "Catálogos, cotizaciones filtradas y flujos comerciales estructurados",
      "Integración con plataformas especializadas y automatización de respuestas",
      "Desarrollo y entrega según alcance acordado",
    ],
    ctaLabel: "Evaluar mi proyecto",
  },
];

export const SCOPE_AGREEMENT_POINTS = [
  "Precio final con IVA incluido (Cupo Fundador)",
  "2 rondas de ajustes sin cobros sorpresa",
  "Dominio, pagos y cuentas 100% a tu nombre",
  "Mantención opcional ($49.990/mes IVA incl., incluye 2 rondas más de ajustes)",
] as const;

export const LEGAL_DISCLOSURES = {
  netPrices: "Precios finales en pesos chilenos (CLP), IVA incluido.",
  thirdPartySubscriptions:
    "En Pack Gran Escala, las suscripciones externas (Shopify, Jumpseller, complementos y dominio) son a cargo del cliente.",
  cookiesPolicy:
    "Mientras no activemos anuncios con rastreadores externos, usamos solo cookies técnicas necesarias y medición propia sin datos personales (Ley N° 21.719 Chile).",
  noGuaranteedReturns:
    "Entregamos una web lista para vender; el resultado final depende de tu oferta, difusión y atención.",
} as const;

export const SHOPIFY_COMPARISON_PRESETS: ShopifyPreset[] = [
  {
    id: "dtc-inicial",
    label: "Tienda pequeña",
    description: "1–5 productos · plan básico",
    shopifyMonthlyUsd: 29,
    appsMonthlyUsd: 25,
    fxUsdClp: 950,
    monthlySalesClp: 1500000,
    extraPlatformFeePct: 2,
    notes: "Dólar ref. $950 CLP + 2% comisión externa.",
  },
  {
    id: "dtc-activa",
    label: "Tienda con anuncios",
    description: "6–15 productos + complementos",
    shopifyMonthlyUsd: 39,
    appsMonthlyUsd: 55,
    fxUsdClp: 950,
    monthlySalesClp: 3500000,
    extraPlatformFeePct: 2,
    notes: "Suscripción USD + complementos + 2% extra.",
  },
  {
    id: "servicios-ghl",
    label: "Servicios o empresas",
    description: "Plataforma mensual de cotizaciones",
    shopifyMonthlyUsd: 97,
    appsMonthlyUsd: 19,
    fxUsdClp: 950,
    monthlySalesClp: 0,
    extraPlatformFeePct: 0,
    notes: "Referencia para negocios de servicios.",
  },
];

export const ZENTRELAB_COMPARE_PLANS: ZentrelabComparePlan[] = [
  {
    id: "base",
    name: "Pack Base",
    shortHint: "Tienda o web directa (1–15 productos)",
    oneTimeClp: 369990,
  },
  {
    id: "pro",
    name: "Embudo Pro",
    shortHint: "Web + campañas + filtro WhatsApp",
    oneTimeClp: 549990,
  },
];

export const SAVINGS_COMPETITORS: SavingsCompetitor[] = [
  {
    id: "jumpseller-shopify",
    name: "Jumpseller / Shopify básico",
    detail: "Arriendo mensual + complementos",
    monthlyLabel: "~$55.000 / mes",
    year1Clp: 660000,
    year2ExtraClp: 660000,
  },
  {
    id: "wordpress-agencia",
    name: "WordPress + agencia",
    detail: "Diseño inicial + mantención mensual fija",
    monthlyLabel: "Inicio + ~$50.000 / mes",
    year1Clp: 1150000,
    year2ExtraClp: 600000,
  },
  {
    id: "wix-apps",
    name: "Wix Pro / Tienda con apps",
    detail: "Plan avanzado + herramientas cada mes",
    monthlyLabel: "~$85.000 / mes",
    year1Clp: 1020000,
    year2ExtraClp: 1020000,
  },
  {
    id: "plataformas-usd",
    name: "Plataformas en dólares",
    detail: "Sistemas mensuales de embudos y cobro",
    monthlyLabel: "~$92.000 / mes",
    year1Clp: 1104000,
    year2ExtraClp: 1104000,
  },
];

export const SAVINGS_SCENARIOS: SavingsScenario[] = [
  {
    id: "tienda-pequena",
    label: "Tienda pequeña",
    description: "1–5 productos",
    alternatives: [
      {
        name: "Shopify / Jumpseller",
        setupClp: 0,
        monthlyClp: 51000,
        year1Clp: 612000,
        year2Clp: 612000,
        total2YrClp: 1224000,
        monthlyNote: "Plan + complementos en USD",
      },
      {
        name: "Wix / WordPress + agencia",
        setupClp: 450000,
        monthlyClp: 45000,
        year1Clp: 990000,
        year2Clp: 540000,
        total2YrClp: 1530000,
        monthlyNote: "Hosting + mantención obligatoria",
      },
    ],
    zentrelab: {
      planName: "Zentrelab · Pack Base",
      setupClp: 369990,
      monthlyClp: 0,
      year1Clp: 369990,
      year2Clp: 0,
      total2YrClp: 369990,
      badge: "Tu mejor opción",
      punchline: "Pago único. Desde el mes 1 es 100% tuya.",
    },
    maxSavings2YrClp: 1160010,
    vsShopify2YrClp: 854010,
  },
  {
    id: "tienda-crecimiento",
    label: "Tienda en crecimiento",
    description: "6–15 productos",
    alternatives: [
      {
        name: "Shopify + complementos",
        setupClp: 0,
        monthlyClp: 89000,
        year1Clp: 1068000,
        year2Clp: 1068000,
        total2YrClp: 2136000,
        monthlyNote: "Plan + apps + comisiones extra",
      },
      {
        name: "WordPress + agencia",
        setupClp: 650000,
        monthlyClp: 55000,
        year1Clp: 1310000,
        year2Clp: 660000,
        total2YrClp: 1970000,
        monthlyNote: "Soporte y plugins todos los meses",
      },
    ],
    zentrelab: {
      planName: "Zentrelab · Embudo Pro",
      setupClp: 549990,
      monthlyClp: 0,
      year1Clp: 549990,
      year2Clp: 0,
      total2YrClp: 549990,
      badge: "Tu mejor opción",
      punchline: "Incluye campañas y filtro pre-WhatsApp.",
    },
    maxSavings2YrClp: 1586010,
    vsShopify2YrClp: 1586010,
  },
  {
    id: "servicios-empresas",
    label: "Servicios o empresas",
    description: "Cotizaciones y clientes",
    alternatives: [
      {
        name: "Plataformas en USD (Wix Pro / GoHighLevel)",
        setupClp: 0,
        monthlyClp: 92000,
        year1Clp: 1104000,
        year2Clp: 1104000,
        total2YrClp: 2208000,
        monthlyNote: "Arriendo mensual en dólares",
      },
      {
        name: "Agencia tradicional",
        setupClp: 600000,
        monthlyClp: 50000,
        year1Clp: 1200000,
        year2Clp: 600000,
        total2YrClp: 1800000,
        monthlyNote: "Mantención mensual amarrada",
      },
    ],
    zentrelab: {
      planName: "Zentrelab · Embudo Pro",
      setupClp: 549990,
      monthlyClp: 0,
      year1Clp: 549990,
      year2Clp: 0,
      total2YrClp: 549990,
      badge: "Tu mejor opción",
      punchline: "Web sobria lista para captar y cerrar.",
    },
    maxSavings2YrClp: 1658010,
    vsShopify2YrClp: 1658010,
  },
];

export const SAVINGS_CAROUSEL_SLIDES: SavingsCarouselSlide[] = [
  {
    slotId: "savings-slide-01",
    code: "01",
    eyebrow: "01 — SIN ARRIENDO DE PLATAFORMA",
    title: "Pagas una vez por el desarrollo.",
    summary:
      "Eliminas mensualidades de plataforma y comisiones extra por venta; tu web queda como un activo propio.",
    copyRole: "gemini:slot-ahorro-mensualidades",
  },
  {
    slotId: "savings-slide-02",
    code: "02",
    eyebrow: "02 — TODO A TU NOMBRE",
    title: "Dominio, cuentas y activos 100% tuyos.",
    summary:
      "Sin bloqueos ni intermediarios: conservas la titularidad y administración total de tu operación digital.",
    copyRole: "gemini:slot-propiedad-total",
  },
  {
    slotId: "savings-slide-03",
    code: "03",
    eyebrow: "03 — DISEÑADA PARA MÓVIL",
    title: "Rápida donde realmente compra tu cliente.",
    summary:
      "Experiencia pensada primero para celular: menos espera, menos fricción y mayor probabilidad de cierre.",
    copyRole: "gemini:slot-velocidad-movil",
  },
  {
    slotId: "savings-slide-04",
    code: "04",
    eyebrow: "04 — LIBERTAD PARA COBRAR",
    title: "Mercado Pago o Webpay según tu afiliación.",
    summary:
      "Trabajas con la pasarela que elijas; las comisiones corresponden únicamente a la pasarela, nunca a Zentrelab.",
    copyRole: "gemini:slot-pasarela-libre",
  },
];

export const QUALIFIER_STEPS: QualifierStep[] = [
  {
    id: "skus",
    stepNumber: "01",
    question: "¿Cuántos productos o servicios distintos tiene tu catálogo?",
    helper: "Elige la opción más cercana.",
    options: [
      { value: "1-5", label: "1 a 5 distintos", hint: "Venta directa simple", weight: "base" },
      { value: "6-15", label: "6 a 15 distintos", hint: "Web + campañas", weight: "pro" },
      { value: "16-300", label: "16 a 300 distintos o gran empresa", hint: "Catálogo amplio o multi-área", weight: "masivo" },
    ],
  },
  {
    id: "urgencia",
    stepNumber: "02",
    question: "¿Para cuándo la necesitas?",
    helper: "Cupos Fundador limitados.",
    options: [
      { value: "ahora", label: "Este mes", hint: "Congelar precio Fundador" },
      { value: "30-60", label: "30 a 60 días", hint: "Planificar con calma" },
      { value: "evaluando", label: "Solo miro", hint: "Comparar ahorro y ejemplos" },
    ],
  },
  {
    id: "negocio",
    stepNumber: "03",
    question: "¿Cómo cierras tus ventas?",
    helper: "Adaptamos el camino al pago.",
    options: [
      { value: "dtc", label: "Pago online", hint: "Con la pasarela que elijas", weight: "base" },
      { value: "embudo", label: "Redes / anuncios + WhatsApp", hint: "Instagram, Facebook, TikTok o Google", weight: "pro" },
      { value: "b2b", label: "Cotizaciones", hint: "Para empresas o servicios", weight: "pro" },
    ],
  },
];

export const PILOT_DEMOS = [
  {
    id: "fwp-24b",
    slotId: "demo-fwp24b",
    label: "Caso 01 · En producción",
    name: "fwp-24b",
    category: "Comercio directo",
    summary:
      "Tienda enfocada en venta directa sin mensualidades: el cliente entra desde el celular, elige y paga sin salir de la web.",
    url: SITE_CONFIG.demoUrls.fwp24b,
    spokeHref: "/marcas-dtc",
    primaryCtaLabel: "Probar sitio en vivo ↗",
    spokeCtaLabel: "Solución para tiendas →",
    external: true,
    metrics: ["Pago en la misma web", "Carga ágil en celular", "Sin arriendo mensual"],
  },
  {
    id: "forjax",
    slotId: "demo-forjax",
    label: "Caso 02 · Piloto Antofagasta",
    name: "FORJAX",
    category: "Servicios industriales",
    summary:
      "Web sobria para servicios metalmecánicos e industriales en el norte: ordena servicios y filtra cotizaciones antes de WhatsApp.",
    url: SITE_CONFIG.demoUrls.forjax,
    spokeHref: "/servicios-industriales",
    primaryCtaLabel: "Quiero algo similar →",
    spokeCtaLabel: "Solución para empresas →",
    external: false,
    metrics: ["Catálogo claro", "Filtro previo a WhatsApp", "Imagen seria B2B"],
  },
] as const;

export const VAULT_STYLES: VaultStylePreview[] = [
  {
    id: "editorial-mineral",
    name: "Mineral & Acero",
    idealFor: "Empresas y marcas sobrias.",
    swatches: ["#F4F2ED", "#111315", "#D94E1F", "#DCD8CE"],
    refs: "constructiondesourdy.com · locomotive.ca",
    fontVar: "var(--font-bricolage)",
    fontLabel: "Bricolage Grotesque · Arquitectónica",
    motionKind: "glitch",
  },
  {
    id: "obsidiana-dtc",
    name: "Oscuro Contraste",
    idealFor: "Productos y campañas.",
    swatches: ["#090B0E", "#12161C", "#C6F432", "#38BDF8"],
    refs: "drinklmnt.com · replo.app",
    fontVar: "var(--font-syne)",
    fontLabel: "Syne · Geométrica Bold",
    motionKind: "glitch",
  },
  {
    id: "boutique-tinta",
    name: "Boutique",
    idealFor: "Clínicas, asesorías y gourmet.",
    swatches: ["#FAF8F4", "#122620", "#C58B3B", "#E6E1D6"],
    refs: "minifundi.coffee · onepagelove",
    fontVar: "var(--font-cormorant)",
    fontLabel: "Cormorant Garamond · Editorial Lujo",
    motionKind: "morph",
  },
  {
    id: "rosa-cuarcita",
    name: "Rosa Cuarcita",
    idealFor: "Estética, cosmética y bienestar.",
    swatches: ["#FDF4F5", "#F4C2C9", "#C4637B", "#2D1E24"],
    refs: "editorial pastel rosa",
    fontVar: "var(--font-playfair)",
    fontLabel: "Playfair Display · Alta Estética",
    motionKind: "morph",
  },
  {
    id: "vainilla-solar",
    name: "Vainilla Solar",
    idealFor: "Pastelería, infantil y marcas cercanas.",
    swatches: ["#FFFDF2", "#F7E396", "#D99B26", "#2B2418"],
    refs: "editorial pastel amarillo",
    fontVar: "var(--font-outfit)",
    fontLabel: "Outfit · Cálida & Cercana",
    motionKind: "morph",
  },
  {
    id: "salvia-niebla",
    name: "Salvia & Niebla",
    idealFor: "Salud, nutrición y diseño sustentable.",
    swatches: ["#F4F8F5", "#C7DDD0", "#5B8E76", "#1C2B24"],
    refs: "editorial pastel botánico",
    fontVar: "var(--font-newsreader)",
    fontLabel: "Newsreader · Orgánica Serena",
    motionKind: "morph",
  },
];

function hexLuminance(hex: string): number {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return 0.9;
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(parseInt(clean.slice(0, 2), 16));
  const g = toLinear(parseInt(clean.slice(2, 4), 16));
  const b = toLinear(parseInt(clean.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastInk(bgHex: string): "#F4F2ED" | "#111315" {
  const l = hexLuminance(bgHex);
  const lightLum = hexLuminance("#F4F2ED");
  const darkLum = hexLuminance("#111315");
  const contrastLight = (Math.max(l, lightLum) + 0.05) / (Math.min(l, lightLum) + 0.05);
  const contrastDark = (Math.max(l, darkLum) + 0.05) / (Math.min(l, darkLum) + 0.05);
  return contrastLight >= contrastDark ? "#F4F2ED" : "#111315";
}

export const FAQS: FaqItem[] = [
  {
    question: "¿Tengo que pagar mensualidades por mantener mi web?",
    answer:
      "No pagas arriendo mensual a Zentrelab ni comisiones por venta. El desarrollo es un pago único y tú asumes directamente a tu nombre tu dominio anual, las comisiones de la pasarela que elijas y la infraestructura o herramientas externas según el tráfico o alcance de tu operación.",
  },
  {
    question: "¿Y si mi catálogo supera los 15 productos distintos o tengo varias áreas?",
    answer:
      "Para operaciones más complejas ofrecemos el Pack Gran Escala: hasta 300 productos o múltiples líneas de servicio, cotizaciones filtradas, integraciones y plataformas especializadas según el alcance acordado.",
  },
  {
    question: "¿Qué incluye el panel privado (Mini-CRM) y la agenda online?",
    answer:
      "El panel privado (Mini-CRM) viene desde Pack Base y registra automáticamente los prospectos de formularios y del pre-filtro de WhatsApp con estados (Nuevo, Contactado, Cotizado, Ganado, Perdido) y botón de respuesta directa. El calendario, la agenda online y el bot de respuestas en WhatsApp e Instagram aplican desde Pack Embudo Pro en adelante (Embudo Pro y Gran Escala).",
  },
  {
    question: "¿Con qué pasarelas de pago se puede cobrar?",
    answer:
      "Integramos Mercado Pago o Webpay según la afiliación de tu negocio. Las comisiones por transacción corresponden únicamente a la pasarela, nunca a Zentrelab.",
  },
  {
    question: "¿Cómo reservo un Cupo Fundador y cómo se paga?",
    answer:
      "En Pack Base y Pack Embudo Pro reservas con el 50% al inicio para congelar el valor Cupo Fundador y pagas el 50% restante cuando apruebas la entrega. Pack Gran Escala parte por evaluación directa. Todos los precios son finales en CLP con IVA incluido.",
  },
  {
    question: "¿La mantención mensual es obligatoria?",
    answer:
      "No. La mantención opcional cuesta $49.990 CLP/mes (IVA incluido) e incluye 2 rondas más de ajustes, sin amarras ni bloqueo de accesos. Dominio, cuentas y activos quedan siempre a tu nombre.",
  },
  {
    question: "¿Cuántas rondas de ajustes incluye y cuándo corre el plazo?",
    answer:
      "Incluye 2 rondas cerradas de ajustes antes de publicar. Los plazos estimados (10–14, 14–21 o 21–30 días) comienzan una vez recibido el material completo.",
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
