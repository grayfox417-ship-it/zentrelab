"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollUnfoldProps {
  children: ReactNode;
  className?: string;
}

export function ScrollUnfold({ children, className = "" }: ScrollUnfoldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const setUnfold = (value: number) => {
      const clamped = Math.min(1, Math.max(0, value));
      stage.style.setProperty("--unfold", clamped.toFixed(4));
      stage.dataset.unfold = clamped.toFixed(2);
    };

    const update = () => {
      rafId = 0;
      if (mq.matches) {
        setUnfold(1);
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.98;
      const endY = vh * 0.22;
      const raw = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(1, startY - endY)));
      const eased = 1 - Math.pow(1 - raw, 3);
      setUnfold(eased);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onMotionChange = () => {
      if (mq.matches) {
        setUnfold(1);
      } else {
        update();
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mq.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onMotionChange);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className}>
      <div ref={stageRef} className="scroll-unfold-stage">
        {children}
      </div>
    </div>
  );
}
