import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { formatClp, getPlanById, isValidPlanId } from "@/config/oferta";
import { buildCheckoutRescueWhatsAppUrl, upsertCheckoutLead } from "@/lib/crm";
import { createMpOrder, isMpConfigured, isValidMpPaymentType } from "@/lib/mp";
import { hashIncr, rk } from "@/lib/redis";
import { sendTransactionalEmail } from "@/lib/resend";
import {
  commitConfirmedSale,
  releaseFounderSlot,
  reserveFounderSlot,
} from "@/lib/stock";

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
  if (!isValidPlanId(planIdRaw) || planIdRaw === "masivo") {
    return NextResponse.json(
      { ok: false, error: "Plan no habilitado para cobro directo de seña." },
      { status: 400 }
    );
  }

  if (body.scopeAccepted !== true) {
    return NextResponse.json(
      { ok: false, error: "Debes aceptar el Acuerdo de Alcance Cerrado antes de pagar." },
      { status: 400 }
    );
  }

  const token = String(body.token ?? "").trim();
  const paymentMethodId = String(body.paymentMethodId ?? "visa").trim();
  const paymentTypeId = isValidMpPaymentType(body.paymentTypeId)
    ? body.paymentTypeId
    : "credit_card";
  const installments = Number(body.installments ?? 1);
  const buyerName = String(body.buyerName ?? "").trim().slice(0, 120);
  const buyerEmail = String(body.buyerEmail ?? "").trim().slice(0, 160);
  const buyerPhone = String(body.buyerPhone ?? "").trim().slice(0, 40);
  const buyerRut = String(body.buyerRut ?? "").trim().slice(0, 20);
  const qualifierSummary = String(body.qualifierSummary ?? "").trim().slice(0, 240);
  const checkoutSessionId = String(body.checkoutSessionId ?? "").trim().slice(0, 40);
  const utmSource = String(body.utmSource ?? "").trim().slice(0, 80);
  const utmCampaign = String(body.utmCampaign ?? "").trim().slice(0, 100);

  if (!buyerName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
    return NextResponse.json(
      { ok: false, error: "Ingresa tu nombre y un correo válido." },
      { status: 400 }
    );
  }

  if (!isMpConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "La pasarela Mercado Pago aún no está configurada. Usa la reserva asistida.",
      },
      { status: 503 }
    );
  }

  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Token de tarjeta faltante. Reintenta el formulario seguro." },
      { status: 400 }
    );
  }

  const plan = getPlanById(planIdRaw);
  const authoritativeAmount = plan.depositClp ?? plan.founderPriceClp;
  const reservationId = crypto.randomUUID();

  const reserved = await reserveFounderSlot(reservationId, plan.id);
  if (!reserved) {
    return NextResponse.json(
      {
        ok: false,
        error: "No quedan Cupos Fundador disponibles en este momento. Escríbenos por WhatsApp para lista de espera.",
      },
      { status: 409 }
    );
  }

  await hashIncr(rk("funnel_counts"), "checkout_attempt", 1);

  const externalRef = `ZLAB-${plan.id.toUpperCase()}-${reservationId.slice(0, 12)}`;
  const mpResult = await createMpOrder({
    amountClp: authoritativeAmount,
    externalReference: externalRef,
    description: `Zentrelab ${plan.name} (Seña 50% Cupo Fundador)`,
    token,
    paymentMethodId,
    paymentTypeId,
    installments,
    payerEmail: buyerEmail,
    payerRut: buyerRut,
    idempotencyKey: `zlab-order-${reservationId}`,
  });

  if (!mpResult.ok) {
    const isPending =
      mpResult.status === "action_required" ||
      mpResult.statusDetail.includes("pending") ||
      mpResult.statusDetail.includes("in_process");

    if (!isPending) {
      await releaseFounderSlot(reservationId);
    }

    const detailSuffix = mpResult.statusDetail ? ` (${mpResult.statusDetail})` : "";
    const reasonText = `${mpResult.messageEs}${detailSuffix}`.slice(0, 220);
    const attemptOrderId = mpResult.orderId || externalRef;

    const [{ lead }] = await Promise.all([
      upsertCheckoutLead({
        sessionId: checkoutSessionId || reservationId.slice(0, 16),
        nombre: buyerName,
        email: buyerEmail,
        telefono: buyerPhone || undefined,
        planInteres: plan.name,
        rubroONota: qualifierSummary || `Intento con ${paymentMethodId}`,
        utmSource,
        utmCampaign,
        checkoutStage: isPending ? "pending" : "rejected",
        checkoutReason: reasonText,
        checkoutAmountClp: authoritativeAmount,
        checkoutOrderId: attemptOrderId,
        incrementAttempt: true,
      }),
      hashIncr(
        rk("funnel_counts"),
        isPending ? "checkout_pending" : "checkout_rejected",
        1
      ),
    ]);

    const adminEmail = process.env.CONTACT_EMAIL?.trim();
    if (adminEmail) {
      const rescueUrl = buildCheckoutRescueWhatsAppUrl(lead);
      const waHtml = rescueUrl.startsWith("https://wa.me/")
        ? `<p><a href="${esc(rescueUrl)}" style="display:inline-block;padding:10px 16px;background:#D94E1F;color:#fff;text-decoration:none;font-weight:bold;">Rescatar ahora por WhatsApp →</a></p>`
        : "";
      await sendTransactionalEmail({
        to: adminEmail,
        subject: isPending
          ? `[PAGO PENDIENTE] ${plan.name} · ${buyerName}`
          : `[PAGO RECHAZADO] ${plan.name} · ${buyerName}`,
        idempotencyKey: `zlab-${isPending ? "pending" : "reject"}-${reservationId}`,
        html: `<p>Un lead llegó hasta el checkout y el pago quedó <strong>${isPending ? "pendiente" : "rechazado"}</strong>:</p>
<ul>
  <li><strong>Plan:</strong> ${esc(plan.name)} (${formatClp(authoritativeAmount)})</li>
  <li><strong>Cliente:</strong> ${esc(buyerName)}</li>
  <li><strong>Correo:</strong> ${esc(buyerEmail)}</li>
  <li><strong>WhatsApp:</strong> ${esc(buyerPhone || "No ingresado")}</li>
  <li><strong>Motivo MP:</strong> ${esc(reasonText)}</li>
  <li><strong>Orden/Ref:</strong> <code>${esc(attemptOrderId)}</code></li>
  <li><strong>Contexto:</strong> ${esc(qualifierSummary || "-")}</li>
</ul>
${waHtml}
<p>Revisa el seguimiento completo en <a href="https://zentrelab.vercel.app/admin#checkout-tracker">/admin</a>.</p>`,
      }).catch(() => {});
    }

    return NextResponse.json(
      {
        ok: false,
        pending: isPending,
        orderId: mpResult.orderId,
        status: mpResult.status,
        error: mpResult.messageEs,
      },
      { status: isPending ? 202 : mpResult.httpStatus >= 400 ? mpResult.httpStatus : 402 }
    );
  }

  const orderId = mpResult.orderId || externalRef;
  const [{ alreadyCommitted, snapshot }] = await Promise.all([
    commitConfirmedSale({
      orderId,
      planId: plan.id,
      amountClp: authoritativeAmount,
      buyerEmail,
      buyerName,
      status: mpResult.status,
      reservationId,
      source: "web",
    }),
    upsertCheckoutLead({
      sessionId: checkoutSessionId || orderId.slice(0, 24),
      nombre: buyerName,
      email: buyerEmail,
      telefono: buyerPhone || undefined,
      planInteres: plan.name,
      rubroONota: qualifierSummary || `Pago aprobado (${paymentMethodId})`,
      utmSource,
      utmCampaign,
      checkoutStage: "converted",
      checkoutReason: "Pago aprobado",
      checkoutAmountClp: authoritativeAmount,
      checkoutOrderId: orderId,
      incrementAttempt: true,
    }),
    hashIncr(rk("funnel_counts"), "checkout_converted", 1),
  ]);

  if (!alreadyCommitted) {
    const adminEmail = process.env.CONTACT_EMAIL?.trim();
    const tasks: Promise<unknown>[] = [
      sendTransactionalEmail({
        to: buyerEmail,
        subject: `Reserva confirmada · ${plan.name} — Zentrelab`,
        idempotencyKey: `zlab-buyer-${orderId}`,
        html: `<p>Hola ${esc(buyerName)},</p><p>Confirmamos tu reserva de Cupo Fundador para <strong>${esc(plan.name)}</strong> por <strong>${formatClp(authoritativeAmount)}</strong> (orden <code>${esc(orderId)}</code>).</p><p>En menos de 24 horas hábiles te contactaremos para iniciar el levantamiento de material. Recuerda que incluye 2 rondas cerradas de revisión y valores finales con IVA incluido.</p>`,
      }),
    ];

    if (adminEmail) {
      tasks.push(
        sendTransactionalEmail({
          to: adminEmail,
          subject: `[VENTA] ${plan.name} · ${formatClp(authoritativeAmount)} (${orderId})`,
          idempotencyKey: `zlab-admin-${orderId}`,
          html: `<p>Nueva seña confirmada:</p><ul><li>Plan: ${esc(plan.name)}</li><li>Monto: ${formatClp(authoritativeAmount)}</li><li>Cliente: ${esc(buyerName)} (${esc(buyerEmail)}${buyerPhone ? ` · WA: ${esc(buyerPhone)}` : ""})</li><li>Resumen filtro: ${esc(qualifierSummary || "-")}</li><li>Cupos restantes: ${snapshot.available}/${snapshot.stockCap}</li></ul>`,
        })
      );

      if (snapshot.lowStockAlert) {
        tasks.push(
          sendTransactionalEmail({
            to: adminEmail,
            subject: `[ALERTA STOCK] Queda(n) ${snapshot.available} Cupo(s) Fundador en Zentrelab`,
            idempotencyKey: `zlab-lowstock-${orderId}`,
            html: `<p>Se cruzó el umbral de reposición. Cupos disponibles: <strong>${snapshot.available}</strong> de ${snapshot.stockCap}.</p>`,
          })
        );
      }
    }

    await Promise.allSettled(tasks);
  }

  return NextResponse.json({
    ok: true,
    orderId,
    planId: plan.id,
    amountClp: authoritativeAmount,
    message: mpResult.messageEs,
  });
}
