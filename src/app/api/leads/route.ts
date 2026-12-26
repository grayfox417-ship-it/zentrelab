import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getPlanById, isValidPlanId } from "@/config/oferta";
import { sendTransactionalEmail } from "@/lib/resend";
import { saveLeadRecord } from "@/lib/stock";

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

  const planIdRaw = body.planId;
  if (!isValidPlanId(planIdRaw)) {
    return NextResponse.json({ ok: false, error: "Plan inválido." }, { status: 400 });
  }
  if (body.scopeAccepted !== true) {
    return NextResponse.json(
      { ok: false, error: "Debes aceptar el Acuerdo de Alcance Cerrado." },
      { status: 400 }
    );
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 160);
  const phone = String(body.phone ?? "").trim().slice(0, 40);
  const business = String(body.business ?? "").trim().slice(0, 140);
  const summary = String(body.summary ?? "").trim().slice(0, 400);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Ingresa tu nombre y un correo válido." },
      { status: 400 }
    );
  }

  const leadId = `lead-${crypto.randomUUID().slice(0, 10)}`;
  const plan = getPlanById(planIdRaw);

  await saveLeadRecord({
    id: leadId,
    planId: plan.id,
    name,
    email,
    phone,
    business,
    summary,
    scopeAccepted: true,
    createdAt: new Date().toISOString(),
  });

  const adminEmail = process.env.CONTACT_EMAIL?.trim();
  if (adminEmail) {
    await sendTransactionalEmail({
      to: adminEmail,
      subject: `[LEAD] ${plan.name} · ${name}`,
      idempotencyKey: `zm-lead-${leadId}`,
      html: `<p>Nueva solicitud desde Zentrelab:</p><ul><li>Plan: ${esc(plan.name)}</li><li>Nombre: ${esc(name)}</li><li>Email: ${esc(email)}</li><li>Teléfono: ${esc(phone || "-")}</li><li>Negocio: ${esc(business || "-")}</li><li>Resumen: ${esc(summary || "-")}</li></ul>`,
    });
  }

  return NextResponse.json({
    ok: true,
    leadId,
    message: `Solicitud registrada para ${plan.name}. Te responderemos a la brevedad.`,
  });
}
