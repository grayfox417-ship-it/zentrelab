import { NextRequest, NextResponse } from "next/server";
import {
  extractClientIp,
  isAdminPasswordConfigured,
  isAdminRequest,
} from "@/lib/admin-auth";
import {
  getRedisQuotaSnapshot,
  hashGetAll,
  listRead,
  setMembers,
} from "@/lib/redis";
import { getStockSnapshot, listLeads, listOrders } from "@/lib/stock";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isAdminPasswordConfigured()) {
    return NextResponse.json(
      { ok: false, authenticated: false, passwordConfigured: false },
      { status: 503 }
    );
  }

  if (!isAdminRequest(req)) {
    return NextResponse.json(
      { ok: false, authenticated: false, passwordConfigured: true },
      { status: 401 }
    );
  }

  const [stock, quota, routeViews, funnelCounts, rawClicks, ignoredIps, orders, leads] =
    await Promise.all([
      getStockSnapshot(),
      getRedisQuotaSnapshot(),
      hashGetAll("zm:route_views"),
      hashGetAll("zm:funnel_counts"),
      listRead("zm:heatmap_clicks", 120),
      setMembers("zm:ignored_ips"),
      listOrders(30),
      listLeads(30),
    ]);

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
    passwordConfigured: true,
    requesterIp: extractClientIp(req),
    ignoredIps,
    stock,
    quota,
    routeViews,
    funnelCounts,
    clicks,
    orders,
    leads,
  });
}
