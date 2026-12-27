"use client";

import { useCallback, useRef, useState } from "react";
import { SAVINGS_CAROUSEL_SLIDES } from "@/config/oferta";
import { MediaSlot } from "@/components/MediaSlot";

interface SavingsCarouselProps {
  className?: string;
}

export function SavingsCarousel({ className = "" }: SavingsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const total = SAVINGS_CAROUSEL_SLIDES.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const deltaX = endX - startX;
    if (deltaX <= -40) {
      goNext();
    } else if (deltaX >= 40) {
      goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      className={className}
      aria-label="Carrusel de diferencias Zentrelab"
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
            Por qué conviene más
          </span>
          <h3 className="mt-1 font-bricolage text-2xl font-bold tracking-tight sm:text-3xl">
            Cuatro diferencias desde el primer mes.
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            data-carousel-counter="true"
            className="mr-1 font-mono text-xs font-semibold text-[#111315]/75"
          >
            {counterLabel}
          </span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Tarjeta anterior"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#111315] bg-[#F4F2ED] font-mono text-sm font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Tarjeta siguiente"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#111315] bg-[#F4F2ED] font-mono text-sm font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
          >
            →
          </button>
        </div>
      </div>

      {/* Vitrina 1 a 1 GPU (translate3d determinístico, bucle infinito, swipe táctil) */}
      <div
        data-carousel-viewport="true"
        className="mt-5 overflow-hidden border border-[#CFC9BC] bg-[#F4F2ED]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-editorial motion-reduce:transition-none"
          style={{
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
            willChange: "transform",
          }}
        >
          {SAVINGS_CAROUSEL_SLIDES.map((slide, idx) => (
            <article
              key={slide.slotId}
              data-slide-card="true"
              data-gemini-slot={slide.slotId}
              data-gemini-role={slide.copyRole}
              aria-hidden={idx !== activeIndex}
              className="grid w-full shrink-0 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <MediaSlot
                  id={slide.slotId}
                  className="border-0 border-b border-[#DCD8CE] lg:border-b-0 lg:border-r"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  {slide.code} · {slide.eyebrow}
                </p>
                <h4 className="mt-2 font-bricolage text-2xl font-bold leading-tight sm:text-3xl">
                  {slide.title}
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#111315]/75">
                  {slide.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {SAVINGS_CAROUSEL_SLIDES.map((pill, pIdx) => {
                    const current = pIdx === activeIndex;
                    return (
                      <button
                        key={pill.slotId}
                        type="button"
                        tabIndex={idx === activeIndex ? 0 : -1}
                        onClick={() => goTo(pIdx)}
                        className={`inline-flex min-h-[36px] items-center border px-2.5 font-mono text-[11px] font-semibold transition-colors ${
                          current
                            ? "border-[#D94E1F] bg-[#D94E1F] text-white"
                            : "border-[#CFC9BC] bg-white/70 text-[#111315]/65 hover:border-[#111315] hover:text-[#111315]"
                        }`}
                      >
                        {pill.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Indicadores táctiles inferiores */}
      <div
        className="mt-2 flex items-center justify-center gap-1"
        role="tablist"
        aria-label="Ir a tarjeta"
      >
        {SAVINGS_CAROUSEL_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.slotId}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Ir a ${slide.code}: ${slide.eyebrow}`}
              onClick={() => goTo(idx)}
              className="inline-flex min-h-[44px] items-center px-1.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active ? "w-7 bg-[#D94E1F]" : "w-2 bg-[#111315]/25 hover:bg-[#111315]/45"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
