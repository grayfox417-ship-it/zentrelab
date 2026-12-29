import { NextRequest, NextResponse } from "next/server";
import { formatClp, getPlanById, isValidPlanId } from "@/config/oferta";
import { markCheckoutLeadConvertedByOrderOrEmail } from "@/lib/crm";
import { verifyMpWebhookSignature } from "@/lib/mp";
import { hashIncr, rk } from "@/lib/redis";
import { sendTransactionalEmail } from "@/lib/resend";
import { commitConfirmedSale } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const secret = process.env.MP_WEBHOOK_SECRET?.trim() || "";
  let payload: Record<string, unknown> = {};
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const dataObj =
    payload.data && typeof payload.data === "object"
      ? (payload.data as Record<string, unknown>)
      : {};
  const dataId = String(
    req.nextUrl.searchParams.get("data.id") ?? dataObj.id ?? payload.id ?? ""
  ).trim();

  const xSignature = req.headers.get("x-signature");
  const xRequestId = req.headers.get("x-request-id");

  if (!verifyMpWebhookSignature({ xSignature, xRequestId, dataId, secret })) {
    return NextResponse.json({ ok: false, error: "Invalid signature" }, { status: 401 });
  }

  const eventType = String(payload.type ?? payload.topic ?? "").toLowerCase();
  if (!dataId || (!eventType.includes("order") && !eventType.includes("payment"))) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const accessToken = process.env.MP_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    return NextResponse.json({ ok: true, skipped: "no_access_token" });
  }

  const endpoint = eventType.includes("order")
    ? `https://api.mercadopago.com/v1/orders/${encodeURIComponent(dataId)}`
    : `https://api.mercadopago.com/v1/payments/${encodeURIComponent(dataId)}`;

  try {
    const res = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: true, fetched: false });
    }
    const entity = (await res.json()) as Record<string, unknown>;
    const status = String(entity.status ?? "").toLowerCase();
    const approved = status === "processed" || status === "approved" || status === "accredited";
    if (!approved) {
      return NextResponse.json({ ok: true, status });
    }

    const orderObj =
      entity.order && typeof entity.order === "object"
        ? (entity.order as Record<string, unknown>)
        : undefined;
    const canonicalOrderId = String(orderObj?.id ?? dataId).trim() || dataId;

    const extRef = String(entity.external_reference ?? "");
    const rawPlan = extRef.includes("PRO") ? "pro" : extRef.includes("MASIVO") ? "masivo" : "base";
    const planId = isValidPlanId(rawPlan) ? rawPlan : "base";
    const plan = getPlanById(planId);
    const amountClp = Number(entity.total_amount ?? entity.transaction_amount ?? plan.depositClp ?? 0);
    const payer = (entity.payer as Record<string, unknown> | undefined) ?? {};
    const buyerEmail = String(payer.email ?? "").trim();
    const buyerName = String(payer.first_name ?? "Cliente Webhook");
    const effectiveAmount =
      Number.isFinite(amountClp) && amountClp > 0 ? amountClp : plan.founderPriceClp;

    const { alreadyCommitted, snapshot } = await commitConfirmedSale({
      orderId: canonicalOrderId,
      planId,
      amountClp: effectiveAmount,
      buyerEmail,
      buyerName,
      status,
      source: "webhook",
    });

    await markCheckoutLeadConvertedByOrderOrEmail({
      orderId: canonicalOrderId,
      email: buyerEmail || undefined,
      buyerName,
      planName: plan.name,
      amountClp: effectiveAmount,
    });

    if (!alreadyCommitted) {
      await hashIncr(rk("funnel_counts"), "checkout_converted", 1);
      const tasks: Promise<unknown>[] = [];
      const adminEmail = process.env.CONTACT_EMAIL?.trim();
      if (adminEmail) {
        tasks.push(
          sendTransactionalEmail({
            to: adminEmail,
            subject: `[WEBHOOK] Orden confirmada ${canonicalOrderId} · ${plan.name}`,
            idempotencyKey: `zlab-wh-${canonicalOrderId}`,
            html: `<p>Webhook confirmó orden <code>${canonicalOrderId}</code> por <strong>${formatClp(effectiveAmount)}</strong>. Cupos disponibles: ${snapshot.available}/${snapshot.stockCap}.</p>`,
          })
        );
      }
      if (buyerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
        tasks.push(
          sendTransactionalEmail({
            to: buyerEmail,
            subject: `Reserva confirmada · ${plan.name} — Zentrelab`,
            idempotencyKey: `zlab-buyer-${canonicalOrderId}`,
            html: `<p>Hola ${buyerName.replace(/</g, "&lt;")},</p><p>Confirmamos tu reserva de Cupo Fundador para <strong>${plan.name}</strong> por <strong>${formatClp(effectiveAmount)}</strong> (orden <code>${canonicalOrderId}</code>).</p><p>En menos de 24 horas hábiles te contactaremos para iniciar el levantamiento de material.</p>`,
          })
        );
      }
      await Promise.allSettled(tasks);
    }

    return NextResponse.json({ ok: true, committed: !alreadyCommitted });
  } catch (err) {
    console.error("[mp-webhook] error", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
