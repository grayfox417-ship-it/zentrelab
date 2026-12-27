# AGENTS — Protocolo operativo de Zentrelab

## Protocolo Gemini ↔ Antigravity (`gemini-antigravity-sync`)
- **Rutas de sincronización:** `./PLAN.md` y `./ESTADO.md` (referencia técnica obligatoria: `./PLAYBOOK-WEB-ECOMMERCE-AUTO.md`, `./PLAYBOOK-NICHOS-ZMEDIA.md` y `./DAY0-BRIEF-ZMEDIA.md`).
- **Inicio de sesión:** Antes de editar código o ejecutar comandos, lee siempre `PLAN.md` y `ESTADO.md`.
- **Propiedad de archivos:**
  - `PLAN.md` es propiedad estratégica de Gemini. Solo marca `[x]` en tareas completadas o añade `[BLOQUEADO: motivo]`. No reescribas objetivos ni precios.
  - `ESTADO.md` es propiedad operativa de Antigravity. Mantener siempre bajo **80 líneas**, estilo telegráfico, máximo **5 hitos** en `## Historial reciente` y **cero credenciales**.
- **Cierre y relevo `/arise`:** Al cerrar una fase o sesión con cambios, actualiza `ESTADO.md`, marca `[x]` en `PLAN.md` y entrega un único bloque listo para pegar en Gemini.

## Reglas técnicas obligatorias (Playbook + Windows)
- **Autonomía 90%+:** Ejecutar todo lo técnico sin detenerse, salvo para pedir: (1) aprobación de dirección artística en Fase 0, (2) credenciales secretas para Vercel indicando nombre exacto y tipo `Secret`/`Config`, (3) activos visuales originales previa ficha de medidas, y (4) prueba real de pago final.
- **Rendimiento y estética:** Usar fuentes variables con `next/font/google`, animaciones solo con `transform`/`opacity`/`clip-path` respetando `prefers-reduced-motion` y validar siempre `scrollWidth <= clientWidth` en `375×812`.
- **Presupuesto de transiciones:** Mantener el JS adicional de animación/transición bajo **`15 KB`** (View Transitions API, CSS `--stg-delay` / `--progress` / `clip-path` y `<dialog>` nativo; `Lenis` opcional solo en Desktop). Prohibido importar bundles WebGL/Three.js `> 200 KB` en embudos de conversión.
- **Política de cookies:** Cero banner de cookies mientras `enableAdPixels` sea `false` (solo cookies técnicas `HttpOnly`, antifraude de pasarela y analítica propia `/api/track` sin PII ni terceros, declarado en `/privacidad`). Activar micro-banner de consentimiento (Ley N° 21.719 Chile + Consent Mode v2) únicamente cuando el proyecto cargue píxeles publicitarios de terceros (Meta/Google/TikTok).
- **PowerShell 5.1:** Usar `npm.cmd` y `npx.cmd`, encadenar con `;` validando `$LASTEXITCODE` (nunca `&&`), pasar scripts Node inline por stdin (`@' ... '@ | node`) y nunca commitear binarios portátiles ni secretos.
- **Métricas al cierre:** Al final de cada respuesta con ejecución, imprimir un bloque compacto con tiempo total de trabajo (medido por reloj/comandos), uso de tokens (aclarando honestamente si no está expuesto al agente; nunca inventar cifras) y métricas relevantes de la entrega (archivos/líneas, peso de activos, presupuesto GPU < 15 KB, build/QA y deploy).