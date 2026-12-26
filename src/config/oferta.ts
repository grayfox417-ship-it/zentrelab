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
  tagline: "Laboratorio de ingeniería web y conversión directa",
  location: "Antofagasta, Chile · Cobertura 100% remota todo Chile",
  enableAdPixels: false,
  maintenanceMonthlyClp: 45000,
  demoUrls: {
    fwp24b: "https://fwp-24b.vercel.app/",
    forjax: "#demo-forjax",
  },
  publicContactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@zentrelab.cl",
  contactRefLabel: "ZENTRELAB-FUNDADOR",
  jsBudgetLabel: "< 15 KB JS",
  hostingLabel: "$0/mes hosting",
} as const;

export const LAB_IDENTITY = {
  duality: {
    zen: {
      label: "Zen",
      title: "Calma operativa",
      summary:
        "Sistemas que corren sin plugins rotos, sin mensualidades infladas ni fricción técnica diaria.",
    },
    central: {
      label: "Central",
      title: "Central de ventas",
      summary:
        "Un solo núcleo donde convergen tráfico, pagos embebidos, correos transaccionales y métricas reales.",
    },
  },
  manifesto:
    "Zentrelab es un laboratorio de ingeniería web y conversión directa. Diseñamos y desplegamos sistemas digitales de alto rendimiento —desde landings de venta ultrarrápidas sin mensualidades infladas hasta tiendas de catálogo masivo con automatización comercial— pensados como la central operativa donde el tráfico de tu negocio se transforma en pagos reales.",
  nodes: [
    {
      id: "trafico",
      code: "01",
      label: "Tráfico",
      zenBenefit: "Carga inmediata en 4G móvil y transiciones GPU limpias sin scripts pesados.",
      centralOutcome:
        "Hub & Spokes con message match exacto y filtro pre-WhatsApp para separar curiosos de compradores.",
      techMetric: "< 15 KB JS animación",
      stackTag: "Next.js App Router · Spokes",
    },
    {
      id: "pagos",
      code: "02",
      label: "Pagos",
      zenBenefit: "Montos autoritativos en servidor, stock atómico y cero redirecciones externas.",
      centralOutcome:
        "Checkout embebido Mercado Pago Modo B (POST /v1/orders) con reserva anti-sobreventa y webhook HMAC.",
      techMetric: "PCI SDK v2 · TTL 120 s",
      stackTag: "MP Orders API · Lua Redis",
    },
    {
      id: "correos",
      code: "03",
      label: "Correos",
      zenBenefit: "Sin bloqueos SMTP ni contraseñas frágiles: entregas HTTPS tolerantes a fallos.",
      centralOutcome:
        "Confirmación automática al comprador, alerta interna de venta y aviso preventivo de cupos bajos.",
      techMetric: "Idempotency-Key · 8 s",
      stackTag: "Resend API HTTPS",
    },
    {
      id: "metricas",
      code: "04",
      label: "Métricas",
      zenBenefit: "Cero banner invasivo de cookies mientras no se carguen píxeles publicitarios externos.",
      centralOutcome:
        "Panel privado /admin con exclusión de IP propia, embudo por ruta y heatmap ligero SVG sin SaaS.",
      techMetric: "$0/mes · Sin PII",
      stackTag: "Track propio · Ley 21.719",
    },
  ] as LabNode[],
  engineeringPrinciples: [
    {
      code: "P01",
      title: "Velocidad medida en móvil real",
      detail:
        "Solo propiedades GPU (transform, opacity, clip-path), fuentes variables y carga diferida de video con preload='none'.",
    },
    {
      code: "P02",
      title: "Honestidad de arquitectura",
      detail:
        "Playbook propio ($0/mes hosting inicial) para 1–15 SKUs/servicios; catálogos masivos (16–300 SKUs) van al carril híbrido Opción B.",
    },
    {
      code: "P03",
      title: "Propiedad 100% del cliente",
      detail:
        "Dominio, Mercado Pago, Resend y repositorio quedan a tu nombre. Cero secuestro técnico ni mantención obligatoria.",
    },
    {
      code: "P04",
      title: "Alcance cerrado y trazable",
      detail:
        "2 rondas cerradas de revisión, valores netos desde el inicio y checklist verificable antes de publicar.",
    },
  ],
} as const;

