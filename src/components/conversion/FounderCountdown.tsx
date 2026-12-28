"use client";

import { useEffect, useState } from "react";
import { FOUNDER_OFFER } from "@/config/oferta";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

interface FounderCountdownProps {
  variant?: "banner" | "compact" | "mobile";
  dark?: boolean;
  className?: string;
}

const DEADLINE_MS = Date.parse(FOUNDER_OFFER.deadlineIso);

function computeTimeLeft(): TimeLeft {
  const diff = DEADLINE_MS - Date.now();
  if (!Number.isFinite(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, expired: false };
}

function pad2(value: number | null): string {
  if (value === null) return "--";
  return String(value).padStart(2, "0");
}

function PulseDot() {
  return (
    <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
      <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
      <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
    </span>
  );
}

export function FounderCountdown({
  variant = "compact",
  dark = false,
  className = "",
}: FounderCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let timerId = 0;

    const update = () => {
      if (document.hidden) return;
      setTimeLeft(computeTimeLeft());
    };

    update();
    timerId = window.setInterval(update, 1000);

    const onVisibility = () => {
      if (!document.hidden) update();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(timerId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (variant === "banner") {
    const units = [
      { label: "DÍAS", value: timeLeft ? pad2(timeLeft.days) : "--" },
      { label: "HRS", value: timeLeft ? pad2(timeLeft.hours) : "--" },
      { label: "MIN", value: timeLeft ? pad2(timeLeft.minutes) : "--" },
      { label: "SEG", value: timeLeft ? pad2(timeLeft.seconds) : "--" },
    ];

    return (
      <div
        data-founder-countdown="banner"
        className={`flex flex-wrap items-center justify-between gap-3 border border-[#111315] border-l-[3px] border-l-[#D94E1F] bg-[#111315] px-4 py-3 text-[#F4F2ED] sm:px-5 ${className}`}
      >
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#FF8A5C]">
            <PulseDot />
            <span>Cupos Fundador · Hasta agotar stock</span>
          </p>
          <p className="mt-0.5 text-sm font-medium text-white/95">
            {timeLeft?.expired
              ? FOUNDER_OFFER.expiredLabel
              : `Reserva hoy — el ${FOUNDER_OFFER.deadlineLabel} vuelven a precio normal.`}
          </p>
        </div>

        {timeLeft?.expired ? null : (
          <div
            aria-label={`Cuenta regresiva al cierre del ${FOUNDER_OFFER.deadlineLabel}`}
            className="grid shrink-0 grid-cols-4 gap-1.5"
          >
            {units.map((unit) => (
              <div
                key={unit.label}
                className="min-w-[50px] border border-white/15 bg-white/[0.06] px-2 py-1.5 text-center"
              >
                <span className="block font-mono text-base font-bold leading-none tabular-nums text-white sm:text-lg">
                  {unit.value}
                </span>
                <span className="mt-1 block font-mono text-[8.5px] tracking-[0.1em] text-white/60">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (variant === "mobile") {
    const inlineClock = timeLeft
      ? `${pad2(timeLeft.days)}d · ${pad2(timeLeft.hours)}h · ${pad2(timeLeft.minutes)}m · ${pad2(timeLeft.seconds)}s`
      : "--d · --h · --m · --s";

    return (
      <div
        data-founder-countdown="mobile"
        className={`rounded-xl border px-3 py-2 font-mono ${
          dark
            ? "border-[#FF8A5C]/35 bg-white/[0.06] text-[#F4F2ED]"
            : "border-[#D94E1F]/30 bg-[#EAE6DC]/65 text-[#111315]"
        } ${className}`}
      >
        <p
          className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${
            dark ? "text-[#FF8A5C]" : "text-[#B43B14]"
          }`}
        >
          <PulseDot />
          <span>{FOUNDER_OFFER.limitedBadge}</span>
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
          <span className={dark ? "text-white/75" : "text-[#111315]/70"}>
            {timeLeft?.expired
              ? FOUNDER_OFFER.expiredLabel
              : `Suben el ${FOUNDER_OFFER.deadlineLabel}`}
          </span>
          {timeLeft?.expired ? null : (
            <span className="font-bold tabular-nums">{inlineClock}</span>
          )}
        </div>
      </div>
    );
  }

  const compactClock = timeLeft
    ? `${pad2(timeLeft.days)}d ${pad2(timeLeft.hours)}h ${pad2(timeLeft.minutes)}m ${pad2(timeLeft.seconds)}s`
    : "--d --h --m --s";

  return (
    <div
      data-founder-countdown="compact"
      className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border px-3 py-2 font-mono text-[10.5px] leading-snug ${
        dark
          ? "border-[#FF8A5C]/35 bg-white/[0.06] text-[#F4F2ED]"
          : "border-[#DCD8CE] bg-[#EAE6DC]/70 text-[#111315]"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 font-semibold ${
          dark ? "text-[#FF8A5C]" : "text-[#B43B14]"
        }`}
      >
        <PulseDot />
        <span>
          {timeLeft?.expired
            ? FOUNDER_OFFER.expiredLabel
            : `Cupos Fundador limitados · Suben el ${FOUNDER_OFFER.deadlineLabel}`}
        </span>
      </span>
      {timeLeft?.expired ? null : (
        <span className="whitespace-nowrap font-bold tabular-nums">{compactClock}</span>
      )}
    </div>
  );
}
