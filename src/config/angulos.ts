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
  painPoints: {
    code: string;
    problemTitle: string;
    problemDetail: string;
    solution: string;
  }[];
  deliverables: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  waMessage: string;
  metricsStrip: { label: string; value: string }[];
}

export const SPOKES: Record<SpokeConfig["slug"], SpokeConfig> = {
  "marcas-dtc": {
    slug: "marcas-dtc",
    eyebrow: "Tiendas online",
    headline: "Vende tus productos online sin pagar arriendos cada mes.",
    subheadline:
      "Si tu catálogo tiene entre 1 y 15 productos distintos (sin límite de unidades ni ventas), una web rápida con la pasarela de pagos que elijas te ahorra costos fijos cada mes.",
    recommendedPlanId: "pro",
    mediaSlotId: "spoke-dtc-hero",
    demoLabel: "En vivo",
    demoTitle: "fwp-24b",
    demoUrl: "https://fwp-24b.vercel.app/",
    demoExternal: true,
    painPoints: [
      {
        code: "01",
        problemTitle: "Pagos en dólares cada mes",
        problemDetail: "Plan mensual, apps y comisiones extra incluso los meses lentos.",
        solution: "Pago único, sin arriendos mensuales de plataforma ni comisiones por venta.",
      },
      {
        code: "02",
        problemTitle: "Sacar al comprador de tu web",
        problemDetail: "Redirecciones lentas en el celular que hacen abandonar el carrito.",
        solution: "Cobro rápido e integrado con la pasarela que elijas.",
      },
      {
        code: "03",
        problemTitle: "Anuncios tirados a una portada genérica",
        problemDetail: "Tráfico de redes perdido sin orden ni control de resultados.",
        solution: "Páginas dedicadas por campaña + panel propio en un solo lugar.",
      },
    ],
    deliverables: [
      "Diseño pensado primero para celular",
      "Integración con la pasarela de pagos que prefieras",
      "2 páginas dedicadas por servicio o anuncio (Instagram, Facebook, TikTok o Google)",
      "Filtro pre-WhatsApp, correos automáticos y panel privado",
    ],
    ctaPrimary: "Reservar Pro ($549.990)",
    ctaSecondary: "Ver fwp-24b en vivo",
    waMessage:
      "Hola Zentrelab, tengo una tienda con 1–15 productos distintos y quiero evaluar una web sin mensualidades.",
    metricsStrip: [
      { label: "Modelo", value: "Pago único" },
      { label: "Catálogo", value: "1–15 productos distintos" },
      { label: "Entrega", value: "14–21 días" },
    ],
  },
  "servicios-industriales": {
    slug: "servicios-industriales",
    eyebrow: "Empresas y servicios",
    headline: "Una web seria que da confianza antes de cotizar.",
    subheadline:
      "Pensada para empresas y servicios en todo Chile que cierran negocios por presupuesto o WhatsApp.",
    recommendedPlanId: "masivo",
    mediaSlotId: "spoke-industrial-hero",
    demoLabel: "Próximamente",
    demoTitle: "FORJAX",
    demoUrl: "/#demo-forjax",
    demoExternal: false,
    painPoints: [
      {
        code: "01",
        problemTitle: "Web lenta o improvisada en celular",
        problemDetail: "Si tarda en abrir en terreno o se ve desordenada, pierdes autoridad.",
        solution: "Presencia corporativa rápida que proyecta solvencia al instante.",
      },
      {
        code: "02",
        problemTitle: "Servicios enredados y contacto difícil",
        problemDetail: "Sin fichas claras ni acceso directo a tu correo o WhatsApp.",
        solution: "Catálogo multi-área claro y contacto directo en un toque.",
      },
      {
        code: "03",
        problemTitle: "Consultas sin filtrar ni seguimiento",
        problemDetail: "Mensajes vacíos que consumen tiempo comercial sin cerrar contratos.",
        solution: "Filtro de 3 preguntas y cotizaciones ordenadas directo a WhatsApp.",
      },
    ],
    deliverables: [
      "Sitio corporativo multi-área sobrio y rápido en terreno",
      "Fichas claras de servicios y copia rápida de correo/contacto",
      "1 página rápida para campañas en Instagram, Facebook, TikTok o Google",
      "Filtro de 3 preguntas antes de WhatsApp + automatización de respuestas",
    ],
    ctaPrimary: "Evaluar Gran Escala",
    ctaSecondary: "Ver qué plan me sirve",
    waMessage:
      "Hola Zentrelab, somos una empresa de servicios y queremos una web clara para recibir cotizaciones.",
    metricsStrip: [
      { label: "Cobertura", value: "Todo Chile" },
      { label: "Cotizaciones", value: "WhatsApp filtrado" },
      { label: "Entrega", value: "21–30 días" },
    ],
  },
};
