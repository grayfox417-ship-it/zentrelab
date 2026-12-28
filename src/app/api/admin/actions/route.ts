import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { clearCrmLeads, isValidLeadStatus, updateCrmLeadStatus } from "@/lib/crm";
import {
  kvDel,
  rk,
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
    await setAdd(rk("ignored_ips"), ip);
    return NextResponse.json({ ok: true });
  }

  if (action === "remove_ip") {
    const ip = String(body.ip ?? "").trim().slice(0, 64);
    if (!ip) {
      return NextResponse.json({ ok: false, error: "IP vacía." }, { status: 400 });
    }
    await setRemove(rk("ignored_ips"), ip);
    return NextResponse.json({ ok: true });
  }

  if (action === "update_lead_status") {
    const id = String(body.id ?? "").trim();
    const estado = body.estado;
    if (!id || !isValidLeadStatus(estado)) {
      return NextResponse.json(
        { ok: false, error: "ID o estado inválido." },
        { status: 400 }
      );
    }
    const lead = await updateCrmLeadStatus(id, estado);
    if (!lead) {
      return NextResponse.json(
        { ok: false, error: "Lead no encontrado." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, lead });
  }

  if (action === "reset_leads") {
    if (body.confirm !== "RESET_LEADS") {
      return NextResponse.json(
        { ok: false, error: "Confirmación requerida para limpiar leads." },
        { status: 400 }
      );
    }
    await clearCrmLeads();
    return NextResponse.json({ ok: true });
  }

  if (action === "reset_metrics") {
    await Promise.all([
      kvDel(rk("route_views")),
      kvDel(rk("funnel_counts")),
      kvDel(rk("heatmap_clicks")),
      setClearCommandsForReset(),
    ]);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: "Acción desconocida." }, { status: 400 });
}
