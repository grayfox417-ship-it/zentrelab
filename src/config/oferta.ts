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
  weight?: "base" | "pro" | "masivo";
}

export interface QualifierStep {
  id: "skus" | "urgencia" | "negocio";
  stepNumber: string;
  question: string;
  helper: string;
  options: QualifierOption[];
}

export const SITE_CONFIG = {
  brand: "Z-MEDIA",
  tagline: "Estudio web de conversión directa",
  location: "Antofagasta, Chile · Cobertura 100% remota todo Chile",
  enableAdPixels: false,
  founderSlotsTotal: 3,
  founderSlotsRemaining: 3,
  maintenanceMonthlyClp: 45000,
  demoUrls: {
    fwp24b: "https://fwp-24b.vercel.app/",
    forjax: "#demo-forjax",
  },
  contactEmailPreview: "hola@z-media.cl",
  contactRefPreview: "ZMEDIA-FUNDADOR-2026",
  jsBudgetLabel: "< 15 KB JS",
  hostingLabel: "$0/mes hosting",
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
    helper: "Solo tomamos 3 Cupos Fundador en esta primera etapa.",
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
    label: "Demo 01 · Live",
    name: "fwp-24b",
    category: "Marca DTC · Venta directa",
    summary:
      "Embudo real de producto físico con checkout embebido Mercado Pago, carga rápida en móvil y panel /admin propio.",
    url: SITE_CONFIG.demoUrls.fwp24b,
    external: true,
    metrics: ["1–15 SKUs", "Pago embebido", "Live en Vercel"],
  },
  {
    id: "forjax",
    label: "Demo 02 · En cola Fase 2",
    name: "FORJAX — Servicios Industriales",
    category: "B2B Industrial · Antofagasta",
    summary:
      "Carpeta corporativa interactiva con fichas técnicas en drawer nativo, copy-to-clipboard para licitaciones y calificador B2B.",
    url: SITE_CONFIG.demoUrls.forjax,
    external: false,
    metrics: ["Antofagasta", "Drawers <dialog>", "B2B High-Ticket"],
  },
] as const;

export function formatClp(amount: number, plus = false): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}$${digits}${plus ? "+" : ""} CLP`;
}

export function getPlanById(id: PlanId): PlanDefinition {
  const found = PLANS.find((plan) => plan.id === id);
  if (!found) {
    return PLANS[0];
  }
  return found;
}
