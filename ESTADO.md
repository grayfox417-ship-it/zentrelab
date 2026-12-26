# ESTADO

- **Última actualización:** 2026-12-26 11:55
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` y `NEXT_PUBLIC_SITE_URL` configurados vía MCP, y `2/7` activos visuales WebP integrados en `#nosotros`.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - Setup Vercel (`get-started.md`): CLI `vercel` `69.10.0` instalada (CLI local `Logged out`; plugin/MCP `vercel-plugin_vercel` autenticado en `zmedia1`).
  - Proyecto Vercel `zentrelab` actualizado vía MCP: `nodeVersion: 22.x`, `framework: nextjs`, y env `NEXT_PUBLIC_SITE_URL=https://zentrelab.vercel.app` (`plain`, `production`/`preview`/`development`). Integración Upstash (`icfg_UQShvDnznSjz3ffEj7VVaU2I`) detectada en team `zmedia1`, aún sin conectar al proyecto.
  - Nuevo `PLAN.md` copiado por el usuario preservado intacto en raíz.
  - 2 activos de `#nosotros` convertidos a WebP (`< 120 KB`) e integrados en `src/config/media.ts`: `public/media/about-lab-static.webp` (`1200×900`, `60.4 KB`, `type: "image"`) y `public/media/about-lab-dynamic.webp` (`1280×800`, `52.3 KB`, `type: "image"` + `poster`).
- **Verificación:**
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.3 kB` / `132 kB` First Load JS, compartido `102 kB`).
  - QA headless `#nosotros` (`1280×800` y `375×812`): ambos `<img>` cargados con `next/image` (`complete: true`, `natW > 0`), `0` overflow (`1265/1265`, `375/375`), `0` errores consola/excepciones/HTTP `>=400`.
  - Baseline live previo al push: `/`, `/marcas-dtc`, `/servicios-industriales`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/api/checkout-config` en `200`; `/wa` en `307` (`?wa=pendiente#calificador`); `mpConfigured/resendConfigured/redisConfigured/waConfigured: false`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco al leerlo; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis a `zentrelab`, configurar Webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `5/7` activos visuales (`hero-showcase`, `demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario carga secretos/contacto en Vercel + conecta Upstash + webhook MP + redeploy, y envía los `5/7` activos restantes (o avanza con Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros` (`60.4 KB`/`52.3 KB`), nuevo `PLAN.md`, `tsc`/`build`/QA OK y push `main`.
- 2026-12-26: Auditoría `src/` (`0` hits), `tsc` + `pnpm build` (`16/16`, GPU `6.86 KB`), QA headless `1280×800`/`375×812` y push `9036ed0` a `zentrelab.git`.
- 2026-12-26: Rebrand **Z-MEDIA → Zentrelab** en `.md`, código y `ZVault`, más `#nosotros` (`AboutLabSection.tsx`).
- 2026-12-26: `README.md`, SEO técnico completo (`og:image`, JSON-LD, `robots`, `sitemap`, `icon`, `noindex` `/wa`).
- 2026-12-26: Fase 1 completa en P1 (Hub, Spokes, `MediaSlot`, MP `POST /v1/orders`, Resend, Redis/Lua, `/admin`, legales, `/wa`).
