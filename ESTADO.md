# ESTADO

- **Última actualización:** 2026-12-27 14:39
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **Hero ampliado `5:4`** (`635×508` PC / `335×268` móvil; kit local gitignoreado `branding-kit/` con `18` activos), **transición sticky GPU en `#nosotros`** (`Comparativa → Zen + Central + Lab y módulos`), **`02 / Planes` justificado y tipografía ampliada** (nuevo copy `Embudo Pro` / `Pack Gran Escala` con `"Todo lo del Pack Embudo Pro"` primero) y **spokes `Error habitual` vs `Con Zentrelab` con brillo centelleante** (`0` `"prod."`). **`11 / 11` slots activos**, `/fork1` congelado y `/admin` abierto temporal.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Ajustes UI/UX finales (`media.ts`, `oferta.ts`, `angulos.ts`, `HubClient.tsx`, `AboutLabSection.tsx`, `SpokeClient.tsx`, `.gitignore`):** `hero-showcase` `aspect-[5/4]` (`1600×1280` WebP / `1280×1024` MP4) + `branding-kit/` local (`18` activos + `index.html` + `BRANDING-SPEC.md`, gitignoreado); `#nosotros` `scroll-mt-[72px]` + runway sticky GPU (`s2OverflowY: -72 px` PC / `-75 px` móvil); `02 / Planes` `max-w-7xl` justificado + fuentes `+2` niveles y copy mejorado (`Embudo Pro` / `Pack Gran Escala`); `/marcas-dtc` `1–15 productos` (sin `prod.`) y ambos spokes con `✕ Error habitual` vs `✓ Con Zentrelab` en `#D94E1F` con `.zentrelab-gleam-fast` (`21/19 px > 16 px`).
  - **Base vigente:** `Pack Gran Escala` + spokes + multicanal (`eb016b6`, `READY`); fix bucle single-video `MediaSlot.tsx` (`69c4f41`, `READY`); `SavingsCarousel` GPU `translate3d` (`bb9e3e0`, `READY`).
- **Verificación:**
  - Auditoría: `PROD_ABBR_HITS=0`, `GIT_IGNORED=branding-kit`, GPU `src/components/transitions/` = `9.101 B` bruto / `2.718 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `7.96 kB` / `140 kB`).
  - QA Chrome headless `1280×800` y `375×812`: Hero `635×508` / `335×268` (`ratio 1.25`), clic header `Nosotros` (`secTop: 72 px`), sticky Fase 2 (`s2OverflowY: -72 / -75 px`, tab `Pagos` OK), Planes justificados (`17/42 px` PC, `16/38 px` móvil), spokes OK (`0` overflow, `0` errores).
- **Bloqueos / Pendientes manuales:**
  - Confirmar si se mantiene el copy live de `Embudo Pro` / `Pack Gran Escala` o se adopta una de las `2` variantes propuestas; reemplazar `hero-showcase` con nueva pieza `5:4` (`1600×1280 px` WebP/PNG o `1280×1024 px` MP4) desde `branding-kit/`; layout opcional de `SavingsCarousel` (A/B/C).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Definir branding real y nuevo Hero `5:4` con `branding-kit/index.html`, confirmar copy de Planes (live vs alternativas) y completar env vars/Upstash/webhook MP en Vercel.

## Historial reciente

- 2026-12-27: Hero `5:4` ampliado + `branding-kit/` local (`18` activos), `#nosotros` sticky GPU (`s2OverflowY: -72/-75 px`), `02 / Planes` justificado/+2 fuentes y copy, spokes `Error habitual` vs `Con Zentrelab` con brillo (`0` `"prod."`); QA OK y push `main`.
- 2026-12-27: `Pack Gran Escala` (dual), TIENDAS→`Embudo Pro`, EMPRESAS→`Pack Gran Escala` + `COTIZACIONES · WhatsApp filtrado`, multicanal `Instagram, Facebook, TikTok o Google` y bullet Embudo Pro afinado (`eb016b6`, `READY`).
- 2026-12-27: Fix bucle single-video en `MediaSlot.tsx` (`blob:` sin revocación prematura, fallback MP4, wrap pre-cola AAC, watchdog y `visibilitychange`), QA OK en 4 videos + `#reel` (`69c4f41`, `READY`).
- 2026-12-27: Fix `SavingsCarousel` (`translate3d` GPU 1-a-1 en bucle `01 ↔ 04`, swipe móvil, alineación `<= 2 px` verificada en `1280×800` y `375×812`), QA OK (`bb9e3e0`, `READY`).
- 2026-12-27: Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB` en `Ver manifiesto →`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `1a/2a`), QA OK (`db0cabb`, `READY`).
