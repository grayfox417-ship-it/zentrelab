"use client";

import { useEffect, useRef } from "react";

interface ScrollProgressProps {
  className?: string;
  wrapperClassName?: string;
}

export function ScrollProgress({
  className = "bg-[#D94E1F]",
  wrapperClassName = "z-50",
}: ScrollProgressProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      el.style.setProperty("--scroll-progress", progress.toFixed(4));
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 h-[3px] bg-transparent ${wrapperClassName}`}
    >
      <div
        ref={barRef}
        className={`scroll-progress-bar h-full w-full ${className}`}
      />
    </div>
  );
}