export const PLANS: PlanDefinition[] = [
  {
    id: "base",
    code: "01",
    name: "Pack Base",
    subtitle: "Landing o sitio directo sobre Playbook propio",
    skuScope: "1–15 SKUs / servicios",
    listPriceClp: 480000,
    founderPriceClp: 350000,
    depositClp: 175000,
    depositLabel: "Seña 50%: $175.000 CLP",
    deliveryEstimate: "10–14 días hábiles",
    features: [
      "Arquitectura Next.js + Tailwind con carga rápida y transiciones GPU (< 15 KB JS)",
      "Checkout embebido Mercado Pago (Modo B) sin salir del sitio",
      "Correos automáticos vía Resend API y redirección /wa sin prefetch",
      "Panel privado /admin ($0/mes) con control de stock y analítica propia",
      "Hosting inicial en Vercel Hobby ($0/mes) y propiedad 100% de tus cuentas",
    ],
    ctaLabel: "Reservar Cupo Base",
  },
  {
    id: "pro",
    code: "02",
    name: "Pack Embudo Pro",
    subtitle: "Playbook + Spokes de campaña + automatización",
    skuScope: "1–15 SKUs + embudo multicanal",
    listPriceClp: 750000,
    founderPriceClp: 550000,
    depositClp: 275000,
    depositLabel: "Seña 50%: $275.000 CLP",
    badge: "Más elegido",
    featured: true,
    deliveryEstimate: "14–21 días hábiles",
    features: [
      "Todo lo incluido en Pack Base (pasarela, correos, /admin y $0/mes hosting)",
      "2 páginas Spoke dedicadas por ángulo comercial o servicio clave",
      "Calificador rápido pre-WhatsApp (< 30 s) para filtrar consultas",
      "Automatización base de respuestas (ManyChat) para comentarios y DMs",
      "Configuración lista para escalar con tracking propio sin cookies de terceros",
    ],
    ctaLabel: "Reservar Cupo Pro",
  },
  {
    id: "masivo",
    code: "03",
    name: "Pack Catálogo Masivo — Opción B",
    subtitle: "Carril híbrido para inventarios amplios con variantes",
    skuScope: "Hasta 300 SKUs (Shopify / Jumpseller)",
    listPriceClp: 1650000,
    listPlus: true,
    founderPriceClp: 1250000,
    depositClp: null,
    depositLabel: "Cotización y reserva directa",
    badge: "Ancla Enterprise",
    anchorRole: true,
    deliveryEstimate: "21–30 días hábiles",
    features: [
      "Implementación de tienda principal en Shopify o Jumpseller (hasta 300 SKUs)",
      "1 Landing Playbook de campaña de carga rápida para productos estrella",
      "Automatización base de respuestas para consultas frecuentes de catálogo",
      "2 rondas cerradas de revisión y entrega ordenada del administrador",
      "Suscripciones externas (Shopify/Jumpseller, apps, dominio) a cargo del cliente",
    ],
    ctaLabel: "Solicitar evaluación Opción B",
  },
];

export const SCOPE_AGREEMENT_POINTS = [
  "Incluye 2 rondas cerradas de revisión sobre la versión presentada (ajustes adicionales se cotizan aparte).",
  "Los plazos corren desde la recepción completa del material del cliente (logo, textos base y fotos/clips).",
  "Propiedad 100% del cliente: dominio, Mercado Pago, Resend y cuentas externas se configuran a su nombre.",
  "Todos los valores indicados son netos. En Opción B, suscripciones de terceros corren por cuenta del cliente.",
] as const;

export const LEGAL_DISCLOSURES = {
  netPrices:
    "Todos los precios publicados en Zentrelab son valores netos en pesos chilenos (CLP).",
  thirdPartySubscriptions:
    "En el Pack Catálogo Masivo — Opción B, las suscripciones de plataformas externas (Shopify, Jumpseller, apps, dominio) corren directamente por cuenta del cliente.",
  cookiesPolicy:
    "Mientras enableAdPixels permanezca en false, este sitio utiliza únicamente cookies técnicas esenciales, antifraude de pasarela y analítica propia sin datos personales ni rastreadores publicitarios de terceros (Ley N° 21.719 Chile).",
  noGuaranteedReturns:
    "Zentrelab implementa arquitectura técnica y de conversión bajo buenas prácticas; el desempeño comercial final depende de la oferta, tráfico, atención y operación de cada negocio.",
} as const;

