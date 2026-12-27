# ESTADO

- **Última actualización:** 2026-12-27 13:21
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **Slider `SavingsCarousel` reparado** (reemplazado `overflow-x-auto`/`offsetLeft` por vitrina GPU `translate3d` en bucle infinito `01 ↔ 04` + swipe táctil + pills `01–04`). **`11 / 11` slots visuales activos**, `Zen + Central + Lab`, retrato en `Ver manifiesto →`, `#reel` `01–04`, comparador `A+B` `1a/2a`, `05 / Casos reales` + `6` paletas (`3` pasteles), `/fork1` congelado y `/admin` abierto temporal.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Fix `SavingsCarousel.tsx`:** causa raíz resuelta (`trackRef` sin `position: relative`, tope `maxScroll` en `46%` que trababa `04/04` y `←`, y race de `onScroll`). Nuevo slider `translate3d` `1` a `1` (`lg:grid-cols-12` `7/5`), bucle infinito `01 ↔ 04`, swipe móvil (`40 px`), teclado `←`/`→`, `motion-reduce:transition-none` y `0 B` de librerías extra.
  - **Base vigente:** Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `db0cabb`, `READY`); `05 / Casos reales` + `3` paletas pastel (`f15d290`); `8` activos + destello (`5fb94e7`).
- **Verificación:**
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas.
  - QA headless `1280×800` y `375×812`: alineación geométrica `<= 2 px` en **cada** paso (`01→02→03→04→01`, `←` a `04`, dot a `02`), `4/4` imágenes `complete && naturalWidth > 0`, `0` overflow, `0` dimensiones visibles, `0` errores.
  - GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
- **Bloqueos / Pendientes manuales:**
  - Pregunta abierta al usuario sobre layout del slider (A: actual vitrina `1` a `1` / B: grilla `2×2` en PC + slider móvil / C: pares `2`-en-`2` en PC).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Confirmar si mantenemos la vitrina `1` a `1` (A) o pasamos a B/C; cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD`).

## Historial reciente

- 2026-12-27: Fix `SavingsCarousel` (`translate3d` GPU 1-a-1 en bucle `01 ↔ 04`, swipe móvil, alineación `<= 2 px` verificada en `1280×800` y `375×812`) y push `main`.
- 2026-12-27: Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB` en `Ver manifiesto →`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `1a/2a`), QA OK (`db0cabb`, `READY`).
- 2026-12-27: `05 / Casos reales` comercial (proof-of-work + CTAs claros + `3` paletas pastel: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`) + regla de métricas en `AGENTS.md`, QA OK (`f15d290`, `READY`).
- 2026-12-27: Integrados `8` activos (`hero.mp4` vertical, `spoke-industrial-hero.mp4`, `demo-forjax`, `savings-slide-01..04`; `10/11` activos) + destello GPU `"Con Zentrelab"` (`2.8 s`), QA OK (`5fb94e7`, `READY`).
- 2026-12-26: `03 / Ahorro anual` rediseñado (12/24 meses + carrusel GPU `savings-slide-01..04`) + video `demo-fwp24b` (`3.02 MB` lossless + poster `46.6 KB`, lazy), QA OK (`00dc79e`, `READY`).
