"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { MEDIA_SLOTS } from "@/config/media";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { formatClp } from "@/config/oferta";
import {
  CHECKOUT_STAGES,
  LEAD_STATUSES,
  buildCheckoutRescueWhatsAppUrl,
  buildWhatsAppReplyUrl,
  type CheckoutStage,
  type CrmLead,
  type LeadStatus,
} from "@/lib/crm-types";

interface AdminStatsPayload {
  ok: boolean;
  authenticated: boolean;
  passwordConfigured: boolean;
  openMode?: boolean;
  requesterIp?: string;
  ignoredIps?: string[];
  stock?: {
    stockCap: number;
    confirmedCount: number;
    activeReservations: number;
    available: number;
    lowStockAlert: boolean;
  };
  quota?: {
    commandsUsed: number;
    commandLimit: number;
    quotaPct: number;
    status: "ok" | "warning" | "critical";
    mode: "upstash" | "memory";
  };
  routeViews?: Record<string, string>;
  funnelCounts?: Record<string, string>;
  clicks?: Array<{
    route: string;
    xPct: number;
    yPct: number;
    mobile: boolean;
    ts: number;
  }>;
  orders?: Array<{
    orderId: string;
    planId: string;
    amountClp: number;
    buyerEmail: string;
    buyerName: string;
    status: string;
    source: string;
    createdAt: string;
  }>;
  leads?: CrmLead[];
  leadCounts?: Record<LeadStatus, number>;
  checkoutSummary?: {
    opened: number;
    withContact: number;
    attempts: number;
    abandoned: number;
    rejected: number;
    pending: number;
    converted: number;
    conversionRatePct: number;
  };
}

const CHECKOUT_STAGE_META: Record<
  CheckoutStage,
  { label: string; filterLabel: string; cls: string }
> = {
  rejected: {
    label: "Rechazado",
    filterLabel: "Rechazados",
    cls: "bg-[#D94E1F]/15 text-[#8B2B0D] border border-[#D94E1F]/35",
  },
  abandoned: {
    label: "Abandonó",
    filterLabel: "Abandonaron",
    cls: "bg-[#111315]/10 text-[#111315] border border-[#111315]/20",
  },
  pending: {
    label: "Pendiente",
    filterLabel: "Pendientes",
    cls: "bg-[#C58B3B]/15 text-[#6D4914] border border-[#C58B3B]/40",
  },
  converted: {
    label: "Convertido",
    filterLabel: "Convertidos",
    cls: "bg-[#1B4332]/15 text-[#122620] border border-[#1B4332]/35",
  },
};

const CHANNEL_BADGE_MAP: Record<CrmLead["origenCanal"], { label: string; cls: string }> = {
  web: { label: "Web", cls: "bg-[#EAE6DC] text-[#111315]" },
  wa_prefiltro: { label: "Pre-filtro WA", cls: "bg-[#1B4332]/15 text-[#122620]" },
  whatsapp_cloud_api: { label: "WA Cloud API", cls: "bg-[#D94E1F]/15 text-[#8B2B0D]" },
};

function formatShortDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
    return d.toLocaleString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso.slice(0, 10);
  }
}

function KpiCard({
  label,
  value,
  sub,
  tooltip,
  alert,
}: {
  label: string;
  value: string;
  sub: string;
  tooltip: string;
  alert?: "warn" | "crit";
}) {
  return (
    <div
      tabIndex={0}
      className={`admin-tooltip-wrap border p-5 outline-none focus:ring-2 focus:ring-[#D94E1F] ${
        alert === "crit"
          ? "border-[#D94E1F] bg-[#D94E1F]/10"
          : alert === "warn"
          ? "border-[#C58B3B] bg-[#C58B3B]/10"
          : "border-[#CFC9BC] bg-white"
      }`}
    >
      <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
        {label}
      </p>
      <p className="mt-2 font-bricolage text-3xl font-bold">{value}</p>
      <p className="mt-1 font-mono text-xs text-[#111315]/65">{sub}</p>
      <div
        role="tooltip"
        className="admin-tooltip-box absolute bottom-full left-0 z-20 mb-2 w-64 border border-[#111315] bg-[#111315] p-3 text-xs leading-relaxed text-[#F4F2ED] shadow-lg"
      >
        {tooltip}
      </div>
    </div>
  );
}

