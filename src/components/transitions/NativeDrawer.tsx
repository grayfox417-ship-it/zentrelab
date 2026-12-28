"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface NativeDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  layout?: "drawer" | "modal";
  panelClassName?: string;
  headerClassName?: string;
  closeButtonClassName?: string;
  children: ReactNode;
}

export function NativeDrawer({
  open,
  onClose,
  title,
  subtitle,
  layout = "drawer",
  panelClassName = "bg-[#F4F2ED] text-[#111315] border-l border-[#DCD8CE]",
  headerClassName = "border-b border-[#DCD8CE]",
  closeButtonClassName = "border-[#DCD8CE] text-[#111315] hover:bg-black/5",
  children,
}: NativeDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (open) {
      dialog.removeAttribute("data-closing");
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else if (dialog.open) {
      dialog.setAttribute("data-closing", "true");
      timerRef.current = window.setTimeout(() => {
        if (dialog.open) {
          dialog.close();
        }
        dialog.removeAttribute("data-closing");
        document.body.style.overflow = "";
      }, 250);
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      className={layout === "modal" ? "zm-modal" : "zm-drawer"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div
        className={`flex w-full flex-col overflow-hidden ${
          layout === "modal" ? "max-h-[min(90dvh,760px)]" : "h-full"
        } ${panelClassName}`}
      >
        <div className={`flex items-start justify-between gap-4 px-5 py-4 sm:px-6 ${headerClassName}`}>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold leading-snug">{title}</h2>
            {subtitle ? <p className="mt-0.5 text-sm opacity-75">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border text-lg leading-none transition-opacity ${closeButtonClassName}`}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
      </div>
    </dialog>
  );
}
