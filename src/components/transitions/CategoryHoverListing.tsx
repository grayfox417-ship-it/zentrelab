"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { formatClp, type PlanDefinition, type PlanId } from "@/config/oferta";

interface CategoryHoverListingProps {
  plans: PlanDefinition[];
  previewMap: Record<PlanId, string>;
  onSelectPlan: (planId: PlanId) => void;
  planUrgencySlot?: ReactNode;
  className?: string;
}

export function CategoryHoverListing({
  plans,
  previewMap,
  onSelectPlan,
  planUrgencySlot,
  className = "",
}: CategoryHoverListingProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const rafRef = useRef(0);
  const zRef = useRef(12);

  const [activeId, setActiveId] = useState<PlanId | null>(null);
  const [openId, setOpenId] = useState<PlanId | null>(null);
  const [pointerY, setPointerY] = useState(0);
  const [zMap, setZMap] = useState<Partial<Record<PlanId, number>>>({});

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest("[data-plan-item]") && !target?.closest("dialog")) {
        setOpenId(null);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => {
      document.removeEventListener("click", onDocClick);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLUListElement>) => {
    if (!activeId) return;
    const clientY = e.clientY;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = listRef.current?.getBoundingClientRect();
      if (rect) setPointerY(clientY - rect.top);
      rafRef.current = 0;
    });
  };

  return (
    <ul
      ref={listRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setActiveId(null)}
      className={`relative flex flex-col border-y border-[#DCD8CE] ${className}`}
    >
      {plans.map((plan) => {
        const isActive = activeId === plan.id;
        const isOpen = openId === plan.id;
        const highlighted = isActive || isOpen;
        const previewSrc = previewMap[plan.id];

        return (
          <li
            key={plan.id}
            data-plan-item
            data-plan-id={plan.id}
            onMouseEnter={() => {
              setActiveId(plan.id);
              const nextZ = ++zRef.current;
              setZMap((prev) => ({ ...prev, [plan.id]: nextZ }));
            }}
            onMouseLeave={() => setActiveId(null)}
            className="relative border-b border-[#DCD8CE] last:border-b-0"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : plan.id)}
              className={`group relative isolate grid w-full cursor-pointer grid-cols-[36px_1fr] items-center gap-x-3 gap-y-1.5 px-2.5 py-4 text-left transition-colors duration-200 focus-visible:outline-none lg:grid-cols-[56px_1fr_auto] lg:px-6 lg:py-6 ${
                highlighted ? "text-[#F4F2ED]" : "text-[#111315]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 -z-10 bg-[#111315] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.5,0,0,1)] motion-reduce:transition-none ${
                  highlighted ? "scale-y-100 opacity-100" : "scale-y-[0.94] opacity-0"
                }`}
              />

              <span className="font-mono text-xs opacity-60">{plan.code}</span>

              <span
                data-plan-label-wrap
                className="flex w-fit flex-wrap items-baseline gap-x-3 gap-y-1"
              >
                <span className="font-bricolage text-[clamp(1.75rem,4.6vw,4.1rem)] font-bold uppercase leading-[0.96] tracking-[-0.035em] lg:text-[clamp(1.75rem,4.1vw,3.65rem)]">
                  {plan.name}
                </span>
                {plan.badge ? (
                  <span
                    className={`inline-block -translate-y-[0.28em] rounded-full px-2.5 py-[3px] font-mono text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                      plan.featured
                        ? "bg-[#D94E1F] text-[#F4F2ED]"
                        : highlighted
                        ? "border border-white/35 bg-white/10 text-[#F4F2ED]"
                        : "border border-[#111315] bg-[#EAE6DC] text-[#111315]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={`-translate-y-[0.3em] font-mono text-[clamp(13px,1.4vw,20px)] font-semibold text-[#D94E1F] transition-opacity duration-200 ${
                    highlighted ? "opacity-100" : "opacity-85 lg:opacity-0"
                  }`}
                >
                  {isOpen ? "(−)" : "(+)"}
                </span>
              </span>

              <span
                data-plan-price-col
                className="col-start-2 text-left font-mono lg:col-start-auto lg:text-right"
              >
                <span className="block whitespace-nowrap text-[11.5px] line-through opacity-55">
                  Original {formatClp(plan.listPriceClp, plan.listPlus)}
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[clamp(15px,1.45vw,20px)] font-semibold">
                  {plan.pricePrefix ?? ""}
                  {formatClp(plan.founderPriceClp)}
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-[#D94E1F]">
                  Cupo Fundador · IVA incl.
                </span>
              </span>
            </button>

            <div
              aria-hidden="true"
              data-plan-preview
              style={{
                top: `${pointerY}px`,
                zIndex: zMap[plan.id] ?? 12,
                clipPath: isActive && !isOpen ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
              }}
              className={`pointer-events-none absolute right-[clamp(195px,16.5vw,235px)] hidden aspect-[16/10] w-[clamp(150px,12.5vw,180px)] -translate-y-1/2 overflow-hidden rounded-lg border border-[#F4F2ED]/25 bg-[#111315] shadow-[0_20px_44px_rgba(17,19,21,0.28)] transition-[clip-path,opacity] duration-300 ease-[cubic-bezier(0.5,0,0,1)] lg:block motion-reduce:transition-none ${
                isActive && !isOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={previewSrc}
                alt=""
                loading="lazy"
                className={`block h-full w-full object-cover transition-transform duration-[350ms] ease-[cubic-bezier(0.5,0,0,1)] ${
                  isActive && !isOpen ? "scale-100" : "scale-[1.06]"
                }`}
              />
            </div>

            <div
              className={`grid bg-[#111315] text-[#F4F2ED] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.5,0,0,1)] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid grid-cols-1 items-center gap-6 border-t border-[#F4F2ED]/15 px-4 pb-7 pt-5 lg:grid-cols-[260px_1fr_auto] lg:px-7">
                  <img
                    src={previewSrc}
                    alt={`${plan.name} Zentrelab`}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-lg object-cover"
                  />
                  <div>
                    <p className="mb-2.5 text-[15px] leading-relaxed text-[#F4F2ED]/90">
                      <strong className="font-semibold text-white">{plan.subtitle}</strong>
                    </p>
                    <ul className="grid gap-1.5 text-[13.5px] text-[#F4F2ED]/80">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-bold text-[#D94E1F]">
                            →
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-center">
                    {planUrgencySlot}
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className="inline-flex min-h-[46px] w-full items-center justify-center whitespace-nowrap rounded-full bg-[#D94E1F] px-[22px] text-[13.5px] font-semibold text-[#F4F2ED] transition-colors hover:bg-[#B83E16] lg:w-auto"
                    >
                      {plan.ctaLabel} →
                    </button>
                    <p className="mt-2.5 font-mono text-[11px] text-[#F4F2ED]/60">
                      {plan.depositLabel} · Entrega {plan.deliveryEstimate}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
