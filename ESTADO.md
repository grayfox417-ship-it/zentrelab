# ESTADO

- **Última actualización:** 2026-12-26 09:55
- **Objetivo en curso:** Fase 0 — 3 propuestas visuales completas, verificadas y listas para elección de dirección artística.
- **Decisiones confirmadas por usuario:**
  - Precios cerrados `DAY0-BRIEF-ZMEDIA.md`: Base `$350.000`, Pro `$550.000`, Opción B `$1.250.000` CLP netos, mantención `$45.000/mes` (`stockCap: 3`).
  - Embudo Hub ampliado incluido (calificador Axis `$0/mes`, calculadora 12 meses vs. Shopify, drawer `<dialog>` con acuerdo de alcance cerrado pre-pago).
  - Git inicializado en `Z-MEDIA/` (`main`) y repo separado `z-media-vault/` (`main`, `27.56 KB` solo código fuente).
- **Completado en esta sesión:**
  - Instalado `pnpm` (`12.31.0`) en Node portable (`v22.24.0`); scaffolding Next.js `15.5.31` + React `19` + TypeScript estricto + Tailwind `3.4.17`.
  - Creados `src/config/oferta.ts`, `src/app/layout.tsx` (7 fuentes variables `next/font/google`), `src/app/globals.css` (GPU + `prefers-reduced-motion`).
  - Creados módulos GPU `< 15 KB`: `RevealOnScroll`, `ScrollProgress`, `NativeDrawer`, `CopyToClipboard` + conversión: `ShopifySavingsCalc`, `QualifierFlow`, `ScopeCheckbox`, `Phase0Switcher`.
  - Construidas 4 rutas estáticas: `/` (índice), `/propuesta-1` (Mineral & Acero), `/propuesta-2` (Obsidiana & Voltaje DTC), `/propuesta-3` (Boutique Editorial & Tinta).
  - Creado y commiteado `../z-media-vault/` (commit inicial en `main`, presets + transiciones + cierres + checklist).
- **Verificación:**
  - `grep` términos prohibidos en `src/`: `0` coincidencias.
  - `npx.cmd tsc --noEmit`: OK (`0` errores) | `pnpm.cmd build`: OK (`7/7` páginas estáticas; First Load JS `106–118 kB`).
  - Presupuesto JS transiciones (`src/components/transitions/`): **`6.86 KB` bruto / `2.96 KB` gzip** (`< 15 KB`). `globals.css`: `2.55 KB` bruto / `0.85 KB` gzip.
  - QA Chrome headless (`1280×800` y `375×812`): HTTP `200`, `scrollWidth === clientWidth`, `0` errores de consola/excepciones, `0` elementos ocultos tras scroll en las 4 rutas.
  - Pulido visual tras revisión de PNGs: switcher móvil compacto `bg-[#111315]/90`, badges `whitespace-nowrap`, `scroll-mt-20` en anclajes.
- **Bloqueos / Pendientes para avanzar a Fase 1:**
  - Usuario debe elegir dirección artística oficial (**Propuesta 1, 2 o 3** o ajustes puntuales).
  - Pendiente URL de repositorio GitHub remoto (opcional antes de deploy Vercel en Fase 1; `gh` CLI no instalado).
- **Siguiente paso inmediato:** Congelar paleta/tipografías elegidas en `PLAN.md` e iniciar scaffolding completo de Fase 1 (Hub & Spoke, `MediaSlot`, Mercado Pago Modo B, Resend API, `/admin`).

## Historial reciente

- 2026-12-26: Fase 0 ejecutada: Next.js + `pnpm`, `z-media-vault` (`27.56 KB`), 3 propuestas GPU (`2.96 KB` gzip), QA `1280×800`/`375×812` OK y commit local en `main`.
- 2026-12-26: Auditoría técnica de 5 webs de referencia (+ Axis), incorporación de Playbooks y Sección 9 GPU/Cookies/Vault en `Z-MEDIA/`.
- 2026-12-26: Estrategia comercial, precios, ruta tributaria y paquete de arranque de Z-MEDIA generados en Gemini.
