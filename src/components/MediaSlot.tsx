"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MEDIA_SLOTS, type MediaSlotConfig, type MediaSlotId } from "@/config/media";

interface MediaSlotProps {
  id: MediaSlotId;
  className?: string;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function setSafeVolume(el: HTMLVideoElement, value: number) {
  try {
    el.volume = Math.max(0, Math.min(1, value));
  } catch {
    // iOS Safari treats HTMLMediaElement.volume as read-only
  }
}

function AudioIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 shrink-0 fill-none stroke-current sm:h-4 sm:w-4"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5Z" />
        <path d="m22 9-6 6" />
        <path d="m16 9 6 6" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0 fill-none stroke-current text-[#F6B094] sm:h-4 sm:w-4"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.8 5.2a9 9 0 0 1 0 13.6" />
    </svg>
  );
}

interface FadeState {
  from: 0 | 1;
  to: 0 | 1;
  startedAt: number;
  durationMs: number;
}

function DualVideoReel({ slot, className = "" }: { slot: MediaSlotConfig; className?: string }) {
  const reel = slot.videoReel!;
  const crossfadeSec = slot.crossfadeSec ?? 1.1;
  const switchAtSec = slot.switchAtSec ?? 8.65;

  const containerRef = useRef<HTMLDivElement>(null);
  const v0Ref = useRef<HTMLVideoElement>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const videoRefs = [v0Ref, v1Ref] as const;

  const activeIdxRef = useRef<0 | 1>(0);
  const fadeRef = useRef<FadeState | null>(null);
  const isMutedRef = useRef(true);
  const isInViewRef = useRef(Boolean(slot.priority));
  const unmuteStartedAtRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const hasStartedFirstRef = useRef(false);
  const sourcesRef = useRef<[string | null, string | null]>([null, null]);

  const [shouldLoad, setShouldLoad] = useState(Boolean(slot.priority));
  const [src0, setSrc0] = useState<string | null>(null);
  const [src1, setSrc1] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState<0 | 1>(0);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failed, setFailed] = useState(false);

  const getVideo = useCallback(
    (idx: 0 | 1): HTMLVideoElement | null => videoRefs[idx].current,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    sourcesRef.current = [src0, src1];
  }, [src0, src1]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      setReducedMotion(e.matches);
      if (e.matches) {
        fadeRef.current = null;
        v0Ref.current?.pause();
        v1Ref.current?.pause();
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Defer RAM preload for below-the-fold reels so Hero LCP stays lightweight
  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  // Sequential RAM buffering: Clip 1 first for instant start, then Clip 2 in background
  useEffect(() => {
    if (!shouldLoad) return;
    const controller = new AbortController();
    const createdUrls: string[] = [];

    const loadToRamOrFallback = async (url: string): Promise<string> => {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (controller.signal.aborted) return url;
        const objUrl = URL.createObjectURL(blob);
        createdUrls.push(objUrl);
        return objUrl;
      } catch {
        return url;
      }
    };

    (async () => {
      const first = await loadToRamOrFallback(reel[0].src);
      if (controller.signal.aborted) return;
      setSrc0(first);

      if (reel[1]?.src) {
        const second = await loadToRamOrFallback(reel[1].src);
        if (controller.signal.aborted) return;
        setSrc1(second);
      }
    })();

    return () => {
      controller.abort();
      for (const u of createdUrls) {
        URL.revokeObjectURL(u);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldLoad, reel[0].src, reel[1]?.src]);

  // Start Clip 1 when source attaches + pause/resume with viewport visibility
  useEffect(() => {
    const node = containerRef.current;
    const v0 = v0Ref.current;
    if (!node || !v0) return;

    if (src0 && !hasStartedFirstRef.current) {
      hasStartedFirstRef.current = true;
      v0.style.opacity = "1";
      v0.style.zIndex = "1";
      if (isInViewRef.current && !reducedMotionRef.current) {
        v0.play().catch(() => {});
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewRef.current = entry.isIntersecting;
          const active = getVideo(activeIdxRef.current);
          if (entry.isIntersecting) {
            if (!reducedMotionRef.current && active) {
              active.play().catch(() => {});
            }
          } else {
            v0Ref.current?.pause();
            v1Ref.current?.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [src0, getVideo]);

  const startFade = useCallback(
    (to: 0 | 1, durationMs: number) => {
      const from = activeIdxRef.current;
      if (from === to || fadeRef.current) return;
      if (!sourcesRef.current[to]) return;
      const inEl = getVideo(to);
      if (!inEl) return;

      inEl.currentTime = 0;
      inEl.muted = isMutedRef.current;
      if (!isMutedRef.current) {
        setSafeVolume(inEl, 0);
      }
      inEl.style.opacity = "0";
      inEl.style.zIndex = "2";
      const outEl = getVideo(from);
      if (outEl) {
        outEl.style.zIndex = "1";
      }
      inEl.play().catch(() => {});

      fadeRef.current = {
        from,
        to,
        startedAt: performance.now(),
        durationMs,
      };
    },
    [getVideo]
  );

  // 60 fps GPU opacity + equal-power audio cross-fade loop (zero React re-renders)
  useEffect(() => {
    if (failed) return;
    let rafId = 0;

    const tick = () => {
      const now = performance.now();
      const unmuteStart = unmuteStartedAtRef.current;
      let unmuteGain = 1;
      if (unmuteStart !== null) {
        const elapsed = now - unmuteStart;
        unmuteGain = smoothstep(elapsed / 240);
        if (elapsed >= 240) {
          unmuteStartedAtRef.current = null;
        }
      }

      const fade = fadeRef.current;
      if (fade && isInViewRef.current) {
        const outEl = getVideo(fade.from);
        const inEl = getVideo(fade.to);
        const p = Math.min(1, (now - fade.startedAt) / fade.durationMs);
        const eased = smoothstep(p);

        if (outEl) {
          outEl.style.opacity = String(1 - eased);
        }
        if (inEl) {
          inEl.style.opacity = String(eased);
        }

        if (!isMutedRef.current) {
          const outBase = reel[fade.from]?.gain ?? 1;
          const inBase = reel[fade.to]?.gain ?? 1;
          if (outEl) {
            setSafeVolume(outEl, outBase * Math.cos(p * Math.PI * 0.5) * unmuteGain);
          }
          if (inEl) {
            setSafeVolume(inEl, inBase * Math.sin(p * Math.PI * 0.5) * unmuteGain);
          }
        }

        if (p >= 1) {
          if (outEl) {
            outEl.style.opacity = "0";
            outEl.style.zIndex = "0";
            outEl.pause();
            outEl.currentTime = 0;
          }
          if (inEl) {
            inEl.style.opacity = "1";
            inEl.style.zIndex = "1";
            if (!isMutedRef.current) {
              setSafeVolume(inEl, (reel[fade.to]?.gain ?? 1) * unmuteGain);
            }
          }
          activeIdxRef.current = fade.to;
          fadeRef.current = null;
          setActiveIdx(fade.to);
        }
      } else if (isInViewRef.current && !reducedMotionRef.current) {
        const curIdx = activeIdxRef.current;
        const nextIdx: 0 | 1 = curIdx === 0 ? 1 : 0;
        const curEl = getVideo(curIdx);

        if (curEl) {
          const canCrossfade = Boolean(sourcesRef.current[nextIdx]);
          if (canCrossfade && !curEl.paused && curEl.currentTime >= switchAtSec) {
            startFade(nextIdx, crossfadeSec * 1000);
          } else if (!isMutedRef.current && !curEl.paused) {
            const baseGain = reel[curIdx]?.gain ?? 1;
            let edgeGain = 1;
            if (!canCrossfade && Number.isFinite(curEl.duration) && curEl.duration > 1) {
              edgeGain = Math.min(
                smoothstep(curEl.currentTime / 0.18),
                smoothstep((curEl.duration - curEl.currentTime) / 0.22)
              );
            }
            setSafeVolume(curEl, baseGain * edgeGain * unmuteGain);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [failed, getVideo, reel, crossfadeSec, switchAtSec, startFade]);

  const handleToggleAudio = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const curIdx = activeIdxRef.current;
    const standbyIdx: 0 | 1 = curIdx === 0 ? 1 : 0;
    const activeEl = getVideo(curIdx);
    const standbyEl = getVideo(standbyIdx);

    if (!nextMuted) {
      unmuteStartedAtRef.current = performance.now();
      if (activeEl) {
        setSafeVolume(activeEl, 0);
        activeEl.muted = false;
        activeEl.play().catch(() => {});
      }
      // Unlock standby video within the same user gesture so cross-fades preserve audio on mobile
      if (standbyEl && sourcesRef.current[standbyIdx] && !fadeRef.current) {
        setSafeVolume(standbyEl, 0);
        standbyEl.muted = false;
        const p = standbyEl.play();
        if (p) {
          p.then(() => {
            if (!fadeRef.current && activeIdxRef.current !== standbyIdx) {
              standbyEl.pause();
              standbyEl.currentTime = 0;
            }
          }).catch(() => {});
        }
      }
    } else {
      unmuteStartedAtRef.current = null;
      if (activeEl) activeEl.muted = true;
      if (standbyEl) standbyEl.muted = true;
    }
  }, [getVideo]);

  const handleSwitchScene = useCallback(() => {
    const nextIdx: 0 | 1 = activeIdxRef.current === 0 ? 1 : 0;
    if (!sourcesRef.current[nextIdx]) return;
    if (reducedMotionRef.current) {
      const fromEl = getVideo(activeIdxRef.current);
      const toEl = getVideo(nextIdx);
      if (fromEl) {
        fromEl.style.opacity = "0";
        fromEl.style.zIndex = "0";
        fromEl.pause();
      }
      if (toEl) {
        toEl.style.opacity = "1";
        toEl.style.zIndex = "1";
        toEl.currentTime = 0;
      }
      activeIdxRef.current = nextIdx;
      setActiveIdx(nextIdx);
      return;
    }
    startFade(nextIdx, 800);
  }, [getVideo, startFade]);

  if (failed && slot.poster) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#EAE6DC] ${slot.aspectClass} ${className}`}
      >
        <Image src={slot.poster} alt={slot.alt} fill sizes={slot.sizes} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#111315] ${slot.aspectClass} ${className}`}
    >
      <video
        ref={v0Ref}
        src={src0 ?? undefined}
        autoPlay={!reducedMotion}
        loop
        muted={isMuted}
        playsInline
        disablePictureInPicture
        preload="auto"
        poster={slot.poster}
        aria-label={reel[0].label}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: 1, zIndex: 1, willChange: "opacity" }}
      />
      {reel[1] ? (
        <video
          ref={v1Ref}
          src={src1 ?? undefined}
          loop
          muted={isMuted}
          playsInline
          disablePictureInPicture
          preload="auto"
          aria-label={reel[1].label}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0, zIndex: 0, willChange: "opacity" }}
        />
      ) : null}

      <button
        type="button"
        onClick={handleSwitchScene}
        disabled={!src1}
        aria-label="Cambiar plano del video"
        className="absolute bottom-3 left-3 z-10 inline-flex min-h-[44px] items-center gap-1.5 border border-white/25 bg-[#111315]/85 px-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D94E1F] hover:bg-[#111315] disabled:opacity-70 sm:gap-2 sm:px-3 sm:text-[11px]"
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${activeIdx === 0 ? "bg-[#D94E1F]" : "bg-[#F6B094]"}`}
        />
        <span className="whitespace-nowrap">{reel[activeIdx]?.label}</span>
      </button>

      {slot.allowAudio ? (
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-pressed={!isMuted}
          aria-label={isMuted ? "Activar sonido del video" : "Silenciar sonido del video"}
          className="absolute bottom-3 right-3 z-10 inline-flex min-h-[44px] items-center gap-1.5 border border-white/25 bg-[#111315]/85 px-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D94E1F] hover:bg-[#111315] sm:gap-2 sm:px-3 sm:text-[11px]"
        >
          <AudioIcon muted={isMuted} />
          <span className="whitespace-nowrap">
            {isMuted ? "Activar sonido" : "Sonido activo"}
          </span>
          {!isMuted ? (
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
          ) : null}
        </button>
      ) : null}
    </div>
  );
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
    Boolean(slot.type === "video" && !slot.videoReel && (slot.priority || slot.seamlessLoop))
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
    if (slot.type !== "video" || slot.videoReel) return;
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
  }, [slot.type, slot.videoReel]);

  useEffect(() => {
    if (slot.type !== "video" || slot.videoReel || shouldAttachSources) return;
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
  }, [slot.type, slot.videoReel, shouldAttachSources]);

  useEffect(() => {
    if (
      slot.type !== "video" ||
      slot.videoReel ||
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
  }, [slot.type, slot.videoReel, slot.seamlessLoop, slot.videoMp4, shouldAttachSources, blobUrl, blobFailed]);

  const useBlobSrc = Boolean(slot.seamlessLoop && slot.videoMp4 && blobUrl && !blobFailed);
  const useFallbackDirectMp4 = Boolean(slot.seamlessLoop && slot.videoMp4 && blobFailed);
  const isSourceReady =
    slot.type === "video" &&
    !slot.videoReel &&
    shouldAttachSources &&
    (slot.seamlessLoop ? useBlobSrc || useFallbackDirectMp4 : true);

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

  useEffect(() => {
    if (slot.videoReel || !slot.allowAudio || isMuted || videoFailed) return;
    let rafId = 0;

    const tick = () => {
      const videoEl = videoRef.current;
      if (videoEl && !isMutedRef.current && !videoEl.paused && isInViewRef.current) {
        const dur = videoEl.duration;
        const cur = videoEl.currentTime;
        let edgeGain = 1;
        if (Number.isFinite(dur) && dur > 1) {
          edgeGain = Math.min(smoothstep(cur / 0.18), smoothstep((dur - cur) / 0.22));
        }
        let unmuteGain = 1;
        if (unmuteStartedAtRef.current !== null) {
          const elapsed = performance.now() - unmuteStartedAtRef.current;
          unmuteGain = smoothstep(elapsed / 220);
          if (elapsed >= 220) {
            unmuteStartedAtRef.current = null;
          }
        }
        setSafeVolume(videoEl, Math.min(edgeGain, unmuteGain));
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [slot.videoReel, slot.allowAudio, isMuted, videoFailed]);

  const handleToggleAudio = useCallback(() => {
    const videoEl = videoRef.current;
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!videoEl) return;

    if (!nextMuted) {
      unmuteStartedAtRef.current = performance.now();
      setSafeVolume(videoEl, 0);
      videoEl.muted = false;
      videoEl.play().catch(() => {});
    } else {
      unmuteStartedAtRef.current = null;
      videoEl.muted = true;
    }
  }, []);

  if (slot.type === "video" && slot.videoReel && slot.videoReel.length >= 2) {
    return <DualVideoReel slot={slot} className={className} />;
  }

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
            <AudioIcon muted={isMuted} />
            <span className="whitespace-nowrap">
              {isMuted ? "Activar sonido" : "Sonido activo"}
            </span>
            {!isMuted ? (
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#D94E1F]" />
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
              vista previa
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
