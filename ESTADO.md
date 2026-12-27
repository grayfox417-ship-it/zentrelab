# ESTADO

- **Última actualización:** 2026-12-27 12:48
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). Sección **`05 / Casos reales`** comercial (proof-of-work + chips + CTAs claros a Spokes + **6 paletas base**, incluidas `3` pasteles: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`). **`10 / 11` slots visuales activos** (solo falta `spoke-dtc-hero`). Bloque `"Con Zentrelab"` en `#nosotros` con naranja `#D94E1F` y destello GPU `2.8 s`.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **`05 / Casos reales` (`oferta.ts`, `HubClient.tsx`):** encabezado comercial `"Sistemas reales, listos para vender."`, chips verificables en `fwp-24b` y `FORJAX`, CTAs claros (`Probar sitio en vivo ↗` / `Quiero algo similar →` + `Solución para tiendas →` / `Solución para empresas →`) y `6` paletas (`3` pasteles nuevas: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`).
  - **Regla operativa (`AGENTS.md`):** agregado bloque obligatorio de métricas al cierre en cada entrega.
  - **Base vigente:** `8` activos integrados (`10/11` activos, `hero.mp4` vertical + `spoke-industrial-hero.mp4` + `demo-forjax` + `savings-slide-01..04`) y destello GPU `"Con Zentrelab"` (`2.8 s`, `5fb94e7`, `READY`); `03 / Ahorro anual` + `demo-fwp24b` (`00dc79e`); controles `#reel` bajo video en móvil + FAQ `$0/mes` (`6ad78be`); pasarelas agnósticas (`f8f3a32`).
- **Verificación:**
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas.
  - QA headless `1280×800` y `375×812` en `/`: `05 / Casos reales`, `6` chips proof-of-work, CTAs `/marcas-dtc` y `/servicios-industriales`, `6` paletas (incl. pasteles), `0` overflow, `0` dimensiones visibles, `0` errores.
  - GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
- **Bloqueos / Pendientes manuales:**
  - **4 preguntas abiertas previas (Q1–Q4):** ubicación retrato `4:3` + recurso `spoke-dtc-hero`; metáfora en `#reel`; pilar `Lab` en `Zen + Central + Lab`; formato final de `03 / Ahorro anual` (comparando `Pack Base`/`Embudo Pro` + alternativas Año 1 y 2).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Recibir respuestas Q1–Q4 del usuario y revisar `05 / Casos reales` + 6 paletas en vivo.

## Historial reciente

- 2026-12-27: `05 / Casos reales` comercial (proof-of-work + CTAs claros + `3` paletas pastel: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`) + regla de métricas en `AGENTS.md`, QA OK y push `main`.
- 2026-12-27: Integrados `8` activos (`hero.mp4` vertical, `spoke-industrial-hero.mp4`, `demo-forjax`, `savings-slide-01..04`; `10/11` activos) + destello GPU `"Con Zentrelab"` (`2.8 s`), QA OK (`5fb94e7`, `READY`).
- 2026-12-26: `03 / Ahorro anual` rediseñado (12/24 meses + carrusel GPU `savings-slide-01..04`) + video `demo-fwp24b` (`3.02 MB` lossless + poster `46.6 KB`, lazy), QA OK (`00dc79e`, `READY`).
- 2026-12-26: Controles del reel bajo el video en móvil (`375×812`) + FAQ `$0/mes` sin `"planes gratuitos"` (`6ad78be`, `READY`).
- 2026-12-26: Oferta pública abierta a cualquier pasarela (`f8f3a32`, `READY`, `0` MP en `/`, `/marcas-dtc`, OG y SEO; checkout propio intacto en MP).
