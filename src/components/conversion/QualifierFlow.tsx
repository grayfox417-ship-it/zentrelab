"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { useEffect, useState } from "react";
import {
  QUALIFIER_STEPS,
  formatClp,
  getPlanById,
  type PlanId,
} from "@/config/oferta";
import { captureAndGetUtms } from "@/lib/utm";
import type { ProposalTheme } from "./ShopifySavingsCalc";

interface QualifierFlowProps {
  theme: ProposalTheme;
  onSelectPlan: (planId: PlanId, summary: string) => void;
}

const THEME_STYLES: Record<
  ProposalTheme,
  {
    wrapper: string;
    optionIdle: string;
    optionActive: string;
    cta: string;
    secondary: string;
    progressTrack: string;
    progressFill: string;
    accent: string;
    muted: string;
    resultBox: string;
  }
> = {
  mineral: {
    wrapper: "bg-[#F4F2ED] border border-[#111315] text-[#111315]",
    optionIdle: "bg-white/60 border-[#CFC9BC] hover:border-[#111315]",
    optionActive: "bg-[#111315] text-[#F4F2ED] border-[#111315]",
    cta: "bg-[#D94E1F] text-white hover:bg-[#BE4218]",
    secondary: "border border-[#111315] text-[#111315] hover:bg-black/5",
    progressTrack: "bg-[#DCD8CE]",
    progressFill: "bg-[#D94E1F]",
    accent: "text-[#D94E1F]",
    muted: "text-[#111315]/70",
    resultBox: "bg-[#EAE6DC] border border-[#D4CFC3]",
  },
  obsidiana: {
    wrapper: "bg-[#12161C] border border-[#2A3342] text-[#F5F7FA]",
    optionIdle: "bg-[#181E26] border-[#2A3342] hover:border-[#C6F432]/70",
    optionActive: "bg-[#C6F432] text-[#090B0E] border-[#C6F432]",
    cta: "bg-[#C6F432] text-[#090B0E] hover:bg-[#D4F85B]",
    secondary: "border border-[#334055] text-[#F5F7FA] hover:bg-white/5",
    progressTrack: "bg-[#242C38]",
    progressFill: "bg-[#C6F432]",
    accent: "text-[#C6F432]",
    muted: "text-[#F5F7FA]/70",
    resultBox: "bg-[#0D1015] border border-[#2A3342]",
  },
  boutique: {
    wrapper: "bg-[#FAF8F4] border border-[#D9D2C4] text-[#141D1A]",
    optionIdle: "bg-white/70 border-[#D9D2C4] hover:border-[#122620]",
    optionActive: "bg-[#122620] text-[#FAF8F4] border-[#122620]",
    cta: "bg-[#122620] text-[#FAF8F4] hover:bg-[#1B3A30]",
    secondary: "border border-[#122620] text-[#122620] hover:bg-black/5",
    progressTrack: "bg-[#E6E1D6]",
    progressFill: "bg-[#C58B3B]",
    accent: "text-[#1B4332]",
    muted: "text-[#141D1A]/70",
    resultBox: "bg-[#F3EFE6] border border-[#DDD5C5]",
  },
};

