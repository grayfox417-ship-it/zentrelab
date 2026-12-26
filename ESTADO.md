# ESTADO

- **Última actualización:** 2026-12-26 12:26
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` + `NEXT_PUBLIC_SITE_URL` vía MCP, **`3/7`** slots integrados (**Hero reel armónico de 2 planos `16:9`** + `2/2` WebP en `#nosotros`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - Setup Vercel (`get-started.md`): CLI `69.10.0` instalada (`Logged out` local; MCP `vercel-plugin_vercel` autenticado en `zmedia1`), `nodeVersion: 22.x`, `NEXT_PUBLIC_SITE_URL=https://zentrelab.vercel.app`. Upstash (`icfg_UQShvDnznSjz3ffEj7VVaU2I`) detectado sin conectar aún.
  - Nuevo `PLAN.md` copiado por el usuario preservado intacto en raíz.
  - `#nosotros` (`2/7`): `about-lab-static.webp` (`1200×900`, `60.4 KB`) y `about-lab-dynamic.webp` (`1280×800`, `52.3 KB`).
  - Hero `hero-showcase` (`3/7`, reel dual armónico `16:9` `~17.3 s`/ciclo): Clip 1 `hero-showcase.mp4` (`2.88 → 1.86 MB`, `-35.5%`, `-24.41 dB` RMS → `gain: 0.62`) + Clip 2 `hero-showcase-nodes.mp4` (`3.83 → 2.81 MB`, `-26.7%`, `-30.26 dB` RMS → `gain: 1.00`), ambos lossless `faststart` (`1280×720`, `avc1` + `AAC 48 kHz` estéreo intactos) + `hero-showcase-poster.webp` (`22.4 KB`).
  - `src/components/MediaSlot.tsx` (`DualVideoReel`): carga secuencial a RAM (`Blob` URL), cross-fade `1.10 s` en GPU (`opacity` `smoothstep`) + audio equal-power (`cos`/`sin`) disparado en `8.65 s` (antes del cierre AAC `10.027 s`), desbloqueo dual de audio en móviles, HUD interactivo `01 · Consola` / `02 · Nodos` (`44 px`) + `Activar sonido` / `Sonido activo` (`44 px`), respeto a `prefers-reduced-motion`.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.3 kB` / `135 kB` First Load JS, compartido `102 kB`).
  - QA headless con clics reales CDP (`1280×800` y `375×812`): `0` overflow (`1265/1265`, `375/375`), `HUD gap=128 px` desktop / `64 px` mobile, dual blobs `1280×720` (`rs: 4`), unmute dual OK, auto cross-fade `01→02` (`v1Opacity: 1`, `v1Vol: 1`, `v1Paused: false`), manual `02→01` (`v0Opacity: 1`, `v0Vol: 0.62`, `v0Paused: false`), `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis, webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario carga env vars/Upstash/webhook MP en Vercel + redeploy y entrega los `4/7` activos restantes (o avanza Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Reel dual armónico Hero (`1.86 MB` + `2.81 MB` lossless, cross-fade `1.10 s` A/V equal-power, `gain 0.62/1.00`, HUD `01/02`), QA CDP real OK y push `main`.
- 2026-12-26: Video Hero lossless `16:9` (`1.86 MB` `faststart` + póster `22.4 KB`), loop RAM `Blob` + audio preservado (`7d49722`, `READY` + HTTP `206`).
- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros`, nuevo `PLAN.md` y deploy `1143ceb` (`READY`).
- 2026-12-26: Auditoría `src/` (`0` hits), `tsc` + `pnpm build` (`16/16`, GPU `6.86 KB`), QA headless `1280×800`/`375×812` y push `9036ed0`.
- 2026-12-26: Rebrand **Z-MEDIA → Zentrelab** en `.md`, código y `ZVault`, más `#nosotros` (`AboutLabSection.tsx`).
