# ESTADO

- **Última actualización:** 2026-12-26 14:57
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). Sección **`03 / Ahorro anual`** rediseñada para dueños de negocio (`1A+2A+3A`: comparativa **12 y 24 meses** vs. Shopify/Jumpseller, Wix/WordPress + agencia, con Año 2 `$0 CLP` en Zentrelab + **carrusel GPU `savings-slide-01..04`** etiquetado para Gemini), **`demo-fwp24b` activo** (`3.02 MB` MP4 lossless + poster `46.6 KB`, lazy en `#demos`), controles del reel bajo el video en móvil, FAQ `$0/mes` sin `"planes gratuitos"`, oferta agnóstica de pasarela, **`Pack Catálogo Masivo`**, `/fork1` congelado y `/admin` abierto (`4 / 11 activos`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Video `demo-fwp24b` (`public/media/demo-fwp24b.{mp4,-poster.webp}`, `media.ts`, `MediaSlot.tsx`):** strip lossless `4.04 → 3.02 MB` (`44` `stco` patched, `faststart`, `1280×720`, `10.027 s`) + poster `46.6 KB`; corregido lazy load de videos únicos (`shouldAttachSources` solo si `priority`).
  - **`03 / Ahorro anual` (`oferta.ts`, `ShopifySavingsCalc.tsx`, `SavingsCarousel.tsx`, `HubClient.tsx`):** 3 escenarios claros (Año 1 + Año 2 + Total 2 años con ganador Zentrelab `$0` Año 2) + carrusel táctil CSS `scroll-snap` de `4` slots (`savings-slide-01..04`, `data-gemini-slot`/`data-gemini-role`/`data-media-spec`, `11` filas en `/admin`).
  - **Base vigente:** barra de controles `#reel` bajo el video en móvil + FAQ `$0/mes` sin `"planes gratuitos"` (`6ad78be`, `READY`); pasarelas agnósticas (`f8f3a32`); `Pack Catálogo Masivo` (`5ba6d97`).
- **Verificación:**
  - Auditoría `src/` (`54` archivos): `0` `Z-MEDIA`, `0` términos prohibidos, `0` librerías pesadas, `0` `gratuit|gratis` en público. GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `5.83 kB` / `137 kB`, `/admin` `5.14 kB` / `117 kB`).
  - QA headless `1280×800` y `375×812`: `0` dimensiones visibles, `0` overflow, `SavingsCarousel` `01/04 → 02/04`, `demo-fwp24b` lazy `src: null` → `blob:` `1280×720` (`rs: 4`), `/admin` `11` filas (`4 / 11 activos`), Spokes OK, `0` errores.
- **Bloqueos / Pendientes manuales:**
  - Pendientes `7/11` activos visuales: `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero` y `savings-slide-01..04` (listos para que Gemini los rellene según ficha en `/admin`).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`), redeploy y 1 prueba real de pago.
- **Siguiente paso inmediato:** Revisar `03 / Ahorro anual`, carrusel y `demo-fwp24b` en vivo; entregar los `4` activos `savings-slide-01..04` (y `demo-forjax` / Spokes) y configurar env vars/Upstash/webhook MP en Vercel.

## Historial reciente

- 2026-12-26: `03 / Ahorro anual` rediseñado (12/24 meses + carrusel GPU `savings-slide-01..04` para Gemini) + video `demo-fwp24b` (`3.02 MB` lossless + poster `46.6 KB`, lazy), QA OK y push `main`.
- 2026-12-26: Controles del reel bajo el video en móvil (`375×812`) + FAQ `$0/mes` sin `"planes gratuitos"` (`6ad78be`, `READY`).
- 2026-12-26: Oferta pública abierta a cualquier pasarela (`f8f3a32`, `READY`, `0` MP en `/`, `/marcas-dtc`, OG y SEO; checkout propio intacto en MP).
- 2026-12-26: Rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`, `0` `Opción B` fuera de `/fork1`) + auditoría técnica prototipo FORJAX en `chatgpt.site`.
- 2026-12-26: Reel elevado bajo Hero con `ScrollUnfold` GPU (`9.1 KB` bruto), sonido ON + `"Apagar sonido"` (fix Chromium `volume > 0`), QA Modo A+B OK (`2d0fc25`, `READY`).
