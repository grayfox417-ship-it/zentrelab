"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MEDIA_SLOTS, type MediaSlotConfig, type MediaSlotId } from "@/config/media";

export interface ReelFrameInfo {
  step: 0 | 1 | 2 | 3;
  stepProgress: number;
  loopProgress: number;
}

export interface ReelSeekRequest {
  step: 0 | 1 | 2 | 3;
  seq: number;
}

interface MediaSlotProps {
  id: MediaSlotId;
  className?: string;
  preferSoundOn?: boolean;
  onReelStepChange?: (step: 0 | 1 | 2 | 3) => void;
  onReelFrame?: (info: ReelFrameInfo) => void;
  seekStepRequest?: ReelSeekRequest | null;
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

function DualVideoReel({
  slot,
  className = "",
  preferSoundOn = false,
  onReelStepChange,
  onReelFrame,
  seekStepRequest,
}: {
  slot: MediaSlotConfig;
  className?: string;
  preferSoundOn?: boolean;
  onReelStepChange?: (step: 0 | 1 | 2 | 3) => void;
  onReelFrame?: (info: ReelFrameInfo) => void;
  seekStepRequest?: ReelSeekRequest | null;
}) {
  const reel = slot.videoReel!;
  const crossfadeSec = slot.crossfadeSec ?? 1.1;
  const switchAtSec = slot.switchAtSec ?? 8.65;
  const leadOffset = crossfadeSec * 0.5;
  const stepDuration = switchAtSec * 0.5;
  const firstPassStepDur = (switchAtSec + leadOffset) * 0.5;

  const containerRef = useRef<HTMLDivElement>(null);
  const v0Ref = useRef<HTMLVideoElement>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const audioBtnRef = useRef<HTMLButtonElement>(null);
  const videoRefs = [v0Ref, v1Ref] as const;

  const activeIdxRef = useRef<0 | 1>(0);
  const fadeRef = useRef<FadeState | null>(null);
  const isMutedRef = useRef(true);
  const userMutedRef = useRef(false);
  const audioUnlockedRef = useRef(false);
  const isInViewRef = useRef(Boolean(slot.priority));
  const unmuteStartedAtRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const hasStartedFirstRef = useRef(false);
  const hasCrossfadedOnceRef = useRef(false);
  const sourcesRef = useRef<[string | null, string | null]>([null, null]);
  const onReelStepChangeRef = useRef(onReelStepChange);
  const onReelFrameRef = useRef(onReelFrame);
  const lastStepRef = useRef<0 | 1 | 2 | 3>(0);
  const lastSeekSeqRef = useRef<number>(-1);

  useEffect(() => {
    onReelStepChangeRef.current = onReelStepChange;
  }, [onReelStepChange]);

  useEffect(() => {
    onReelFrameRef.current = onReelFrame;
  }, [onReelFrame]);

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
      { rootMargin: preferSoundOn ? "900px 0px" : "350px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad, preferSoundOn]);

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

  const primeStandbyUnmuted = useCallback(
    (standbyIdx: 0 | 1) => {
      const standbyEl = getVideo(standbyIdx);
      if (!standbyEl || !sourcesRef.current[standbyIdx] || fadeRef.current || userMutedRef.current) {
        return;
      }
      setSafeVolume(standbyEl, 0.01);
      standbyEl.muted = false;
      const p = standbyEl.play();
      if (p) {
        p.then(() => {
          if (!fadeRef.current && activeIdxRef.current !== standbyIdx) {
            standbyEl.pause();
            standbyEl.currentTime = 0;
          }
          if (userMutedRef.current) {
            standbyEl.muted = true;
          }
        }).catch(() => {});
      }
    },
    [getVideo]
  );

  const attemptPlayActive = useCallback(
    (wantSound: boolean) => {
      const curIdx = activeIdxRef.current;
      const activeEl = getVideo(curIdx);
      if (!activeEl || reducedMotionRef.current || !sourcesRef.current[curIdx]) return;

      if (wantSound && !userMutedRef.current) {
        activeEl.muted = false;
        setSafeVolume(activeEl, 0.02);
        unmuteStartedAtRef.current = performance.now();
        const p = activeEl.play();
        if (p) {
          p.then(() => {
            if (userMutedRef.current) {
              activeEl.muted = true;
              isMutedRef.current = true;
              setIsMuted(true);
              unmuteStartedAtRef.current = null;
              return;
            }
            if (isInViewRef.current && activeEl.paused) {
              activeEl.muted = true;
              isMutedRef.current = true;
              setIsMuted(true);
              audioUnlockedRef.current = false;
              unmuteStartedAtRef.current = null;
              activeEl.play().catch(() => {});
              return;
            }
            if (!isInViewRef.current) {
              activeEl.pause();
            }
            audioUnlockedRef.current = true;
            isMutedRef.current = false;
            setIsMuted(false);
            primeStandbyUnmuted(curIdx === 0 ? 1 : 0);
          }).catch(() => {
            audioUnlockedRef.current = false;
            activeEl.muted = true;
            isMutedRef.current = true;
            setIsMuted(true);
            unmuteStartedAtRef.current = null;
            if (isInViewRef.current && !reducedMotionRef.current) {
              activeEl.play().catch(() => {});
            }
          });
        }
      } else {
        activeEl.muted = true;
        isMutedRef.current = true;
        setIsMuted(true);
        activeEl.play().catch(() => {});
      }
    },
    [getVideo, primeStandbyUnmuted]
  );

  // Start Clip 1 when source attaches + pause/resume with viewport visibility
  useEffect(() => {
    const node = containerRef.current;
    const v0 = v0Ref.current;
    if (!node || !v0) return;

    if (src0 && !hasStartedFirstRef.current) {
      hasStartedFirstRef.current = true;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      isInViewRef.current = rect.top < vh * 0.88 && rect.bottom > vh * 0.12;
      v0.style.opacity = "1";
      v0.style.zIndex = "1";
      if (isInViewRef.current && !reducedMotionRef.current) {
        attemptPlayActive(preferSoundOn && !userMutedRef.current);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!reducedMotionRef.current) {
              attemptPlayActive((preferSoundOn && !userMutedRef.current) || !isMutedRef.current);
            }
          } else {
            v0Ref.current?.pause();
            v1Ref.current?.pause();
          }
        }
      },
      { threshold: 0.2 }
    );

    const onVisibilityChange = () => {
      if (!document.hidden && isInViewRef.current && !reducedMotionRef.current) {
        attemptPlayActive((preferSoundOn && !userMutedRef.current) || !isMutedRef.current);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    observer.observe(node);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
    };
  }, [src0, preferSoundOn, attemptPlayActive]);

