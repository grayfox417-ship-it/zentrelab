"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { formatClp, getPlanById, type PlanId } from "@/config/oferta";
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

  const activePlan = planId ? getPlanById(planId) : null;
  const isDirectPayPlan = Boolean(
    activePlan && activePlan.id !== "masivo" && cfg?.mpConfigured && cfg?.founderOpen
  );

  useEffect(() => {
    if (!open) return;
    setScopeAccepted(false);
    setFeedback(null);
    setUtms(captureAndGetUtms());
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
            buyerRut,
            qualifierSummary,
          }),
        });

        const json = (await res.json()) as {
          ok?: boolean;
          pending?: boolean;
          orderId?: string;
          error?: string;
        };

        if (json.ok) {
          onClose();
          router.push(`/ok?plan=${activePlan.id}&order=${encodeURIComponent(json.orderId ?? "")}`);
          return;
        }
        if (json.pending) {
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

  return (
    <NativeDrawer
      open={open && Boolean(activePlan)}
      onClose={onClose}
      title={activePlan ? `Reserva · ${activePlan.name}` : "Reserva"}
      subtitle={
        activePlan
          ? `${formatClp(activePlan.founderPriceClp)} (IVA incl.) · ${activePlan.depositLabel}`
          : undefined
      }
      panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
      headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
      closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
    >
      {activePlan ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {qualifierSummary ? (
            <div className="border border-[#DCD8CE] bg-white/80 px-3.5 py-2.5 font-mono text-xs">
              <span className="block opacity-60">Resumen del calificador</span>
              <span className="mt-0.5 block font-semibold">{qualifierSummary}</span>
            </div>
          ) : null}

          <div className="border border-[#DCD8CE] bg-[#EAE6DC]/65 p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold">{activePlan.name}</span>
              <span className="font-mono text-lg font-bold">
                {formatClp(activePlan.founderPriceClp)}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#B43B14]">{activePlan.depositLabel}</p>
            <p className="mt-1.5 text-xs text-[#111315]/75">
              Plazo estimado: {activePlan.deliveryEstimate}. Todos los valores incluyen IVA.
            </p>
            <FounderCountdown variant="compact" className="mt-3" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="chk-name" className="mb-1 block font-mono text-[11px] uppercase">
                Nombre completo
              </label>
              <input
                id="chk-name"
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Ej. Carolina Pérez"
                className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="chk-email" className="mb-1 block font-mono text-[11px] uppercase">
                Correo electrónico
              </label>
              <input
                id="chk-email"
                type="email"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="nombre@empresa.cl"
                className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
              />
            </div>
          </div>

          {isDirectPayPlan ? (
            <div className="space-y-3 border border-[#111315]/20 bg-white/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                  Pago seguro Mercado Pago
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <svg width="32" height="20" viewBox="0 0 32 20" className="h-5 w-8 border border-[#DCD8CE] bg-white">
                    <text x="16" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1A1F71">
                      VISA
                    </text>
                  </svg>
                  <svg width="32" height="20" viewBox="0 0 32 20" className="h-5 w-8 border border-[#DCD8CE] bg-white">
                    <circle cx="13" cy="10" r="5" fill="#EB001B" fillOpacity="0.85" />
                    <circle cx="19" cy="10" r="5" fill="#F79E1B" fillOpacity="0.85" />
                  </svg>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase">
                  Número de tarjeta
                </label>
                <div id="mp-card-number" className="mp-secure-field" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase">Vencimiento</label>
                  <div id="mp-expiration-date" className="mp-secure-field" />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase">CVV</label>
                  <div id="mp-security-code" className="mp-secure-field" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="chk-rut" className="mb-1 block font-mono text-[11px] uppercase">
                    RUT titular
                  </label>
                  <input
                    id="chk-rut"
                    type="text"
                    required
                    value={buyerRut}
                    onChange={(e) => setBuyerRut(e.target.value)}
                    placeholder="12.345.678-9"
                    className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-inst" className="mb-1 block font-mono text-[11px] uppercase">
                    Cuotas
                  </label>
                  <select
                    id="chk-inst"
                    value={installments}
                    onChange={(e) => setInstallments(e.target.value)}
                    className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
                  >
                    <option value="1">1 cuota sin interés</option>
                    <option value="3">3 cuotas</option>
                    <option value="6">6 cuotas</option>
                    <option value="12">12 cuotas</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="chk-phone" className="mb-1 block font-mono text-[11px] uppercase">
                  WhatsApp / teléfono
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="+56 9 1234 5678"
                  className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="chk-biz" className="mb-1 block font-mono text-[11px] uppercase">
                  Marca o empresa
                </label>
                <input
                  id="chk-biz"
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Nombre comercial"
                  className="h-11 w-full border border-[#CFC9BC] bg-white px-3 text-sm focus:border-[#111315] focus:outline-none"
                />
              </div>
              {activePlan.id !== "masivo" && cfg && !cfg.mpConfigured ? (
                <p className="sm:col-span-2 border border-[#D94E1F]/30 bg-[#D94E1F]/10 px-3 py-2 text-xs text-[#7D280C]">
                  Reserva asistida: déjanos tus datos y coordinamos tu cupo directamente contigo.
                </p>
              ) : null}
            </div>
          )}

          <ScopeCheckbox
            id="scope-checkout-drawer"
            checked={scopeAccepted}
            onChange={setScopeAccepted}
            surfaceClassName="bg-white/75 border-[#CFC9BC] text-[#111315]"
          />

          <button
            type="submit"
            disabled={!scopeAccepted || submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#D94E1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {submitting
              ? "Procesando..."
              : isDirectPayPlan && activePlan.depositClp
              ? `Pagar seña ${formatClp(activePlan.depositClp)}`
              : activePlan.id === "masivo"
              ? "Solicitar evaluación Gran Escala"
              : "Enviar reserva de Cupo Fundador"}
          </button>

          <Link
            href={waQuery}
            prefetch={false}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Continuar por WhatsApp ↗</span>
          </Link>

          {feedback ? (
            <p
              className={`border px-3.5 py-2.5 text-xs font-medium ${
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