export function AdminDashboard() {
  const [data, setData] = useState<AdminStatsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [heatOpacity, setHeatOpacity] = useState(0.75);
  const [selectedRoute, setSelectedRoute] = useState("/");
  const [newIp, setNewIp] = useState("");
  const [actionMsg, setActionMsg] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Todos" | LeadStatus>("Todos");
  const [checkoutFilter, setCheckoutFilter] = useState<"Todos" | CheckoutStage>("Todos");
  const [updatingLeadId, setUpdatingLeadId] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/stats", { cache: "no-store" });
      const json = (await res.json()) as AdminStatsPayload;
      setData(json);
    } catch {
      setData({ ok: false, authenticated: false, passwordConfigured: true });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setAuthError(json.error || "No se pudo iniciar sesión.");
      return;
    }
    setPassword("");
    await loadStats();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    await loadStats();
  };

  const runAction = async (payload: Record<string, unknown>, successText: string) => {
    setActionMsg("");
    const res = await fetch("/api/admin/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setActionMsg(successText);
      await loadStats();
    } else {
      setActionMsg("Error al ejecutar la acción.");
    }
  };

  const handleLeadStatusChange = async (leadId: string, estado: LeadStatus) => {
    setUpdatingLeadId(leadId);
    setActionMsg("");
    try {
      const res = await fetch("/api/admin/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update_lead_status", id: leadId, estado }),
      });
      if (res.ok) {
        setActionMsg(`Estado actualizado a ${estado}.`);
        await loadStats();
      } else {
        setActionMsg("No se pudo actualizar el estado del lead.");
      }
    } catch {
      setActionMsg("Error de red al actualizar estado.");
    } finally {
      setUpdatingLeadId(null);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center font-mono text-xs uppercase tracking-wider text-[#111315]/60">
        Cargando panel privado...
      </div>
    );
  }

  if (!data?.authenticated) {
    return (
      <div className="mx-auto max-w-md px-5 py-16">
        <div className="border border-[#111315] bg-white p-7">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
            Zentrelab · Acceso privado
          </p>
          <h1 className="mt-2 font-bricolage text-2xl font-bold">Panel /admin</h1>
          {!data?.passwordConfigured ? (
            <div className="mt-4 border border-[#D94E1F]/40 bg-[#D94E1F]/10 p-3.5 text-xs leading-relaxed text-[#7D280C]">
              <strong>ADMIN_PASSWORD</strong> aún no está configurada en Vercel / entorno local. Defínela como variable <code>Secret</code> para habilitar el acceso.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label htmlFor="admin-pwd" className="mb-1 block font-mono text-[11px] uppercase">
                  Contraseña
                </label>
                <input
                  id="admin-pwd"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full border border-[#CFC9BC] bg-[#F4F2ED] px-3 text-sm focus:border-[#111315] focus:outline-none"
                />
              </div>

              {/* Mini teclado numérico compacto para móvil */}
              <div className="grid grid-cols-3 gap-1.5 sm:hidden">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "←", "0", "C"].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      if (k === "C") setPassword("");
                      else if (k === "←") setPassword((p) => p.slice(0, -1));
                      else setPassword((p) => p + k);
                    }}
                    className="h-11 border border-[#DCD8CE] bg-[#F4F2ED] font-mono text-sm font-semibold"
                  >
                    {k}
                  </button>
                ))}
              </div>

              {authError ? <p className="text-xs text-[#B43B14]">{authError}</p> : null}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#111315] font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F2ED] hover:bg-[#D94E1F]"
              >
                Ingresar al panel
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const pageviews = Number(data.funnelCounts?.pageviews ?? 0);
  const clicksCount = Number(data.funnelCounts?.clicks ?? 0);
  const routeClicks = (data.clicks ?? []).filter((c) => c.route === selectedRoute);
  const routesAvailable = Array.from(
    new Set(["/", "/marcas-dtc", "/servicios-industriales", ...Object.keys(data.routeViews ?? {})])
  );
  const allLeads = data.leads ?? [];
  const checkoutLeads = allLeads.filter((lead) => Boolean(lead.checkoutStage));
  const filteredCheckoutLeads =
    checkoutFilter === "Todos"
      ? checkoutLeads
      : checkoutLeads.filter((lead) => lead.checkoutStage === checkoutFilter);
  const checkoutSummary = data.checkoutSummary ?? {
    opened: checkoutLeads.length,
    withContact: checkoutLeads.length,
    attempts: checkoutLeads.filter((l) => l.checkoutStage !== "abandoned").length,
    abandoned: checkoutLeads.filter((l) => l.checkoutStage === "abandoned").length,
    rejected: checkoutLeads.filter((l) => l.checkoutStage === "rejected").length,
    pending: checkoutLeads.filter((l) => l.checkoutStage === "pending").length,
    converted: checkoutLeads.filter((l) => l.checkoutStage === "converted").length,
    conversionRatePct: 0,
  };
  const filteredLeads =
    statusFilter === "Todos"
      ? allLeads
      : allLeads.filter((lead) => lead.estado === statusFilter);
  const leadCounts: Record<LeadStatus, number> = {
    Nuevo: data.leadCounts?.Nuevo ?? allLeads.filter((l) => l.estado === "Nuevo").length,
    Contactado:
      data.leadCounts?.Contactado ?? allLeads.filter((l) => l.estado === "Contactado").length,
    Cotizado:
      data.leadCounts?.Cotizado ?? allLeads.filter((l) => l.estado === "Cotizado").length,
    Ganado: data.leadCounts?.Ganado ?? allLeads.filter((l) => l.estado === "Ganado").length,
    Perdido: data.leadCounts?.Perdido ?? allLeads.filter((l) => l.estado === "Perdido").length,
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111315] pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
            Zentrelab · Panel privado (noindex)
          </p>
          <h1 className="mt-1 font-bricolage text-3xl font-bold">Operación, stock y analítica</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center border border-[#CFC9BC] bg-white px-4 font-mono text-xs uppercase tracking-wider hover:border-[#111315]"
          >
            Ver sitio →
          </Link>
          <Link
            href="/fork1"
            className="inline-flex min-h-[44px] items-center border border-[#CFC9BC] bg-white px-4 font-mono text-xs uppercase tracking-wider hover:border-[#111315]"
          >
            Ver /fork1 →
          </Link>
          <button
            type="button"
            onClick={loadStats}
            className="inline-flex min-h-[44px] items-center border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#EAE6DC]"
          >
            Refrescar
          </button>
          {!data.openMode ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center bg-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] hover:bg-[#D94E1F]"
            >
              Salir
            </button>
          ) : null}
        </div>
      </div>

      {data.openMode ? (
        <div className="mt-5 border border-[#C58B3B] bg-[#C58B3B]/10 px-4 py-3 text-xs leading-relaxed text-[#5F4114]">
          <strong>Acceso abierto temporal (sin contraseña).</strong> Cuando definas{" "}
          <code className="font-mono font-semibold">ADMIN_PASSWORD</code> como variable Secret en
          Vercel, este panel pedirá clave automáticamente.
        </div>
      ) : null}

      {data.stock?.lowStockAlert ? (
        <div className="mt-5 border border-[#D94E1F] bg-[#D94E1F]/10 px-4 py-3 text-sm font-medium text-[#7D280C]">
          Alerta de reposición: queda(n) <strong>{data.stock.available}</strong> Cupo(s) Fundador de{" "}
          {data.stock.stockCap}.
        </div>
      ) : null}

      {actionMsg ? (
        <p className="mt-4 border border-[#1B4332]/30 bg-[#1B4332]/10 px-4 py-2 font-mono text-xs text-[#122620]">
          {actionMsg}
        </p>
      ) : null}

      {/* KPIs con tooltips 1000ms */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Cupos Fundador"
          value={`${data.stock?.available ?? 0} / ${data.stock?.stockCap ?? 3}`}
          sub={`Confirmados: ${data.stock?.confirmedCount ?? 0} · En espera: ${data.stock?.activeReservations ?? 0}`}
          tooltip="Mide cupos disponibles en tiempo real. Fórmula: stockCap - confirmados - reservas Lua activas (TTL 120s). Solo visible en /admin."
          alert={data.stock?.lowStockAlert ? "crit" : undefined}
        />
        <KpiCard
          label="Cuota Redis Free"
          value={`${data.quota?.quotaPct ?? 0}%`}
          sub={`${data.quota?.commandsUsed ?? 0} / 500.000 (${data.quota?.mode ?? "memory"})`}
          tooltip="Porcentaje de comandos usados frente al límite mensual gratuito (500k). Alerta preventiva al 75% y crítica al 90%."
          alert={
            data.quota?.status === "critical"
              ? "crit"
              : data.quota?.status === "warning"
              ? "warn"
              : undefined
          }
        />
        <KpiCard
          label="Vistas totales"
          value={String(pageviews)}
          sub="Sin tráfico de /admin ni IPs excluidas"
          tooltip="Total de cargas de páginas públicas registradas en /api/track excluyendo tu cookie de sesión y las IPs ignoradas."
        />
        <KpiCard
          label="Clics registrados"
          value={String(clicksCount)}
          sub={`Órdenes: ${data.orders?.length ?? 0} · Leads: ${data.leads?.length ?? 0}`}
          tooltip="Interacciones con coordenadas (x%, y%) enviadas para el mapa de calor ligero SVG."
        />
      </div>

      {/* Exclusión IP + Embudo por ruta */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <section className="border border-[#CFC9BC] bg-white p-6 lg:col-span-5">
          <h2 className="font-bricolage text-xl font-bold">Exclusión de tráfico propio</h2>
          <p className="mt-1 text-xs text-[#111315]/70">
            Tu IP actual detectada: <strong className="font-mono">{data.requesterIp}</strong>
          </p>
          <button
            type="button"
            onClick={() =>
              runAction(
                { action: "add_ip", ip: data.requesterIp },
                `IP ${data.requesterIp} añadida a exclusiones.`
              )
            }
            className="mt-3 inline-flex min-h-[44px] items-center bg-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] hover:bg-[#D94E1F]"
          >
            Excluir mi IP actual
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newIp.trim()) return;
              runAction({ action: "add_ip", ip: newIp.trim() }, `IP ${newIp.trim()} añadida.`);
              setNewIp("");
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="text"
              value={newIp}
              onChange={(e) => setNewIp(e.target.value)}
              placeholder="Ej. 190.160.1.2"
              className="h-11 flex-1 border border-[#CFC9BC] bg-[#F4F2ED] px-3 font-mono text-xs"
            />
            <button
              type="submit"
              className="h-11 border border-[#111315] px-4 font-mono text-xs uppercase hover:bg-[#EAE6DC]"
            >
              Añadir
            </button>
          </form>

          <ul className="mt-4 space-y-2 font-mono text-xs">
            {(data.ignoredIps ?? []).length === 0 ? (
              <li className="text-[#111315]/55">Sin IPs dinámicas añadidas aún.</li>
            ) : (
              (data.ignoredIps ?? []).map((ip) => (
                <li
                  key={ip}
                  className="flex items-center justify-between border border-[#DCD8CE] px-3 py-2"
                >
                  <span>{ip}</span>
                  <button
                    type="button"
                    onClick={() => runAction({ action: "remove_ip", ip }, `IP ${ip} quitada.`)}
                    className="text-[#B43B14] hover:underline"
                  >
                    Quitar
                  </button>
                </li>
              ))
            )}
          </ul>

          <div className="mt-6 border-t border-[#DCD8CE] pt-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
              Vistas por ruta
            </h3>
            <ul className="mt-2 space-y-1.5 font-mono text-xs">
              {Object.entries(data.routeViews ?? {}).length === 0 ? (
                <li className="text-[#111315]/55">Sin vistas aún.</li>
              ) : (
                Object.entries(data.routeViews ?? {}).map(([route, count]) => (
                  <li key={route} className="flex justify-between">
                    <span>{route}</span>
                    <strong>{count}</strong>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#DCD8CE] pt-4">
            <button
              type="button"
              onClick={() => {
                if (window.confirm("¿Seguro que deseas reiniciar vistas, clics y heatmap a 0?")) {
                  runAction({ action: "reset_metrics" }, "Métricas reiniciadas a 0.");
                }
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#D94E1F] font-mono text-xs font-semibold uppercase tracking-wider text-[#B43B14] hover:bg-[#D94E1F] hover:text-white"
            >
              Reset total de métricas a 0
            </button>
          </div>
        </section>

        {/* Heatmap SVG ligero (320px) */}
        <section className="border border-[#CFC9BC] bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bricolage text-xl font-bold">Mapa de calor ligero SVG</h2>
              <p className="text-xs text-[#111315]/65">
                {routeClicks.length} clic(s) en {selectedRoute}
              </p>
            </div>
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className="h-10 border border-[#CFC9BC] bg-[#F4F2ED] px-3 font-mono text-xs"
            >
              {routesAvailable.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex items-center gap-3 font-mono text-xs">
            <span>Opacidad</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={heatOpacity}
              onChange={(e) => setHeatOpacity(Number(e.target.value))}
              className="w-40 accent-[#D94E1F]"
            />
            <span>{Math.round(heatOpacity * 100)}%</span>
          </div>

          <div className="mt-4 flex justify-center bg-[#EAE6DC] p-4">
            <div className="relative h-[480px] w-full max-w-[320px] overflow-hidden border border-[#111315] bg-[#1A1D21]">
              {/* Wireframe móvil guía */}
              <div className="pointer-events-none absolute inset-0 space-y-4 p-4 opacity-25">
                <div className="h-7 bg-white/30" />
                <div className="h-24 bg-white/25" />
                <div className="h-10 bg-[#D94E1F]/60" />
                <div className="h-32 bg-white/15" />
                <div className="h-32 bg-white/15" />
              </div>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="relative h-full w-full mix-blend-screen"
                style={{ opacity: heatOpacity }}
              >
                <defs>
                  <radialGradient id="zm-heat-dot">
                    <stop offset="0%" stopColor="#D94E1F" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#F6A23C" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#D94E1F" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {routeClicks.map((pt, idx) => (
                  <circle
                    key={`${pt.ts}-${idx}`}
                    cx={pt.xPct}
                    cy={pt.yPct}
                    r="8"
                    fill="url(#zm-heat-dot)"
                  />
                ))}
              </svg>
            </div>
          </div>
        </section>
      </div>

      {/* Seguimiento de Checkout (abandonos, rechazos, pendientes y conversiones) */}
      <section
        id="checkout-tracker"
        data-checkout-tracker="true"
        className="mt-8 border border-[#111315] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCD8CE] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
              Embudo de Checkout · Rescate de ventas
            </p>
            <h2 className="mt-1 font-bricolage text-2xl font-bold">
              Leads en checkout (conviertan o no)
            </h2>
            <p className="mt-0.5 text-xs text-[#111315]/65">
              Registra automáticamente quién dejó contacto y cerró, quién intentó pagar con rechazo (con motivo exacto de Mercado Pago) y quién convirtió.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 border border-[#111315] bg-[#111315] px-3.5 py-2 font-mono text-xs font-semibold text-[#F4F2ED]">
            <span>Conversión pago:</span>
            <strong className="text-[#FF8A5C]">{checkoutSummary.conversionRatePct}%</strong>
          </span>
        </div>

        {/* Embudo cuantitativo de 5 pasos */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { label: "Abrieron checkout", value: checkoutSummary.opened, accent: false },
            { label: "Dejaron datos", value: checkoutSummary.withContact, accent: false },
            { label: "Intentaron pagar", value: checkoutSummary.attempts, accent: false },
            {
              label: "Rechazados / Pend.",
              value: checkoutSummary.rejected + checkoutSummary.pending,
              accent: checkoutSummary.rejected + checkoutSummary.pending > 0,
            },
            { label: "Convertidos", value: checkoutSummary.converted, accent: false },
          ].map((step) => (
            <div
              key={step.label}
              className={`border p-3.5 ${
                step.accent
                  ? "border-[#D94E1F] bg-[#D94E1F]/10"
                  : "border-[#DCD8CE] bg-[#F4F2ED]/60"
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#111315]/65">
                {step.label}
              </p>
              <p className="mt-1 font-bricolage text-2xl font-bold text-[#111315]">
                {step.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filtros por etapa de checkout */}
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar leads de checkout"
        >
          {(["Todos", ...CHECKOUT_STAGES] as const).map((stage) => {
            const count =
              stage === "Todos"
                ? checkoutLeads.length
                : stage === "rejected"
                ? checkoutSummary.rejected
                : stage === "abandoned"
                ? checkoutSummary.abandoned
                : stage === "pending"
                ? checkoutSummary.pending
                : checkoutSummary.converted;
            const label = stage === "Todos" ? "Todos" : CHECKOUT_STAGE_META[stage].filterLabel;
            const active = checkoutFilter === stage;
            return (
              <button
                key={stage}
                type="button"
                role="tab"
                aria-selected={active}
                data-checkout-filter={stage}
                onClick={() => setCheckoutFilter(stage)}
                className={`inline-flex min-h-[38px] items-center gap-2 border px-3 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                    : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315] hover:border-[#111315]"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-semibold ${
                    active ? "bg-[#D94E1F] text-white" : "bg-black/10 text-[#111315]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredCheckoutLeads.length === 0 ? (
          <p className="mt-5 border border-dashed border-[#CFC9BC] bg-[#F4F2ED]/60 px-4 py-6 text-center text-xs text-[#111315]/65">
            Sin registros de checkout en esta vista todavía.
          </p>
        ) : (
          <>
            {/* Tabla escritorio */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#DCD8CE] text-[10px] uppercase text-[#111315]/60">
                  <tr>
                    <th className="py-2 pr-3">Últ. evento</th>
                    <th className="py-2 pr-3">Lead / Contacto</th>
                    <th className="py-2 pr-3">Plan / Monto</th>
                    <th className="py-2 pr-3">Resultado / Motivo</th>
                    <th className="py-2 pr-3">CRM</th>
                    <th className="py-2 text-right">Rescate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE6DC]">
                  {filteredCheckoutLeads.map((lead) => {
                    const stage = lead.checkoutStage ?? "abandoned";
                    const meta = CHECKOUT_STAGE_META[stage];
                    return (
                      <tr key={lead.id} data-checkout-row={lead.id} className="align-top">
                        <td className="whitespace-nowrap py-3 pr-3 text-[11px] text-[#111315]/65">
                          {formatShortDate(lead.updatedAt || lead.createdAt)}
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-bricolage text-sm font-bold text-[#111315]">
                            {lead.nombre}
                          </p>
                          {lead.email ? (
                            <p className="mt-0.5 text-[11px] text-[#111315]/75">{lead.email}</p>
                          ) : null}
                          {lead.telefono ? (
                            <p className="mt-0.5 text-[11px] font-semibold text-[#111315]">
                              WA: {lead.telefono}
                            </p>
                          ) : null}
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#111315]">{lead.planInteres}</p>
                          {lead.checkoutAmountClp ? (
                            <p className="mt-0.5 text-[11px] text-[#111315]/70">
                              {formatClp(lead.checkoutAmountClp)}
                              {lead.checkoutAttempts ? ` · ${lead.checkoutAttempts} int.` : ""}
                            </p>
                          ) : null}
                        </td>
                        <td className="max-w-[260px] py-3 pr-3">
                          <span
                            className={`inline-block whitespace-nowrap px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.cls}`}
                          >
                            {meta.label}
                          </span>
                          {lead.checkoutReason ? (
                            <p className="mt-1 text-[11px] leading-snug text-[#111315]/75">
                              {lead.checkoutReason}
                            </p>
                          ) : null}
                          {lead.checkoutOrderId ? (
                            <p className="mt-0.5 text-[10px] text-[#111315]/50">
                              Ref: {lead.checkoutOrderId}
                            </p>
                          ) : null}
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Estado CRM checkout de ${lead.nombre}`}
                            value={lead.estado}
                            disabled={updatingLeadId === lead.id}
                            onChange={(e) =>
                              handleLeadStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className="h-9 border border-[#CFC9BC] bg-[#F4F2ED] px-2 font-mono text-xs focus:border-[#111315] focus:outline-none disabled:opacity-50"
                          >
                            {LEAD_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="whitespace-nowrap py-3 text-right">
                          <a
                            href={buildCheckoutRescueWhatsAppUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex min-h-[36px] items-center gap-1.5 px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F4F2ED] transition-colors ${
                              stage === "converted"
                                ? "bg-[#111315] hover:bg-[#1B4332]"
                                : "bg-[#D94E1F] hover:bg-[#B83E16]"
                            }`}
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>{stage === "converted" ? "Escribir" : "Rescatar"}</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Tarjetas móvil (0 overflow en 375px) */}
            <div className="mt-5 space-y-3 md:hidden">
              {filteredCheckoutLeads.map((lead) => {
                const stage = lead.checkoutStage ?? "abandoned";
                const meta = CHECKOUT_STAGE_META[stage];
                return (
                  <article
                    key={lead.id}
                    data-checkout-row-mobile={lead.id}
                    className="space-y-2.5 border border-[#CFC9BC] bg-[#F4F2ED]/50 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bricolage text-base font-bold text-[#111315]">
                          {lead.nombre}
                        </p>
                        {lead.email ? (
                          <p className="break-all font-mono text-[11px] text-[#111315]/75">
                            {lead.email}
                          </p>
                        ) : null}
                        {lead.telefono ? (
                          <p className="font-mono text-[11px] font-semibold text-[#111315]">
                            WA: {lead.telefono}
                          </p>
                        ) : null}
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${meta.cls}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div className="border-t border-[#DCD8CE] pt-2 text-xs">
                      <p className="font-semibold text-[#111315]">
                        {lead.planInteres}
                        {lead.checkoutAmountClp ? ` · ${formatClp(lead.checkoutAmountClp)}` : ""}
                      </p>
                      {lead.checkoutReason ? (
                        <p className="mt-1 text-[#111315]/80">{lead.checkoutReason}</p>
                      ) : null}
                      <p className="mt-1 font-mono text-[10px] text-[#111315]/55">
                        {formatShortDate(lead.updatedAt || lead.createdAt)}
                        {lead.checkoutAttempts ? ` · ${lead.checkoutAttempts} intento(s)` : ""}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <select
                        aria-label={`Estado móvil checkout de ${lead.nombre}`}
                        value={lead.estado}
                        disabled={updatingLeadId === lead.id}
                        onChange={(e) =>
                          handleLeadStatusChange(lead.id, e.target.value as LeadStatus)
                        }
                        className="h-10 w-full border border-[#CFC9BC] bg-white px-2.5 font-mono text-xs"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <a
                        href={buildCheckoutRescueWhatsAppUrl(lead)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F2ED] ${
                          stage === "converted"
                            ? "bg-[#111315] hover:bg-[#1B4332]"
                            : "bg-[#D94E1F] hover:bg-[#B83E16]"
                        }`}
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{stage === "converted" ? "Escribir por WhatsApp" : "Rescatar por WhatsApp"}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Mini-CRM Comercial (ancho completo, responsive) */}
      <section
        id="mini-crm"
        className="mt-8 border border-[#111315] bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCD8CE] pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
              Mini-CRM comercial · Listo para WhatsApp Cloud API
            </p>
            <h2 className="mt-1 font-bricolage text-2xl font-bold">
              Prospectos y seguimiento
            </h2>
            <p className="mt-0.5 flex flex-wrap items-center gap-1 text-xs text-[#111315]/65">
              <span>Captura automática desde formularios web, canal directo</span>
              <WhatsAppIcon className="inline-block h-3.5 w-3.5" />
              <span>y futuro WhatsApp Cloud API.</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "¿Confirmas eliminar todos los leads de prueba del Mini-CRM? Esta acción no afecta órdenes confirmadas."
                )
              ) {
                runAction(
                  { action: "reset_leads", confirm: "RESET_LEADS" },
                  "Leads de prueba eliminados."
                );
              }
            }}
            className="inline-flex min-h-[42px] items-center justify-center border border-[#D94E1F] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B43B14] transition-colors hover:bg-[#D94E1F] hover:text-white"
          >
            Limpiar leads de prueba
          </button>
        </div>

        {/* Filtros por estado */}
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar prospectos por estado"
        >
          {(["Todos", ...LEAD_STATUSES] as const).map((st) => {
            const count = st === "Todos" ? allLeads.length : leadCounts[st];
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={active}
                data-crm-filter={st}
                onClick={() => setStatusFilter(st)}
                className={`inline-flex min-h-[38px] items-center gap-2 border px-3 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                    : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315] hover:border-[#111315]"
                }`}
              >
                <span>{st}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-semibold ${
                    active ? "bg-[#D94E1F] text-white" : "bg-black/10 text-[#111315]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredLeads.length === 0 ? (
          <p className="mt-5 border border-dashed border-[#CFC9BC] bg-[#F4F2ED]/60 px-4 py-6 text-center text-xs text-[#111315]/65">
            Sin prospectos en esta vista.
          </p>
        ) : (
          <>
            {/* Tabla escritorio */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-[#DCD8CE] text-[10px] uppercase text-[#111315]/60">
                  <tr>
                    <th className="py-2 pr-3">Fecha</th>
                    <th className="py-2 pr-3">Prospecto</th>
                    <th className="py-2 pr-3">Plan / Nota</th>
                    <th className="py-2 pr-3">Canal / UTM</th>
                    <th className="py-2 pr-3">Estado</th>
                    <th className="py-2 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE6DC]">
                  {filteredLeads.map((lead) => {
                    const badge = CHANNEL_BADGE_MAP[lead.origenCanal];
                    const utmLabel = [lead.utmSource, lead.utmCampaign]
                      .filter(Boolean)
                      .join(" / ");
                    return (
                      <tr key={lead.id} data-crm-lead={lead.id} className="align-top">
                        <td className="whitespace-nowrap py-3 pr-3 text-[11px] text-[#111315]/65">
                          {formatShortDate(lead.createdAt)}
                        </td>
                        <td className="py-3 pr-3">
                          <p className="font-bricolage text-sm font-bold text-[#111315]">
                            {lead.nombre}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#111315]/75">
                            {lead.contacto}
                          </p>
                        </td>
                        <td className="max-w-[260px] py-3 pr-3">
                          <p className="font-semibold text-[#111315]">{lead.planInteres}</p>
                          {lead.rubroONota ? (
                            <p className="mt-0.5 line-clamp-2 text-[11px] text-[#111315]/65">
                              {lead.rubroONota}
                            </p>
                          ) : null}
                        </td>
                        <td className="py-3 pr-3">
                          <div className="flex flex-wrap gap-1">
                            <span
                              className={`inline-block whitespace-nowrap px-2 py-0.5 text-[10px] font-semibold uppercase ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                            {lead.checkoutStage ? (
                              <span
                                className={`inline-block whitespace-nowrap px-2 py-0.5 text-[10px] font-semibold uppercase ${CHECKOUT_STAGE_META[lead.checkoutStage].cls}`}
                              >
                                {CHECKOUT_STAGE_META[lead.checkoutStage].label}
                              </span>
                            ) : null}
                          </div>
                          {utmLabel ? (
                            <p className="mt-1 text-[10px] text-[#111315]/60">
                              UTM: {utmLabel}
                            </p>
                          ) : null}
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            aria-label={`Estado de ${lead.nombre}`}
                            value={lead.estado}
                            disabled={updatingLeadId === lead.id}
                            onChange={(e) =>
                              handleLeadStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className="h-9 border border-[#CFC9BC] bg-[#F4F2ED] px-2 font-mono text-xs focus:border-[#111315] focus:outline-none disabled:opacity-50"
                          >
                            {LEAD_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="whitespace-nowrap py-3 text-right">
                          <a
                            href={buildWhatsAppReplyUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 bg-[#111315] px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>Responder</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Tarjetas móvil (0 overflow en 375px) */}
            <div className="mt-5 space-y-3 md:hidden">
              {filteredLeads.map((lead) => {
                const badge = CHANNEL_BADGE_MAP[lead.origenCanal];
                const utmLabel = [lead.utmSource, lead.utmCampaign]
                  .filter(Boolean)
                  .join(" / ");
                return (
                  <article
                    key={lead.id}
                    data-crm-lead-mobile={lead.id}
                    className="space-y-2.5 border border-[#CFC9BC] bg-[#F4F2ED]/50 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bricolage text-base font-bold text-[#111315]">
                          {lead.nombre}
                        </p>
                        <p className="break-all font-mono text-[11px] text-[#111315]/75">
                          {lead.contacto}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="border-t border-[#DCD8CE] pt-2 text-xs">
                      <p className="font-semibold text-[#111315]">{lead.planInteres}</p>
                      {lead.rubroONota ? (
                        <p className="mt-0.5 text-[#111315]/70">{lead.rubroONota}</p>
                      ) : null}
                      <p className="mt-1 font-mono text-[10px] text-[#111315]/55">
                        {formatShortDate(lead.createdAt)}
                        {utmLabel ? ` · UTM: ${utmLabel}` : ""}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <select
                        aria-label={`Estado móvil de ${lead.nombre}`}
                        value={lead.estado}
                        disabled={updatingLeadId === lead.id}
                        onChange={(e) =>
                          handleLeadStatusChange(lead.id, e.target.value as LeadStatus)
                        }
                        className="h-10 w-full border border-[#CFC9BC] bg-white px-2.5 font-mono text-xs"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <a
                        href={buildWhatsAppReplyUrl(lead)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#111315] px-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F2ED] hover:bg-[#D94E1F]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Responder</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Órdenes confirmadas */}
      <section className="mt-8 border border-[#CFC9BC] bg-white p-6">
        <h2 className="font-bricolage text-xl font-bold">Órdenes confirmadas</h2>
        <div className="mt-4 overflow-x-auto">
          {(data.orders ?? []).length === 0 ? (
            <p className="text-xs text-[#111315]/60">Sin órdenes confirmadas aún.</p>
          ) : (
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-[#DCD8CE] text-[10px] uppercase text-[#111315]/60">
                <tr>
                  <th className="py-2 pr-3">Orden</th>
                  <th className="py-2 pr-3">Plan</th>
                  <th className="py-2 pr-3">Monto</th>
                  <th className="py-2">Cliente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE6DC]">
                {(data.orders ?? []).map((o) => (
                  <tr key={o.orderId}>
                    <td className="py-2 pr-3">{o.orderId}</td>
                    <td className="py-2 pr-3">{o.planId}</td>
                    <td className="py-2 pr-3">{formatClp(o.amountClp)}</td>
                    <td className="py-2">{o.buyerEmail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
      {/* Ficha técnica de medios (info oculta del sitio público) */}
      <section className="mt-8 border border-[#CFC9BC] bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#DCD8CE] pb-3">
          <div>
            <h2 className="font-bricolage text-xl font-bold">
              Ficha técnica de medios (info oculta)
            </h2>
            <p className="mt-0.5 text-xs text-[#111315]/65">
              Estas dimensiones y formatos están ocultos en el sitio público y disponibles en{" "}
              <code className="font-mono">data-media-spec</code>.
            </p>
          </div>
          <span className="font-mono text-xs text-[#D94E1F]">
            {Object.values(MEDIA_SLOTS).filter((s) => s.type !== "placeholder").length} /{" "}
            {Object.values(MEDIA_SLOTS).length} activos
          </span>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[#DCD8CE] text-[10px] uppercase text-[#111315]/60">
              <tr>
                <th className="py-2 pr-4">Slot ID</th>
                <th className="py-2 pr-4">Estado</th>
                <th className="py-2 pr-4">Tipo</th>
                <th className="py-2 pr-4">Desktop / Móvil</th>
                <th className="py-2 pr-4">Exportación</th>
                <th className="py-2 pr-4">Peso máx.</th>
                <th className="py-2">Ruta destino</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE6DC]">
              {Object.values(MEDIA_SLOTS).map((slot) => {
                const active = slot.type !== "placeholder";
                return (
                  <tr key={slot.id}>
                    <td className="whitespace-nowrap py-2.5 pr-4 font-semibold">{slot.id}</td>
                    <td className="whitespace-nowrap py-2.5 pr-4">
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase ${
                          active
                            ? "bg-[#1B4332]/15 text-[#122620]"
                            : "bg-[#EAE6DC] text-[#111315]/70"
                        }`}
                      >
                        {active ? "Activo" : "Pendiente"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap py-2.5 pr-4">{slot.type}</td>
                    <td className="whitespace-nowrap py-2.5 pr-4">
                      {slot.spec.desktopSize} · {slot.spec.mobileSize}
                    </td>
                    <td className="min-w-[200px] py-2.5 pr-4">{slot.spec.exportRec}</td>
                    <td className="min-w-[160px] py-2.5 pr-4">{slot.spec.maxWeight}</td>
                    <td className="whitespace-nowrap py-2.5 text-[#111315]/70">
                      {slot.spec.targetPath}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
