"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SAVINGS_CAROUSEL_SLIDES } from "@/config/oferta";
import { MediaSlot } from "@/components/MediaSlot";

interface SavingsCarouselProps {
  className?: string;
}

export function SavingsCarousel({ className = "" }: SavingsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = SAVINGS_CAROUSEL_SLIDES.length;

  const updateIndexFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>("[data-slide-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.85;
    if (step <= 0) return;
    const idx = Math.round(track.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(total - 1, idx)));
  }, [total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateIndexFromScroll();
        });
      }
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [updateIndexFromScroll]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      const cards = track.querySelectorAll<HTMLElement>("[data-slide-card]");
      const target = cards[clamped];
      if (!target) return;
      track.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
      setActiveIndex(clamped);
    },
    [total]
  );

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div className={className} aria-label="Carrusel de diferencias Zentrelab">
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
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Tarjeta anterior"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#111315] bg-[#F4F2ED] font-mono text-sm font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED] disabled:cursor-not-allowed disabled:opacity-35"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex >= total - 1}
            aria-label="Tarjeta siguiente"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#111315] bg-[#F4F2ED] font-mono text-sm font-semibold text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED] disabled:cursor-not-allowed disabled:opacity-35"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SAVINGS_CAROUSEL_SLIDES.map((slide) => (
          <article
            key={slide.slotId}
            data-slide-card="true"
            data-gemini-slot={slide.slotId}
            data-gemini-role={slide.copyRole}
            className="flex w-[86%] shrink-0 snap-start flex-col border border-[#CFC9BC] bg-[#F4F2ED] sm:w-[48%] lg:w-[46%]"
          >
            <MediaSlot id={slide.slotId} className="border-x-0 border-t-0" />
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                {slide.code} · {slide.eyebrow}
              </p>
              <h4 className="mt-2 font-bricolage text-xl font-bold leading-snug sm:text-2xl">
                {slide.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#111315]/75">
                {slide.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-1" role="tablist" aria-label="Ir a tarjeta">
        {SAVINGS_CAROUSEL_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.slotId}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Ir a ${slide.code}: ${slide.eyebrow}`}
              onClick={() => scrollToSlide(idx)}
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
