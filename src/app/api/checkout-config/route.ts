import { NextResponse } from "next/server";
import { getMpPublicKey, isMpConfigured } from "@/lib/mp";
import { isResendConfigured } from "@/lib/resend";
import { isRedisConfigured } from "@/lib/redis";
import { getStockSnapshot } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function GET() {
  const stock = await getStockSnapshot();
  const mpPublicKey = getMpPublicKey();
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
