"use client";

import { SCOPE_AGREEMENT_POINTS } from "@/config/oferta";

interface ScopeCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id: string;
  surfaceClassName?: string;
}

export function ScopeCheckbox({
  checked,
  onChange,
  id,
  surfaceClassName = "bg-black/5 border-black/15",
}: ScopeCheckboxProps) {
  return (
    <div className={`rounded-xl border p-4 ${surfaceClassName}`}>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-80">
        Condiciones claras antes de reservar
      </p>
      <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed opacity-85">
        {SCOPE_AGREEMENT_POINTS.map((point) => (
          <li key={point} className="flex gap-2">
            <span aria-hidden="true" className="shrink-0 font-mono opacity-60">
              —
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <label
        htmlFor={id}
        className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-current/20 px-3 py-2 text-xs font-medium leading-snug"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-5 w-5 shrink-0 accent-current"
        />
        <span>
          Confirmo haber leído las condiciones (2 rondas de ajustes, cuentas 100% a mi nombre y valores con IVA incluido).
        </span>
      </label>
    </div>
  );
}
