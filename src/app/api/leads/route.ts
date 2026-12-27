import { NextRequest, NextResponse } from "next/server";
import { getPlanById, isValidPlanId } from "@/config/oferta";
import { createCrmLead, isValidLeadChannel, type LeadChannel } from "@/lib/crm";
import { sendTransactionalEmail } from "@/lib/resend";

export const dynamic = "force-dynamic";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const origenCanal: LeadChannel = isValidLeadChannel(body.origenCanal)
    ? body.origenCanal
    : "web";

  const rawPlanId = body.planId;
  const planName = isValidPlanId(rawPlanId)
    ? getPlanById(rawPlanId).name
    : String(body.planInteres ?? "").trim().slice(0, 100) || "Por definir";

  const nombre = String(body.nombre ?? body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 160);
  const telefono = String(body.telefono ?? body.phone ?? "").trim().slice(0, 40);
  const contacto = String(body.contacto ?? (telefono || email)).trim().slice(0, 160);
  const business = String(body.business ?? "").trim().slice(0, 140);
  const rawNote = String(body.rubroONota ?? body.summary ?? "").trim().slice(0, 400);
  const rubroONota = [business, rawNote].filter(Boolean).join(" · ").slice(0, 400);
  const utmSource = String(body.utmSource ?? body.utm_source ?? "").trim().slice(0, 80);
  const utmCampaign = String(body.utmCampaign ?? body.utm_campaign ?? "").trim().slice(0, 100);
  const waExternalId = String(body.waExternalId ?? "").trim().slice(0, 120);

  if (origenCanal === "web") {
    if (body.scopeAccepted !== true) {
      return NextResponse.json(
        { ok: false, error: "Debes aceptar el Acuerdo de Alcance Cerrado." },
        { status: 400 }
      );
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!nombre || (!emailValid && contacto.length < 6)) {
      return NextResponse.json(
        { ok: false, error: "Ingresa tu nombre y un correo o contacto válido." },
        { status: 400 }
      );
    }
  } else if (!nombre && !contacto && !rubroONota && !planName) {
    return NextResponse.json(
      { ok: false, error: "Faltan datos mínimos del prospecto." },
      { status: 400 }
    );
  }

  const lead = await createCrmLead({
    nombre: nombre || "Prospecto WhatsApp",
    contacto: contacto || email || telefono || "Pendiente",
    email: email || undefined,
    telefono: telefono || undefined,
    planInteres: planName,
    rubroONota,
    origenCanal,
    utmSource,
    utmCampaign,
    waExternalId: waExternalId || undefined,
  });

  const adminEmail = process.env.CONTACT_EMAIL?.trim();
  if (adminEmail) {
    await sendTransactionalEmail({
      to: adminEmail,
      subject: `[LEAD · ${lead.origenCanal}] ${lead.planInteres} · ${lead.nombre}`,
      idempotencyKey: `zm-lead-${lead.id}`,
      html: `<p>Nuevo prospecto en Mini-CRM Zentrelab:</p><ul><li>Canal: ${esc(lead.origenCanal)}</li><li>Plan / interés: ${esc(lead.planInteres)}</li><li>Nombre: ${esc(lead.nombre)}</li><li>Contacto: ${esc(lead.contacto)}</li><li>Email: ${esc(lead.email || "-")}</li><li>Teléfono: ${esc(lead.telefono || "-")}</li><li>UTM: ${esc([lead.utmSource, lead.utmCampaign].filter(Boolean).join(" / ") || "-")}</li><li>Rubro / nota: ${esc(lead.rubroONota || "-")}</li></ul>`,
    });
  }

  return NextResponse.json({
    ok: true,
    leadId: lead.id,
    message: `Solicitud registrada para ${lead.planInteres}. Te responderemos a la brevedad.`,
  });
}
