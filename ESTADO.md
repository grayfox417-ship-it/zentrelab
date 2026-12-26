# ESTADO

- **Última actualización:** 2026-12-26 13:06
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), `Node 22.x` + `NEXT_PUBLIC_SITE_URL` vía MCP, **`3/7`** slots integrados, `SiteHeader` pulido, **copy público simplificado a `4/10`** para emprendedores y **respaldo técnico `8/10` congelado en `/fork1`**.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Respaldo congelado `/fork1` (`noindex, nofollow`, fuera de `/sitemap.xml`):** `src/config/fork1-snapshot.ts`, `src/components/fork1/Fork1HubClient.tsx` y `src/app/fork1/page.tsx` preservando el copy técnico `8/10` original + link de retorno a `/`.
  - **Reescritura a copy `4/10`:** actualizados `oferta.ts`, `angulos.ts`, `layout.tsx`, `page.tsx`, `HubClient.tsx`, `AboutLabSection.tsx`, `SpokeClient.tsx`, `SiteFooter.tsx`, `ShopifySavingsCalc.tsx`, `QualifierFlow.tsx`, `ScopeCheckbox.tsx`, `EmbeddedCheckoutDrawer.tsx`, `media.ts` y `MediaSlot.tsx` (sin alterar precios, IDs, slugs ni descargos legales Ley N° 21.719 / netos / terceros Opción B / 2 rondas / cero garantías de retorno).
  - Previo en esta sesión: `SiteHeader` con fulgor GPU (`brandGleamSweep` + `brandPulseRing`), `Chile`, `Tiendas`/`Empresas` (`4d6c182`), Hero `hero-showcase.webp` (`48.1 KB`, `16:10`) + reel dual `16:9` lazy en `#nosotros` (`06895d2`), Vercel `Node 22.x` + `NEXT_PUBLIC_SITE_URL`.
- **Verificación:**
  - Auditoría `src/`: `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` páginas estáticas, 24 rutas (`/` `5.26 kB` / `136 kB`, `/fork1` `11.2 kB` / `138 kB`).
  - QA headless `29/29` (`1280×800` y `375×812`): `0` jerga técnica pesada en `/`, `/marcas-dtc` y `/servicios-industriales`; `#nosotros` 4 tabs + drawer `"Cómo trabajamos"` OK; `/fork1` conserva copy `8/10` (`Playbook`, `Patrón Axis`, `POST /v1/orders`) + `noindex, nofollow` + link a `/`; `/sitemap.xml` excluye `/fork1`; `0` overflow (`1265/1265`, `375/375`), `0` errores consola/excepciones/HTTP `>=400`.
- **Bloqueos / Pendientes manuales:**
  - `c:\Users\Pablo Zapata\Downloads\gemini-code-1798296024214.txt` no existía en disco; pendiente pegar su contenido si traía instrucciones extra fuera de `PLAN.md`.
  - Env vars manuales en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`, opc. `NEXT_PUBLIC_CONTACT_EMAIL`, `ADMIN_IGNORED_IPS`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Usuario revisa `/` (`4/10`) vs `/fork1` (`8/10`), carga env vars/Upstash/webhook MP en Vercel + redeploy y entrega los `4/7` activos restantes (o avanza Fase 2 `fwp-24b`/`FORJAX`).

## Historial reciente

- 2026-12-26: Copy público simplificado a `4/10` + respaldo congelado `/fork1` (`8/10`, `noindex`), QA `29/29` OK (`17/17` estáticas) y push `main`.
- 2026-12-26: Header pulido (fulgor GPU `brandGleamSweep` + halo en `Zentrelab`, solo `Chile`, `Tiendas`/`Empresas`), QA 4 viewports y deploy `4d6c182` (`READY`).
- 2026-12-26: Hero `hero-showcase.webp` (`48.1 KB`, `16:10`) + reel dual `16:9` lazy en `#nosotros` (`06895d2`, `READY` + HTTP `206`).
- 2026-12-26: Reel dual armónico (`1.86 MB` + `2.81 MB` lossless, cross-fade `1.10 s` A/V equal-power, `f0a4681`, `READY`).
- 2026-12-26: Vercel MCP (`Node 22.x` + `NEXT_PUBLIC_SITE_URL`), CLI `69.10.0`, `2/7` WebP `#nosotros`, nuevo `PLAN.md` y deploy `1143ceb` (`READY`).
