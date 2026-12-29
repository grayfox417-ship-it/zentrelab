import crypto from "node:crypto";
import { hashGet, hashGetAll, hashSet, kvDel, listRead, rk } from "./redis";
import {
  isValidCheckoutStage,
  isValidLeadChannel,
  isValidLeadStatus,
  type CheckoutStage,
  type CrmLead,
  type LeadChannel,
  type LeadStatus,
} from "./crm-types";

export * from "./crm-types";

const CRM_HASH_KEY = rk("crm:leads");
const LEGACY_LEADS_LIST_KEY = rk("leads");

export interface CreateCrmLeadInput {
  nombre: string;
  contacto: string;
  email?: string;
  telefono?: string;
  planInteres: string;
  rubroONota?: string;
  origenCanal?: LeadChannel;
  utmSource?: string;
  utmCampaign?: string;
  estado?: LeadStatus;
  waExternalId?: string;
}

export interface UpsertCheckoutLeadInput {
  sessionId?: string;
  nombre?: string;
  email?: string;
  telefono?: string;
  planInteres: string;
  rubroONota?: string;
  utmSource?: string;
  utmCampaign?: string;
  checkoutStage: CheckoutStage;
  checkoutReason?: string;
  checkoutAmountClp?: number;
  checkoutOrderId?: string;
  incrementAttempt?: boolean;
}

interface LegacyLeadRecord {
  id?: string;
  planId?: string;
  name?: string;
  email?: string;
  phone?: string;
  business?: string;
  summary?: string;
  createdAt?: string;
}

function normalizeLegacyLead(raw: LegacyLeadRecord): CrmLead | null {
  if (!raw.id) return null;
  const createdAt = raw.createdAt || new Date().toISOString();
  const contacto = raw.phone?.trim() || raw.email?.trim() || "-";
  const noteParts = [raw.business?.trim(), raw.summary?.trim()].filter(Boolean);
  return {
    id: raw.id,
    createdAt,
    updatedAt: createdAt,
    nombre: (raw.name || "Prospecto").trim().slice(0, 120),
    contacto: contacto.slice(0, 160),
    ...(raw.email ? { email: raw.email.trim().slice(0, 160) } : {}),
    ...(raw.phone ? { telefono: raw.phone.trim().slice(0, 40) } : {}),
    planInteres: String(raw.planId || "Por definir").trim().slice(0, 100),
    rubroONota: noteParts.join(" · ").slice(0, 400),
    origenCanal: "web",
    utmSource: "",
    utmCampaign: "",
    estado: "Nuevo",
  };
}

function sanitizeLead(parsed: CrmLead): CrmLead {
  return {
    ...parsed,
    origenCanal: isValidLeadChannel(parsed.origenCanal) ? parsed.origenCanal : "web",
    estado: isValidLeadStatus(parsed.estado) ? parsed.estado : "Nuevo",
    utmSource: parsed.utmSource ?? "",
    utmCampaign: parsed.utmCampaign ?? "",
    rubroONota: parsed.rubroONota ?? "",
    ...(isValidCheckoutStage(parsed.checkoutStage)
      ? { checkoutStage: parsed.checkoutStage }
      : {}),
  };
}

export async function createCrmLead(input: CreateCrmLeadInput): Promise<CrmLead> {
  const now = new Date().toISOString();
  const origenCanal: LeadChannel = isValidLeadChannel(input.origenCanal)
    ? input.origenCanal
    : "web";
  const estado: LeadStatus = isValidLeadStatus(input.estado) ? input.estado : "Nuevo";

  const lead: CrmLead = {
    id: `lead-${crypto.randomUUID().slice(0, 10)}`,
    createdAt: now,
    updatedAt: now,
    nombre: (input.nombre || "Prospecto").trim().slice(0, 120),
    contacto: (input.contacto || input.telefono || input.email || "Pendiente")
      .trim()
      .slice(0, 160),
    ...(input.email?.trim() ? { email: input.email.trim().slice(0, 160) } : {}),
    ...(input.telefono?.trim() ? { telefono: input.telefono.trim().slice(0, 40) } : {}),
    planInteres: (input.planInteres || "Por definir").trim().slice(0, 100),
    rubroONota: (input.rubroONota || "").trim().slice(0, 400),
    origenCanal,
    utmSource: (input.utmSource || "").trim().slice(0, 80),
    utmCampaign: (input.utmCampaign || "").trim().slice(0, 100),
    estado,
    ...(input.waExternalId?.trim()
      ? { waExternalId: input.waExternalId.trim().slice(0, 120) }
      : {}),
  };

  await hashSet(CRM_HASH_KEY, lead.id, JSON.stringify(lead));
  return lead;
}

