import { NextRequest, NextResponse } from "next/server";
import { createCrmLead } from "@/lib/crm";
import { sendTransactionalEmail } from "@/lib/resend";

export const dynamic = "force-dynamic";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const rawPhone = (process.env.WHATSAPP_PHONE || "").replace(/[^0-9]/g, "");
  const plan = (sp.get("plan") || "").trim().slice(0, 100);
  const msg = (sp.get("msg") || "").trim();
  const nombre = (sp.get("nombre") || "").trim().slice(0, 120);
  const contacto = (sp.get("contacto") || "").trim().slice(0, 160);
  const nota = (sp.get("nota") || "").trim().slice(0, 400);
  const utmSource = (sp.get("utm_source") || "").trim().slice(0, 80);
  const utmCampaign = (sp.get("utm_campaign") || "").trim().slice(0, 100);
  const src = (sp.get("src") || "").trim();

  const shouldTrackLead =
    src === "prefiltro" || Boolean(plan || nombre || contacto || nota || msg);

  if (shouldTrackLead) {
    try {
      const lead = await createCrmLead({
        nombre: nombre || "Prospecto pre-filtro WA",
        contacto: contacto || "WhatsApp directo",
        telefono: contacto && /^[+\d\s()-]{8,}$/.test(contacto) ? contacto : undefined,
        email: contacto && contacto.includes("@") ? contacto : undefined,
        planInteres: plan || "Consulta WhatsApp",
        rubroONota: nota || msg.slice(0, 400),
        origenCanal: "wa_prefiltro",
        utmSource,
        utmCampaign,
      });

      const adminEmail = process.env.CONTACT_EMAIL?.trim();
      if (adminEmail) {
        await sendTransactionalEmail({
          to: adminEmail,
          subject: `[LEAD · wa_prefiltro] ${lead.planInteres} · ${lead.nombre}`,
          idempotencyKey: `zm-lead-${lead.id}`,
          html: `<p>Clic en botón WhatsApp registrado en Mini-CRM:</p><ul><li>Plan: ${esc(lead.planInteres)}</li><li>Nombre: ${esc(lead.nombre)}</li><li>Contacto: ${esc(lead.contacto)}</li><li>UTM: ${esc([lead.utmSource, lead.utmCampaign].filter(Boolean).join(" / ") || "-")}</li><li>Nota: ${esc(lead.rubroONota || "-")}</li></ul>`,
        }).catch(() => {});
      }
    } catch (err) {
      console.error("[wa] crm capture skipped", err);
    }
  }

  const defaultText = plan
    ? `Hola Zentrelab, me interesa ${plan}. Quiero revisar alcance y cupo disponible.`
    : "Hola Zentrelab, quiero evaluar una web de conversión directa para mi negocio.";
  const text = (msg || defaultText).slice(0, 500);

  const destination =
    rawPhone.length >= 8
      ? `https://wa.me/${rawPhone}?text=${encodeURIComponent(text)}`
      : new URL("/?wa=pendiente#calificador", req.url);

  const res = NextResponse.redirect(destination, 307);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
