"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "fade-up" | "clip";
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  variant = "fade-up",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = { "--stg-delay": `${delayMs}ms` } as CSSProperties;
  const baseClass = variant === "clip" ? "reveal-clip" : "reveal-gpu";

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={style}
      className={`${baseClass} ${className}`}
    >
      {children}
    </div>
  );
}
