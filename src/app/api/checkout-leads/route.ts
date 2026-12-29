import { NextRequest, NextResponse } from "next/server";
import { getPlanById, isValidPlanId } from "@/config/oferta";
import { upsertCheckoutLead } from "@/lib/crm";
import { hashIncr, rk } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const sessionId = String(body.sessionId ?? "").trim().slice(0, 40);
  const nombre = String(body.nombre ?? body.buyerName ?? "").trim().slice(0, 120);
  const email = String(body.email ?? body.buyerEmail ?? "").trim().slice(0, 160);
  const telefono = String(body.telefono ?? body.buyerPhone ?? "").trim().slice(0, 40);
  const planIdRaw = body.planId;
  const plan = isValidPlanId(planIdRaw) ? getPlanById(planIdRaw) : null;
  const planInteres = String(body.planInteres ?? plan?.name ?? "Por definir")
    .trim()
    .slice(0, 100);
  const rubroONota = String(body.rubroONota ?? body.qualifierSummary ?? "")
    .trim()
    .slice(0, 320);
  const utmSource = String(body.utmSource ?? "").trim().slice(0, 80);
  const utmCampaign = String(body.utmCampaign ?? "").trim().slice(0, 100);
  const reason = String(
    body.reason ?? "Dejó datos en checkout sin completar pago"
  )
    .trim()
    .slice(0, 200);

  const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneDigits = telefono.replace(/[^0-9]/g, "");
  const hasValidPhone = phoneDigits.length >= 8;

  if (!hasValidEmail && !hasValidPhone) {
    return NextResponse.json({ ok: true, skipped: "no_contact" });
  }

  const amountClp = plan ? (plan.depositClp ?? plan.founderPriceClp) : undefined;

  const { lead, isNew } = await upsertCheckoutLead({
    sessionId: sessionId || undefined,
    nombre: nombre || "Prospecto checkout",
    email: hasValidEmail ? email : undefined,
    telefono: hasValidPhone ? telefono : undefined,
    planInteres,
    rubroONota,
    utmSource,
    utmCampaign,
    checkoutStage: "abandoned",
    checkoutReason: reason,
    checkoutAmountClp: amountClp,
  });

  if (isNew) {
    await hashIncr(rk("funnel_counts"), "checkout_contact", 1);
  }

  return NextResponse.json({ ok: true, id: lead.id, stage: lead.checkoutStage });
}
