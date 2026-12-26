# ESTADO

- **Última actualización:** 2026-12-26 12:10
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` + `NEXT_PUBLIC_SITE_URL` vía MCP, y **`3/7`** activos visuales integrados (Hero video lossless `16:9` + `2/2` WebP en `#nosotros`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - Setup Vercel (`get-started.md`): CLI `69.10.0` instalada (CLI local `Logged out`; MCP `vercel-plugin_vercel` autenticado en `zmedia1`), `nodeVersion: 22.x`, `NEXT_PUBLIC_SITE_URL=https://zentrelab.vercel.app` (`plain`, prod/prev/dev). Upstash (`icfg_UQShvDnznSjz3ffEj7VVaU2I`) detectado sin conectar aún.
  - Nuevo `PLAN.md` copiado por el usuario preservado intacto en raíz.
  - `2/7` WebP en `#nosotros` (`public/media/about-lab-static.webp` `1200×900` `60.4 KB`, `about-lab-dynamic.webp` `1280×800` `52.3 KB`).
  - `3/7` Video Hero `hero-showcase` (`16:9` `aspect-video`): MP4 stripping lossless `uuid`+`free` (`2.88 MB → 1.86 MB`, `-35.5%`, `faststart`, `stco_patched=44`, `avc1` `1280×720` + `mp4a` `48 kHz` estéreo intactos) + póster `hero-showcase-poster.webp` (`22.4 KB`).
  - `src/components/MediaSlot.tsx`: buffer en RAM vía `Blob` URL (`seamlessLoop`) para bucle sin microtirones de red, micro-envolvente `smoothstep` en inicio/fin de ciclo y fade-in de `220 ms` al desmutear, control editorial P1 `"Activar sonido"` / `"Sonido activo"` (`44 px`) y respeto a `prefers-reduced-motion`.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.3 kB` / `134 kB` First Load JS, compartido `102 kB`).
  - QA headless `1280×800` y `375×812`: `#nosotros` 2 WebP OK; Hero `<video>` `1280×720`, `blob: true`, `readyState: 4`, `dur: 10.027s`, `loop: true`, ratio `1.78`, toggle de sonido `44 px` OK, `0` overflow (`1265/1265`, `375/375`), `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis, webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario carga env vars/Upstash/webhook MP en Vercel + redeploy y entrega los `4/7` activos restantes (o avanza Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Video Hero lossless `16:9` (`1.86 MB` `faststart` + póster `22.4 KB`), loop RAM `Blob` + audio preservado con micro-fade (`MediaSlot.tsx`), QA OK y push `main`.
- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros` (`60.4 KB`/`52.3 KB`), nuevo `PLAN.md` y deploy `1143ceb` (`READY`).
- 2026-12-26: Auditoría `src/` (`0` hits), `tsc` + `pnpm build` (`16/16`, GPU `6.86 KB`), QA headless `1280×800`/`375×812` y push `9036ed0`.
- 2026-12-26: Rebrand **Z-MEDIA → Zentrelab** en `.md`, código y `ZVault`, más `#nosotros` (`AboutLabSection.tsx`).
- 2026-12-26: `README.md`, SEO técnico completo (`og:image`, JSON-LD, `robots`, `sitemap`, `icon`, `noindex` `/wa`).