export async function upsertCheckoutLead(
  input: UpsertCheckoutLeadInput
): Promise<{ lead: CrmLead; isNew: boolean }> {
  const now = new Date().toISOString();
  const cleanSession = (input.sessionId || "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, 40);
  const id = cleanSession
    ? `chk-${cleanSession}`
    : `chk-${crypto.randomUUID().slice(0, 12)}`;

  let existing: CrmLead | null = null;
  if (cleanSession) {
    const raw = await hashGet(CRM_HASH_KEY, id);
    if (raw) {
      try {
        existing = sanitizeLead(JSON.parse(raw) as CrmLead);
      } catch {
        existing = null;
      }
    }
  }

  // Never downgrade a converted checkout lead back to abandoned/rejected/pending
  const nextStage: CheckoutStage =
    existing?.checkoutStage === "converted"
      ? "converted"
      : input.checkoutStage;

  const email = (input.email?.trim() || existing?.email || "").slice(0, 160);
  const telefono = (input.telefono?.trim() || existing?.telefono || "").slice(0, 40);
  const nombre = (input.nombre?.trim() || existing?.nombre || "Prospecto checkout").slice(
    0,
    120
  );
  const contacto = (telefono || email || existing?.contacto || "Pendiente").slice(0, 160);

  let nextEstado: LeadStatus = existing?.estado ?? "Nuevo";
  if (nextStage === "converted") {
    nextEstado = "Ganado";
  }

  const nextAttempts =
    (existing?.checkoutAttempts ?? 0) + (input.incrementAttempt ? 1 : 0);

  const nextReason =
    existing?.checkoutStage === "converted"
      ? existing.checkoutReason || "Pago aprobado"
      : (input.checkoutReason?.trim() || existing?.checkoutReason || "").slice(0, 220);

  const lead: CrmLead = {
    id,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    nombre,
    contacto,
    ...(email ? { email } : {}),
    ...(telefono ? { telefono } : {}),
    planInteres: (input.planInteres || existing?.planInteres || "Por definir")
      .trim()
      .slice(0, 100),
    rubroONota: (input.rubroONota?.trim() || existing?.rubroONota || "").slice(0, 400),
    origenCanal: "web",
    utmSource: (input.utmSource?.trim() || existing?.utmSource || "").slice(0, 80),
    utmCampaign: (input.utmCampaign?.trim() || existing?.utmCampaign || "").slice(0, 100),
    estado: nextEstado,
    checkoutStage: nextStage,
    ...(nextReason ? { checkoutReason: nextReason } : {}),
    ...(typeof input.checkoutAmountClp === "number" && input.checkoutAmountClp > 0
      ? { checkoutAmountClp: input.checkoutAmountClp }
      : existing?.checkoutAmountClp
      ? { checkoutAmountClp: existing.checkoutAmountClp }
      : {}),
    ...(input.checkoutOrderId?.trim()
      ? { checkoutOrderId: input.checkoutOrderId.trim().slice(0, 120) }
      : existing?.checkoutOrderId
      ? { checkoutOrderId: existing.checkoutOrderId }
      : {}),
    ...(cleanSession ? { checkoutSessionId: cleanSession } : {}),
    ...(nextAttempts > 0 ? { checkoutAttempts: nextAttempts } : {}),
  };

  await hashSet(CRM_HASH_KEY, lead.id, JSON.stringify(lead));
  return { lead, isNew: !existing };
}

export async function markCheckoutLeadConvertedByOrderOrEmail(input: {
  orderId: string;
  email?: string;
  buyerName?: string;
  planName: string;
  amountClp: number;
}): Promise<CrmLead> {
  const leads = await listCrmLeads(120);
  const emailLower = (input.email || "").trim().toLowerCase();
  const matched =
    leads.find((l) => l.checkoutOrderId && l.checkoutOrderId === input.orderId) ??
    (emailLower
      ? leads.find(
          (l) =>
            l.checkoutStage &&
            l.email &&
            l.email.trim().toLowerCase() === emailLower
        )
      : undefined);

  if (matched) {
    const updated: CrmLead = {
      ...matched,
      updatedAt: new Date().toISOString(),
      estado: "Ganado",
      checkoutStage: "converted",
      checkoutReason: "Pago confirmado vía webhook",
      checkoutOrderId: input.orderId,
      checkoutAmountClp: input.amountClp,
      ...(input.buyerName?.trim() && matched.nombre === "Prospecto checkout"
        ? { nombre: input.buyerName.trim().slice(0, 120) }
        : {}),
    };
    await hashSet(CRM_HASH_KEY, updated.id, JSON.stringify(updated));
    return updated;
  }

  const { lead } = await upsertCheckoutLead({
    sessionId: `wh-${input.orderId.slice(0, 24)}`,
    nombre: input.buyerName || "Cliente Webhook",
    email: input.email,
    planInteres: input.planName,
    checkoutStage: "converted",
    checkoutReason: "Pago confirmado vía webhook",
    checkoutOrderId: input.orderId,
    checkoutAmountClp: input.amountClp,
    incrementAttempt: true,
  });
  return lead;
}

export async function listCrmLeads(limit = 100): Promise<CrmLead[]> {
  const [hashMap, legacyRows] = await Promise.all([
    hashGetAll(CRM_HASH_KEY),
    listRead(LEGACY_LEADS_LIST_KEY, 100),
  ]);

  const byId = new Map<string, CrmLead>();

  for (const rawJson of Object.values(hashMap)) {
    try {
      const parsed = JSON.parse(rawJson) as CrmLead;
      if (parsed && typeof parsed.id === "string") {
        byId.set(parsed.id, sanitizeLead(parsed));
      }
    } catch {}
  }

  for (const row of legacyRows) {
    try {
      const legacy = normalizeLegacyLead(JSON.parse(row) as LegacyLeadRecord);
      if (legacy && !byId.has(legacy.id)) {
        byId.set(legacy.id, legacy);
      }
    } catch {}
  }

  return Array.from(byId.values())
    .sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt))
    .slice(0, limit);
}

