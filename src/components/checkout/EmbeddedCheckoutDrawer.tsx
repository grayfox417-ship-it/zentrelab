"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatClp, getPlanById, PLANS, type PlanId } from "@/config/oferta";
import { captureAndGetUtms } from "@/lib/utm";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { ScopeCheckbox } from "@/components/conversion/ScopeCheckbox";
import { FounderCountdown } from "@/components/conversion/FounderCountdown";
import { WhatsAppIcon } from "@/components/SocialIcons";

interface EmbeddedCheckoutDrawerProps {
  open: boolean;
  planId: PlanId | null;
  qualifierSummary?: string;
  onClose: () => void;
}

interface CheckoutConfigState {
  mpConfigured: boolean;
  mpPublicKey: string | null;
  waConfigured: boolean;
  founderOpen: boolean;
}

declare global {
  interface Window {
    MercadoPago?: new (
      publicKey: string,
      opts?: { locale?: string }
    ) => {
      fields: {
        create: (type: string, opts?: Record<string, unknown>) => {
          mount: (id: string) => void;
          unmount?: () => void;
          on?: (event: string, cb: (data: Record<string, unknown>) => void) => void;
        };
        createCardToken: (data: {
          cardholderName: string;
          identificationType?: string;
          identificationNumber?: string;
        }) => Promise<{ id: string }>;
      };
      getPaymentMethods: (opts: { bin: string }) => Promise<{
        results?: Array<{ id?: string; name?: string; payment_type_id?: string }>;
      }>;
    };
  }
}

