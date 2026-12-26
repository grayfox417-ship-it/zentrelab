# ESTADO

- **Última actualización:** 2026-12-26 14:20
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), plan renombrado a **`Pack Catálogo Masivo`** (sin sufijo `Opción B`), reel dual **elevado bajo Hero** (`#reel`) con `ScrollUnfold` GPU + **sonido ON** (`"Apagar sonido"`), `#nosotros` Opción 1, `0` dimensiones visibles en live (`data-media-spec` + `/admin`), respaldo `8/10` congelado en `/fork1` y **`/admin` abierto temporalmente sin contraseña** (auto-bloquea al setear `ADMIN_PASSWORD`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Rename `Pack Catálogo Masivo` (`oferta.ts`, `HubClient.tsx`, `EmbeddedCheckoutDrawer.tsx`):** retirado el sufijo `Opción B` en todo el sitio público (`/fork1` y `PLAN.md` intactos).
  - **Auditoría prototipo FORJAX (`chatgpt.site`):** vive en nube pública Cloudflare/OpenAI (`HTTP 200`, sin login ni banner UI), pero atado a cuenta/créditos de ChatGPT, sin backend real (`wa.me`/`mailto:`), sin SEO (`/robots.txt` y `/sitemap.xml` devuelven HTML `200`, sin `og:*`/`canonical`/JSON-LD/legales) y con solape menor de barra fija móvil en el Hero.
  - **Base vigente:** reel `#reel` bajo Hero (`ScrollUnfold` GPU `9.1 KB` bruto, sonido ON + fix Chromium `volume > 0`, `2d0fc25` `READY`), minimalismo tipográfico (`-44.7%` palabras vs `/fork1`), `#nosotros` Opción 1, dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas).
- **Verificación:**
  - Auditoría `src/`: `0` `Opción B` fuera de `/fork1`, `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas.
  - QA previa `2d0fc25` (`1280×800` y `375×812`): Modo A+B OK (`0` overflow/errores), live `/` `200`, `/fork1` `200`, `/admin` `200`, ambos MP4 `206`.
- **Bloqueos / Pendientes manuales:**
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Revisar `Pack Catálogo Masivo` y `#reel` en vivo; reutilizar logo/copy/WhatsApp de FORJAX para construir la demo real en Vercel y cargar env vars/Upstash/webhook MP.

## Historial reciente

- 2026-12-26: Rename `Pack Catálogo Masivo` (0 `Opción B` fuera de `/fork1`) + auditoría técnica prototipo FORJAX en `chatgpt.site` y push `main`.
- 2026-12-26: Reel elevado bajo Hero con `ScrollUnfold` GPU (`9.1 KB` bruto), sonido ON + `"Apagar sonido"` (fix Chromium `volume > 0`), QA Modo A+B OK (`2d0fc25`, `READY`).
- 2026-12-26: UX tipográfica minimal (`-44.7%` palabras), Opción 1 en `#nosotros`, dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas, `5cd574e`, `READY`).
- 2026-12-26: Copy público `4/10` + respaldo congelado `/fork1` (`8/10`, `noindex`), QA `29/29` OK (`17/17` estáticas) y deploy `ea9536c` (`READY`).
- 2026-12-26: Header pulido (fulgor GPU `brandGleamSweep` + halo en `Zentrelab`, solo `Chile`, `Tiendas`/`Empresas`) y deploy `4d6c182` (`READY`).
