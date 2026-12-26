"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function sendTrack(payload: Record<string, unknown>): void {
  try {
    const body = JSON.stringify(payload);
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
      return;
    }
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    sendTrack({ type: "pageview", route: pathname });

    const onClick = (e: MouseEvent) => {
      const width = window.innerWidth || 1;
      const height = Math.max(document.documentElement.scrollHeight, window.innerHeight, 1);
      const xPct = (e.clientX / width) * 100;
      const yPct = (e.pageY / height) * 100;
      sendTrack({
        type: "click",
        route: pathname,
        xPct,
        yPct,
        mobile: width < 640,
      });
    };

    window.addEventListener("click", onClick, { passive: true });
    return () => window.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
