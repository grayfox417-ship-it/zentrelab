# AGENTS — Protocolo operativo de Zentrelab

## Protocolo Gemini <-> Antigravity v2 (`gemini-antigravity-sync` y `/arise`)
- **Rutas de sincronización:** `./PLAN.md`, `./ESTADO.md`, `./BRAND.md` (si aplica) y referencias técnicas obligatorias (`./PLAYBOOK-WEB-ECOMMERCE-AUTO.md`, `./PLAYBOOK-NICHOS-ZMEDIA.md`, `./DAY0-BRIEF-ZMEDIA.md`).
- **1. Cero edición manual de `.md` por el usuario (creación y patch autorizado):**
  - **Proyectos nuevos:** Antigravity crea físicamente `./PLAN.md`, `./ESTADO.md`, `./AGENTS.md` (y `./BRAND.md` si aplica) siguiendo literalmente el Prompt de Bootstrap de Gemini.
  - **Proyectos en curso:** `PLAN.md`, `AGENTS.md` y `BRAND.md` son solo lectura estratégica para Antigravity (en `PLAN.md` solo puede marcar `[x]` en tareas verificadas o añadir `[BLOQUEADO: motivo]`). No reescribas objetivos ni precios.
  - **Excepción única y controlada:** si Gemini incluye un bloque explícito etiquetado `PATCH AUTORIZADO PARA [ARCHIVO]` dentro de un prompt, aplicarlo literalmente al inicio de la sesión antes de editar código.
  - **Lectura previa:** al iniciar cualquier sesión o recibir un prompt de Gemini, leer primero `PLAN.md`, `ESTADO.md` (y `BRAND.md` si existe) antes de editar código o correr comandos. Si hay contradicciones entre `PLAN.md` y el repositorio real, detenerse y reportarlo.
- **2. Memoria vital comprimida en `ESTADO.md` (`< 100` líneas, cero credenciales):**
  - Estructura de 2 niveles: `## Memoria vital (permanente y comprimida)` (`Arquitectura y stack`, `Dirección visual / BRAND`, `Infra y repos`, `Hitos consolidados`, `Restricciones técnicas clave`) + `## Sesión actual (sobrescribible)` (`Última actualización`, `Fase / Objetivo en curso`, `Completado y verificado`, `Archivos tocados`, `Bloqueos / Decisiones pendientes para Gemini`, `Pausa manual del usuario`, `Siguiente paso inmediato`).
  - Si `ESTADO.md` se acerca a `100` líneas, compactar y fusionar sub-hitos de fases cerradas en una línea densa sin borrar decisiones irreversibles ni agregar prosa/logs.
- **3. Integración con `@referencia` (`BRAND.md`):**
  - Reconocer `./BRAND.md` (o sección `Brief Visual` en `PLAN.md`) como contrato de diseño en texto generado por Gemini con `@referencia`. Leerlo antes de tocar UI sin pedir lotes de imágenes crudas (solo usar 1 o 2 capturas cuando Gemini las adjunte explícitamente para una geometría/componente UI puntual).
- **4. Pausas manuales del usuario:**
  - Ejecutar todo lo técnico de forma autónoma y detenerse únicamente para credenciales/OAuth, activos visuales originales o pruebas reales en vivo.
- **5. Relevo `/arise` liviano (solo delta verificado):**
  - Al ejecutar `/arise` (o cerrar una fase/bloqueo): verificar build/tests/linter aplicables, actualizar casillas en `PLAN.md`, actualizar `ESTADO.md` (`< 100` líneas, 2 niveles, cero credenciales) y responder **SIEMPRE** con este bloque copiable encabezado por `/arise` (solo el delta verificado, sin volcar logs ni repetir `ESTADO.md` entero):

```markdown
/arise
## RELEVO ANTIGRAVITY -> GEMINI
- **Proyecto / Rama:** [nombre] (`rama`)
- **Fase en curso:** [fase]
- **Delta completado y verificado:** [cambios + resultado exacto de build/tests/QA]
- **Cambios en `.md`:** [patches aplicados, casillas `[x]` en `PLAN.md`, líneas actuales de `ESTADO.md`]
- **Archivos tocados:** [rutas clave]
- **Bloqueos / Decisiones para Gemini:** [ninguno o detalle]
- **Pausa manual del usuario (si aplica):** [credenciales, activos o prueba]
- **Siguiente paso sugerido:** [1 línea]
```

## Reglas técnicas obligatorias (Playbook + Windows)
- **Autonomía 90%+:** Ejecutar todo lo técnico sin detenerse, salvo para pedir: (1) aprobación de dirección artística en Fase 0, (2) credenciales secretas para Vercel indicando nombre exacto y tipo `Secret`/`Config`, (3) activos visuales originales previa ficha de medidas, y (4) prueba real de pago final.
- **Rendimiento y estética:** Usar fuentes variables con `next/font/google`, animaciones solo con `transform`/`opacity`/`clip-path` respetando `prefers-reduced-motion` y validar siempre `scrollWidth <= clientWidth` en `375×812`.
- **Presupuesto de transiciones:** Mantener el JS adicional de animación/transición bajo **`15 KB`** (View Transitions API, CSS `--stg-delay` / `--progress` / `clip-path` y `<dialog>` nativo; `Lenis` opcional solo en Desktop). Prohibido importar bundles WebGL/Three.js `> 200 KB` en embudos de conversión.
- **Política de cookies:** Cero banner de cookies mientras `enableAdPixels` sea `false` (solo cookies técnicas `HttpOnly`, antifraude de pasarela y analítica propia `/api/track` sin PII ni terceros, declarado en `/privacidad`). Activar micro-banner de consentimiento (Ley N° 21.719 Chile + Consent Mode v2) únicamente cuando el proyecto cargue píxeles publicitarios de terceros (Meta/Google/TikTok).
- **PowerShell 5.1:** Usar `npm.cmd` y `npx.cmd`, encadenar con `;` validando `$LASTEXITCODE` (nunca `&&`), pasar scripts Node inline por stdin (`@' ... '@ | node`) y nunca commitear binarios portátiles ni secretos.
- **Métricas al cierre:** Al final de cada respuesta con ejecución, imprimir un bloque compacto con tiempo total de trabajo (medido por reloj/comandos), uso de tokens (aclarando honestamente si no está expuesto al agente; nunca inventar cifras) y métricas relevantes de la entrega (archivos/líneas, peso de activos, presupuesto GPU < 15 KB, build/QA y deploy).