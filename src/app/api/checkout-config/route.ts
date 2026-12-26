import { NextResponse } from "next/server";
import { isMpConfigured } from "@/lib/mp";
import { isResendConfigured } from "@/lib/resend";
import { isRedisConfigured } from "@/lib/redis";
import { getStockSnapshot } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function GET() {
  const stock = await getStockSnapshot();
  const mpPublicKey = process.env.NEXT_PUBLIC_MP_PUBLIC_KEY?.trim() || "";
  const waPhone = process.env.WHATSAPP_PHONE?.trim() || "";

  return NextResponse.json({
    mpConfigured: isMpConfigured(),
    mpPublicKey: isMpConfigured() ? mpPublicKey : null,
    resendConfigured: isResendConfigured(),
    redisConfigured: isRedisConfigured(),
    waConfigured: Boolean(waPhone),
    founderOpen: stock.available > 0,
  });
}
