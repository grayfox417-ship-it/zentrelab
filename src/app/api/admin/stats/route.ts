import { NextRequest, NextResponse } from "next/server";
import {
  extractClientIp,
  isAdminPasswordConfigured,
  isAdminRequest,
} from "@/lib/admin-auth";
import { LEAD_STATUSES, listCrmLeads, type LeadStatus } from "@/lib/crm";
import {
  getRedisQuotaSnapshot,
  hashGetAll,
  listRead,
  rk,
  setMembers,
} from "@/lib/redis";
import { getStockSnapshot, listOrders } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const passwordConfigured = isAdminPasswordConfigured();
  if (passwordConfigured && !isAdminRequest(req)) {
    return NextResponse.json(
      { ok: false, authenticated: false, passwordConfigured: true },
      { status: 401 }
    );
  }

  const [stock, quota, routeViews, funnelCounts, rawClicks, ignoredIps, orders, leads] =
    await Promise.all([
      getStockSnapshot(),
      getRedisQuotaSnapshot(),
      hashGetAll(rk("route_views")),
      hashGetAll(rk("funnel_counts")),
      listRead(rk("heatmap_clicks"), 120),
      setMembers(rk("ignored_ips")),
      listOrders(30),
      listCrmLeads(100),
    ]);

  const leadCounts: Record<LeadStatus, number> = {
    Nuevo: 0,
    Contactado: 0,
    Cotizado: 0,
    Ganado: 0,
    Perdido: 0,
  };
  for (const status of LEAD_STATUSES) {
    leadCounts[status] = 0;
  }
  for (const lead of leads) {
    if (lead.estado in leadCounts) {
      leadCounts[lead.estado] += 1;
    }
  }

  const checkoutLeads = leads.filter((l) => Boolean(l.checkoutStage));
  const checkoutAbandoned = checkoutLeads.filter((l) => l.checkoutStage === "abandoned").length;
  const checkoutRejected = checkoutLeads.filter((l) => l.checkoutStage === "rejected").length;
  const checkoutPending = checkoutLeads.filter((l) => l.checkoutStage === "pending").length;
  const checkoutConverted = checkoutLeads.filter((l) => l.checkoutStage === "converted").length;
  const checkoutOpened = Math.max(
    Number(funnelCounts.checkout_open ?? 0),
    checkoutLeads.length
  );
  const checkoutAttempts = Math.max(
    Number(funnelCounts.checkout_attempt ?? 0),
    checkoutRejected + checkoutPending + checkoutConverted
  );
  const checkoutSummary = {
    opened: checkoutOpened,
    withContact: checkoutLeads.length,
    attempts: checkoutAttempts,
    abandoned: checkoutAbandoned,
    rejected: checkoutRejected,
    pending: checkoutPending,
    converted: checkoutConverted,
    conversionRatePct:
      checkoutAttempts > 0
        ? Math.round((checkoutConverted / checkoutAttempts) * 100)
        : 0,
  };

  const clicks = rawClicks
    .map((item) => {
      try {
        return JSON.parse(item) as {
          route: string;
          xPct: number;
          yPct: number;
          mobile: boolean;
          ts: number;
        };
      } catch {
        return null;
      }
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return NextResponse.json({
    ok: true,
    authenticated: true,
    passwordConfigured,
    openMode: !passwordConfigured,
    requesterIp: extractClientIp(req),
    ignoredIps,
    stock,
    quota,
    routeViews,
    funnelCounts,
    clicks,
    orders,
    leads,
    leadCounts,
    checkoutSummary,
  });
}
