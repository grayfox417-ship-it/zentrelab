"use client";

import { NativeDrawer } from "@/components/transitions/NativeDrawer";

export function getConfiguredCalUrl(): string | null {
  const raw = (process.env.NEXT_PUBLIC_CAL_URL || "").trim();
  if (!raw || !raw.startsWith("https://")) return null;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function buildEmbedUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has("embed")) {
      parsed.searchParams.set("embed", "true");
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

interface CalBookingModalProps {
  open: boolean;
  calUrl: string | null;
  onClose: () => void;
  onFallbackContact: () => void;
}

export function CalBookingModal({
  open,
  calUrl,
  onClose,
  onFallbackContact,
}: CalBookingModalProps) {
  const embedUrl = calUrl ? buildEmbedUrl(calUrl) : null;

  return (
    <NativeDrawer
      open={open && Boolean(calUrl)}
      onClose={onClose}
      title="Evaluación de 15 minutos"
      subtitle="Agenda directa · Zentrelab"
      panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
      headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
      closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
    >
      {open && embedUrl && calUrl ? (
        <div className="space-y-4">
          <iframe
            src={embedUrl}
            title="Agendar evaluación de 15 minutos en Cal.com"
            loading="lazy"
            className="h-[72vh] min-h-[520px] w-full border border-[#CFC9BC] bg-white"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD8CE] pt-3">
            <a
              href={calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              Abrir agenda en nueva pestaña ↗
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onFallbackContact();
              }}
              className="inline-flex min-h-[44px] items-center bg-[#D94E1F] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
            >
              Prefiero dejar mis datos →
            </button>
          </div>
        </div>
      ) : null}
    </NativeDrawer>
  );
}
