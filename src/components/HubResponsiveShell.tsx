"use client";

import { useEffect, useState } from "react";
import { HubV2Client } from "@/components/HubV2Client";
import { MobilePreviewClient } from "@/components/MobilePreviewClient";

export function HubResponsiveShell() {
  const [mode, setMode] = useState<"both" | "mobile" | "desktop">("both");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMode(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <>
      {mode !== "desktop" ? (
        <div
          key="v2m"
          data-view="v2m"
          className={mode === "both" ? "md:hidden" : undefined}
        >
          <MobilePreviewClient embeddedLive />
        </div>
      ) : null}
      {mode !== "mobile" ? (
        <div
          key="v2w"
          data-view="v2w"
          className={mode === "both" ? "hidden md:block" : undefined}
        >
          <HubV2Client />
        </div>
      ) : null}
    </>
  );
}