  // Global first-gesture audio unlock when browser blocks cold unmuted autoplay
  useEffect(() => {
    if (!preferSoundOn) return;

    const events = ["pointerdown", "touchstart", "keydown", "click"] as const;
    const detach = () => {
      for (const evt of events) {
        window.removeEventListener(evt, onFirstGesture, true);
      }
    };

    const onFirstGesture = (e: Event) => {
      if (userMutedRef.current || reducedMotionRef.current) {
        detach();
        return;
      }
      if (audioUnlockedRef.current) {
        return;
      }
      if (audioBtnRef.current && e.target instanceof Node && audioBtnRef.current.contains(e.target)) {
        return;
      }
      const curIdx = activeIdxRef.current;
      const activeEl = getVideo(curIdx);
      if (!activeEl || !sourcesRef.current[curIdx]) {
        return;
      }

      activeEl.muted = false;
      setSafeVolume(activeEl, 0.02);
      const p = activeEl.play();
      if (p) {
        p.then(() => {
          if (userMutedRef.current) {
            activeEl.muted = true;
            isMutedRef.current = true;
            setIsMuted(true);
            unmuteStartedAtRef.current = null;
            detach();
            return;
          }
          if (isInViewRef.current && activeEl.paused) {
            audioUnlockedRef.current = false;
            activeEl.muted = true;
            isMutedRef.current = true;
            setIsMuted(true);
            unmuteStartedAtRef.current = null;
            activeEl.play().catch(() => {});
            return;
          }
          audioUnlockedRef.current = true;
          isMutedRef.current = false;
          setIsMuted(false);
          if (isInViewRef.current) {
            unmuteStartedAtRef.current = performance.now();
          } else {
            activeEl.pause();
          }
          primeStandbyUnmuted(curIdx === 0 ? 1 : 0);
        }).catch(() => {
          audioUnlockedRef.current = false;
          if (isInViewRef.current && !reducedMotionRef.current) {
            activeEl.muted = true;
            activeEl.play().catch(() => {});
          }
        });
      }
    };

    for (const evt of events) {
      window.addEventListener(evt, onFirstGesture, { capture: true, passive: true });
    }
    return detach;
  }, [preferSoundOn, getVideo, primeStandbyUnmuted]);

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
        setSafeVolume(inEl, 0.005);
      }
      inEl.style.opacity = "0";
      inEl.style.zIndex = "2";
      const outEl = getVideo(from);
      if (outEl) {
        outEl.style.zIndex = "1";
      }
      const playPromise = inEl.play();
      if (playPromise) {
        playPromise.catch(() => {
          if (!isMutedRef.current) {
            inEl.muted = true;
            inEl.play().catch(() => {});
          }
        });
      }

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
        unmuteGain = 0.03 + 0.97 * smoothstep(elapsed / 240);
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
            const rawInVol = inBase * Math.sin(p * Math.PI * 0.5) * unmuteGain;
            setSafeVolume(inEl, p < 0.05 ? Math.max(0.005, rawInVol) : rawInVol);
          }
        }

        const fadeDurSec = fade.durationMs / 1000;
        const fadeStep: 0 | 1 | 2 | 3 =
          p < 0.5 ? ((fade.from * 2 + 1) as 1 | 3) : ((fade.to * 2) as 0 | 2);
        let fadeStepProgress: number;
        if (p < 0.5) {
          if (!hasCrossfadedOnceRef.current && fade.from === 0) {
            fadeStepProgress = Math.min(
              1,
              (switchAtSec - firstPassStepDur + p * fadeDurSec) / firstPassStepDur
            );
          } else {
            fadeStepProgress = Math.min(
              1,
              (stepDuration - leadOffset + p * fadeDurSec) / stepDuration
            );
          }
        } else {
          hasCrossfadedOnceRef.current = true;
          fadeStepProgress = Math.min(1, ((p - 0.5) * fadeDurSec) / stepDuration);
        }
        if (fadeStep !== lastStepRef.current) {
          lastStepRef.current = fadeStep;
          onReelStepChangeRef.current?.(fadeStep);
        }
        onReelFrameRef.current?.({
          step: fadeStep,
          stepProgress: Math.max(0, Math.min(1, fadeStepProgress)),
          loopProgress: (fadeStep + Math.max(0, Math.min(1, fadeStepProgress))) / 4,
        });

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
          let computedStep: 0 | 1 | 2 | 3 = lastStepRef.current;
          let stepProgress = 0;

          if (canCrossfade) {
            const t = curEl.currentTime;
            if (!hasCrossfadedOnceRef.current && curIdx === 0) {
              if (t < firstPassStepDur) {
                computedStep = 0;
                stepProgress = t / firstPassStepDur;
              } else {
                computedStep = 1;
                stepProgress = (t - firstPassStepDur) / firstPassStepDur;
              }
            } else {
              const rel = Math.max(0, t - leadOffset);
              if (rel < stepDuration) {
                computedStep = (curIdx * 2) as 0 | 2;
                stepProgress = rel / stepDuration;
              } else {
                computedStep = (curIdx * 2 + 1) as 1 | 3;
                stepProgress = (rel - stepDuration) / stepDuration;
              }
            }
          } else if (Number.isFinite(curEl.duration) && curEl.duration > 0) {
            const q = curEl.duration / 4;
            computedStep = Math.min(3, Math.floor(curEl.currentTime / q)) as 0 | 1 | 2 | 3;
            stepProgress = (curEl.currentTime - computedStep * q) / q;
          }

          const clampedProgress = Math.max(0, Math.min(1, stepProgress));
          if (computedStep !== lastStepRef.current) {
            lastStepRef.current = computedStep;
            onReelStepChangeRef.current?.(computedStep);
          }
          onReelFrameRef.current?.({
            step: computedStep,
            stepProgress: clampedProgress,
            loopProgress: (computedStep + clampedProgress) / 4,
          });

          if (
            preferSoundOn &&
            !userMutedRef.current &&
            !isMutedRef.current &&
            audioUnlockedRef.current &&
            curEl.paused &&
            curEl.readyState >= 2
          ) {
            audioUnlockedRef.current = false;
            curEl.muted = true;
            isMutedRef.current = true;
            setIsMuted(true);
            unmuteStartedAtRef.current = null;
            curEl.play().catch(() => {});
          }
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
  }, [
    failed,
    getVideo,
    reel,
    crossfadeSec,
    switchAtSec,
    leadOffset,
    stepDuration,
    firstPassStepDur,
    startFade,
    preferSoundOn,
  ]);

  // Allow clicking any step (01–04) to seek the loop directly to that exact quarter
  useEffect(() => {
    if (!seekStepRequest || seekStepRequest.seq === lastSeekSeqRef.current) return;
    lastSeekSeqRef.current = seekStepRequest.seq;

    const targetStep = seekStepRequest.step;
    const targetClip: 0 | 1 = targetStep < 2 ? 0 : 1;
    const otherClip: 0 | 1 = targetClip === 0 ? 1 : 0;

    if (!sourcesRef.current[targetClip]) {
      const fallbackEl = getVideo(0);
      if (fallbackEl && Number.isFinite(fallbackEl.duration) && fallbackEl.duration > 0) {
        fallbackEl.currentTime = (fallbackEl.duration / 4) * targetStep;
      }
      lastStepRef.current = targetStep;
      onReelStepChangeRef.current?.(targetStep);
      onReelFrameRef.current?.({
        step: targetStep,
        stepProgress: 0,
        loopProgress: targetStep / 4,
      });
      return;
    }

    fadeRef.current = null;
    hasCrossfadedOnceRef.current = true;
    const targetTime = targetStep % 2 === 0 ? leadOffset : leadOffset + stepDuration;

    const toEl = getVideo(targetClip);
    const fromEl = getVideo(otherClip);

    if (fromEl) {
      fromEl.style.opacity = "0";
      fromEl.style.zIndex = "0";
      fromEl.pause();
      fromEl.currentTime = 0;
    }

    if (toEl) {
      try {
        toEl.currentTime = targetTime;
      } catch {
        // Ignore seek error before metadata loads
      }
      toEl.style.opacity = "1";
      toEl.style.zIndex = "1";
      toEl.muted = isMutedRef.current;
      if (!isMutedRef.current) {
        setSafeVolume(toEl, reel[targetClip]?.gain ?? 1);
      }
      if (!reducedMotionRef.current && isInViewRef.current) {
        toEl.play().catch(() => {});
      }
    }

    activeIdxRef.current = targetClip;
    setActiveIdx(targetClip);
    lastStepRef.current = targetStep;
    onReelStepChangeRef.current?.(targetStep);
    onReelFrameRef.current?.({
      step: targetStep,
      stepProgress: 0,
      loopProgress: targetStep / 4,
    });
  }, [seekStepRequest, getVideo, leadOffset, stepDuration, reel]);

  const handleToggleAudio = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const curIdx = activeIdxRef.current;
    const standbyIdx: 0 | 1 = curIdx === 0 ? 1 : 0;
    const activeEl = getVideo(curIdx);
    const standbyEl = getVideo(standbyIdx);

    if (!nextMuted) {
      userMutedRef.current = false;
      audioUnlockedRef.current = true;
      unmuteStartedAtRef.current = performance.now();
      if (activeEl) {
        setSafeVolume(activeEl, 0.02);
        activeEl.muted = false;
        activeEl.play().catch(() => {});
      }
      // Unlock standby video within the same user gesture so cross-fades preserve audio on mobile
      primeStandbyUnmuted(standbyIdx);
    } else {
      userMutedRef.current = true;
      unmuteStartedAtRef.current = null;
      if (activeEl) activeEl.muted = true;
      if (standbyEl) standbyEl.muted = true;
    }
  }, [getVideo, primeStandbyUnmuted]);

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
      const nextStep = (nextIdx * 2) as 0 | 1 | 2 | 3;
      if (nextStep !== lastStepRef.current) {
        lastStepRef.current = nextStep;
        onReelStepChangeRef.current?.(nextStep);
      }
      return;
    }
    startFade(nextIdx, 800);
  }, [getVideo, startFade]);

  const hiddenSpec = `${slot.spec.desktopSize} | ${slot.spec.mobileSize} | ${slot.spec.exportRec} | ${slot.spec.maxWeight} | ${slot.spec.targetPath}`;

  if (failed && slot.poster) {
    return (
      <div
        ref={containerRef}
        data-slot={slot.id}
        data-media-spec={hiddenSpec}
        className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#EAE6DC] ${slot.aspectClass} ${className}`}
      >
        <Image src={slot.poster} alt={slot.alt} fill sizes={slot.sizes} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-slot={slot.id}
      data-media-spec={hiddenSpec}
      className={`relative w-full overflow-hidden border border-[#DCD8CE] bg-[#111315] ${className}`}
    >
      <div className={`relative w-full overflow-hidden ${slot.aspectClass}`}>
        <video
          ref={v0Ref}
          src={src0 ?? undefined}
          autoPlay={!reducedMotion && !preferSoundOn}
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
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/15 bg-[#111315] px-3 py-2.5 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:border-0 sm:bg-transparent sm:bg-gradient-to-t sm:from-black/75 sm:via-black/25 sm:to-transparent sm:p-4 md:p-5">
        <button
          type="button"
          onClick={handleSwitchScene}
          disabled={!src1}
          aria-label="Cambiar plano del video"
          className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap border border-white/25 bg-[#111315]/85 px-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D94E1F] hover:bg-[#111315] disabled:opacity-70 sm:min-h-[40px] sm:gap-2 sm:px-3.5 sm:text-[11px]"
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${activeIdx === 0 ? "bg-[#D94E1F]" : "bg-[#F6B094]"}`}
          />
          <span className="whitespace-nowrap">{reel[activeIdx]?.label}</span>
        </button>

        {slot.allowAudio ? (
          <button
            ref={audioBtnRef}
            type="button"
            onClick={handleToggleAudio}
            aria-pressed={!isMuted}
            aria-label={isMuted ? "Activar sonido del video" : "Apagar sonido del video"}
            className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap border border-white/25 bg-[#111315]/85 px-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm transition-colors hover:border-[#D94E1F] hover:bg-[#111315] sm:min-h-[40px] sm:gap-2 sm:px-3.5 sm:text-[11px]"
          >
            <AudioIcon muted={isMuted} />
            <span className="whitespace-nowrap">
              {isMuted ? "Activar sonido" : "Apagar sonido"}
            </span>
            {!isMuted ? (
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
            ) : null}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function MediaSlot({
  id,
  className = "",
  preferSoundOn = false,
  onReelStepChange,
  onReelFrame,
  seekStepRequest,
}: MediaSlotProps) {
  const slot = MEDIA_SLOTS[id];
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasLoadedRef = useRef(false);
  const isMutedRef = useRef(true);
  const isInViewRef = useRef(Boolean(slot.priority));
  const unmuteStartedAtRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const fadeOverlayRef = useRef<HTMLDivElement>(null);
  const hasWrappedRef = useRef(false);

  const [shouldAttachSources, setShouldAttachSources] = useState(
    Boolean(slot.type === "video" && !slot.videoReel && slot.priority)
  );
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(null);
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
      if (e.matches) {
        if (videoRef.current) {
          videoRef.current.pause();
        }
        if (fadeOverlayRef.current) {
          fadeOverlayRef.current.style.opacity = "0";
        }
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
      { rootMargin: "350px 0px" }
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
      !shouldAttachSources
    ) {
      return;
    }

    const controller = new AbortController();
    let createdUrl: string | null = null;
    setResolvedSrc(null);

    fetch(slot.videoMp4, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (controller.signal.aborted) return;
        createdUrl = URL.createObjectURL(blob);
        setResolvedSrc(createdUrl);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResolvedSrc(slot.videoMp4 ?? null);
        }
      });

    return () => {
      controller.abort();
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [slot.type, slot.videoReel, slot.seamlessLoop, slot.videoMp4, shouldAttachSources]);

  const isSourceReady =
    slot.type === "video" &&
    !slot.videoReel &&
    shouldAttachSources &&
    (slot.seamlessLoop ? Boolean(resolvedSrc) : true);

  useEffect(() => {
    if (!isSourceReady || videoFailed) return;
    const node = containerRef.current;
    const videoEl = videoRef.current;
    if (!node || !videoEl) return;

    hasWrappedRef.current = false;
    if (fadeOverlayRef.current) {
      fadeOverlayRef.current.style.opacity = "0";
    }

    const FADE_OUT_SEC = 0.7;
    const HOLD_END_SEC = 0.08;
    const HOLD_START_SEC = 0.08;
    const FADE_IN_SEC = 0.65;

    const syncFadeOverlay = (cur: number, dur: number) => {
      const overlay = fadeOverlayRef.current;
      if (!slot.fadeToBlackLoop || !overlay) return;
      if (reducedMotionRef.current || !Number.isFinite(dur) || dur <= 2) {
        overlay.style.opacity = "0";
        return;
      }
      const fadeOutStart = dur - (FADE_OUT_SEC + HOLD_END_SEC);
      const fadeOutEnd = dur - HOLD_END_SEC;
      let alpha = 0;
      if (cur >= fadeOutEnd) {
        alpha = 1;
      } else if (cur >= fadeOutStart) {
        alpha = smoothstep((cur - fadeOutStart) / FADE_OUT_SEC);
      } else if (hasWrappedRef.current && cur <= HOLD_START_SEC) {
        alpha = 1;
      } else if (hasWrappedRef.current && cur < HOLD_START_SEC + FADE_IN_SEC) {
        alpha = 1 - smoothstep((cur - HOLD_START_SEC) / FADE_IN_SEC);
      }
      overlay.style.opacity = alpha.toFixed(4);
    };

    if (!slot.seamlessLoop && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      videoEl.load();
    }

    const rect = node.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    isInViewRef.current = rect.top < vh * 0.92 && rect.bottom > vh * 0.08;

    const tryPlay = () => {
      if (isInViewRef.current && !document.hidden && !reducedMotionRef.current) {
        videoEl.play().catch(() => {});
      }
    };

    let rafId = 0;
    let lastCheckAt = performance.now();
    let lastTime = videoEl.currentTime;
    let prevCur = videoEl.currentTime;
    let lastWrapAt = 0;
    let stallTicks = 0;

    const stopGuard = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      if (!isInViewRef.current || document.hidden || reducedMotionRef.current) {
        rafId = 0;
        return;
      }

      const dur = videoEl.duration;
      const cur = videoEl.currentTime;

      if (
        !videoEl.paused &&
        Number.isFinite(dur) &&
        dur > 2 &&
        cur >= dur - 0.06 &&
        now - lastWrapAt > 500
      ) {
        lastWrapAt = now;
        if (slot.fadeToBlackLoop) {
          hasWrappedRef.current = true;
          if (fadeOverlayRef.current) {
            fadeOverlayRef.current.style.opacity = "1";
          }
        }
        videoEl.currentTime = 0;
        lastTime = 0;
        prevCur = 0;
        lastCheckAt = now;
        stallTicks = 0;
      } else {
        if (
          slot.fadeToBlackLoop &&
          Number.isFinite(dur) &&
          dur > 2 &&
          prevCur > dur - 0.5 &&
          cur < 0.5
        ) {
          hasWrappedRef.current = true;
        }
        syncFadeOverlay(cur, dur);
        prevCur = cur;
        if (now - lastCheckAt >= 1500) {
          if (videoEl.paused && videoEl.readyState >= 2) {
            tryPlay();
            stallTicks = 0;
          } else if (!videoEl.paused && videoEl.readyState >= 2 && Math.abs(cur - lastTime) < 0.01) {
            stallTicks += 1;
            if (stallTicks >= 1) {
              videoEl.currentTime =
                Number.isFinite(dur) && cur >= dur - 0.35
                  ? 0
                  : Math.min((Number.isFinite(dur) ? dur : 10) - 0.4, cur + 0.05);
              tryPlay();
              stallTicks = 0;
            }
          } else {
            stallTicks = 0;
          }
          lastTime = videoEl.currentTime;
          lastCheckAt = now;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startGuard = () => {
      if (!slot.seamlessLoop || rafId || document.hidden || reducedMotionRef.current) return;
      lastCheckAt = performance.now();
      lastTime = videoEl.currentTime;
      prevCur = videoEl.currentTime;
      stallTicks = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const onEnded = () => {
      if (slot.fadeToBlackLoop) {
        hasWrappedRef.current = true;
        if (fadeOverlayRef.current) {
          fadeOverlayRef.current.style.opacity = "1";
        }
      }
      videoEl.currentTime = 0;
      tryPlay();
    };

    const onReady = () => {
      tryPlay();
      if (isInViewRef.current) {
        startGuard();
      }
    };

    const onStalled = () => {
      if (videoEl.readyState >= 2 && videoEl.paused) {
        tryPlay();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopGuard();
        return;
      }
      const r = node.getBoundingClientRect();
      const h = window.innerHeight || 800;
      isInViewRef.current = r.top < h * 0.92 && r.bottom > h * 0.08;
      if (isInViewRef.current) {
        tryPlay();
        startGuard();
      }
    };

    videoEl.addEventListener("ended", onEnded);
    videoEl.addEventListener("loadeddata", onReady);
    videoEl.addEventListener("canplay", onReady);
    videoEl.addEventListener("stalled", onStalled);
    videoEl.addEventListener("waiting", onStalled);
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (isInViewRef.current) {
      tryPlay();
      startGuard();
    }

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInViewRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryPlay();
            startGuard();
          } else {
            stopGuard();
            videoEl.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    playObserver.observe(node);
    return () => {
      stopGuard();
      if (fadeOverlayRef.current) {
        fadeOverlayRef.current.style.opacity = "0";
      }
      videoEl.removeEventListener("ended", onEnded);
      videoEl.removeEventListener("loadeddata", onReady);
      videoEl.removeEventListener("canplay", onReady);
      videoEl.removeEventListener("stalled", onStalled);
      videoEl.removeEventListener("waiting", onStalled);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      playObserver.disconnect();
    };
  }, [isSourceReady, resolvedSrc, slot.seamlessLoop, slot.fadeToBlackLoop, slot.videoMp4, videoFailed]);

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
      setSafeVolume(videoEl, 0.02);
      videoEl.muted = false;
      videoEl.play().catch(() => {});
    } else {
      unmuteStartedAtRef.current = null;
      videoEl.muted = true;
    }
  }, []);

  const hiddenSpec = `${slot.spec.desktopSize} | ${slot.spec.mobileSize} | ${slot.spec.exportRec} | ${slot.spec.maxWeight} | ${slot.spec.targetPath}`;

  if (slot.type === "video" && slot.videoReel && slot.videoReel.length >= 2) {
    return (
      <DualVideoReel
        slot={slot}
        className={className}
        preferSoundOn={Boolean(preferSoundOn)}
        onReelStepChange={onReelStepChange}
        onReelFrame={onReelFrame}
        seekStepRequest={seekStepRequest}
      />
    );
  }

  if (slot.type === "image" && slot.src) {
    return (
      <div
        ref={containerRef}
        data-slot={slot.id}
        data-media-spec={hiddenSpec}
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
    const directSrc = resolvedSrc ?? undefined;

    return (
      <div
        ref={containerRef}
        data-slot={slot.id}
        data-media-spec={hiddenSpec}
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
          onError={
            slot.seamlessLoop
              ? () => {
                  if (slot.videoMp4 && resolvedSrc && resolvedSrc.startsWith("blob:")) {
                    setResolvedSrc(slot.videoMp4);
                    return;
                  }
                  setVideoFailed(true);
                }
              : undefined
          }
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

        {slot.fadeToBlackLoop ? (
          <div
            ref={fadeOverlayRef}
            aria-hidden="true"
            data-hero-fade-overlay="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 bg-black will-change-[opacity] motion-reduce:hidden"
          />
        ) : null}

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
        data-slot={slot.id}
        data-media-spec={hiddenSpec}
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
        data-slot={slot.id}
        data-media-spec={hiddenSpec}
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

  /* Placeholder editorial P1 (cero dimensiones ni formatos en texto visible) */
  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={slot.alt}
      data-slot={slot.id}
      data-media-spec={hiddenSpec}
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-[#111315]/15 bg-[#EAE6DC] p-5 sm:p-6 ${slot.aspectClass} ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(17,19,21,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.04) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#111315]/60">
        <span>{slot.label}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" aria-hidden="true" />
      </div>

      <div className="my-auto py-4 text-center">
        <p className="font-bricolage text-xl font-bold tracking-tight text-[#111315]/75 sm:text-2xl">
          Próximamente
        </p>
      </div>

      <div className="h-px w-full bg-[#111315]/10" aria-hidden="true" />
    </div>
  );
}
