# ESTADO

- **Última actualización:** 2026-12-27 13:48
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **Bucle de video único reparado** en `MediaSlot.tsx` (`demo-fwp24b`, `hero-showcase`, `spoke-dtc-hero`, `spoke-industrial-hero`): eliminada revocación prematura de `blob:` URL, wrap limpio antes de cola AAC (`26.7 ms`), watchdog anti-congelamiento y recuperación `visibilitychange`. **`11 / 11` slots activos**, `/fork1` congelado y `/admin` abierto temporal.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Fix bucle single-video (`src/components/MediaSlot.tsx`):** causa raíz resuelta (`blobUrl`/`blobFailed` estaban en deps del `useEffect` de `fetch`, disparando `URL.revokeObjectURL` al hacer commit). Ahora usa `resolvedSrc` fuera de deps, fallback automático `blob:` → MP4 directo, wrap `rAF` en `dur - 0.06 s` (antes de la cola AAC `26.7 ms`), watchdog `1.5 s`, `ended`/`stalled`/`waiting`/`visibilitychange`, `playObserver` en `containerRef`, `setSafeVolume(0.02)` y `visibilitychange` en `DualVideoReel`.
  - **Base vigente:** `SavingsCarousel` GPU `translate3d` `01 ↔ 04` (`bb9e3e0`, `READY`); Q1–Q4 cerrados (`11/11` activos, `db0cabb`); `05 / Casos reales` + `3` paletas pastel (`f15d290`); `8` activos + destello (`5fb94e7`).
- **Verificación:**
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `6.81 kB` / `139 kB`).
  - QA headless `1280×800` y `375×812`: `blob:` `HTTP 200` vivo en `demo-fwp24b` (`3.17 MB`, `2` ciclos `9.4 s → < 0.6 s`, pausa/reanuda en scroll), `hero-showcase`, `spoke-dtc-hero`, `spoke-industrial-hero` y `#reel` OK; `0` overflow, `0` errores.
  - GPU `src/components/transitions/`: `9.101 B` bruto / `2.718 B` gzip (`< 15 KB`).
- **Bloqueos / Pendientes manuales:**
  - Pregunta abierta al usuario sobre layout del slider (A: actual vitrina `1` a `1` / B: grilla `2×2` en PC + slider móvil / C: pares `2`-en-`2` en PC).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Confirmar si mantenemos la vitrina `1` a `1` (A) o pasamos a B/C; cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD`).

## Historial reciente

- 2026-12-27: Fix bucle single-video en `MediaSlot.tsx` (`blob:` sin revocación prematura, fallback MP4, wrap pre-cola AAC, watchdog y `visibilitychange`), QA OK en 4 videos + `#reel` (`1280×800` y `375×812`) y push `main`.
- 2026-12-27: Fix `SavingsCarousel` (`translate3d` GPU 1-a-1 en bucle `01 ↔ 04`, swipe móvil, alineación `<= 2 px` verificada en `1280×800` y `375×812`), QA OK (`bb9e3e0`, `READY`).
- 2026-12-27: Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB` en `Ver manifiesto →`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `1a/2a`), QA OK (`db0cabb`, `READY`).
- 2026-12-27: `05 / Casos reales` comercial (proof-of-work + CTAs claros + `3` paletas pastel: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`) + regla de métricas en `AGENTS.md`, QA OK (`f15d290`, `READY`).
- 2026-12-27: Integrados `8` activos (`hero.mp4` vertical, `spoke-industrial-hero.mp4`, `demo-forjax`, `savings-slide-01..04`; `10/11` activos) + destello GPU `"Con Zentrelab"` (`2.8 s`), QA OK (`5fb94e7`, `READY`).
