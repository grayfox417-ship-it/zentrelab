# ESTADO

- **Última actualización:** 2026-12-27 13:13
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). **`11 / 11` slots visuales activos (`0` placeholders pendientes)**, retrato `4:3` en `Ver manifiesto →`, `#reel` con metáfora `01–04`, **`Zen + Central + Lab`** en `#nosotros` (`"Con Zentrelab"` naranja con destello GPU `2.8 s`), comparador visual híbrido **`A+B` en `03 / Ahorro anual`** para prospecto frío (`Pack Base` / `Embudo Pro` × `1 año` / `2 años` + barras acumuladas vs. 4 alternativas), `05 / Casos reales` + `6` paletas (`3` pasteles), `/fork1` congelado y `/admin` abierto temporal.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Q1–Q4 aplicados (`media.ts`, `SpokeClient.tsx`, `oferta.ts`, `HubClient.tsx`, `AboutLabSection.tsx`, `ShopifySavingsCalc.tsx`):**
    - `about-manifesto-portrait.webp` (`72.7 KB`, `1200×900`) integrado dentro del drawer `Ver manifiesto →` (`about-lab-static` intacto).
    - `spoke-dtc-hero` activado reusando `/media/hero-showcase.mp4` (`max-w-[360px]` `9:14` en `/marcas-dtc`) → **`11 / 11` activos**.
    - `#reel`: subtítulo explicativo + tira `01 Visitas · 02 Pagos · 03 Avisos · 04 Control`.
    - `#nosotros`: **`Zen + Central + Lab`** con `3` tarjetas iguales (`Sin enredos` / `Todo conectado` / `Hecho a medida`) + tabla `"Lo habitual"` vs. `"Con Zentrelab"` a ancho completo con destello GPU `2.8 s`.
    - `03 / Ahorro anual`: comparador visual unificado (`Pack Base` / `Embudo Pro` × `En 1 año` / `En 2 años`) con barras apiladas Año 1 + Año 2 frente a `Jumpseller / Shopify básico`, `WordPress + agencia`, `Wix Pro / Tienda con apps` y `Plataformas en dólares`.
  - **Base vigente:** `05 / Casos reales` + `3` paletas pastel + regla métricas (`f15d290`, `READY`); `8` activos + destello (`5fb94e7`); carrusel `savings-slide-01..04` + `demo-fwp24b` (`00dc79e`); controles `#reel` bajo video en móvil + FAQ `$0/mes` (`6ad78be`).
- **Verificación:**
  - Auditoría `src/` (`54` archivos): `0` `Z-MEDIA`, `0` términos prohibidos, `0` librerías pesadas, `0` `gratuit|gratis` en público. GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `6.75 kB` / `138 kB`).
  - QA headless `1280×800` y `375×812`: `#reel`, `Zen + Central + Lab`, retrato en drawer (`440×330`), comparador `5` filas (`Base 2a`, `Pro 2a`, `Pro 1a`), `/marcas-dtc` `720×1280` (`rs: 4`), `/admin` **`11 / 11 activos`**, `0` overflow, `0` dimensiones visibles, `0` errores.
- **Bloqueos / Pendientes manuales:**
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Revisar el sitio completo **`11 / 11` activo** en vivo y cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD` para proteger `/admin`).

## Historial reciente

- 2026-12-27: Q1–Q4 cerrados (`11/11` activos, retrato `72.7 KB` en `Ver manifiesto →`, `#reel` `01–04`, `Zen + Central + Lab`, comparador visual `A+B` `1a/2a`), QA OK y push `main`.
- 2026-12-27: `05 / Casos reales` comercial (proof-of-work + CTAs claros + `3` paletas pastel: `Rosa Cuarcita`, `Vainilla Solar`, `Salvia & Niebla`) + regla de métricas en `AGENTS.md`, QA OK (`f15d290`, `READY`).
- 2026-12-27: Integrados `8` activos (`hero.mp4` vertical, `spoke-industrial-hero.mp4`, `demo-forjax`, `savings-slide-01..04`; `10/11` activos) + destello GPU `"Con Zentrelab"` (`2.8 s`), QA OK (`5fb94e7`, `READY`).
- 2026-12-26: `03 / Ahorro anual` rediseñado (12/24 meses + carrusel GPU `savings-slide-01..04`) + video `demo-fwp24b` (`3.02 MB` lossless + poster `46.6 KB`, lazy), QA OK (`00dc79e`, `READY`).
- 2026-12-26: Controles del reel bajo el video en móvil (`375×812`) + FAQ `$0/mes` sin `"planes gratuitos"` (`6ad78be`, `READY`).