export function EmbeddedCheckoutDrawer({
  open,
  planId,
  qualifierSummary = "",
  onClose,
}: EmbeddedCheckoutDrawerProps) {
  const router = useRouter();
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId | null>(planId);
  const [cfg, setCfg] = useState<CheckoutConfigState | null>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [scopeAccepted, setScopeAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerRut, setBuyerRut] = useState("");
  const [business, setBusiness] = useState("");
  const [installments, setInstallments] = useState("1");
  const [paymentMethodId, setPaymentMethodId] = useState("visa");
  const [paymentTypeId, setPaymentTypeId] = useState<
    "credit_card" | "debit_card" | "prepaid_card"
  >("credit_card");
  const [utms, setUtms] = useState({ utmSource: "", utmCampaign: "" });

  const mpInstanceRef = useRef<InstanceType<NonNullable<Window["MercadoPago"]>> | null>(null);
  const mountedRef = useRef(false);
  const sessionIdRef = useRef<string>("");
  const lastDraftSigRef = useRef<string>("");
  const completedRef = useRef<boolean>(false);

  const generateSessionId = () => {
    try {
      if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID().replace(/-/g, "").slice(0, 20);
      }
    } catch {}
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  };

  useEffect(() => {
    if (open && planId) {
      setSelectedPlanId(planId);
    }
  }, [open, planId]);

  const effectivePlanId = selectedPlanId ?? planId;
  const activePlan = effectivePlanId ? getPlanById(effectivePlanId) : null;
  const isDirectPayPlan = Boolean(
    activePlan && activePlan.id !== "masivo" && cfg?.mpConfigured && cfg?.founderOpen
  );

  const persistCheckoutDraft = (reason: string, useBeacon = false) => {
    if (completedRef.current || !activePlan) return;
    const cleanEmail = buyerEmail.trim();
    const cleanPhone = buyerPhone.trim();
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    const hasPhone = cleanPhone.replace(/[^0-9]/g, "").length >= 8;
    if (!hasEmail && !hasPhone) return;

    const sig = `${sessionIdRef.current}|${activePlan.id}|${buyerName.trim()}|${cleanEmail}|${cleanPhone}|${reason}`;
    if (sig === lastDraftSigRef.current) return;
    lastDraftSigRef.current = sig;

    const currentUtms = captureAndGetUtms();
    const payload = JSON.stringify({
      sessionId: sessionIdRef.current,
      planId: activePlan.id,
      planInteres: activePlan.name,
      nombre: buyerName.trim() || "Prospecto checkout",
      email: cleanEmail,
      telefono: cleanPhone,
      rubroONota: [business.trim(), qualifierSummary.trim()].filter(Boolean).join(" · "),
      utmSource: currentUtms.utmSource,
      utmCampaign: currentUtms.utmCampaign,
      reason,
    });

    if (useBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/checkout-leads", blob);
        return;
      } catch {}
    }

    fetch("/api/checkout-leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  };

  useEffect(() => {
    if (!open) return;
    sessionIdRef.current = generateSessionId();
    lastDraftSigRef.current = "";
    completedRef.current = false;
    setScopeAccepted(false);
    setFeedback(null);
    setUtms(captureAndGetUtms());
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "funnel",
        stage: "checkout_open",
        route: typeof window !== "undefined" ? window.location.pathname : "/",
      }),
      keepalive: true,
    }).catch(() => {});
    fetch("/api/checkout-config", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: CheckoutConfigState) => setCfg(data))
      .catch(() =>
        setCfg({
          mpConfigured: false,
          mpPublicKey: null,
          waConfigured: false,
          founderOpen: true,
        })
      );
  }, [open, planId]);

  useEffect(() => {
    if (!open || !isDirectPayPlan || !cfg?.mpPublicKey) return;

    const loadScript = () => {
      if (window.MercadoPago) {
        setSdkReady(true);
        return;
      }
      const existing = document.getElementById("mp-sdk-v2");
      if (existing) {
        existing.addEventListener("load", () => setSdkReady(true), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.id = "mp-sdk-v2";
      script.src = "https://sdk.mercadopago.com/js/v2";
      script.async = true;
      script.onload = () => setSdkReady(true);
      document.head.appendChild(script);
    };

    loadScript();
  }, [open, isDirectPayPlan, cfg?.mpPublicKey]);

  useEffect(() => {
    if (!open || !sdkReady || !isDirectPayPlan || !cfg?.mpPublicKey || !window.MercadoPago) {
      return;
    }
    if (mountedRef.current) return;

    let fieldsToUnmount: Array<{ unmount?: () => void }> = [];

    try {
      const mp = new window.MercadoPago(cfg.mpPublicKey, { locale: "es-CL" });
      mpInstanceRef.current = mp;

      const cardNumber = mp.fields.create("cardNumber", { placeholder: "Número de tarjeta" });
      const expirationDate = mp.fields.create("expirationDate", { placeholder: "MM/AA" });
      const securityCode = mp.fields.create("securityCode", { placeholder: "CVV" });
      fieldsToUnmount = [cardNumber, expirationDate, securityCode];

      cardNumber.mount("mp-card-number");
      expirationDate.mount("mp-expiration-date");
      securityCode.mount("mp-security-code");

      cardNumber.on?.("binChange", async (data) => {
        const bin = String(data.bin ?? "");
        if (bin.length >= 6) {
          try {
            const pm = await mp.getPaymentMethods({ bin });
            const first = pm.results?.[0];
            if (first?.id) setPaymentMethodId(first.id);
            if (
              first?.payment_type_id === "credit_card" ||
              first?.payment_type_id === "debit_card" ||
              first?.payment_type_id === "prepaid_card"
            ) {
              setPaymentTypeId(first.payment_type_id);
            }
          } catch {}
        }
      });

      mountedRef.current = true;
    } catch {
      setFeedback({
        kind: "err",
        text: "No se pudo inicializar el formulario seguro de Mercado Pago. Usa la reserva asistida.",
      });
    }

    return () => {
      for (const field of fieldsToUnmount) {
        try {
          field.unmount?.();
        } catch {}
      }
      mountedRef.current = false;
    };
  }, [open, sdkReady, isDirectPayPlan, cfg?.mpPublicKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlan || !scopeAccepted) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      if (isDirectPayPlan && mpInstanceRef.current) {
        const currentUtms = captureAndGetUtms();
        const rutClean = buyerRut.replace(/[^0-9kK]/g, "").toUpperCase();
        const tokenResp = await mpInstanceRef.current.fields.createCardToken({
          cardholderName: buyerName,
          identificationType: "RUT",
          identificationNumber: rutClean,
        });

        const res = await fetch("/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            planId: activePlan.id,
            scopeAccepted: true,
            token: tokenResp.id,
            paymentMethodId,
            paymentTypeId,
            installments: Number(installments) || 1,
            buyerName,
            buyerEmail,
            buyerPhone,
            buyerRut,
            qualifierSummary,
            checkoutSessionId: sessionIdRef.current,
            utmSource: currentUtms.utmSource,
            utmCampaign: currentUtms.utmCampaign,
          }),
        });

        const json = (await res.json()) as {
          ok?: boolean;
          pending?: boolean;
          orderId?: string;
          error?: string;
        };

        if (json.ok) {
          completedRef.current = true;
          onClose();
          router.push(`/ok?plan=${activePlan.id}&order=${encodeURIComponent(json.orderId ?? "")}`);
          return;
        }
        if (json.pending) {
          completedRef.current = true;
          onClose();
          router.push(`/pend?plan=${activePlan.id}&order=${encodeURIComponent(json.orderId ?? "")}`);
          return;
        }
        setFeedback({ kind: "err", text: json.error || "Pago rechazado. Reintenta con otra tarjeta." });
        return;
      }

      const currentUtms = captureAndGetUtms();
      const leadRes = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: activePlan.id,
          planInteres: activePlan.name,
          scopeAccepted: true,
          name: buyerName,
          nombre: buyerName,
          email: buyerEmail,
          phone: buyerPhone,
          telefono: buyerPhone,
          contacto: buyerPhone || buyerEmail,
          business,
          summary: qualifierSummary || activePlan.name,
          rubroONota: [business, qualifierSummary || activePlan.name].filter(Boolean).join(" · "),
          origenCanal: "web",
          utmSource: currentUtms.utmSource,
          utmCampaign: currentUtms.utmCampaign,
        }),
      });
      const leadJson = (await leadRes.json()) as { ok?: boolean; message?: string; error?: string };
      if (leadJson.ok) {
        completedRef.current = true;
        setFeedback({
          kind: "ok",
          text: leadJson.message || "Solicitud recibida. Te contactaremos en menos de 24 h hábiles.",
        });
      } else {
        setFeedback({ kind: "err", text: leadJson.error || "Revisa tus datos e intenta nuevamente." });
      }
    } catch {
      setFeedback({
        kind: "err",
        text: "Error de red al procesar la solicitud. Puedes continuar por WhatsApp directo.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const waQuery = (() => {
    if (!activePlan) return "/wa?src=prefiltro";
    const params = new URLSearchParams({
      src: "prefiltro",
      plan: activePlan.name,
      msg: `Hola Zentrelab, me interesa ${activePlan.name}.${qualifierSummary ? ` Filtro: ${qualifierSummary}` : ""}`,
    });
    if (buyerName.trim()) params.set("nombre", buyerName.trim());
    if (buyerPhone.trim() || buyerEmail.trim()) {
      params.set("contacto", buyerPhone.trim() || buyerEmail.trim());
    }
    const note = [business.trim(), qualifierSummary.trim()].filter(Boolean).join(" · ");
    if (note) params.set("nota", note);
    if (utms.utmSource) params.set("utm_source", utms.utmSource);
    if (utms.utmCampaign) params.set("utm_campaign", utms.utmCampaign);
    return `/wa?${params.toString()}`;
  })();

  const handleDrawerClose = () => {
    persistCheckoutDraft("Cerró el checkout sin completar el pago", true);
    onClose();
  };

  return (
    <NativeDrawer
      open={open && Boolean(activePlan)}
      onClose={handleDrawerClose}
      title={activePlan ? `Reserva · ${activePlan.name}` : "Reserva"}
      subtitle={
        activePlan
          ? `${activePlan.pricePrefix ?? ""}${formatClp(activePlan.founderPriceClp)} (IVA incl.) · ${activePlan.depositLabel}`
          : undefined
      }
      panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
      headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
      closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
    >
      {activePlan ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Acceso directo en 1 clic para cambiar entre los 3 packs */}
          <div data-checkout-plan-switcher>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/75">
              Elige o cambia tu plan en 1 clic
            </p>
            <div
              role="tablist"
              aria-label="Cambiar plan de reserva"
              className="grid grid-cols-3 gap-2"
            >
              {PLANS.map((plan) => {
                const isSelected = plan.id === activePlan.id;
                const shortName =
                  plan.id === "base"
                    ? "Pack Base"
                    : plan.id === "pro"
                    ? "Embudo Pro"
                    : "Gran Escala";
                const shortPrice =
                  plan.id === "base"
                    ? "$369.990"
                    : plan.id === "pro"
                    ? "$549.990"
                    : "Desde $1,49M";
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    data-checkout-switch={plan.id}
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedPlanId(plan.id);
                      setFeedback(null);
                    }}
                    className={`flex min-h-[60px] flex-col items-start justify-center border px-2 py-2 text-left transition-colors sm:px-3 ${
                      isSelected
                        ? "border-[#111315] border-t-[3px] border-t-[#D94E1F] bg-[#111315] text-[#F4F2ED]"
                        : "border-[#CFC9BC] bg-white text-[#111315] hover:border-[#111315]"
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-0.5 font-bricolage text-[12px] font-bold leading-tight whitespace-nowrap sm:text-[13.5px]">
                      <span>{shortName}</span>
                      {plan.id === "pro" ? (
                        <span
                          aria-hidden="true"
                          className={`text-[10px] sm:text-[11px] ${isSelected ? "text-[#FF8A5C]" : "text-[#D94E1F]"}`}
                        >
                          ★
                        </span>
                      ) : null}
                    </span>
                    <span
                      className={`mt-1 font-mono text-[10.5px] font-semibold tabular-nums whitespace-nowrap sm:text-[11.5px] ${
                        isSelected ? "text-[#FF8A5C]" : "text-[#111315]/75"
                      }`}
                    >
                      {shortPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {qualifierSummary &&
          !/^(Cierre 08 \/ Reserva|Cierre vista móvil|Acceso rápido móvil|Dock móvil)$/i.test(
            qualifierSummary.trim()
          ) ? (
            <div className="border border-[#CFC9BC] bg-white px-4 py-2.5 text-sm">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                Tu selección previa
              </span>
              <span className="mt-0.5 block font-semibold text-[#111315]">{qualifierSummary}</span>
            </div>
          ) : null}

          {/* Resumen de alto impacto */}
          <div className="border border-[#111315] border-l-[4px] border-l-[#D94E1F] bg-[#111315] p-4 text-[#F4F2ED] sm:p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8A5C]">
                  Plan {activePlan.code} · Cupo Fundador
                </span>
                <p className="mt-0.5 font-bricolage text-xl font-bold text-white sm:text-2xl">
                  {activePlan.name}
                </p>
              </div>
              <div className="text-left font-mono sm:text-right">
                <span className="block text-xs line-through text-white/45">
                  Original {formatClp(activePlan.listPriceClp, activePlan.listPlus)}
                </span>
                <span className="block text-xl font-bold tabular-nums text-white sm:text-2xl">
                  {activePlan.pricePrefix ?? ""}
                  {formatClp(activePlan.founderPriceClp)}
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-sm">
              <span className="font-semibold text-[#FF8A5C]">
                {activePlan.depositClp
                  ? `Pagas hoy (50%): ${formatClp(activePlan.depositClp)}`
                  : "Evaluación directa · Sin cobro previo"}
              </span>
              <span className="font-mono text-xs text-white/75">
                Entrega {activePlan.deliveryEstimate} · IVA incl.
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-snug text-white/75">
              {activePlan.subtitle}
              {activePlan.depositClp ? " El 50% restante se paga cuando apruebas la entrega." : ""}
            </p>
            <FounderCountdown variant="compact" dark className="mt-3" />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="chk-name"
                className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
              >
                Nombre completo
              </label>
              <input
                id="chk-name"
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                onBlur={() => persistCheckoutDraft("Dejó datos en checkout sin completar pago")}
                placeholder="Ej. Carolina Pérez"
                className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="chk-email"
                className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
              >
                Correo electrónico
              </label>
              <input
                id="chk-email"
                type="email"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                onBlur={() => persistCheckoutDraft("Dejó datos en checkout sin completar pago")}
                placeholder="nombre@empresa.cl"
                className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:outline-none"
              />
            </div>
            <div className={isDirectPayPlan ? "sm:col-span-2" : ""}>
              <label
                htmlFor="chk-phone"
                className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
              >
                WhatsApp / teléfono{" "}
                {isDirectPayPlan ? (
                  <span className="font-normal normal-case tracking-normal text-[#111315]/55">
                    (opcional · para coordinar o ayudarte si falla el pago)
                  </span>
                ) : null}
              </label>
              <input
                id="chk-phone"
                type="tel"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                onBlur={() => persistCheckoutDraft("Dejó datos en checkout sin completar pago")}
                placeholder="+56 9 1234 5678"
                className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:outline-none"
              />
            </div>
            {!isDirectPayPlan ? (
              <div>
                <label
                  htmlFor="chk-biz"
                  className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
                >
                  Marca o empresa
                </label>
                <input
                  id="chk-biz"
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  onBlur={() => persistCheckoutDraft("Dejó datos en checkout sin completar pago")}
                  placeholder="Nombre comercial"
                  className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:outline-none"
                />
              </div>
            ) : null}
          </div>

          {isDirectPayPlan ? (
            <div className="space-y-3.5 border border-[#111315]/25 bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111315]">
                  Pago seguro · Mercado Pago
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <svg width="34" height="22" viewBox="0 0 32 20" className="h-5 w-9 border border-[#DCD8CE] bg-white">
                    <text x="16" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1A1F71">
                      VISA
                    </text>
                  </svg>
                  <svg width="34" height="22" viewBox="0 0 32 20" className="h-5 w-9 border border-[#DCD8CE] bg-white">
                    <circle cx="13" cy="10" r="5" fill="#EB001B" fillOpacity="0.85" />
                    <circle cx="19" cy="10" r="5" fill="#F79E1B" fillOpacity="0.85" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85">
                  Número de tarjeta
                </label>
                <div id="mp-card-number" className="mp-secure-field" />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85">
                    Vencimiento
                  </label>
                  <div id="mp-expiration-date" className="mp-secure-field" />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85">
                    CVV
                  </label>
                  <div id="mp-security-code" className="mp-secure-field" />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="chk-rut"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
                  >
                    RUT titular
                  </label>
                  <input
                    id="chk-rut"
                    type="text"
                    required
                    value={buyerRut}
                    onChange={(e) => setBuyerRut(e.target.value)}
                    placeholder="12.345.678-9"
                    className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="chk-inst"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wider text-[#111315]/85"
                  >
                    Cuotas
                  </label>
                  <select
                    id="chk-inst"
                    value={installments}
                    onChange={(e) => setInstallments(e.target.value)}
                    className="h-12 w-full border border-[#CFC9BC] bg-white px-3.5 text-[15px] font-medium text-[#111315] focus:border-[#111315] focus:outline-none"
                  >
                    <option value="1">1 cuota sin interés</option>
                    <option value="3">3 cuotas</option>
                    <option value="6">6 cuotas</option>
                    <option value="12">12 cuotas</option>
                  </select>
                </div>
              </div>
            </div>
          ) : activePlan.id !== "masivo" && cfg && !cfg.mpConfigured ? (
            <p className="border border-[#D94E1F]/30 bg-[#D94E1F]/10 px-3.5 py-2.5 text-sm text-[#7D280C]">
              Reserva asistida: déjanos tus datos y coordinamos tu cupo directamente contigo.
            </p>
          ) : null}

          <ScopeCheckbox
            id="scope-checkout-drawer"
            checked={scopeAccepted}
            onChange={setScopeAccepted}
            surfaceClassName="bg-white border-[#CFC9BC] text-[#111315]"
          />

          <div className="space-y-2.5">
            <button
              type="submit"
              disabled={!scopeAccepted || submitting}
              className="inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-6 py-3.5 font-bricolage text-[15px] font-bold tracking-tight text-white shadow-[0_8px_22px_rgba(217,78,31,0.28)] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none motion-reduce:transform-none"
            >
              {submitting
                ? "Procesando..."
                : isDirectPayPlan && activePlan.depositClp
                ? `Pagar seña ${formatClp(activePlan.depositClp)} →`
                : activePlan.id === "masivo"
                ? "Solicitar evaluación Gran Escala →"
                : "Enviar reserva de Cupo Fundador →"}
            </button>

            <Link
              href={waQuery}
              prefetch={false}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111315] bg-transparent px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Prefiero coordinar por WhatsApp ↗</span>
            </Link>
          </div>

          {feedback ? (
            <p
              className={`border px-4 py-3 text-sm font-medium ${
                feedback.kind === "ok"
                  ? "border-[#1B4332]/30 bg-[#1B4332]/10 text-[#122620]"
                  : "border-[#D94E1F]/40 bg-[#D94E1F]/10 text-[#8B2B0D]"
              }`}
            >
              {feedback.text}
            </p>
          ) : null}
        </form>
      ) : null}
    </NativeDrawer>
  );
}
