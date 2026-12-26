"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MEDIA_SLOTS, type MediaSlotId } from "@/config/media";

interface MediaSlotProps {
  id: MediaSlotId;
  className?: string;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function MediaSlot({ id, className = "" }: MediaSlotProps) {
  const slot = MEDIA_SLOTS[id];
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasLoadedRef = useRef(false);
  const isMutedRef = useRef(true);
  const isInViewRef = useRef(true);
  const unmuteStartedAtRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const [shouldAttachSources, setShouldAttachSources] = useState(
    Boolean(slot.type === "video" && (slot.priority || slot.seamlessLoop))
  );
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [blobFailed, setBlobFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (slot.type !== "video") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      setReducedMotion(e.matches);
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [slot.type]);

  // Lazy-attach sources for non-priority videos
  useEffect(() => {
    if (slot.type !== "video" || shouldAttachSources) return;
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
  }, [slot.type, shouldAttachSources]);

  // Optional RAM buffering via Blob URL for zero-stutter looping
  useEffect(() => {
    if (
      slot.type !== "video" ||
      !slot.seamlessLoop ||
      !slot.videoMp4 ||
      !shouldAttachSources ||
      blobUrl ||
      blobFailed
    ) {
      return;
    }

    const controller = new AbortController();
    let createdUrl: string | null = null;

    fetch(slot.videoMp4, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (controller.signal.aborted) return;
        createdUrl = URL.createObjectURL(blob);
        setBlobUrl(createdUrl);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setBlobFailed(true);
        }
      });

    return () => {
      controller.abort();
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [slot.type, slot.seamlessLoop, slot.videoMp4, shouldAttachSources, blobUrl, blobFailed]);

  const useBlobSrc = Boolean(slot.seamlessLoop && slot.videoMp4 && blobUrl && !blobFailed);
  const useFallbackDirectMp4 = Boolean(slot.seamlessLoop && slot.videoMp4 && blobFailed);
  const isSourceReady =
    slot.type === "video" &&
    shouldAttachSources &&
    (slot.seamlessLoop ? useBlobSrc || useFallbackDirectMp4 : true);

  // Playback + viewport visibility pause/resume
  useEffect(() => {
    if (!isSourceReady || videoFailed) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (!slot.seamlessLoop && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      videoEl.load();
    } else if (slot.seamlessLoop && isSourceReady && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      if (!reducedMotionRef.current) {
        videoEl.play().catch(() => {});
      }
    }

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!reducedMotionRef.current) {
              videoEl.play().catch(() => {});
            }
          } else {
            videoEl.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    playObserver.observe(videoEl);
    return () => playObserver.disconnect();
  }, [isSourceReady, slot.seamlessLoop, videoFailed]);

  // Smooth volume envelope across loop boundaries (avoids AAC seam clicks)
  useEffect(() => {
    if (!slot.allowAudio || isMuted || videoFailed) return;
    let rafId = 0;

    const tick = () => {
      const videoEl = videoRef.current;
      if (videoEl && !isMutedRef.current && !videoEl.paused && isInViewRef.current) {
        const dur = videoEl.duration;
        const cur = videoEl.currentTime;
        let edgeGain = 1;
        if (Number.isFinite(dur) && dur > 1) {
          const fadeIn = smoothstep(cur / 0.18);
          const fadeOut = smoothstep((dur - cur) / 0.22);
          edgeGain = Math.min(fadeIn, fadeOut);
        }
        let unmuteGain = 1;
        if (unmuteStartedAtRef.current !== null) {
          const elapsed = performance.now() - unmuteStartedAtRef.current;
          unmuteGain = smoothstep(elapsed / 220);
          if (elapsed >= 220) {
            unmuteStartedAtRef.current = null;
          }
        }
        try {
          videoEl.volume = Math.max(0, Math.min(1, Math.min(edgeGain, unmuteGain)));
        } catch {
          // iOS Safari treats HTMLMediaElement.volume as read-only
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [slot.allowAudio, isMuted, videoFailed]);

  const handleToggleAudio = useCallback(() => {
    const videoEl = videoRef.current;
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!videoEl) return;

    if (!nextMuted) {
      unmuteStartedAtRef.current = performance.now();
      try {
        videoEl.volume = 0;
      } catch {
        // Ignore read-only volume environments
      }
      videoEl.muted = false;
      videoEl.play().catch(() => {});
    } else {
      unmuteStartedAtRef.current = null;
      videoEl.muted = true;
    }
  }, []);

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
    const directSrc = useBlobSrc
      ? blobUrl ?? undefined
      : useFallbackDirectMp4
      ? slot.videoMp4
      : undefined;

    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#111315] ${slot.aspectClass} ${className}`}
      >
        <video
          ref={videoRef}
          src={slot.seamlessLoop ? directSrc : undefined}
          autoPlay={!reducedMotion}
          loop
          muted={isMuted}
          playsInline
          disablePictureInPicture
          preload={slot.priority || slot.seamlessLoop ? "auto" : "none"}
          poster={slot.poster}
          aria-label={slot.alt}
          onError={slot.seamlessLoop ? () => setVideoFailed(true) : undefined}
          className="h-full w-full object-cover"
          style={{ objectPosition: slot.objectPosition ?? "center" }}
        >
          {!slot.seamlessLoop && shouldAttachSources && slot.videoWebm ? (
            <source src={slot.videoWebm} type="video/webm" />
          ) : null}
          {!slot.seamlessLoop && shouldAttachSources && slot.videoMp4 ? (
            <source
              src={slot.videoMp4}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
          ) : null}
        </video>

        {slot.allowAudio ? (
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-pressed={!isMuted}
            aria-label={isMuted ? "Activar sonido del video" : "Silenciar sonido del video"}
            className="absolute bottom-3 right-3 inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-[#111315]/85 px-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D94E1F] hover:bg-[#111315]"
          >
            {isMuted ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 fill-none stroke-current"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="m22 9-6 6" />
                <path d="m16 9 6 6" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 shrink-0 fill-none stroke-current text-[#F6B094]"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.8 5.2a9 9 0 0 1 0 13.6" />
              </svg>
            )}
            <span className="whitespace-nowrap">
              {isMuted ? "Activar sonido" : "Sonido activo"}
            </span>
            {!isMuted ? (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D94E1F]"
              />
            ) : null}
          </button>
        ) : null}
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
