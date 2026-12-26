"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", short: "Índice", label: "Índice" },
  { href: "/propuesta-1", short: "P1", label: "P1 · Mineral" },
  { href: "/propuesta-2", short: "P2", label: "P2 · Obsidiana" },
  { href: "/propuesta-3", short: "P3", label: "P3 · Boutique" },
] as const;

export function Phase0Switcher() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Cambiar propuesta visual Fase 0"
      className="fixed bottom-3 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/15 bg-[#111315]/90 p-1 text-white shadow-lg backdrop-blur-md sm:left-auto sm:right-3 sm:translate-x-0"
    >
      <ul className="flex items-center gap-0.5 font-mono text-[11px]">
        {ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`inline-flex min-h-[36px] items-center whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                  active
                    ? "bg-white text-[#111315] font-semibold"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="sm:hidden">{item.short}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
