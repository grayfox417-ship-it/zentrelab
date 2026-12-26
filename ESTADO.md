# ESTADO

- **Última actualización:** 2026-12-26 13:50
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), rediseño **minimalista tipográfico** (`-44.7%` palabras vs `/fork1`), **Opción 1** en `#nosotros`, `0` dimensiones visibles en live (guardadas en `data-media-spec` + `/admin`), respaldo `8/10` congelado en `/fork1` y **`/admin` abierto temporalmente sin contraseña** (auto-bloquea al setear `ADMIN_PASSWORD`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Minimalismo tipográfico en `/`, `/marcas-dtc` y `/servicios-industriales`:** titulares grandes `Bricolage Grotesque`, más aire vertical, sin badge/tira redundante en Hero, 3 bullets cortos por plan, FAQs de 1–2 líneas, estilos compactos y copy cotidiano (`oferta.ts`, `angulos.ts`, `HubClient.tsx`, `SpokeClient.tsx`, `ShopifySavingsCalc.tsx`, `QualifierFlow.tsx`).
  - **`#nosotros` Opción 1 (`AboutLabSection.tsx`):** eliminado el párrafo largo de la vista principal y dejado **solo dentro del drawer `Ver manifiesto →`**; reemplazado por comparativa rápida de 3 filas *Lo habitual vs. Con Zentrelab*.
  - **Dimensiones ocultas (`MediaSlot.tsx`, `media.ts`):** `0` menciones visibles a ratios, `px`, `WebP`/`WebM`/`MP4`/`KB`; specs guardadas en atributos `data-slot`/`data-media-spec` y mostradas en tabla interna dentro de `/admin`. Placeholders muestran solo `slot.label` + `"Próximamente"`.
  - **`/admin` abierto temporal (`admin-auth.ts`, `stats/route.ts`, `actions/route.ts`, `AdminDashboard.tsx`):** `isAdminAuthorized` permite acceso temporal cuando `!ADMIN_PASSWORD`, con aviso en cabecera, enlaces a `/` y `/fork1`, y tabla `"Ficha técnica de medios"` (`7` slots). Se cierra solo al definir `ADMIN_PASSWORD` como `Secret` en Vercel.
  - Respaldo `/fork1` (`8/10`, `noindex, nofollow`, fuera de `/sitemap.xml`) intacto.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `4.31 kB` / `133 kB`, `/admin` `9.87 kB` / `116 kB`, `/fork1` `11.2 kB` / `136 kB`, Spokes `132 kB`).
  - QA headless `1280×800` y `375×812` en `/`, `/admin`, `/fork1`, `/marcas-dtc`, `/servicios-industriales`: `0` dimensiones visibles en páginas públicas, `data-media-spec` presente, `/` **`666` palabras** vs `/fork1` **`1205`** (`-44.7%`), `#nosotros` Opción 1 + manifiesto solo en drawer OK, `/admin` abierto (`openMode: true`, `1` tabla / `7` filas, `noindex, nofollow`), `0` overflow, `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago. (`gemini-code-1798296024214.txt` no existía en disco).
- **Siguiente paso inmediato:** Revisar `/`, `/admin` y `/fork1` en vivo; cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD` para proteger `/admin` tras revisar).

## Historial reciente

- 2026-12-26: UX tipográfica minimal (`-44.7%` palabras), Opción 1 en `#nosotros` (manifiesto solo en drawer), dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas) y push `main`.
- 2026-12-26: Copy público `4/10` + respaldo congelado `/fork1` (`8/10`, `noindex`), QA `29/29` OK (`17/17` estáticas) y deploy `ea9536c` (`READY`).
- 2026-12-26: Header pulido (fulgor GPU `brandGleamSweep` + halo en `Zentrelab`, solo `Chile`, `Tiendas`/`Empresas`) y deploy `4d6c182` (`READY`).
- 2026-12-26: Hero `hero-showcase.webp` (`48.1 KB`) + reel dual `16:9` lazy en `#nosotros` (`06895d2`, `READY` + HTTP `206`).
- 2026-12-26: Reel dual armónico (`1.86 MB` + `2.81 MB` lossless, cross-fade `1.10 s` A/V equal-power, `f0a4681`, `READY`).
