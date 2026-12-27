# ESTADO

- **Última actualización:** 2026-12-27 14:09
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **Plan 03 renombrado a `Pack Gran Escala`** (dual catálogos/empresas), **spokes actualizados** (TIENDAS → `Embudo Pro`; EMPRESAS → `Pack Gran Escala` + `COTIZACIONES · WhatsApp filtrado`), **multicanal** (`Instagram, Facebook, TikTok o Google`) y **bullet Embudo Pro** afinado. **`11 / 11` slots activos**, bucle `MediaSlot.tsx` reparado (`69c4f41`), `/fork1` congelado y `/admin` abierto temporal.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Oferta y spokes (`oferta.ts`, `angulos.ts`, `HubClient.tsx`, `EmbeddedCheckoutDrawer.tsx`):** `Pack Catálogo Masivo` → **`Pack Gran Escala`** (bullets duales tienda/multi-área, mismos precios `$1.650.000+`/`$1.250.000`); `/marcas-dtc` → `Embudo Pro` (`14–21 días`); `/servicios-industriales` → `Pack Gran Escala` (`21–30 días`) + `COTIZACIONES · WhatsApp filtrado`; bullet `Embudo Pro` actualizado y menciones de canales ampliadas a `Instagram, Facebook, TikTok o Google`.
  - **Base vigente:** Fix bucle single-video `MediaSlot.tsx` (`69c4f41`, `READY`); `SavingsCarousel` GPU `translate3d` `01 ↔ 04` (`bb9e3e0`, `READY`); Q1–Q4 cerrados (`11/11` activos, `db0cabb`); `05 / Casos reales` + `3` paletas pastel (`f15d290`).
- **Verificación:**
  - Auditoría `src/` (sin `/fork1`): `AUDIT_HITS=0`. GPU `src/components/transitions/`: `9.101 B` bruto / `2.718 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `6.8 kB` / `139 kB`).
  - QA headless `1280×800` y `375×812`: `/`, `/marcas-dtc`, `/servicios-industriales` (incluida caja `WhatsApp filtrado` `111 px` sin recorte) y `/fork1` (`7.682` chars) OK; drawer `Solicitar evaluación Gran Escala` OK; `0` overflow, `0` errores.
- **Bloqueos / Pendientes manuales:**
  - Pregunta abierta al usuario sobre layout del slider (A: actual vitrina `1` a `1` / B: grilla `2×2` en PC + slider móvil / C: pares `2`-en-`2` en PC).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Confirmar si mantenemos la vitrina `1` a `1` (A) o pasamos a B/C; cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD`).

## Historial reciente

- 2026-12-27: `Pack Gran Escala` (dual), TIENDAS→`Embudo Pro`, EMPRESAS→`Pack Gran Escala` + `COTIZACIONES · WhatsApp filtrado`, multicanal `Instagram, Facebook, TikTok o Google` y bullet Embudo Pro afinado; QA OK (`1280×800`/`375×812`) y push `main`.
- 2026-12-27: Fix bucle single-video en `MediaSlot.tsx` (`blob:` sin revocación prematura, fallback MP4, wrap pre-cola AAC, watchdog y `visibilitychange`), QA OK en 4 videos + `#reel` (`69c4f41`, `READY`).
- 2026-12-27: Fix `SavingsCarousel` (`translate3d` GPU 1-a-1 en bucle `01 ↔ 04`, swipe móvil, alineación `<= 2 px` verificada en `1280×800` y `375×812`), QA OK (`bb9e3e0`, `READY`).
- 2026-12-27: Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB` en `Ver manifiesto →`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `1a/2a`), QA OK (`db0cabb`, `READY`).
- 2026-12-27: `05 / Casos reales` comercial (proof-of-work + CTAs claros + `3` paletas pastel: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`) + regla de métricas en `AGENTS.md`, QA OK (`f15d290`, `READY`).
