# ESTADO

- **Última actualización:** 2026-12-26 14:46
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). Controles del reel `#reel` **debajo del video en móvil** (sin tapar la imagen en `375×812`), FAQ `"¿De verdad parte en $0/mes?"` enfocada en **arquitectura ligera** (0 menciones a `"planes gratuitos"`), oferta pública abierta a **cualquier pasarela de pagos** (`f8f3a32` `READY`), plan **`Pack Catálogo Masivo`**, `#nosotros` Opción 1, `0` dimensiones visibles, `/fork1` congelado y `/admin` abierto temporal (auto-bloquea con `ADMIN_PASSWORD`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Barra móvil de controles `#reel` (`MediaSlot.tsx`):** en `< 640px` los botones de plano y sonido quedan en barra oscura bajo el marco `16:9` (`0` solape); en `>= 640px` flotan abajo como antes.
  - **FAQ `$0/mes` (`oferta.ts`):** eliminada la mención a `"planes gratuitos"`; reemplazada por `"Nuestra arquitectura ligera elimina servidores costosos y licencias mensuales de arriendo..."`.
  - **Base vigente:** pasarelas agnósticas en copy/SEO/OG (`f8f3a32`, `READY`), rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`), `#reel` con `ScrollUnfold` GPU + sonido ON (`2d0fc25`, `READY`).
- **Verificación:**
  - Auditoría `src/` (`gratuit|gratis` en público): `0` coincidencias (solo tooltip interno en `AdminDashboard.tsx` y `/fork1`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas.
  - QA headless `375×812` y `1280×800`: móvil `videoRect.bottom <= btnRect.top` (`0` solape), botones `>= 44 px`, `gap > 4 px`; desktop botones flotantes dentro del video; FAQ actualizada OK; `0` overflow/errores.
- **Bloqueos / Pendientes manuales:**
  - **Pendiente respuesta del usuario (4 preguntas):** rediseño de `03 / Ahorro anual` con comparativa clara (12 y 24 meses) + carrusel táctil de slots etiquetados para Gemini (`savings-slide-01..04`).
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Recibir respuestas sobre las 4 preguntas de `03 / Ahorro anual` para rediseñar la calculadora + carrusel de slots etiquetados para Gemini.

## Historial reciente

- 2026-12-26: Controles del reel bajo el video en móvil (`375×812`) + FAQ `$0/mes` sin `"planes gratuitos"` (enfoque arquitectura ligera), QA OK y push `main`.
- 2026-12-26: Oferta pública abierta a cualquier pasarela (`f8f3a32`, `READY`, `0` MP en `/`, `/marcas-dtc`, OG y SEO; checkout propio intacto en MP).
- 2026-12-26: Rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`, `0` `Opción B` fuera de `/fork1`) + auditoría técnica prototipo FORJAX en `chatgpt.site`.
- 2026-12-26: Reel elevado bajo Hero con `ScrollUnfold` GPU (`9.1 KB` bruto), sonido ON + `"Apagar sonido"` (fix Chromium `volume > 0`), QA Modo A+B OK (`2d0fc25`, `READY`).
- 2026-12-26: UX tipográfica minimal (`-44.7%` palabras), Opción 1 en `#nosotros`, dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas, `5cd574e`, `READY`).
