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
    eyebrow: "Tiendas online",
    headline: "Deja de pagar mensualidades para vender pocos productos.",
    subheadline:
      "Si vendes entre 1 y 15 productos, una web rápida con la pasarela de pagos que elijas te ahorra costos fijos cada mes.",
    recommendedPlanId: "pro",
    mediaSlotId: "spoke-dtc-hero",
    demoLabel: "En vivo",
    demoTitle: "fwp-24b",
    demoUrl: "https://fwp-24b.vercel.app/",
    demoExternal: true,
    painPoints: [
      {
        code: "01",
        title: "Pagos en dólares cada mes",
        detail: "Plan mensual, complementos y comisiones extra incluso cuando vendes menos.",
      },
      {
        code: "02",
        title: "Clientes que abandonan",
        detail: "Sacar al comprador de tu página en el celular resta confianza.",
      },
      {
        code: "03",
        title: "Cuentas sin claridad",
        detail: "Todo repartido en herramientas distintas que cuestan más dinero.",
      },
    ],
    deliverables: [
      "Diseño pensado primero para celular",
      "Integración con la pasarela de pagos que prefieras",
      "2 páginas dedicadas por servicio o anuncio (Instagram, Facebook, TikTok o Google)",
      "Filtro pre-WhatsApp, correos automáticos y panel privado",
    ],
    ctaPrimary: "Reservar Pro ($550.000)",
    ctaSecondary: "Ver fwp-24b en vivo",
    waMessage:
      "Hola Zentrelab, tengo una tienda con 1–15 productos y quiero evaluar una web sin mensualidades.",
    metricsStrip: [
      { label: "Inicio", value: "$0 / mes" },
      { label: "Ideal", value: "1–15 prod." },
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
        title: "Lenta en terreno",
        detail: "Si tu web tarda en abrir desde el celular, pierdes oportunidades.",
      },
      {
        code: "02",
        title: "Difícil de contactar",
        detail: "Tu cliente necesita escribirte o copiar tu correo en un toque.",
      },
      {
        code: "03",
        title: "Consultas sin filtrar",
        detail: "Un filtro simple separa curiosos de cotizaciones reales.",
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
