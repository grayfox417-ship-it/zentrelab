# PLAN — Zentrelab (Laboratorio de Ingeniería Web y Conversión Directa)

## Objetivo
Construir y lanzar la marca **Zentrelab** (Zen + Central: calma operativa + central de ventas), su sitio comercial de captación (Hub & Spoke) y su portafolio piloto compuesto por **fwp-24b** (Demo 1, ya existente) y **FORJAX — Servicios Industriales** (Demo 2), sobre la arquitectura del Playbook (`Next.js + Tailwind + Mercado Pago Modo B + Resend + /admin en Redis`), para cerrar los primeros 2–3 clientes en modalidad "Cupo Fundador" sin pauta pagada inicial.

## Decisiones estratégicas vigentes
- **Marca:** **Zentrelab** — *calma operativa* (Zen) + *central de ventas* (Central): laboratorio de ingeniería web y conversión directa (Antofagasta para todo Chile).
- **Dirección artística (congelada — P1):** Paleta `#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE` con fuentes variables `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 respaldados en `../z-media-vault` (`ZVault`). Animaciones filtradas a propiedades GPU ligeras (`transform`, `opacity`, presupuesto `< 15 KB` gzip) y legibilidad móvil estricta (`375×812`).
- **Oferta de 3 niveles (precios netos / Cupo Fundador):**
  - **Pack Base (1–15 SKUs, Playbook propio):** Lista `$480.000 CLP` | Fundador `$320.000–$350.000 CLP`.
  - **Pack Embudo Pro (Playbook + Spokes + ManyChat):** Lista `$750.000 CLP` | Fundador `$550.000 CLP`.
  - **Pack Catálogo Masivo — Opción B (hasta 300 SKUs en Shopify/Jumpseller + automatización de respuestas + 1 landing Playbook):** Lista `$1.650.000+ CLP` | Fundador `$1.150.000–$1.350.000 CLP` (2 rondas cerradas de revisión; suscripciones externas a cargo del cliente).
  - **Mantención opcional:** `$35.000–$65.000 CLP/mes` (cambios comerciales + monitoreo técnico, sin atar el hosting).
- **Regla de ingeniería:** El Playbook propio se aplica únicamente a negocios de **1–15 SKUs/servicios**; catálogos masivos se derivan al carril híbrido (Opción B).
- **Ruta tributaria:** 1ª venta con Boleta de Honorarios → constitución inmediata de **SpA** en *Tu Empresa en un Día* bajo **Régimen Pro Pyme Transparente (Art. 14 D N°8)**.

## Fase 0 — Bootstrap y Exploración de Dirección Artística
- [x] Inicializar repositorio en GitHub con `PLAN.md`, `ESTADO.md`, `AGENTS.md`, Day-0 Brief y `PLAYBOOK-WEB-ECOMMERCE-AUTO.md` (migrado y sincronizado a `grayfox417-ship-it/zentrelab.git`, rama `main`).
- [x] Generar 3 variantes de concepto visual (P1/P2/P3, respaldadas en `ZVault`) basadas en las referencias de repositorios web.
- [x] Congelar dirección artística **P1** (paleta, tipografías variables `next/font/google` y presupuesto GPU `2.96 KB` gzip).

## Fase 1 — Sitio comercial de Zentrelab (Hub & Spoke)
- [x] Scaffolding Next.js (App Router) + `pnpm` + TypeScript estricto + Tailwind CSS.
- [x] Centralizar planes, precios, FAQs, ángulos y medios en `src/config/oferta.ts`, `src/config/angulos.ts` y `src/config/media.ts`.
- [x] Construir Hub (`/`) con anclaje de precios en Opción B, sección interactiva `#nosotros` (`AboutLabSection.tsx` + `NativeDrawer` + slots `about-lab-static` y `about-lab-dynamic`), vitrina de demos (`fwp-24b` + `FORJAX`), comparativa de packs y `MediaSlot` polimórfico.
- [x] Construir Spokes (`/marcas-dtc`, `/servicios-industriales`), SEO técnico (`/robots.txt`, `/sitemap.xml`, `/opengraph-image`, JSON-LD), ruta `/wa` (`307` + `X-Robots-Tag: noindex, nofollow`, `prefetch={false}`) y legales (`/privacidad`, `/terminos`).
- [x] Integrar checkout embebido Mercado Pago Modo B (`POST /v1/orders`), Resend API, Redis/Lua y `/admin` con stock atómico y tracking con exclusión de IP propia.
- [x] Ejecutar rebrand limpio (`0` residuos `Z-MEDIA`), auditoría `grep` (`0` términos prohibidos / `0` librerías pesadas), `npx.cmd tsc --noEmit`, `pnpm.cmd build` (`16/16`), QA headless `1280×800` + `375×812` (`0` overflow, `0` errores) y push a `origin/main`.
- [ ] **Deploy live en Vercel:** importar `grayfox417-ship-it/zentrelab` (`Framework: Next.js`, `Node 22.x`), cargar env vars `Secret` y `Config` (`NEXT_PUBLIC_SITE_URL` en `.vercel.app`) y conectar Upstash Redis (opcional).
- [ ] **Activos visuales (7 slots en `src/config/media.ts`):** emitir ficha de medidas exacta (incluidos `about-lab-static` y `about-lab-dynamic`), recibir material original, optimizar (`sharp` WebP / `ffmpeg` WebM+MP4+poster) e integrar sin placeholders.
- [ ] **Verificación en vivo y prueba real:** validar checklist en producción (`HTTP 200/206`, `/wa` `307`, `/api/checkout-config`) y ejecutar 1 prueba real de pago de bajo monto (`pago → webhook HMAC → Resend → /admin`) + reset de métricas a `0`.

## Fase 2 — Portafolio Piloto (`fwp-24b` + `FORJAX`)
- [ ] Enlazar y documentar caso/demo **fwp-24b** (Demo 1 — producto físico / venta directa) dentro del Hub de Zentrelab.
- [ ] Construir y desplegar **FORJAX — Servicios Industriales** (Demo 2 — B2B industrial / minería / mantenimiento en Antofagasta) sobre el mismo Playbook.
- [ ] Validar ambos demos en móvil y escritorio y conectarlos al portafolio de Zentrelab.

## Fase 3 — Prospección fría y validación comercial (sin Ads)
- [ ] Seleccionar 15 prospectos activos en Meta Ad Library (Chile) y Google Maps (Antofagasta: servicios industriales, estética, salud y marcas DTC).
- [ ] Generar mini-demos personalizados (Hero + oferta) y enviar video vertical de 45 s por DM/WhatsApp.
- [ ] Cerrar los primeros 2 Cupos Fundador y documentar casos reales.

## Fase 4 — Formalización y upgrade de herramientas
- [ ] Constituir **Zentrelab SpA** tras la primera venta, iniciar actividades en SII y solicitar explícitamente **Pro Pyme Transparente (Art. 14 D N°8)**.
- [ ] Configurar respaldo contable de suscripciones extranjeras y escalar stack IA (Google AI Ultra, Higgsfield).