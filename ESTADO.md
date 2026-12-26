# ESTADO

- **Última actualización:** 2026-12-26 10:27
- **Objetivo en curso:** Fase 0 cerrada y Fase 1 lista en GitHub (`grayfox417-ship-it/z-media`, rama `main`); lista para importar en Vercel y cargar variables.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 preservados en `../z-media-vault`.
- **Completado en esta sesión:**
  - Creado `README.md` profesional (mapa de rutas, P1, SEO, tabla de envs Vercel `Secret`/`Config`, comandos PS 5.1).
  - Implementado SEO técnico completo: `src/lib/seo.ts` (JSON-LD `ProfessionalService`/`WebSite`/`FAQPage`/`Service`/`BreadcrumbList`), `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx` (`1200×630` PNG), `src/app/icon.tsx` (`32×32` PNG), `metadataBase`, `canonical` + `og:image` explícito en `/`, `/marcas-dtc`, `/servicios-industriales`, `/privacidad`, `/terminos`, y `X-Robots-Tag: noindex, nofollow` en `/wa`.
  - Configurado autor Git local vinculado a GitHub/Vercel (`grayfox417-ship-it <grayfox417@gmail.com>`), integrado `origin/main` (`--allow-unrelated-histories -X ours`) y ejecutado `git push -u origin main`.
- **Verificación:**
  - `grep` prohibidos: `0` | `npx.cmd tsc --noEmit` + `pnpm.cmd build`: OK (`16/16` rutas estáticas + APIs).
  - SEO local: `/robots.txt` `200` (`Disallow: /admin`), `/sitemap.xml` `200` (excluye `/admin` y `/wa`), `/opengraph-image` `200` (`57.7 KB` PNG), `/icon` `200` (`455 B` PNG), `/wa` `307` (`noindex, nofollow`).
  - `og:image=true` y `canonical=true` en `/`, `/marcas-dtc`, `/servicios-industriales`, `/privacidad`, `/terminos`; JSON-LD presente en Hub y Spokes.
  - QA previa Fase 1 (`1280×800` y `375×812`): `0` overflow, `0` errores de consola, transiciones GPU `6.86 KB` bruto / `2.96 KB` gzip.
- **Bloqueos / Pendientes para cierre Fase 1 (deploy live):**
  - Importar `grayfox417-ship-it/z-media` en Vercel (`Framework: Next.js`, `Node 22.x`).
  - Cargar env vars en Vercel: `MP_ACCESS_TOKEN` (`Secret`), `MP_WEBHOOK_SECRET` (`Secret`), `NEXT_PUBLIC_MP_PUBLIC_KEY` (`Config`), `RESEND_API_KEY` (`Secret`), `ADMIN_PASSWORD` (`Secret`), `WHATSAPP_PHONE` (`Config`), `CONTACT_EMAIL` (`Config`), `NEXT_PUBLIC_SITE_URL` (`Config`) + Upstash Redis opcional.
  - Generar activos visuales temporales (Nano Banana) para los 5 slots de `src/config/media.ts` y correr 1 prueba real de pago final.
- **Siguiente paso inmediato:** Importar repo en Vercel, conectar envs y ejecutar checklist en vivo (`200`/`206`/`307`/`/api/checkout-config`) + activos de imagen en `public/media/`.

## Historial reciente

- 2026-12-26: `README.md`, SEO técnico completo (`og:image`, JSON-LD, `robots`, `sitemap`, `icon`, `noindex` `/wa`) y push limpio a `origin/main` (`grayfox417-ship-it/z-media`).
- 2026-12-26: Fase 1 completa en P1 (Hub, Spokes, `MediaSlot`, MP `POST /v1/orders`, Resend, Redis/Lua, `/admin`, legales, `/wa`), auditorías y QA `1280×800`/`375×812` OK.
- 2026-12-26: Fase 0 ejecutada: Next.js + `pnpm`, `z-media-vault` (`27.56 KB`), 3 propuestas GPU (`2.96 KB` gzip), QA `1280×800`/`375×812` OK.
- 2026-12-26: Auditoría técnica de 5 webs de referencia (+ Axis), incorporación de Playbooks y Sección 9 GPU/Cookies/Vault en `Z-MEDIA/`.
- 2026-12-26: Estrategia comercial, precios, ruta tributaria y paquete de arranque de Z-MEDIA generados en Gemini.
