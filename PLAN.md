# PLAN — Zentrelab (Estudio Web de Conversión Directa · Chile)

## Objetivo
Consolidar el sitio comercial v2 de Zentrelab y sus módulos diferenciadores previos a prospección (Mini-CRM en `/admin`, agenda online, auditoría de pasarela e integración WhatsApp Business / Cloud API) junto a 2 demos en producción (`fwp-24b` y `FORJAX`) para cerrar los primeros 2–3 clientes en modalidad Cupo Fundador.

## Decisiones estratégicas vigentes
- **Oferta de 3 niveles (valores netos en CLP · Cupo Fundador):**
  - **Pack Base (1–15 productos/servicios, 10–14 días):** Lista $480.000 | Fundador **$350.000** (reserva 50%: $175.000). Incluye catálogo, pagos integrados, correos automáticos y panel privado con Mini-CRM.
  - **Pack Embudo Pro (14–21 días · Más elegido):** Lista $750.000 | Fundador **$550.000** (reserva 50%: $275.000). Incluye Pack Base + 2 landings de conversión + pre-filtro automático antes de WhatsApp conectado al Mini-CRM + agenda online integrada.
  - **Pack Gran Escala (21–30 días · Opción B híbrida / a medida):** Lista $1.650.000+ | Fundador **desde $1.250.000** (evaluación directa). Hasta 300 productos o múltiples áreas; plataformas y servicios externos cotizados por separado a nombre del cliente.
  - **Mantención opcional:** **$45.000 CLP netos/mes** sin amarras ni bloqueo de accesos.
- **Estándar de infraestructura (Opción C Híbrida):**
  - Sitios corporativos livianos sin checkout: **Cloudflare Pages** (uso comercial permitido en tier gratuito).
  - Tiendas/sistemas con checkout + `/admin`: **Vercel Pro** (en cuenta a nombre del cliente o incluido si contrata mantención opcional).
  - Prohibido prometer `"hosting $0/mes"` absoluto; el mensaje oficial es **"sin arriendos mensuales de plataforma ni comisiones por venta"** con infraestructura transparente a nombre del cliente.
- **Dirección artística y límites técnicos:** Preset **P1** congelado (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`), 8 secciones en `/` + `/legacy` congelado, presupuesto GPU `< 15 KB` gzip, QA obligatorio `1280×800` y `375×812` (`0` overflow).
- **Ruta tributaria:** Primera venta con Boleta de Honorarios → constitución inmediata de **SpA en Régimen Pro Pyme Transparente (Art. 14 D N°8)**.

## Fase 1A — Base v2 en producción (Completada)
- [x] Rebrand completo a Zentrelab, preset P1 congelado, Hub v2 de 8 secciones live en `/` y `/legacy` congelado (`commit fecdba4`, deploy Vercel `READY`).
- [x] Drawer `Manifiesto · Zentrelab` con 4 pilares + iconos SVG inline (`0 B` librerías externas), `tsc` OK, `build 18/18` y QA `1280×800` + `375×812` verificado.

## Fase 1B — Copy corregido v2 + Mini-CRM `/admin` + Agenda + Auditoría Pasarela (ACTIVA)
- [x] Actualizar copy completo de las 8 secciones en `src/config/oferta.ts` y componentes v2 de `/` según el copy aprobado (sin tocar `/legacy` ni el drawer de 4 pilares).
- [x] Evolucionar `/admin` a **Mini-CRM comercial** en Redis conectado a formularios y pre-filtro `/wa` (campos: nombre, contacto, plan/interés, origen UTM, fecha, estado `Nuevo | Contactado | Cotizado | Ganado | Perdido`, canal/origen preparado para WhatsApp Cloud API, acción rápida "Responder por WhatsApp", alerta inmediata por Resend y botón seguro de reset de datos de prueba).
- [x] Integrar **agenda online Cal.com embebida** en la sección de reserva/cierre mediante `NEXT_PUBLIC_CAL_URL` con carga diferida (sin penalizar LCP móvil ni superar `< 15 KB` GPU) y fallback limpio a formulario/WhatsApp si falta la variable.
- [x] Auditar flujo de Mercado Pago Modo B en Zentrelab (precios autoritativos, HMAC, idempotencia, Resend, `/admin`) y realizar auditoría de solo lectura de `scratch/pasarela-pagos` (Webpay) reportando 5 controles clave para reutilización.

## Fase 1C — Integración WhatsApp Business + WhatsApp Business Cloud API (PRE-PROSPECCIÓN)
- [x] Conectar puente `/wa` preclasificado + etiquetas/payload estructurado hacia WhatsApp Business App y registrar cada lead automáticamente en el Mini-CRM de `/admin`.
- [ ] Implementar módulo **WhatsApp Business Cloud API** (webhook oficial verificado, captura/preclasificación inicial, registro en Mini-CRM y derivación humana) una vez definida la especificación arquitectónica y de costos desde Gemini.

## Fase 1D — Producción real y cierre de activos v2 (PRE-PROSPECCIÓN)
- [x] Cargar variables de entorno en Vercel (`Secret` + `Config` + `NEXT_PUBLIC_CAL_URL`), conectar Upstash Redis y configurar webhook MP `/api/payments/webhook`.
- [ ] Ejecutar 1 compra real de prueba de monto mínimo (`pago → webhook HMAC → Resend → /admin`) y resetear métricas de prueba a `0`.
- [x] Integrar los recursos visuales originales restantes para v2 (`sharp` WebP / `ffmpeg` WebM+MP4+poster).

## Fase 2 — Activos demostrativos en vivo
- [x] Demo 1 (`fwp-24b`) publicado y enlazable como caso E-commerce DTC.
- [ ] Demo 2 (`FORJAX` — servicios industriales B2B) publicado y enlazado en la sección de Casos Reales de Zentrelab.

## Fase 3 — Prospección fría y validación comercial (sin Ads)
- [ ] Seleccionar 10–15 prospectos calificados, preparar anzuelo liviano (máx. 30–45 min por prospecto) y cerrar los primeros 2 Cupos Fundador.

## Fase 4 — Formalización y escalamiento
- [ ] Constituir SpA (Pro Pyme Transparente Art. 14 D N°8) tras 1ª venta y escalar stack IA.