export const SHOPIFY_COMPARISON_PRESETS: ShopifyPreset[] = [
  {
    id: "dtc-inicial",
    label: "Marca DTC inicial (1–5 SKUs)",
    description: "Plan Basic + 2 apps básicas (reviews / WhatsApp o upsell)",
    shopifyMonthlyUsd: 29,
    appsMonthlyUsd: 25,
    fxUsdClp: 950,
    monthlySalesClp: 1500000,
    extraPlatformFeePct: 2,
    notes: "Estimación referencial a dólar $950 CLP con 2% de comisión adicional por pasarela externa.",
  },
  {
    id: "dtc-activa",
    label: "Marca activa en pauta (6–15 SKUs)",
    description: "Plan Basic + 4 apps (bundles, email, popup, checkout extra)",
    shopifyMonthlyUsd: 39,
    appsMonthlyUsd: 55,
    fxUsdClp: 950,
    monthlySalesClp: 3500000,
    extraPlatformFeePct: 2,
    notes: "Supone suscripción mensual en USD + apps típicas + 2% por pasarela externa.",
  },
  {
    id: "servicios-ghl",
    label: "Servicios / B2B (vs. funnel USD)",
    description: "Software de embudos + hosting de video externo (~$97 USD/mes)",
    shopifyMonthlyUsd: 97,
    appsMonthlyUsd: 19,
    fxUsdClp: 950,
    monthlySalesClp: 0,
    extraPlatformFeePct: 0,
    notes: "Referencia para negocios de servicios que pagan plataformas mensuales solo para calificar leads.",
  },
];

export const QUALIFIER_STEPS: QualifierStep[] = [
  {
    id: "skus",
    stepNumber: "01",
    question: "¿Cuántos productos o servicios principales necesitas vender?",
    helper: "El Playbook propio ($0/mes) está optimizado para 1–15 ítems.",
    options: [
      {
        value: "1-5",
        label: "1 a 5 productos o servicios",
        hint: "Ideal para landing directa o servicio de alto ticket",
        weight: "base",
      },
      {
        value: "6-15",
        label: "6 a 15 productos o servicios",
        hint: "Calza perfecto con Playbook propio + Spokes",
        weight: "pro",
      },
      {
        value: "16-300",
        label: "16 a 300 SKUs con tallas / variantes",
        hint: "Derivamos al carril híbrido Opción B sin forzar código",
        weight: "masivo",
      },
    ],
  },
  {
    id: "urgencia",
    stepNumber: "02",
    question: "¿Cuándo quieres lanzar o renovar tu embudo?",
    helper: "Trabajamos con cupos Fundador acotados para cuidar la entrega.",
    options: [
      {
        value: "ahora",
        label: "Este mes (prioridad alta)",
        hint: "Reservar seña 50% para congelar valor Fundador",
      },
      {
        value: "30-60",
        label: "En 30 a 60 días",
        hint: "Planificar brief, material visual y estructura",
      },
      {
        value: "evaluando",
        label: "Solo estoy evaluando costos",
        hint: "Revisar comparativa a 12 meses y demos en vivo",
      },
    ],
  },
  {
    id: "negocio",
    stepNumber: "03",
    question: "¿Qué tipo de cierre necesita tu negocio hoy?",
    helper: "Ajustamos el flujo entre pasarela directa, agenda o WhatsApp.",
    options: [
      {
        value: "dtc",
        label: "Venta directa online (producto físico)",
        hint: "Checkout Mercado Pago embebido sin salir del sitio",
        weight: "base",
      },
      {
        value: "embudo",
        label: "Pauta en Instagram + WhatsApp / DM",
        hint: "Spokes por anuncio + automatización ManyChat",
        weight: "pro",
      },
      {
        value: "b2b",
        label: "Cotizaciones B2B / servicios locales",
        hint: "Credibilidad técnica + calificador pre-WhatsApp",
        weight: "pro",
      },
    ],
  },
];

