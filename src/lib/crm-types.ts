export type LeadChannel = "web" | "wa_prefiltro" | "whatsapp_cloud_api";

export type LeadStatus =
  | "Nuevo"
  | "Contactado"
  | "Cotizado"
  | "Ganado"
  | "Perdido";

export type CheckoutStage = "abandoned" | "rejected" | "pending" | "converted";

export const LEAD_CHANNELS: readonly LeadChannel[] = [
  "web",
  "wa_prefiltro",
  "whatsapp_cloud_api",
] as const;

export const LEAD_STATUSES: readonly LeadStatus[] = [
  "Nuevo",
  "Contactado",
  "Cotizado",
  "Ganado",
  "Perdido",
] as const;

export const CHECKOUT_STAGES: readonly CheckoutStage[] = [
  "rejected",
  "abandoned",
  "pending",
  "converted",
] as const;

export interface CrmLead {
  id: string;
  createdAt: string;
  updatedAt: string;
  nombre: string;
  contacto: string;
  email?: string;
  telefono?: string;
  planInteres: string;
  rubroONota: string;
  origenCanal: LeadChannel;
  utmSource: string;
  utmCampaign: string;
  estado: LeadStatus;
  waExternalId?: string;
  checkoutStage?: CheckoutStage;
  checkoutReason?: string;
  checkoutAmountClp?: number;
  checkoutOrderId?: string;
  checkoutSessionId?: string;
  checkoutAttempts?: number;
}

export function isValidLeadChannel(value: unknown): value is LeadChannel {
  return (
    value === "web" ||
    value === "wa_prefiltro" ||
    value === "whatsapp_cloud_api"
  );
}

export function isValidLeadStatus(value: unknown): value is LeadStatus {
  return (
    value === "Nuevo" ||
    value === "Contactado" ||
    value === "Cotizado" ||
    value === "Ganado" ||
    value === "Perdido"
  );
}

export function isValidCheckoutStage(value: unknown): value is CheckoutStage {
  return (
    value === "abandoned" ||
    value === "rejected" ||
    value === "pending" ||
    value === "converted"
  );
}

function normalizeWaDigits(candidate: string): string {
  const rawDigits = candidate.replace(/[^0-9]/g, "");
  return rawDigits.length === 9 && rawDigits.startsWith("9")
    ? `56${rawDigits}`
    : rawDigits;
}

export function buildWhatsAppReplyUrl(lead: CrmLead): string {
  const normalizedDigits = normalizeWaDigits(lead.telefono || lead.contacto || "");
  const greetingName = lead.nombre ? ` ${lead.nombre.split(" ")[0]}` : "";
  const planPart = lead.planInteres ? ` sobre ${lead.planInteres}` : "";
  const text = `Hola${greetingName}, te escribe Zentrelab por tu consulta${planPart}. ¿Tienes un minuto para revisar tu proyecto?`;

  if (normalizedDigits.length >= 8 && normalizedDigits.length <= 15) {
    return `https://wa.me/${normalizedDigits}?text=${encodeURIComponent(text)}`;
  }
  return `/wa?msg=${encodeURIComponent(text)}`;
}

export function buildCheckoutRescueWhatsAppUrl(lead: CrmLead): string {
  const normalizedDigits = normalizeWaDigits(lead.telefono || lead.contacto || "");
  const greetingName = lead.nombre ? ` ${lead.nombre.split(" ")[0]}` : "";
  const planPart = lead.planInteres || "tu plan Zentrelab";

  let text: string;
  if (lead.checkoutStage === "rejected") {
    text = `Hola${greetingName}, te escribe Zentrelab. Vi que intentaste reservar ${planPart} y hubo un inconveniente con el pago. ¿Quieres que te ayude con link directo o transferencia para asegurar tu Cupo Fundador?`;
  } else if (lead.checkoutStage === "abandoned") {
    text = `Hola${greetingName}, te escribe Zentrelab. Vi que estuviste revisando ${planPart} en nuestra web. ¿Te quedó alguna duda sobre tiempos, pagos o qué incluye?`;
  } else if (lead.checkoutStage === "pending") {
    text = `Hola${greetingName}, te escribe Zentrelab. Vimos tu reserva de ${planPart} en validación bancaria. Avísanos si necesitas apoyo para confirmarla.`;
  } else {
    return buildWhatsAppReplyUrl(lead);
  }

  if (normalizedDigits.length >= 8 && normalizedDigits.length <= 15) {
    return `https://wa.me/${normalizedDigits}?text=${encodeURIComponent(text)}`;
  }
  return `/wa?msg=${encodeURIComponent(text)}`;
}
