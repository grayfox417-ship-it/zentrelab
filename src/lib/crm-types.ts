export type LeadChannel = "web" | "wa_prefiltro" | "whatsapp_cloud_api";

export type LeadStatus =
  | "Nuevo"
  | "Contactado"
  | "Cotizado"
  | "Ganado"
  | "Perdido";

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

export function buildWhatsAppReplyUrl(lead: CrmLead): string {
  const candidate = lead.telefono || lead.contacto || "";
  const rawDigits = candidate.replace(/[^0-9]/g, "");
  const normalizedDigits =
    rawDigits.length === 9 && rawDigits.startsWith("9")
      ? `56${rawDigits}`
      : rawDigits;
  const greetingName = lead.nombre ? ` ${lead.nombre.split(" ")[0]}` : "";
  const planPart = lead.planInteres ? ` sobre ${lead.planInteres}` : "";
  const text = `Hola${greetingName}, te escribe Zentrelab por tu consulta${planPart}. ¿Tienes un minuto para revisar tu proyecto?`;

  if (normalizedDigits.length >= 8 && normalizedDigits.length <= 15) {
    return `https://wa.me/${normalizedDigits}?text=${encodeURIComponent(text)}`;
  }
  return `/wa?msg=${encodeURIComponent(text)}`;
}