export function QualifierFlow({ theme, onSelectPlan }: QualifierFlowProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [animating, setAnimating] = useState(false);
  const [utms, setUtms] = useState({ utmSource: "", utmCampaign: "" });

  useEffect(() => {
    setUtms(captureAndGetUtms());
  }, []);

  const styles = THEME_STYLES[theme];
  const isComplete = stepIdx >= QUALIFIER_STEPS.length;
  const currentStep = QUALIFIER_STEPS[Math.min(stepIdx, QUALIFIER_STEPS.length - 1)];

  const recommendPlanId = (): PlanId => {
    if (answers.skus === "16-300") return "masivo";
    if (answers.skus === "6-15" || answers.negocio === "embudo" || answers.negocio === "b2b") {
      return "pro";
    }
    return "base";
  };

  const handlePick = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentStep.id]: value }));
    setAnimating(true);
    window.setTimeout(() => {
      setStepIdx((prev) => prev + 1);
      setAnimating(false);
    }, 150);
  };

  const reset = () => {
    setAnswers({});
    setStepIdx(0);
  };

  const progressPct = Math.round(
    (Math.min(stepIdx, QUALIFIER_STEPS.length) / QUALIFIER_STEPS.length) * 100
  );

  const recommended = getPlanById(recommendPlanId());
  const summaryText = `Catálogo: ${answers.skus ?? "-"} | Plazo: ${
    answers.urgencia ?? "-"
  } | Tipo: ${answers.negocio ?? "-"}`;
  const waPrefilterHref = (() => {
    const params = new URLSearchParams({
      src: "prefiltro",
      plan: recommended.name,
      nota: summaryText,
      msg: `Hola Zentrelab, completé el recomendador y me sugirió ${recommended.name}. ${summaryText}`,
    });
    if (utms.utmSource) params.set("utm_source", utms.utmSource);
    if (utms.utmCampaign) params.set("utm_campaign", utms.utmCampaign);
    return `/wa?${params.toString()}`;
  })();

  return (
    <div className={`rounded-2xl p-5 sm:p-7 ${styles.wrapper}`}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
          3 preguntas
        </span>
        <span className="font-mono text-xs font-semibold">
          {isComplete ? "LISTO" : `${currentStep.stepNumber} / 03`}
        </span>
      </div>

      <div className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${styles.progressTrack}`}>
        <div
          className={`h-full transition-all duration-300 ease-editorial ${styles.progressFill}`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div
        className={`step-transition mt-5 ${
          animating ? "translate-x-2 opacity-0" : "translate-x-0 opacity-100"
        }`}
      >
        {!isComplete ? (
          <div>
            <h3 className="font-bricolage text-2xl font-bold leading-snug sm:text-3xl">
              {currentStep.question}
            </h3>
            <p className={`mt-1.5 text-sm ${styles.muted}`}>{currentStep.helper}</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {currentStep.options.map((opt) => {
                const selected = answers[currentStep.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handlePick(opt.value)}
                    className={`min-h-[44px] rounded-xl border p-4 text-left transition-colors ${
                      selected ? styles.optionActive : styles.optionIdle
                    }`}
                  >
                    <span className="block text-sm font-semibold leading-snug">
                      {opt.label}
                    </span>
                    <span className="mt-1 block text-xs opacity-75">{opt.hint}</span>
                  </button>
                );
              })}
            </div>
            {stepIdx > 0 ? (
              <button
                type="button"
                onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                className={`mt-4 inline-flex min-h-[44px] items-center rounded-lg px-4 text-xs font-mono uppercase tracking-wider ${styles.secondary}`}
              >
                ← Volver
              </button>
            ) : null}
          </div>
        ) : (
          <div className={`rounded-xl p-5 ${styles.resultBox}`}>
            <p className={`font-mono text-xs uppercase tracking-wider ${styles.accent}`}>
              Recomendación según tus respuestas
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight">
              {recommended.name}
            </h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${styles.muted}`}>
              {recommended.subtitle} ({recommended.skuScope}).{" "}
              {answers.urgencia === "ahora"
                ? "Al buscar lanzamiento este mes, te conviene congelar valor Fundador."
                : "Puedes revisar el alcance cerrado antes de decidir tu fecha."}
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono">
              <span className="text-xl font-bold sm:text-2xl">
                {formatClp(recommended.founderPriceClp)}
              </span>
              <span className={`text-xs ${styles.muted}`}>{recommended.depositLabel}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectPlan(recommended.id, summaryText)}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${styles.cta}`}
              >
                {recommended.ctaLabel} →
              </button>
              <Link
                href={waPrefilterHref}
                prefetch={false}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${styles.secondary}`}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Enviar resumen por WhatsApp ↗</span>
              </Link>
              <button
                type="button"
                onClick={reset}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${styles.secondary}`}
              >
                Repetir filtro
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
