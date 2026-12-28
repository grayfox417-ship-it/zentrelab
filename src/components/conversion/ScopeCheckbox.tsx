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
    <div className={`border p-4 ${surfaceClassName}`}>
      <p className="font-mono text-xs font-bold uppercase tracking-wider opacity-90">
        Condiciones claras antes de reservar
      </p>
      <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-snug opacity-90">
        {SCOPE_AGREEMENT_POINTS.map((point) => (
          <li key={point} className="flex gap-2">
            <span aria-hidden="true" className="shrink-0 font-mono font-bold text-[#D94E1F]">
              ✓
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <label
        htmlFor={id}
        className={`mt-4 flex min-h-[50px] cursor-pointer items-center gap-3 border px-3.5 py-2.5 text-sm font-semibold leading-snug transition-colors ${
          checked ? "border-[#D94E1F] bg-[#D94E1F]/[0.06]" : "border-current/25"
        }`}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-5 w-5 shrink-0 accent-[#D94E1F]"
        />
        <span>
          Confirmo las condiciones (2 rondas de ajustes, cuentas 100% a mi nombre e IVA incluido).
        </span>
      </label>
    </div>
  );
}
