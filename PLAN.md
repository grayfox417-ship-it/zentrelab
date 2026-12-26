# PLAN — Zentrelab (Laboratorio de Ingeniería Web y Conversión Directa)

## Objetivo
Construir y lanzar la marca **Zentrelab** (Zen + Central: calma operativa + central de ventas), su sitio comercial de captación (Hub & Spoke) y su portafolio piloto compuesto por **fwp-24b** (Demo 1, ya existente) y **FORJAX — Servicios Industriales** (Demo 2), sobre la arquitectura del Playbook (`Next.js + Tailwind + Mercado Pago Modo B + Resend + /admin en Redis`), para cerrar los primeros 2–3 clientes en modalidad "Cupo Fundador" sin pauta pagada inicial.

## Decisiones estratégicas vigentes
- **Marca:** **Zentrelab** — *calma operativa* (Zen) + *central de ventas* (Central): laboratorio de ingeniería web y conversión directa (Antofagasta para todo Chile).
- **Dirección artística:** Por definir en Fase 0.5 mediante exploración comparativa de 2–3 propuestas visuales generadas por Antigravity inspiradas en `replo.app`, `lapa.ninja`, `21st.dev`, `ui.aceternity.com`, `onepagelove` y `drinklmnt.com`, filtradas estrictamente a propiedades GPU ligeras (`transform`, `opacity`) y legibilidad móvil (`375×812`).
- **Oferta de 3 niveles (precios netos / Cupo Fundador):**
  - **Pack Base (1–15 SKUs, Playbook propio):** Lista `$480.000 CLP` | Fundador `$320.000–$350.000 CLP`.
  - **Pack Embudo Pro (Playbook + Spokes + ManyChat):** Lista `$750.000 CLP` | Fundador `$550.000 CLP`.
  - **Pack Catálogo Masivo — Opción B (hasta 300 SKUs en Shopify/Jumpseller + automatización de respuestas + 1 landing Playbook):** Lista `$1.650.000+ CLP` | Fundador `$1.150.000–$1.350.000 CLP` (2 rondas cerradas de revisión; suscripciones externas a cargo del cliente).
  - **Mantención opcional:** `$35.000–$65.000 CLP/mes` (cambios comerciales + monitoreo técnico, sin atar el hosting).
- **Regla de ingeniería:** El Playbook propio se aplica únicamente a negocios de **1–15 SKUs/servicios**; catálogos masivos se derivan al carril híbrido (Opción B).
- **Ruta tributaria:** 1ª venta con Boleta de Honorarios → constitución inmediata de **SpA** en *Tu Empresa en un Día* bajo **Régimen Pro Pyme Transparente (Art. 14 D N°8)**.

## Fase 0 — Bootstrap y Exploración de Dirección Artística
- [x] Inicializar repositorio `z-media` en GitHub con `PLAN.md`, `ESTADO.md`, `AGENTS.md`, `DAY0-BRIEF-ZMEDIA.md` y `PLAYBOOK-WEB-ECOMMERCE-AUTO.md`.
- [x] Generar 2–3 variantes de concepto visual (Hero + grilla de planes + paleta/tipografía variable) basadas en las referencias de repositorios web para que el usuario elija la dirección artística oficial de Zentrelab.
- [x] Congelar paleta, tipografías variables (`next/font/google`) y tono visual tras aprobación del usuario.

## Fase 1 — Sitio comercial de Zentrelab (Hub & Spoke)
- [x] Scaffolding Next.js (App Router) + TypeScript estricto + Tailwind CSS.
- [x] Centralizar planes, precios, FAQs, ángulos y medios en `src/config/oferta.ts`, `src/config/angulos.ts` y `src/config/media.ts`.
- [x] Construir Hub (`/`) con anclaje de precios en Opción B, sección de demos en vivo (`fwp-24b` + `FORJAX`), comparativa de packs y `MediaSlot` polimórfico.
- [x] Construir Spokes (`/marcas-dtc`, `/servicios-industriales`), ruta `/wa` (redirect 307 con `prefetch={false}`) y legales (`/privacidad`, `/terminos`).
- [x] Integrar checkout embebido Mercado Pago Modo B (reserva de Cupo Fundador / seña 50%), Resend API (correo personal temporal) y `/admin` con stock de cupos atómico y tracking con exclusión de IP propia.
- [x] Ejecutar auditoría `grep` de términos prohibidos, `npx.cmd tsc --noEmit`, `npm.cmd run build` y QA visual `1280×800` + `375×812` (`scrollWidth <= clientWidth`).
- [ ] Desplegar en Vercel vía MCP y pasar checklist en vivo (HTTP 200/206, `/wa` 307, `/api/checkout-config`).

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