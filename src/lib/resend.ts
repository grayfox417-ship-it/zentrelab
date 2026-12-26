export interface ResendResult {
  sent: boolean;
  skipped?: boolean;
  emailId?: string;
  error?: string;
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendTransactionalEmail(params: {
  to: string;
  subject: string;
  html: string;
  idempotencyKey: string;
}): Promise<ResendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[resend] RESEND_API_KEY missing; skipping email", params.subject);
    return { sent: false, skipped: true };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || "Zentrelab <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": params.idempotencyKey.slice(0, 128),
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (res.status === 409) {
      console.info("[resend] Idempotent duplicate skipped", params.idempotencyKey);
      return { sent: true, emailId: "idempotent-409" };
    }

    const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) {
      console.error("[resend] send failed", res.status, body.message);
      return { sent: false, error: `HTTP ${res.status}` };
    }

    console.info("[resend] email sent", body.id);
    return { sent: true, emailId: body.id };
  } catch (err) {
    console.error("[resend] exception", err);
    return { sent: false, error: "timeout_or_network" };
  }
}
