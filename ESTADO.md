# ESTADO

- **Última actualización:** 2026-12-27 12:41
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **`10 / 11` slots visuales activos** (solo falta `spoke-dtc-hero`): `hero-showcase` ahora es video vertical `9:14` (`720×1280`, `2.33 MB`), `spoke-industrial-hero` es video `16:10` (`2.70 MB`), `demo-forjax` y `savings-slide-01..04` en WebP `< 120 KB`. Bloque `"Con Zentrelab"` en `#nosotros` destacado en **naranja `#D94E1F` con destello GPU `2.8 s`**.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **8 activos optimizados e integrados (`public/media/*`, `media.ts`, `HubClient.tsx`):**
    - `hero-showcase.mp4` (`3.37 → 2.33 MB`, `720×1280` `9:14` `max-w-[360px]`) + poster `27.9 KB`.
    - `spoke-industrial-hero.mp4` (`3.74 → 2.70 MB`, `1280×720`) + poster Atacama `96.0 KB`.
    - `demo-forjax.webp` (`107.7 KB`) + `savings-slide-01..04.webp` (`54.9 / 41.4 / 38.6 / 58.8 KB`).
  - **Destello GPU `"Con Zentrelab"` (`globals.css`, `AboutLabSection.tsx`):** columna y `3` beneficios en `#D94E1F` con `.zentrelab-gleam-fast` (`2.8 s`, escalonado `320 ms`, `0 B` JS, desactivado en `prefers-reduced-motion`).
  - **Base vigente:** `03 / Ahorro anual` 2 años + carrusel `savings-slide-01..04` + `demo-fwp24b` (`00dc79e`, `READY`); controles `#reel` bajo video en móvil + FAQ `$0/mes` (`6ad78be`); pasarelas agnósticas (`f8f3a32`); `Pack Catálogo Masivo` (`5ba6d97`).
- **Verificación:**
  - Auditoría `src/` (`54` archivos): `0` `Z-MEDIA`, `0` términos prohibidos, `0` librerías pesadas, `0` `gratuit|gratis` en público. GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `6.04 kB` / `137 kB`).
  - QA headless `1280×800` y `375×812`: `hero` `720×1280` (`rs: 4`), `gleam` (`4` nodos, `rgb(217, 78, 31)`, `2.8s`), `4` slides cargados, `demo-forjax` + `demo-fwp24b` OK, `/servicios-industriales` `1280×720` (`rs: 4`), `/admin` **`10 / 11 activos`**, `/fork1` móvil sin overflow, `0` errores.
- **Bloqueos / Pendientes manuales:**
  - **4 preguntas abiertas al usuario:** (Q1) ubicación retrato `4:3` (no sobrescrito `about-lab-static`) y recurso para `spoke-dtc-hero`; (Q2) copy de metáfora en `#reel`; (Q3) pilar `Lab` en `Zen + Central + Lab`; (Q4) rediseño aún más claro de `03 / Ahorro anual` (eligiendo `Pack Base` / `Embudo Pro` + otras alternativas Año 1 y 2).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Recibir respuestas Q1–Q4 para cerrar el retrato, `spoke-dtc-hero`, la metáfora del reel, el pilar `Lab` y la comparativa final de `03 / Ahorro anual`.

## Historial reciente

- 2026-12-27: Integrados `8` activos (`hero.mp4` vertical, `spoke-industrial-hero.mp4`, `demo-forjax`, `savings-slide-01..04`; `10/11` activos) + destello GPU `"Con Zentrelab"` (`2.8 s`), QA OK y push `main`.
- 2026-12-26: `03 / Ahorro anual` rediseñado (12/24 meses + carrusel GPU `savings-slide-01..04`) + video `demo-fwp24b` (`3.02 MB` lossless + poster `46.6 KB`, lazy), QA OK (`00dc79e`, `READY`).
- 2026-12-26: Controles del reel bajo el video en móvil (`375×812`) + FAQ `$0/mes` sin `"planes gratuitos"` (`6ad78be`, `READY`).
- 2026-12-26: Oferta pública abierta a cualquier pasarela (`f8f3a32`, `READY`, `0` MP en `/`, `/marcas-dtc`, OG y SEO; checkout propio intacto en MP).
- 2026-12-26: Rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`, `0` `Opción B` fuera de `/fork1`) + auditoría técnica prototipo FORJAX en `chatgpt.site`.
