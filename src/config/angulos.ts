import type { PlanId } from "./oferta";
import type { MediaSlotId } from "./media";

export interface SpokeConfig {
  slug: "marcas-dtc" | "servicios-industriales";
  eyebrow: string;
  headline: string;
  subheadline: string;
  recommendedPlanId: PlanId;
  mediaSlotId: MediaSlotId;
  demoLabel: string;
  demoTitle: string;
  demoUrl: string;
  demoExternal: boolean;
  painPoints: { code: string; title: string; detail: string }[];
  deliverables: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  waMessage: string;
  metricsStrip: { label: string; value: string }[];
}

export const SPOKES: Record<SpokeConfig["slug"], SpokeConfig> = {
  "marcas-dtc": {
    slug: "marcas-dtc",
    eyebrow: "Spoke 01 · Marcas DTC (1–15 SKUs)",
    headline: "Deja de pagar mensualidades USD para vender tus productos estrella.",
    subheadline:
      "Si tu tienda vende entre 1 y 15 SKUs físicos, un embudo rápido con checkout Mercado Pago embebido evita fugas en móvil y elimina suscripciones fijas innecesarias.",
    recommendedPlanId: "base",
    mediaSlotId: "spoke-dtc-hero",
    demoLabel: "Caso piloto live",
    demoTitle: "fwp-24b — Venta directa de producto físico",
    demoUrl: "https://fwp-24b.vercel.app/",
    demoExternal: true,
    painPoints: [
      {
        code: "01",
        title: "Mensualidad + apps en dólares",
        detail:
          "Pagas plan mensual, upsells, reviews y 2% extra por pasarela externa incluso en meses lentos.",
      },
      {
        code: "02",
        title: "Checkouts que sacan al comprador",
        detail:
          "Redirigir fuera de tu web en Instagram móvil baja la confianza y aumenta abandonos.",
      },
      {
        code: "03",
        title: "Sin panel propio de stock real",
        detail:
          "Depender de SaaS externos para saber qué sección recibe clics encarece tu operación.",
      },
    ],
    deliverables: [
      "Hero mobile-first con video loop ligero (WebM VP9 + MP4 iOS, preload='none')",
      "Selector rápido de packs y anclaje de valor con precios cerrados en servidor",
      "Checkout Mercado Pago Modo B embebido dentro de la misma página",
      "Correos transaccionales Resend API + panel /admin con stock atómico",
      "Spoke listo para pauta en Meta Ads / Google Ads (sin banner invasivo mientras no uses píxeles)",
    ],
    ctaPrimary: "Reservar Pack Base ($350.000 CLP)",
    ctaSecondary: "Ver demo fwp-24b en vivo",
    waMessage:
      "Hola Zentrelab, tengo una marca DTC (1–15 SKUs) y quiero evaluar migrar a un embudo propio $0/mes.",
    metricsStrip: [
      { label: "Hosting inicial", value: "$0 / mes" },
      { label: "Alcance ideal", value: "1–15 SKUs" },
      { label: "Animación GPU", value: "< 15 KB" },
    ],
  },
  "servicios-industriales": {
    slug: "servicios-industriales",
    eyebrow: "Spoke 02 · Servicios Industriales & B2B",
    headline: "Una carpeta corporativa rápida que gana credibilidad antes de la licitación.",
    subheadline:
      "Pensado para empresas industriales, mineras, mantenimiento, construcción y servicios locales de alto ticket en Antofagasta y todo Chile que cierran por cotización.",
    recommendedPlanId: "pro",
    mediaSlotId: "spoke-industrial-hero",
    demoLabel: "Caso piloto Fase 2",
    demoTitle: "FORJAX — Servicios Industriales (Antofagasta)",
    demoUrl: "/#demo-forjax",
    demoExternal: false,
    painPoints: [
      {
        code: "01",
        title: "Webs lentas o desactualizadas en celular",
        detail:
          "Un jefe de compras o mandante revisa tu empresa desde terreno en 4G: si tarda o se descuadra, pierde confianza.",
      },
      {
        code: "02",
        title: "Fricción para contactar o licitar",
        detail:
          "Sin botones de copia rápida (correo, teléfono, referencia) ni filtro previo para consultas técnicas.",
      },
      {
        code: "03",
        title: "Curiosos mezclados con clientes reales",
        detail:
          "Un calificador de 3 pasos ordena tipo de faena, urgencia y comuna antes de pasar a WhatsApp o correo.",
      },
    ],
    deliverables: [
      "Diseño editorial sobrio de alto contraste (dirección Mineral & Acero)",
      "Fichas de capacidades y faenas en drawers nativos <dialog> ultra rápidos",
      "Micro-interacción copy-to-clipboard para correo de licitaciones y contacto B2B",
      "Calificador rápido pre-WhatsApp (< 30 s) + redirección /wa con resumen",
      "Rutas dedicadas para campañas de búsqueda (Google Ads) y prospección directa",
    ],
    ctaPrimary: "Reservar Pack Embudo Pro ($550.000 CLP)",
    ctaSecondary: "Filtrar mi caso en 30 s",
    waMessage:
      "Hola Zentrelab, somos empresa B2B / servicios industriales y nos interesa una carpeta web de conversión.",
    metricsStrip: [
      { label: "Base operativa", value: "Antofagasta" },
      { label: "Cobertura", value: "Todo Chile" },
      { label: "Cierre sugerido", value: "Filtro → /wa" },
    ],
  },
};