export async function updateCrmLeadStatus(
  id: string,
  estado: LeadStatus
): Promise<CrmLead | null> {
  const cleanId = id.trim();
  if (!cleanId || !isValidLeadStatus(estado)) return null;

  let existing: CrmLead | null = null;
  const raw = await hashGet(CRM_HASH_KEY, cleanId);
  if (raw) {
    try {
      existing = sanitizeLead(JSON.parse(raw) as CrmLead);
    } catch {
      existing = null;
    }
  }

  if (!existing) {
    const legacyRows = await listRead(LEGACY_LEADS_LIST_KEY, 100);
    for (const row of legacyRows) {
      try {
        const parsed = normalizeLegacyLead(JSON.parse(row) as LegacyLeadRecord);
        if (parsed && parsed.id === cleanId) {
          existing = parsed;
          break;
        }
      } catch {}
    }
  }

  if (!existing) return null;

  const updated: CrmLead = {
    ...existing,
    estado,
    updatedAt: new Date().toISOString(),
  };

  await hashSet(CRM_HASH_KEY, cleanId, JSON.stringify(updated));
  return updated;
}

export async function clearCrmLeads(): Promise<void> {
  await Promise.all([kvDel(CRM_HASH_KEY), kvDel(LEGACY_LEADS_LIST_KEY)]);
}
