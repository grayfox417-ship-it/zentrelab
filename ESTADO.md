# ESTADO

- **Última actualización:** 2026-12-26 12:39
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` + `NEXT_PUBLIC_SITE_URL` vía MCP, **`3/7`** slots integrados (**Hero `hero-showcase.webp` `16:10` + `#nosotros` estático `4:3` y reel dual `16:9` con carga lazy**).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - Setup Vercel (`get-started.md`): CLI `69.10.0` instalada (`Logged out` local; MCP `vercel-plugin_vercel` autenticado en `zmedia1`), `nodeVersion: 22.x`, `NEXT_PUBLIC_SITE_URL=https://zentrelab.vercel.app`. Upstash (`icfg_UQShvDnznSjz3ffEj7VVaU2I`) detectado sin conectar aún.
  - Nuevo `PLAN.md` preservado intacto en raíz.
  - **Hero `hero-showcase` (`16:10`):** nueva imagen oficial subida convertida a `public/media/hero-showcase.webp` (`1280×800`, **`48.1 KB`**, `q=0.86`, `RIFF/WEBP`, `priority: true`) para LCP instantáneo (`0` descargas de video pre-scroll).
  - **`#nosotros` `about-lab-static` (`4:3`):** `public/media/about-lab-static.webp` (`1200×900`, `60.4 KB`).
  - **`#nosotros` `about-lab-dynamic` (`16:9`):** reel dual armónico movido con `git mv` (`about-lab-console.mp4` `1.86 MB` `gain: 0.62` + `about-lab-nodes.mp4` `2.81 MB` `gain: 1.00`, ambos lossless `faststart` `1280×720` `AAC 48 kHz` + `about-lab-reel-poster.webp` `22.4 KB`), precarga lazy `rootMargin: 350px`, cross-fade `1.10 s` A/V equal-power en `8.65 s`, HUD `01 · Consola`/`02 · Nodos` + `Activar sonido`/`Sonido activo` (`44 px`). `about-lab-dynamic.webp` (`52.3 KB`) preservado en disco como respaldo.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.32 kB` / `135 kB` First Load JS, compartido `102 kB`).
  - QA headless CDP real (`1280×800` y `375×812`): `0` overflow (`1265/1265`, `375/375`), `preScrollBlobCount: 0`, Hero WebP `16:10` (`ratio: 1.604`/`1.606`), `#nosotros` static OK, lazy reel dual `1280×720` (`rs: 4`, `paused: false`), `HUD gap=230 px` desktop / `64 px` mobile, auto `01→02` (`v1Vol: 1`) + manual `02→01` (`v0Vol: 0.62`), `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis, webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario carga env vars/Upstash/webhook MP en Vercel + redeploy y entrega los `4/7` activos restantes (o avanza Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Hero `hero-showcase.webp` (`48.1 KB`, `16:10`, LCP) + reel dual `16:9` reubicado lazy a `#nosotros` (`about-lab-dynamic`), QA CDP real OK y push `main`.
- 2026-12-26: Reel dual armónico (`1.86 MB` + `2.81 MB` lossless, cross-fade `1.10 s` A/V equal-power, `f0a4681`, `READY` + HTTP `206`).
- 2026-12-26: Video Hero lossless `16:9` (`1.86 MB` `faststart` + póster `22.4 KB`, `7d49722`, `READY`).
- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros`, nuevo `PLAN.md` y deploy `1143ceb` (`READY`).
- 2026-12-26: Auditoría `src/` (`0` hits), `tsc` + `pnpm build` (`16/16`, GPU `6.86 KB`), QA headless `1280×800`/`375×812` y push `9036ed0`.
