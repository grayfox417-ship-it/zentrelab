import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const rawPhone = (process.env.WHATSAPP_PHONE || "").replace(/[^0-9]/g, "");
  const plan = req.nextUrl.searchParams.get("plan") || "";
  const msg = req.nextUrl.searchParams.get("msg") || "";

  const defaultText = plan
    ? `Hola Zentrelab, me interesa el plan ${plan}. Quiero revisar alcance y cupo disponible.`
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
