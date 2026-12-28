import { NextRequest, NextResponse } from "next/server";
import { extractClientIp, isAdminRequest } from "@/lib/admin-auth";
import { hashIncr, listPushCap, rk, setMembers } from "@/lib/redis";

export const dynamic = "force-dynamic";

function parseEnvIgnoredIps(): Set<string> {
  const raw = process.env.ADMIN_IGNORED_IPS || "";
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

export async function POST(req: NextRequest) {
  if (isAdminRequest(req)) {
    return NextResponse.json({ ok: true, ignored: "admin_cookie" });
  }

  const clientIp = extractClientIp(req);
  const envIps = parseEnvIgnoredIps();
  const dynamicIps = await setMembers(rk("ignored_ips"));
  if (envIps.has(clientIp) || dynamicIps.includes(clientIp)) {
    return NextResponse.json({ ok: true, ignored: "admin_ip" });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const type = String(body.type ?? "pageview").slice(0, 32);
  const route = String(body.route ?? "/").slice(0, 80);
  if (route.startsWith("/admin")) {
    return NextResponse.json({ ok: true, ignored: "admin_route" });
  }

  if (type === "pageview") {
    await hashIncr(rk("route_views"), route, 1);
    await hashIncr(rk("funnel_counts"), "pageviews", 1);
  } else if (type === "click") {
    const xPct = Number(body.xPct);
    const yPct = Number(body.yPct);
    const mobile = Boolean(body.mobile);
    if (
      Number.isFinite(xPct) &&
      Number.isFinite(yPct) &&
      xPct >= 0 &&
      xPct <= 100 &&
      yPct >= 0 &&
      yPct <= 100
    ) {
      await listPushCap(
        rk("heatmap_clicks"),
        JSON.stringify({
          route,
          xPct: Math.round(xPct * 10) / 10,
          yPct: Math.round(yPct * 10) / 10,
          mobile,
          ts: Date.now(),
        }),
        250
      );
      await hashIncr(rk("funnel_counts"), "clicks", 1);
    }
  } else if (type === "funnel") {
    const stage = String(body.stage ?? "unknown").slice(0, 40);
    await hashIncr(rk("funnel_counts"), stage, 1);
  }

  return NextResponse.json({ ok: true });
}
