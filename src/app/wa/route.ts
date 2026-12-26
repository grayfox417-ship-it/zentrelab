import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const rawPhone = (process.env.WHATSAPP_PHONE || "").replace(/[^0-9]/g, "");
  const plan = req.nextUrl.searchParams.get("plan") || "";
  const msg = req.nextUrl.searchParams.get("msg") || "";

  const defaultText = plan
    ? `Hola Z-MEDIA, me interesa el plan ${plan}. Quiero revisar alcance y cupo disponible.`
    : "Hola Z-MEDIA, quiero evaluar una web de conversión directa para mi negocio.";
  const text = (msg || defaultText).slice(0, 500);

  if (rawPhone.length >= 8) {
    const waUrl = `https://wa.me/${rawPhone}?text=${encodeURIComponent(text)}`;
    return NextResponse.redirect(waUrl, 307);
  }

  const fallback = new URL("/?wa=pendiente#calificador", req.url);
  return NextResponse.redirect(fallback, 307);
}
