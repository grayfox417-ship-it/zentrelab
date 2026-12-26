# ESTADO

- **Última actualización:** 2026-12-26 10:13
- **Objetivo en curso:** Fase 1 construida y verificada en local con **P1 · Editorial Mineral & Acero**; lista para credenciales Vercel, repo remoto y deploy.
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 preservados en `../z-media-vault`.
- **Completado en esta sesión:**
  - Retiradas rutas/componentes temporales de Fase 0 (`/propuesta-1..3`, `Phase0Switcher`, `proposals/`) y detenido preview daemon.
  - Consolidados manifiestos `src/config/oferta.ts` (`STOCK_CONFIG` oculto, FAQs, legales Ley 21.719, `enableAdPixels: false`), `src/config/angulos.ts` y `src/config/media.ts` (5 slots con ficha de medidas) + `MediaSlot.tsx` polimórfico.
  - Implementado backend `$0/mes`: `src/lib/redis.ts` (Upstash/KV lazy + cuota `75%`/`90%` + fallback memoria dev), `src/lib/stock.ts` (Lua atómico TTL `120s` + idempotencia), `src/lib/mp.ts` (`POST /v1/orders`, `402`, HMAC webhook), `src/lib/resend.ts` (HTTPS + `Idempotency-Key` + `8s` timeout), `src/lib/admin-auth.ts`.
  - Creados 8 endpoints `/api/*` + `/wa` (`307` con `prefetch={false}`) + páginas `/`, `/marcas-dtc`, `/servicios-industriales`, `/ok`, `/pend`, `/err`, `/privacidad`, `/terminos` y `/admin` (`noindex`, tooltips `1000ms`, heatmap SVG `320px`, exclusión IP, reset a `0`).
  - Construido `EmbeddedCheckoutDrawer.tsx` (SDK v2 PCI `.mp-secure-field` `46px` + fallback reserva asistida + `ScopeCheckbox` obligatorio).
- **Verificación:**
  - Auditorías: `grep` prohibidos `0`, links públicos a `/admin` `0`, `toLocaleString` `0`.
  - `pnpm.cmd build` + `npx.cmd tsc --noEmit`: OK (`12/12` estáticas + APIs dinámicas; First Load JS `106–130 kB`).
  - Transiciones GPU: **`6.86 KB` bruto / `2.96 KB` gzip** (`< 15 KB`).
  - API tests: 9 rutas `200`, `/wa` `307`, `/api/checkout-config` `200` sin `stockCap`, `/api/track` `200`, webhook sin firma `401`, `/api/leads` sin scope `400` / con scope `200`, `create-order` Opción B `400`.
  - QA Chrome headless `1280×800` y `375×812`: `0` overflow, `0` errores de consola/excepciones, `0` reveals ocultos en `/`, `/marcas-dtc`, `/servicios-industriales`, `/admin`.
- **Bloqueos / Pendientes para deploy Vercel (Fase 1):**
  - Credenciales en Vercel: `MP_ACCESS_TOKEN` (`Secret`), `MP_WEBHOOK_SECRET` (`Secret`), `NEXT_PUBLIC_MP_PUBLIC_KEY` (`Config`), `RESEND_API_KEY` (`Secret`), `ADMIN_PASSWORD` (`Secret`), `WHATSAPP_PHONE` (`Config`), `CONTACT_EMAIL` (`Config`) + opcional Upstash Redis (Marketplace).
  - URL de repositorio GitHub remoto para `git push` y conexión Vercel vía MCP.
  - Activos visuales originales (opcional; ficha de medidas en `src/config/media.ts`).
- **Siguiente paso inmediato:** Cargar variables y remoto GitHub → `git push` → deploy Vercel vía MCP + checklist live (`200`/`206`/`307`) y 1 prueba real de pago.

## Historial reciente

- 2026-12-26: Fase 1 completa en P1 (Hub, Spokes, `MediaSlot`, MP `POST /v1/orders`, Resend, Redis/Lua, `/admin`, legales, `/wa`), auditorías y QA `1280×800`/`375×812` OK.
- 2026-12-26: Fase 0 ejecutada: Next.js + `pnpm`, `z-media-vault` (`27.56 KB`), 3 propuestas GPU (`2.96 KB` gzip), QA `1280×800`/`375×812` OK.
- 2026-12-26: Auditoría técnica de 5 webs de referencia (+ Axis), incorporación de Playbooks y Sección 9 GPU/Cookies/Vault en `Z-MEDIA/`.
- 2026-12-26: Estrategia comercial, precios, ruta tributaria y paquete de arranque de Z-MEDIA generados en Gemini.
