import crypto from "node:crypto";

export interface MpOrderResult {
  ok: boolean;
  httpStatus: number;
  orderId: string;
  status: string;
  statusDetail: string;
  messageEs: string;
  raw?: unknown;
}

export function getMpPublicKey(): string {
  return (
    process.env.NEXT_PUBLIC_MP_PUBLIC_KEY?.trim() ||
    process.env.MP_PUBLIC_KEY?.trim() ||
    ""
  );
}

export function isMpConfigured(): boolean {
  return Boolean(process.env.MP_ACCESS_TOKEN?.trim() && getMpPublicKey());
}

export function cleanRut(rut: string): string {
  return rut.replace(/[^0-9kK]/g, "").toUpperCase();
}

export function sanitizeExternalReference(raw: string): string {
  const cleaned = raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
  return cleaned || `ZLAB-${Date.now()}`;
}

export function translateMpStatus(status: string, detail = ""): string {
  const s = `${status}:${detail}`.toLowerCase();
  if (status === "processed" || detail === "accredited") {
    return "Pago acreditado correctamente.";
  }
  if (status === "action_required" || s.includes("pending") || s.includes("in_process")) {
    return "El pago quedó en revisión o pendiente de confirmación bancaria.";
  }
  if (s.includes("insufficient_amount") || s.includes("insufficient_funds")) {
    return "Fondos insuficientes en la tarjeta. Intenta con otro medio de pago.";
  }
  if (s.includes("bad_filled_security_code")) {
    return "Código de seguridad (CVV) incorrecto. Revisa los datos e intenta nuevamente.";
  }
  if (s.includes("bad_filled_date")) {
    return "Fecha de vencimiento inválida.";
  }
  if (s.includes("bad_filled_card_number")) {
    return "Número de tarjeta inválido.";
  }
  if (s.includes("call_for_authorize")) {
    return "Tu banco requiere autorizar la compra antes de reintentar.";
  }
  if (s.includes("high_risk")) {
    return "El pago fue rechazado por validación de seguridad. Intenta con otra tarjeta.";
  }
  if (status === "failed" || status === "canceled" || detail.includes("rejected")) {
    return "El pago fue rechazado por el emisor. Puedes reintentar con otra tarjeta.";
  }
  return "No pudimos confirmar el pago en este momento.";
}

export type MpPaymentType = "credit_card" | "debit_card" | "prepaid_card";

export function isValidMpPaymentType(value: unknown): value is MpPaymentType {
  return value === "credit_card" || value === "debit_card" || value === "prepaid_card";
}

export async function createMpOrder(params: {
  amountClp: number;
  externalReference: string;
  description: string;
  token: string;
  paymentMethodId: string;
  paymentTypeId?: MpPaymentType;
  installments: number;
  payerEmail: string;
  payerRut: string;
  idempotencyKey: string;
}): Promise<MpOrderResult> {
  const accessToken = process.env.MP_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    return {
      ok: false,
      httpStatus: 503,
      orderId: "",
      status: "unconfigured",
      statusDetail: "missing_access_token",
      messageEs: "La pasarela aún no tiene credenciales configuradas en el servidor.",
    };
  }

  const amountStr = String(Math.round(params.amountClp));
  const safeEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.payerEmail.trim())
      ? params.payerEmail.trim()
      : "cliente@zentrelab.cl";
  const rutDigits = cleanRut(params.payerRut);

  const payload = {
    type: "online",
    processing_mode: "automatic",
    total_amount: amountStr,
    external_reference: sanitizeExternalReference(params.externalReference),
    description: params.description.slice(0, 180),
    payer: {
      email: safeEmail,
      ...(rutDigits.length >= 7
        ? { identification: { type: "RUT", number: rutDigits } }
        : {}),
    },
    transactions: {
      payments: [
        {
          amount: amountStr,
          payment_method: {
            id: params.paymentMethodId || "visa",
            type: isValidMpPaymentType(params.paymentTypeId)
              ? params.paymentTypeId
              : "credit_card",
            token: params.token,
            installments: Math.max(1, Math.min(24, Math.round(params.installments || 1))),
          },
        },
      ],
    },
  };

  try {
    const res = await fetch("https://api.mercadopago.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Idempotency-Key": params.idempotencyKey,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    const orderData =
      res.status === 402 && json.data && typeof json.data === "object"
        ? (json.data as Record<string, unknown>)
        : json;

    const orderId = String(orderData.id ?? "");
    const status = String(orderData.status ?? (res.ok ? "processed" : "failed"));
    const transactions = orderData.transactions as
      | { payments?: Array<{ status_detail?: string; status?: string }> }
      | undefined;
    const statusDetail = String(
      transactions?.payments?.[0]?.status_detail ?? orderData.status_detail ?? ""
    );

    const approved =
      res.ok && (status === "processed" || status === "accredited" || statusDetail === "accredited");

    return {
      ok: approved,
      httpStatus: res.status,
      orderId,
      status,
      statusDetail,
      messageEs: translateMpStatus(status, statusDetail),
      raw: orderData,
    };
  } catch (err) {
    console.error("[mp] POST /v1/orders failed", err);
    return {
      ok: false,
      httpStatus: 502,
      orderId: "",
      status: "network_error",
      statusDetail: "fetch_failed",
      messageEs: "Error de comunicación con Mercado Pago. Intenta nuevamente.",
    };
  }
}

export function verifyMpWebhookSignature(params: {
  xSignature: string | null;
  xRequestId: string | null;
  dataId: string;
  secret: string;
}): boolean {
  if (!params.xSignature || !params.secret) return false;
  const parts: Record<string, string> = {};
  for (const segment of params.xSignature.split(",")) {
    const [k, v] = segment.split("=", 2);
    if (k && v) parts[k.trim()] = v.trim();
  }
  const ts = parts.ts;
  const v1 = parts.v1;
  if (!ts || !v1) return false;

  let manifest = "";
  if (params.dataId) {
    manifest += `id:${params.dataId.toLowerCase()};`;
  }
  if (params.xRequestId) {
    manifest += `request-id:${params.xRequestId};`;
  }
  manifest += `ts:${ts};`;

  const computed = crypto
    .createHmac("sha256", params.secret)
    .update(manifest)
    .digest("hex");

  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(v1, "hex");
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}
