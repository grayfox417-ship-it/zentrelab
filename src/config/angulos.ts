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
    eyebrow: "Para tiendas (1–15 productos)",
    headline: "Deja de pagar mensualidades en dólares para vender tus productos estrella.",
    subheadline:
      "Si vendes entre 1 y 15 productos, una página rápida con Mercado Pago integrado evita que tus clientes se vayan antes de pagar y reduce tus costos fijos.",
    recommendedPlanId: "base",
    mediaSlotId: "spoke-dtc-hero",
    demoLabel: "Ejemplo en vivo",
    demoTitle: "fwp-24b — Venta directa de producto físico",
    demoUrl: "https://fwp-24b.vercel.app/",
    demoExternal: true,
    painPoints: [
      {
        code: "01",
        title: "Mensualidad y complementos en dólares",
        detail:
          "Terminas pagando plan mensual, complementos aparte y un 2% extra por venta incluso en meses bajos.",
      },
      {
        code: "02",
        title: "Páginas de pago que espantan clientes",
        detail:
          "Cuando sacan al comprador de tu web desde Instagram en el celular, baja la confianza y se pierden ventas.",
      },
      {
        code: "03",
        title: "Sin claridad de tus visitas reales",
        detail:
          "Pagar herramientas externas solo para saber qué parte de tu página recibe más clics encarece todo.",
      },
    ],
    deliverables: [
      "Portada pensada primero para celular, con imágenes o video ligero de carga rápida",
      "Presentación clara de tus packs y precios protegidos",
      "Pago con Mercado Pago integrado dentro de tu misma página",
      "Correos automáticos de pedido y panel privado para controlar stock y visitas",
      "Lista para campañas en Instagram y Google sin carteles molestos de cookies al inicio",
    ],
    ctaPrimary: "Reservar Pack Base ($350.000 CLP)",
    ctaSecondary: "Ver ejemplo fwp-24b en vivo",
    waMessage:
      "Hola Zentrelab, tengo una tienda con 1–15 productos y quiero evaluar una página propia sin mensualidades.",
    metricsStrip: [
      { label: "Alojamiento inicial", value: "$0 / mes" },
      { label: "Tamaño ideal", value: "1–15 prod." },
      { label: "Velocidad", value: "Carga ágil" },
    ],
  },
  "servicios-industriales": {
    slug: "servicios-industriales",
    eyebrow: "Para empresas y servicios",
    headline: "Una presentación web seria que genera confianza antes de cotizar.",
    subheadline:
      "Pensada para empresas industriales, mineras, mantenimiento, construcción y servicios locales en Antofagasta y todo Chile que cierran por cotización.",
    recommendedPlanId: "pro",
    mediaSlotId: "spoke-industrial-hero",
    demoLabel: "Ejemplo próximamente",
    demoTitle: "FORJAX — Servicios Industriales (Antofagasta)",
    demoUrl: "/#demo-forjax",
    demoExternal: false,
    painPoints: [
      {
        code: "01",
        title: "Webs lentas o desordenadas en el celular",
        detail:
          "Un jefe de compras o cliente revisa tu empresa desde terreno: si la web tarda o se ve cortada, pierde confianza.",
      },
      {
        code: "02",
        title: "Cuesta demasiado contactarte o pedir presupuesto",
        detail:
          "Faltan botones simples para copiar el correo, escribir directo o filtrar el tipo de trabajo antes de hablar.",
      },
      {
        code: "03",
        title: "Curiosos mezclados con cotizaciones reales",
        detail:
          "Un filtro de 3 preguntas ordena qué necesita el cliente, urgencia y comuna antes de pasar a WhatsApp o correo.",
      },
    ],
    deliverables: [
      "Diseño sobrio de alto contraste, fácil de leer en escritorio y celular",
      "Fichas claras de servicios y trabajos que se abren rápido sin recargar la página",
      "Botón de un clic para copiar tu correo de cotizaciones y contacto",
      "Filtro rápido de 3 preguntas antes de WhatsApp con el resumen listo",
      "Páginas específicas para aparecer en Google y enviar por correo o prospección",
    ],
    ctaPrimary: "Reservar Pack Embudo Pro ($550.000 CLP)",
    ctaSecondary: "Ver qué plan me conviene",
    waMessage:
      "Hola Zentrelab, somos una empresa de servicios y queremos una página web clara para recibir cotizaciones.",
    metricsStrip: [
      { label: "Base operativa", value: "Antofagasta" },
      { label: "Cobertura", value: "Todo Chile" },
      { label: "Contacto", value: "Filtro → WA" },
    ],
  },
};
