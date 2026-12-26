# ESTADO

- **Última actualización:** 2026-12-26 12:50
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` + `NEXT_PUBLIC_SITE_URL` vía MCP, **`3/7`** slots integrados (Hero `hero-showcase.webp` `16:10` + `#nosotros` estático `4:3` y reel dual `16:9` lazy) y `SiteHeader` pulido (fulgor GPU, `Chile`, `Tiendas`/`Empresas`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - Setup Vercel (`get-started.md`): CLI `69.10.0` (`Logged out` local; MCP `vercel-plugin_vercel` en `zmedia1`), `nodeVersion: 22.x`, `NEXT_PUBLIC_SITE_URL=https://zentrelab.vercel.app`. Upstash (`icfg_UQShvDnznSjz3ffEj7VVaU2I`) detectado sin conectar.
  - Hero `hero-showcase.webp` (`1280×800`, `48.1 KB`, `16:10` LCP) + `#nosotros` `about-lab-static.webp` (`60.4 KB`, `4:3`) + reel dual `16:9` lazy (`about-lab-console.mp4` `1.86 MB` `gain: 0.62` + `about-lab-nodes.mp4` `2.81 MB` `gain: 1.00`, `about-lab-reel-poster.webp` `22.4 KB`).
  - `SiteHeader.tsx` + `globals.css`: fulgor diagonal sutil CSS GPU en `Zentrelab` (`brandGleamSweep` con `clip-path`/`opacity`, `5.8 s`) + punto `#D94E1F` con halo (`brandPulseRing` `transform`/`opacity`, `3.6 s`), `0 B` JS extra, desactivado con `prefers-reduced-motion`.
  - Ubicación en header simplificada a **`Chile`**; navegación actualizada a **`Tiendas`** (`/marcas-dtc`) y **`Empresas`** (`/servicios-industriales`) con `whitespace-nowrap`. Copy alineado en subtítulo del Hero (`HubClient.tsx`) y enlaces de `SiteFooter.tsx`.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.32 kB` / `136 kB` First Load JS, compartido `102 kB`).
  - QA headless 4 viewports (`1280×800`, `1024×768`, `768×1024`, `375×812`): `0` overflow, `hdrH=73 px`, todos los links `h=44 px` en 1 fila, `gap=429/286/105/102 px`, animaciones `brandGleamSweep` + `brandPulseRing` activas, `0` `Antofagasta`/`DTC`/`B2B` en header, `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis, webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario carga env vars/Upstash/webhook MP en Vercel + redeploy y entrega los `4/7` activos restantes (o avanza Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Header pulido (fulgor GPU `brandGleamSweep` + halo en `Zentrelab`, solo `Chile`, `Tiendas`/`Empresas`), Hero/Footer alineados, QA 4 viewports OK y push `main`.
- 2026-12-26: Hero `hero-showcase.webp` (`48.1 KB`, `16:10`) + reel dual `16:9` lazy en `#nosotros` (`06895d2`, `READY` + HTTP `206`).
- 2026-12-26: Reel dual armónico (`1.86 MB` + `2.81 MB` lossless, cross-fade `1.10 s` A/V equal-power, `f0a4681`, `READY`).
- 2026-12-26: Video Hero lossless `16:9` (`1.86 MB` `faststart` + póster `22.4 KB`, `7d49722`, `READY`).
- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros`, nuevo `PLAN.md` y deploy `1143ceb` (`READY`).
