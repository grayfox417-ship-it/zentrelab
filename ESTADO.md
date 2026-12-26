# ESTADO

- **Última actualización:** 2026-12-26 11:24
- **Objetivo en curso:** Rebrand **Z-MEDIA → Zentrelab** (*Zen + Central*) y sección interactiva `#nosotros` verificados, auditados y publicados en `origin/main` (`grayfox417-ship-it/zentrelab.git`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 preservados en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - `node_modules` reconstruido con `pnpm.cmd install --frozen-lockfile` tras renombrar carpeta raíz (`pnpm-lock.yaml` intacto).
  - Limpiados los últimos residuos internos de `Z-MEDIA` en `src/components/HubClient.tsx` y `src/components/conversion/ShopifySavingsCalc.tsx`.
  - Sección `#nosotros` (`src/components/AboutLabSection.tsx`) y 2 nuevos slots (`about-lab-static` `4:3`, `about-lab-dynamic` `16:10`) integrados y verificados en vivo.
  - Repo Git sincronizado en `https://github.com/grayfox417-ship-it/zentrelab.git` (`main`).
- **Verificación:**
  - Auditoría `src/`: `0` coincidencias `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas prohibidas (`three`/`webgl`/`gsap`/`swup`/`barba`).
  - Presupuesto GPU (`src/components/transitions/`): `6.86 KB` bruto (`7026 B`) / `2.96 KB` gzip (`3034 B`) — bajo `< 15 KB`.
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `16/16` páginas estáticas, 23 rutas (`/` `5.3 kB` / `132 kB` First Load JS, compartido `102 kB`).
  - HTTP/SEO: `/robots.txt` `200`, `/sitemap.xml` `200` (`0` `z-media`), `/opengraph-image` `200` (`image/png`, `57396 B`), `/api/checkout-config` `200`, `/wa` `307` + `X-Robots-Tag: noindex, nofollow` (fallback sin env y redirect `https://wa.me/...` con `WHATSAPP_PHONE`).
  - QA headless Chrome `1280×800` y `375×812` en `/`, `/marcas-dtc`, `/servicios-industriales`: `0` overflow (`1265/1265`, `375/375`), `0` errores consola/excepciones/HTTP `>=400`, branding `Zentrelab` OK (`0` `Z-MEDIA`).
  - `#nosotros`: 4 tabs interactivos (`01 · Tráfico`..`04 · Métricas`), 2 slots visibles (`about-lab-static` `546×409`/`343×257`, `about-lab-dynamic` `546×341`/`343×214`), drawer `NativeDrawer` abre/cierra sin overflow y restaura `body.style.overflow`.
- **Bloqueos / Pendientes para cierre Fase 1 (deploy live):**
  - Importar `grayfox417-ship-it/zentrelab` en Vercel (`Framework: Next.js`, `Node 22.x`) y cargar env vars (`MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` como `Secret`; `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, `NEXT_PUBLIC_SITE_URL` como `Config`; Upstash Redis opcional).
  - Generar activos visuales (7 slots en `src/config/media.ts`, incluidos `about-lab-static` y `about-lab-dynamic`) y correr 1 prueba real de pago.
- **Siguiente paso inmediato:** Importar `grayfox417-ship-it/zentrelab` en Vercel, cargar env vars y validar checklist en vivo (`HTTP 200/206`, `/wa` `307`, `/api/checkout-config`).

## Historial reciente

- 2026-12-26: Auditoría `src/` (`0` hits), `tsc` + `pnpm build` (`16/16`, GPU `6.86 KB`), QA headless `1280×800`/`375×812` (`/` `#nosotros` + Spokes + SEO + `/wa`) y push a `zentrelab.git` (`main`).
- 2026-12-26: Rebrand **Z-MEDIA → Zentrelab** en `.md`, código y `ZVault`, más sección interactiva `#nosotros` (`AboutLabSection.tsx` + 2 `MediaSlot` estático/dinámico).
- 2026-12-26: `README.md`, SEO técnico completo (`og:image`, JSON-LD, `robots`, `sitemap`, `icon`, `noindex` `/wa`) y push previo (`z-media`).
- 2026-12-26: Fase 1 completa en P1 (Hub, Spokes, `MediaSlot`, MP `POST /v1/orders`, Resend, Redis/Lua, `/admin`, legales, `/wa`).
- 2026-12-26: Fase 0 ejecutada: Next.js + `pnpm`, `z-media-vault` (`27.56 KB`), 3 propuestas GPU (`2.96 KB` gzip).
