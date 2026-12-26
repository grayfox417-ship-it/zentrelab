"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MEDIA_SLOTS, type MediaSlotId } from "@/config/media";

interface MediaSlotProps {
  id: MediaSlotId;
  className?: string;
}

export function MediaSlot({ id, className = "" }: MediaSlotProps) {
  const slot = MEDIA_SLOTS[id];
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasLoadedRef = useRef(false);

  const [shouldAttachSources, setShouldAttachSources] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (slot.type !== "video") return;
    const node = containerRef.current;
    if (!node) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldAttachSources(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "200px 0px" }
    );

    loadObserver.observe(node);
    return () => loadObserver.disconnect();
  }, [slot.type]);

  useEffect(() => {
    if (slot.type !== "video" || !shouldAttachSources || videoFailed) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      videoEl.load();
    }

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    playObserver.observe(videoEl);
    return () => playObserver.disconnect();
  }, [shouldAttachSources, slot.type, videoFailed]);

  if (slot.type === "image" && slot.src) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#EAE6DC] ${slot.aspectClass} ${className}`}
      >
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={slot.sizes}
          priority={Boolean(slot.priority)}
          className="object-cover"
          style={{ objectPosition: slot.objectPosition ?? "center" }}
        />
      </div>
    );
  }

  if (slot.type === "video" && (slot.videoWebm || slot.videoMp4) && !videoFailed) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#111315] ${slot.aspectClass} ${className}`}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={slot.poster}
          aria-label={slot.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: slot.objectPosition ?? "center" }}
        >
          {shouldAttachSources && slot.videoWebm ? (
            <source src={slot.videoWebm} type="video/webm" />
          ) : null}
          {shouldAttachSources && slot.videoMp4 ? (
            <source
              src={slot.videoMp4}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
          ) : null}
        </video>
      </div>
    );
  }

  if (slot.type === "video" && slot.poster && videoFailed) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#EAE6DC] ${slot.aspectClass} ${className}`}
      >
        <Image
          src={slot.poster}
          alt={slot.alt}
          fill
          sizes={slot.sizes}
          className="object-cover"
        />
      </div>
    );
  }

  if (slot.type === "embed" && slot.embedUrl) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#EAE6DC] ${slot.aspectClass} ${className}`}
      >
        <iframe
          src={slot.embedUrl}
          title={slot.alt}
          loading="lazy"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    );
  }

  /* Placeholder editorial P1 (cero Layout Shift, listo para activo real) */
  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={slot.alt}
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-[#111315]/20 bg-[#EAE6DC] p-4 sm:p-5 ${slot.aspectClass} ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(17,19,21,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.045) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#111315]/65">
        <span>{slot.label}</span>
        <span className="border border-[#111315]/20 bg-[#F4F2ED] px-1.5 py-0.5 text-[#D94E1F]">
          {slot.aspectClass.replace("aspect-[", "").replace("]", "")}
        </span>
      </div>

      <div className="my-auto py-3">
        <div className="mx-auto max-w-[260px] border border-[#111315]/15 bg-[#F4F2ED]/95 p-3 shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-[#DCD8CE] pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#111315]/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#111315]/25" />
            <span className="ml-auto font-mono text-[9px] text-[#111315]/50">
              {slot.id}
            </span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2.5 w-3/4 bg-[#111315]/85" />
            <div className="h-2 w-full bg-[#111315]/15" />
            <div className="h-2 w-5/6 bg-[#111315]/15" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="h-5 w-20 bg-[#D94E1F]" />
            <span className="font-mono text-[9px] uppercase text-[#111315]/55">
              Slot listo
            </span>
          </div>
        </div>
      </div>

      <p className="font-mono text-[10px] leading-snug text-[#111315]/60">
        {slot.spec.exportRec}
      </p>
    </div>
  );
}
