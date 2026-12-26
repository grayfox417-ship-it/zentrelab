# ESTADO

- **Última actualización:** 2026-12-26 14:25
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`). Oferta pública abierta a **cualquier pasarela de pagos** (0 menciones específicas de Mercado Pago en copy/SEO/OG; el cobro propio de Zentrelab sigue sobre Mercado Pago), plan **`Pack Catálogo Masivo`**, reel `#reel` bajo Hero (`ScrollUnfold` GPU + sonido ON), `#nosotros` Opción 1, `0` dimensiones visibles, `/fork1` congelado y `/admin` abierto temporal (auto-bloquea con `ADMIN_PASSWORD`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Pasarelas agnósticas en copy público y SEO (`HubClient.tsx`, `oferta.ts`, `angulos.ts`, `layout.tsx`, `page.tsx`, `marcas-dtc/page.tsx`, `opengraph-image.tsx`, `seo.ts`):** reemplazada toda mención pública de Mercado Pago por `"la pasarela de pagos que elijas/prefieras"`. Checkout propio de Zentrelab (`EmbeddedCheckoutDrawer.tsx`, `/api/payments/*`, `src/lib/mp.ts`, `/pend`, `/privacidad`) sigue cobrando vía Mercado Pago. `/fork1` y `PLAN.md` intactos.
  - **Rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`):** retirado `Opción B` en todo el sitio público (`0` coincidencias fuera de `/fork1`).
  - **Auditoría prototipo FORJAX (`chatgpt.site`):** nube pública Cloudflare/OpenAI sin login ni banner UI, pero atado a cuenta/créditos ChatGPT, sin backend real (`wa.me`/`mailto:`), sin SEO (`/robots.txt` y `/sitemap.xml` devuelven HTML `200`) y solape menor móvil en Hero.
- **Verificación:**
  - Auditoría `src/` para `Mercado Pago`: solo presente en checkout/backend/legal propios (`EmbeddedCheckoutDrawer.tsx`, `api/payments/*`, `lib/mp.ts`, `pend`, `privacidad`) y `/fork1`.
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas.
  - GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`). QA previa `2d0fc25` (`1280×800` y `375×812`): Modo A+B OK (`0` overflow/errores).
- **Bloqueos / Pendientes manuales:**
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Revisar `/` y `/marcas-dtc` en vivo; cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD`) y reutilizar logo/copy/WhatsApp de FORJAX para su demo real.

## Historial reciente

- 2026-12-26: Oferta pública abierta a cualquier pasarela (0 menciones MP en copy/SEO/OG; checkout propio de Zentrelab intacto en MP) y push `main`.
- 2026-12-26: Rename `Pack Catálogo Masivo` (`5ba6d97`, `READY`, `0` `Opción B` fuera de `/fork1`) + auditoría técnica prototipo FORJAX en `chatgpt.site`.
- 2026-12-26: Reel elevado bajo Hero con `ScrollUnfold` GPU (`9.1 KB` bruto), sonido ON + `"Apagar sonido"` (fix Chromium `volume > 0`), QA Modo A+B OK (`2d0fc25`, `READY`).
- 2026-12-26: UX tipográfica minimal (`-44.7%` palabras), Opción 1 en `#nosotros`, dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas, `5cd574e`, `READY`).
- 2026-12-26: Copy público `4/10` + respaldo congelado `/fork1` (`8/10`, `noindex`), QA `29/29` OK (`17/17` estáticas) y deploy `ea9536c` (`READY`).
