import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import {
  kvDel,
  setAdd,
  setClearCommandsForReset,
  setRemove,
} from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "No autorizado." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const action = String(body.action ?? "");
  if (action === "add_ip") {
    const ip = String(body.ip ?? "").trim().slice(0, 64);
    if (!ip) {
      return NextResponse.json({ ok: false, error: "IP vacía." }, { status: 400 });
    }
    await setAdd("zm:ignored_ips", ip);
    return NextResponse.json({ ok: true });
  }

  if (action === "remove_ip") {
    const ip = String(body.ip ?? "").trim().slice(0, 64);
    if (!ip) {
      return NextResponse.json({ ok: false, error: "IP vacía." }, { status: 400 });
    }
    await setRemove("zm:ignored_ips", ip);
    return NextResponse.json({ ok: true });
  }

  if (action === "reset_metrics") {
    await Promise.all([
      kvDel("zm:route_views"),
      kvDel("zm:funnel_counts"),
      kvDel("zm:heatmap_clicks"),
      setClearCommandsForReset(),
    ]);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: "Acción desconocida." }, { status: 400 });
}