export const PILOT_DEMOS = [
  {
    id: "fwp-24b",
    slotId: "demo-fwp24b",
    label: "Demo 01 · Live",
    name: "fwp-24b",
    category: "Marca DTC · Venta directa",
    summary:
      "Embudo real de producto físico con checkout embebido Mercado Pago, carga rápida en móvil y panel /admin propio.",
    url: SITE_CONFIG.demoUrls.fwp24b,
    spokeHref: "/marcas-dtc",
    external: true,
    metrics: ["1–15 SKUs", "Pago embebido", "Live en Vercel"],
  },
  {
    id: "forjax",
    slotId: "demo-forjax",
    label: "Demo 02 · En cola Fase 2",
    name: "FORJAX — Servicios Industriales",
    category: "B2B Industrial · Antofagasta",
    summary:
      "Carpeta corporativa interactiva con fichas técnicas en drawer nativo, copy-to-clipboard para licitaciones y calificador B2B.",
    url: SITE_CONFIG.demoUrls.forjax,
    spokeHref: "/servicios-industriales",
    external: false,
    metrics: ["Antofagasta", "Drawers <dialog>", "B2B High-Ticket"],
  },
] as const;

export const VAULT_STYLES: VaultStylePreview[] = [
  {
    id: "editorial-mineral",
    name: "Editorial Mineral & Acero",
    idealFor: "B2B industrial, construcción y marcas sobrias (estilo oficial Zentrelab).",
    swatches: ["#F4F2ED", "#111315", "#D94E1F", "#DCD8CE"],
    refs: "constructiondesourdy.com · locomotive.ca",
  },
  {
    id: "obsidiana-dtc",
    name: "Obsidiana & Voltaje DTC",
    idealFor: "Productos físicos de alto contraste, suplementos y campañas performance.",
    swatches: ["#090B0E", "#12161C", "#C6F432", "#38BDF8"],
    refs: "drinklmnt.com · replo.app",
  },
  {
    id: "boutique-tinta",
    name: "Boutique Editorial & Tinta",
    idealFor: "Clínicas estéticas, consultoría high-ticket y marcas gourmet.",
    swatches: ["#FAF8F4", "#122620", "#C58B3B", "#E6E1D6"],
    refs: "minifundi.coffee · onepagelove",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "¿Por qué dicen hosting inicial $0/mes? ¿Hay letra chica?",
    answer:
      "Utilizamos el plan Hobby gratuito de Vercel (suficiente para la mayoría de pymes con 1–15 SKUs/servicios) junto a Upstash Redis y Resend en capa gratuita. Solo pagas dominio propio (~$10–$15 USD o tarifa .cl anual) y la comisión estándar de Mercado Pago por transacción aprobada. Si tu tráfico crece al punto de superar la capa gratuita, el proyecto migra sin ataduras porque todas las cuentas están a tu nombre.",
  },
  {
    question: "¿Por qué limitan el Playbook propio a 1–15 SKUs?",
    answer:
      "Para ofrecer máxima velocidad móvil, costo $0/mes y cero mantenimiento complejo, nuestro Playbook brilla en ofertas enfocadas (1–15 productos o servicios). Si manejas 16 a 300 SKUs con tallas, colores o sincronización de inventario masivo, te derivamos honestamente al Pack Catálogo Masivo — Opción B (Shopify/Jumpseller + landing de campaña).",
  },
  {
    question: "¿Qué incluye la mantención opcional de $45.000 CLP/mes?",
    answer:
      "No es obligatoria y no ata tu hosting. Cubre cambios comerciales menores (precios, textos, banners, actualización de cupos), revisión periódica de formularios/pasarela y monitoreo técnico de la web.",
  },
  {
    question: "¿Cómo funciona la seña del 50% en los Cupos Fundador?",
    answer:
      "Al reservar Pack Base ($175.000 CLP) o Pack Embudo Pro ($275.000 CLP) congelas el precio Fundador y tu fecha de arranque. El saldo restante (50%) se paga contra entrega de la versión aprobada antes del traspaso al dominio final. Todos los valores son netos.",
  },
  {
    question: "¿El sitio muestra banner de cookies?",
    answer:
      "No mientras no cargues píxeles publicitarios de terceros (Meta, Google Ads, TikTok). Operamos únicamente con cookies técnicas necesarias, antifraude de pasarela y analítica propia sin datos personales ni terceros, declarado transparentemente en /privacidad (Ley N° 21.719 Chile). Si más adelante activas Ads con píxeles, encendemos un micro-banner de consentimiento.",
  },
  {
    question: "¿Qué pasa si quiero cambios adicionales después de aprobar el diseño?",
    answer:
      "Cada proyecto incluye 2 rondas cerradas de revisión sobre la versión entregada para evitar atrasos infinitos. Cambios mayores fuera de alcance o rondas adicionales se cotizan por escrito antes de ejecutarse.",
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
