# PLAYBOOK — Arquitectura Web, Embudo, Pagos, Admin y Deploy Automatizado (`$0/mes`)

> **Propósito:** Guía maestra agnóstica de temática y estética para levantar futuros sitios de venta directa, landing pages con embudo o proyectos web completos con **mínima intervención humana**.
> **Regla de diseño:** Ninguna decisión visual (paleta, tipografías, tono de marca, layout concreto) queda fijada aquí. Cada nuevo proyecto define su propia identidad al inicio; este documento fija únicamente la **ingeniería, la automatización, los contratos y los anti-patrones ya resueltos**.

---

## 1. Matriz de Automatización (IA vs. Intervención Humana Crítica)

El objetivo es que el **90 %+** del montaje técnico corra de extremo a extremo sin pasos manuales innecesarios.

### Lo que ejecuta Antigravity de forma autónoma
* Inicializar el repositorio Next.js + TypeScript + Tailwind, estructura de rutas, SEO técnico y arquitectura de configuración centralizada (`src/config/`).
* Construir el embudo Hub & Spoke, páginas legales, checkout embebido, endpoints de API, verificación HMAC de webhooks, correos transaccionales vía API y panel `/admin`.
* Crear e integrar el sistema polimórfico de slots multimedia (`image` | `video` | `embed` | `placeholder`).
* Instalar herramientas portátiles sin permisos de administrador (Node.js LTS, `ffmpeg`/`ffprobe`) cuando falten en el equipo.
* Optimizar imágenes a WebP exacto (`sharp`) y transcodificar/cortar videos a par dual `WebM VP9 + MP4 H.264 + poster WebP` (`ffmpeg`).
* Ejecutar auditoría de términos prohibidos (`grep`), `tsc --noEmit`, `npm.cmd run build`, QA visual en escritorio (`1280×800`) y móvil (`375×812`).
* Crear/actualizar commits y `git push` a `main`, configurar parámetros de proyecto en Vercel vía MCP (`framework`, `nodeVersion`, variables no secretas), monitorear hasta `READY` y validar `HTTP 200`/`206` en producción.
* Mantener `ESTADO.md` (`< 80` líneas) y actualizar casillas `[x]` en `PLAN.md`.

### Los únicos 5 pasos críticos que requieren al usuario
1. **Day-0 Brief (1 mensaje):** entregar temática, catálogo/precios cerrados, estética deseada, restricciones legales/publicitarias del rubro, correo de notificaciones, teléfono de contacto y límites de stock.
2. **Credenciales de pasarela (Mercado Pago):** crear una **Aplicación nueva dedicada** en Mercado Pago Developers (no reutilizar apps con otro webhook activo) y cargar `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET` (tipo `Secret`) y `NEXT_PUBLIC_MP_PUBLIC_KEY` (tipo `Config`) en Vercel.
3. **Clave de correo transaccional (Resend API):** crear cuenta gratuita en Resend y cargar `RESEND_API_KEY` (tipo `Secret`) en Vercel.
4. **Clave del panel privado y repositorio remoto:** crear/autorizar el repo de GitHub (o confirmar si el agente debe hacerlo) y definir `ADMIN_PASSWORD` (tipo `Secret`) en Vercel. *(Opcional: conectar Upstash Redis desde Vercel Marketplace en 2 clics para persistencia serverless.)*
5. **Activos creativos propios + 1 prueba real:** subir fotos/clips originales (el agente hace todo el corte, compresión e inserción) y ejecutar 1 compra real de bajo monto para verificar el flujo completo pago → webhook → correo → stock.

> **Principio operativo:** Todo paso que no requiera autenticarse en un portal bancario/OAuth ni entregar secretos o material original debe delegarse directamente al agente.

---

## 2. Protocolo de Trabajo Gemini ↔ Antigravity

* **Gemini (Planificación):** dueño estratégico de `PLAN.md` (objetivo, restricciones, arquitectura, fases y tareas numeradas).
* **Antigravity (Ejecución):** dueño operativo de `ESTADO.md` (`< 80` líneas, telegráfico, máx. 5 hitos en `## Historial reciente`, **cero credenciales**).
* **Relevo `/arise`:** al cerrar una fase, Antigravity actualiza `ESTADO.md`, confirma casillas `[x]` en `PLAN.md` y entrega un único bloque listo para pegar en Gemini.

### Day-0 Brief (únicos 8 datos para arrancar un proyecto nuevo)
```text
1. Nombre del proyecto y dominio objetivo (o subdominio vercel.app):
2. Temática, propuesta de valor y público objetivo:
3. Dirección estética deseada (referencias, energía visual, claro/oscuro):
4. Catálogo y precios autoritativos (SKUs, unidades, despacho/zonas):
5. Canales de cierre (pasarela online, WhatsApp/contacto, email avisos):
6. Reglas de cumplimiento / términos prohibidos (Meta Ads, Google Ads, normativa local):
7. Stock inicial, tope anti-sobreventa y umbral de alerta de reposición:
8. Rutas/ángulos iniciales de adquisición (Hub + Spokes necesarios):
```

---

## 3. Arquitectura Web y Embudo de Conversión (`$0/mes`)

### Stack base recomendado
* **Framework:** Next.js (App Router) + TypeScript estricto + Tailwind CSS (`3.4.x` o superior verificando compatibilidad de utilidades).
* **Fuentes:** cargar **siempre fuentes variables** con `next/font/google` para evitar errores de build en los loaders estáticos de Next.
* **Despliegue:** Vercel Hobby (`$0/mes`, Node `22.x`, `framework: "nextjs"`).

### Manifiestos de verdad única (`src/config/`)
Separar la lógica de negocio y el contenido de los componentes visuales para permitir cambios en segundos:
* `src/config/oferta.ts`: precios cerrados en servidor, variantes/SKUs, zonas de despacho, datos de contacto, preguntas frecuentes y textos legales obligatorios.
* `src/config/angulos.ts`: definición tipada de cada ángulo de adquisición (título, enfoque, beneficios, ruta y SKU recomendado).
* `src/config/media.ts`: registro central de todos los slots multimedia (`id`, `type`, `src`, `videoWebm`, `videoMp4`, `poster`, `aspectRatio`, `objectPosition`, `sizes`, `priority`, `alt`).

### Arquitectura de embudo (Hub & Spoke)
* **Hub (`/`):** propuesta de valor completa, prueba visual/operativa temprana, explicación clara, tabla de valor/comparación, selector de packs/planes y preguntas frecuentes.
* **Spokes (`/<angulo-1>`, `/<angulo-2>`, ...):** páginas alineadas al mensaje de cada anuncio (*message match*), reutilizando los mismos componentes con una sola plantilla parametrizada.
* **Guía / contenido educativo (`/guia`):** página puente para tráfico frío o consultas frecuentes.
* **Rutas de checkout corto (`/<sku-1>`, `/<sku-2>`, ...):** URLs cortas y memorables para pauta pagada y compartir por mensajería.
* **Estados de transacción (`/ok`, `/pend`, `/err`)** con mensajes humanos en español y reintento/contacto claro.
* **Contacto directo (`/wa` u homólogo):** ruta dinámica (`307`) con `prefetch={false}` en todos los `<Link>` para no inflar clics falsos ni consumo de funciones.
* **Legal (`/privacidad`, `/terminos`):** siempre accesibles desde el footer global junto con los descargos normativos aplicables.

### Reglas de calidad y cumplimiento automatizado
* **Auditoría anti-baneo en cada build:** definir una lista regex de términos prohibidos específicos del rubro (promesas prohibidas, ingredientes/afirmaciones inexistentes, palabras de riesgo publicitario) y exigir `0` coincidencias en `src/` antes de desplegar.
* **Legibilidad móvil-first (`375×812`):** textos descriptivos cómodos (evitar microtextos en cuerpos), contraste suficiente, áreas táctiles ≥ `44 px` y validación explícita `scrollWidth <= clientWidth` en cada ruta.
* **Animaciones ligeras:** priorizar únicamente propiedades GPU (`transform`, `opacity`) y respetar `prefers-reduced-motion` sin añadir librerías pesadas innecesarias.

---

## 4. Sistema de Slots Multimedia y Pipeline Automatizado

### Componente polimórfico `MediaSlot`
Un único componente cliente que soporte 4 modos desde `src/config/media.ts`:
* `placeholder` (mientras no llega el activo real, muestra relación de aspecto exacta + ID del slot para evitar *Layout Shift*).
* `image` (`next/image` con `sizes` ajustado y `priority={true}` **únicamente** en el activo principal sobre el pliegue).
* `video` (par dual `WebM VP9` principal + `MP4 H.264` respaldo para iOS/Safari, `poster` WebP obligatorio y fallback automático a imagen).
* `embed` (iframe con `loading="lazy"` si aplica contenido interactivo externo).

### Reglas técnicas obligatorias para `<video>` (aprendidas en producción)
* Atributos base en loops silenciosos: `autoPlay`, `loop`, `muted`, `playsInline`, **`preload="none"`** (crítico para no agotar transferencia en planes gratuitos).
* **Evitar el bug de `<source>` montado tardíamente en HTML5:** cuando un `IntersectionObserver` (`rootMargin: "200px 0px"`) monta los `<source>` recién al acercarse al viewport, ejecutar `videoEl.load()` **una sola vez** (`hasLoadedRef`), y en un segundo efecto llamar `play()`/`pause()` según visibilidad real (`threshold: 0.15`).
* **Fallback seguro entre formatos:** colocar `onError={() => setVideoFailed(true)}` únicamente en el **último `<source>`** (no en el primero WebM ni indiscriminadamente en `<video>`), para que Safari pueda saltar de WebM a MP4 sin caer erróneamente al poster estático.
* **Respetar relación de aspecto nativa:** si un video llega en vertical (ej. `4:7`), crear ese `aspect-[4/7]` en `MediaSlot` con `max-w-*` controlado en lugar de forzar un recorte destructivo a `4:5`.

### Pipeline automático de optimización (sin software de pago)
* **Imágenes → WebP exacto (`< 120 KB`):** usar `sharp` (`resize(w, h, { fit: 'cover', position: 'center' | 'top' }).webp({ quality: 82 })`). **No depender de `ffmpeg` para WebP con dimensiones impares** (ej. `900×1125`), porque `yuv420p` redondea automáticamente a pares (`1124`).
* **Videos → Par dual ligero (`ffmpeg` portátil):**
  * **WebM VP9 (`< 2.0–2.5 MB`):** `-an -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -deadline good`
  * **MP4 H.264 iOS/Safari (`< 2.5–3.0 MB`):** `-an -c:v libx264 -profile:v main -pix_fmt yuv420p -movflags +faststart -crf 27`
  * **Poster WebP (`< 80 KB`):** extraer frame limpio representativo con `-ss` + `-frames:v 1 -c:v libwebp -quality 82`.
  * **Corte quirúrgico:** cuando un clip generado tenga tramos defectuosos, unir únicamente los segmentos limpios con `trim` + `setpts=PTS-STARTPTS` + `concat`.
* **Ficha de medidas previa:** antes de pedir clips al usuario, el agente debe imprimir `aspect-ratio`, dimensiones renderizadas en Desktop/Móvil (`375px`), resolución recomendada de exportación, duración/FPS/peso máximo y rutas exactas destino.

---

## 5. Pasarela de Pago Embebida y Correos Transaccionales

### Mercado Pago Checkout Embebido (Modo B — `POST /v1/orders` + SDK v2 PCI)
* **Precios autoritativos en servidor:** el cliente envía únicamente `{ skuId, cantidad, datosEnvio, token }`. El servidor resuelve el monto real desde `src/config/oferta.ts` — **nunca** confiar en un monto enviado desde el navegador.
* **Secure Fields PCI (`height` explícita):** los iframes del SDK v2 se expanden mal si no tienen altura fija en CSS global (ej. `.mp-secure-field { height: 46px; }`). Probar siempre en pantalla real.
* **Logos de medios de pago:** usar SVG inline con atributos `width`/`height` explícitos + clases estándar existentes en Tailwind (evitar clases inexistentes como `h-4.5` en Tailwind 3.4 que colapsan el SVG a `0 px`).
* **Webhook HMAC sin colisiones:** crear **una aplicación distinta** en Mercado Pago Developers por cada sitio desplegado (un webhook apunta a una URL de producción por app). Verificar siempre la firma `x-signature` con `MP_WEBHOOK_SECRET` antes de confirmar pedidos o descontar stock.
* **Variables en Vercel:** marcar `NEXT_PUBLIC_MP_PUBLIC_KEY` como tipo **`Config`** (no `Secret`, ya que es clave pública de navegador); marcar `MP_ACCESS_TOKEN` y `MP_WEBHOOK_SECRET` como **`Secret`**.
* **Idempotencia:** dedupicar la confirmación de venta entre respuesta síncrona web y webhook asíncrono para no duplicar correos ni descuentos de stock.

### Notificaciones por correo — Resend HTTPS API desde el Día 1
* **Evitar Gmail SMTP / App Passwords** como canal primario: Google bloquea App Passwords en cuentas nuevas o con restricciones de seguridad. Usar **Resend API** sobre HTTPS (`RESEND_API_KEY` en Vercel) desde el inicio.
* **Tolerancia a fallos:** el fallo del envío de correo **nunca** debe revertir ni tumbar una compra aprobada.
* **Robustez:** usar `AbortSignal.timeout(8000)`, cabecera `Idempotency-Key` (evita duplicados ante reintentos y gestiona HTTP `409`), y registrar `emailId` en logs.

---

## 6. Panel Privado `/admin`, Stock Atómico y Analítica Propia (`$0/mes`)

### Seguridad y acceso
* Ruta `/admin` con `robots: noindex, nofollow` (y sin enlaces visibles desde el sitio público).
* Autenticación con `ADMIN_PASSWORD` (`Secret` en Vercel) + cookie firmada `HttpOnly`, `SameSite=Lax`, `Secure` en producción.
* Incluir mini teclado táctil compacto opcional en dispositivos móviles si se requiere ingreso ágil desde teléfono.

### Persistencia serverless gratuita (Upstash Redis vía Vercel Marketplace)
* Leer automáticamente **ambas** convenciones de variables de entorno: `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` **o** `KV_REST_API_URL` / `KV_REST_API_TOKEN` (esta última es la que inyecta Vercel Marketplace por defecto).
* **Inicialización perezosa (*lazy init*):** nunca instanciar el cliente en el top-level si faltan las envs, para no romper builds sin secretos.
* **Monitor de cuota Free:** contabilizar comandos y mostrar alertas preventivas en `/admin` al `75 %` (advertencia) y `90 %` (crítico).

### Control de stock anti-sobreventa
* Mantener `stockCap` oculto al público (solo visible en `/admin`).
* **Reserva atómica en script Lua** (TTL corto, ej. `2 min`) ejecutada **antes** de cobrar en la pasarela; si el stock disponible es insuficiente, responder `HTTP 409` sin generar cargo.
* Confirmación definitiva deduplicada (`commitConfirmedSale`) al aprobarse la orden por web o webhook.
* Alerta automática en `/admin` + correo vía Resend al cruzar el umbral configurado de reposición.

### Analítica interna y mapa de calor ligero
* Endpoint `POST /api/track` alimentado por un tracker cliente ligero (visitas, sesiones, clics, embudo por ruta y conversión).
* **Exclusión de tráfico propio:** ignorar automáticamente eventos provenientes de IPs listadas en `ADMIN_IGNORED_IPS` (más lista dinámica en Redis editable desde `/admin`) y de navegadores que posean la cookie autenticada de `/admin`.
* **Tooltips didácticos:** cada KPI en `/admin` explica qué mide, su fórmula y cómo interpretarlo al mantener el cursor `1000 ms`.
* **Heatmap sin SaaS de pago:** almacenar capturas JPG móviles comprimidas (`~320 px` de ancho, mozjpeg calidad media-baja, servidas **solo** dentro de `/admin`) con slider de opacidad y capa radial SVG (`mix-blend-screen`).
* **Reset total a `0`:** acción confirmada en `/admin` para limpiar métricas de prueba antes de lanzar tráfico real.

---

## 7. Automatización Git, Vercel MCP y Entorno Windows/PowerShell 5.1

### Binarios portátiles sin UAC
* Cuando falte Node.js o `ffmpeg`/`ffprobe` en Windows, instalar builds portátiles oficiales fuera del repo (en `%LOCALAPPDATA%\Programs\<herramienta>\`) — **nunca** commitear binarios ejecutables en Git.

### Reglas PowerShell 5.1 (evitar fallos repetidos)
* Anteponer el directorio portátil de Node al `$env:Path` en cada sesión nueva y usar `npm.cmd` / `npx.cmd` (evita bloqueo de `ExecutionPolicy` en `.ps1`).
* Encadenar con `;` verificando `$LASTEXITCODE` (no usar `&&` ni `||`).
* Para scripts `node` inline, canalizar el código por stdin (`@' ... '@ | node`) en lugar de `node -e "..."` (PowerShell 5.1 recorta comillas dobles).
* Para pruebas HTTP con cabeceras `Cookie` o `Range`, usar Node `fetch` en vez de `Invoke-WebRequest` de PS 5.1.

### Flujo automático Git → Vercel
1. Verificar `git status` (cero secretos, cero temporales, cero binarios de herramientas).
2. Ejecutar auditoría `grep` → `npx.cmd tsc --noEmit` → `npm.cmd run build`.
3. `git commit` descriptivo y `git push origin main`.
4. Desde Vercel MCP:
   * En el primer deploy, verificar/ajustar `framework: "nextjs"` y `nodeVersion: "22.x"` si alguna ruta devuelve `404`.
   * Cargar todas las variables de entorno no secretas de forma automatizada; indicar al usuario únicamente el nombre exacto y tipo (`Secret` vs `Config`) de las credenciales que debe pegar.
   * Consultar `list_deployments` hasta estado `READY` (si está `BUILDING`/`QUEUED`, usar timer de espera y nunca polling en bucle).
5. **Checklist de verificación en vivo obligatorio:**
   * `GET /` y cada Spoke → `HTTP 200`.
   * Assets multimedia críticos → `HEAD 200` (confirmar `content-length` y `content-type`); videos → adicionalmente `Range: bytes=0-1023` devolviendo `HTTP 206`.
   * Endpoint de contacto (`/wa`) → `307` al destino exacto sin prefetch automático.
   * Endpoint de checkout/config (`/api/checkout-config`) → flags booleanas en `true` (sin exponer secretos).
   * QA visual en navegador a `1280×800` y `375×812` sin desborde horizontal ni errores de consola/hidratación.

---

## 8. Plantilla Copy-Paste para Arrancar el Próximo Proyecto

```text
Activa gemini-antigravity-sync. Lee este Day-0 Brief y el archivo
PLAYBOOK-WEB-ECOMMERCE-AUTO.md.

[Pega aquí los 8 datos del Day-0 Brief]

Ejecuta de forma autónoma todo lo técnico (scaffolding Next.js, src/config/,
embudo Hub & Spoke, MediaSlot polimórfico, pasarela Mercado Pago Modo B,
Resend API, /admin con stock atómico y tracking con exclusión de IP propia,
auditoría de términos, tsc, build, QA 1280x800 y 375x812, push a GitHub y
configuración Vercel vía MCP). Detente únicamente para pedirme:
1) las credenciales secretas que deba pegar en Vercel (indicándome nombre
   exacto y tipo Secret/Config),
2) los activos visuales originales (imprimiéndome primero la ficha de medidas),
3) la prueba real de compra final.
```

---

## 9. Transiciones GPU Ligeras (`< 15 KB`), Embudo B2B/Servicios, Cookies y Vault de Plantillas

> Añadido tras auditar en producción `axis-marketing.com`, `constructiondesourdy.com`, `dulcedo.com`, `destigmatize.ca`, `locomotive.ca` y `minifundi.coffee`.

### 9.1 Presupuesto estricto de animación y transiciones (`< 15 KB` JS adicional)
* **Prohibido** importar bundles pesados de WebGL/Three.js/GSAP completos (`> 200 KB`; ej. `locomotive.ca` descarga **`2.55 MB`** en `app.js`) en embudos de conversión móvil.
* **Receta estándar de transiciones de agencia a 60 fps:**
  1. **Transición entre rutas sin recarga:** usar **View Transitions API** (`next-view-transitions` `~1.5 KB` o `template.tsx` en App Router con fade/cortina GPU), reemplazando `Swup`/`Barba` (`~40+ KB`).
  2. **Revelación editorial escalonada (estilo *Désourdy*):** CSS puro GPU activado por un único `IntersectionObserver`:
     `transition: opacity 0.85s var(--stg-delay, 0ms) cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s var(--stg-delay, 0ms) cubic-bezier(0.16, 1, 0.3, 1);`
  3. **Máscaras de entrada en fotos/videos:** `clip-path: inset(...)` + `transform: scale(1.05 -> 1)`, siempre desactivado bajo `@media (prefers-reduced-motion: reduce)`.
  4. **Parallax y progreso por sección:** `IntersectionObserver` + `requestAnimationFrame` escribiendo la variable CSS `--progress` (`0` → `1`). `Lenis` (`~5 KB`) es **opcional solo en Desktop** (en móvil mantener scroll nativo obligatorio).
  5. **Paneles laterales y modales (estilo *Minifundi*):** usar `<dialog>` nativo HTML5 con cierre suave CSS (`250 ms`), ahorrando librerías de modales.
  6. **Micro-interacciones vectoriales opcionales:** archivos **Rive** (`.riv`, `15–60 KB`) solo cuando aporten valor diferencial en hero o ícono de marca.

### 9.2 Almacenamiento inteligente `$0/mes` (local + nube)
* **Local (Windows):** usar **`pnpm`** para proyectos múltiples (comparte `node_modules` y ahorra hasta ~70% de espacio en disco frente a `npm`).
* **Repo Git / Vercel Hobby:** mantener activos dentro de `public/` bajo **`15 MB` totales**.
* **Videos largos / VSL con audio / galerías pesadas:** no subirlos a Git ni servirlos desde Vercel Hobby (`100 GB/mes` de ancho de banda). Alojarlos en **Cloudflare R2 Free Tier** (`10 GB` almacenamiento, `$0` de egress/transferencia) y enlazarlos mediante `MediaSlot`.

### 9.3 Variante Embudo de Servicios / High-Ticket (Patrón Axis a `$0/mes`)
* **Flujo:** Micro-VSL (`MediaSlot` / R2) → **Calificador condicional** (`src/config/calificador.ts`, 3–4 preguntas de filtro) → enrutamiento dinámico por presupuesto y urgencia hacia:
  1. Seña / reserva en **Mercado Pago Modo B**,
  2. Agenda embebida gratuita (**Cal.com**), o
  3. **`/wa`** con resumen pre-llenado de las respuestas.
* **Acuerdo de Alcance Cerrado (anti-scope-creep):** incluir checkbox obligatorio antes de pagar la seña o enviar brief detallando: `2 rondas cerradas de revisión`, plazos de entrega de material del cliente y propiedad 100% de sus cuentas externas (dominio, pasarela, Resend).

### 9.4 Política de Cookies y Cumplimiento Ley N° 21.719 (Chile)
* Centralizar el flag **`enableAdPixels: boolean`** en `src/config/oferta.ts`.
* **`enableAdPixels: false` (por defecto):** solo cookies técnicas estrictamente necesarias (`HttpOnly` de `/admin`, antifraude PCI de Mercado Pago) y analítica propia `/api/track` (sin PII ni terceros). **Cero banner de cookies** (reduce abandono móvil y se declara de forma transparente en `/privacidad`).
* **`enableAdPixels: true`:** únicamente cuando el cliente instale Meta Pixel, Google Ads/GA4 o TikTok Pixel, activar micro-banner inferior no intrusivo (*Aceptar* / *Solo necesarias*, nunca dark-pattern) conectado a Consent Mode v2 y cumpliendo estándares de la **Ley N° 21.719 de Protección de Datos Personales (Chile)**.

### 9.5 Repositorio interno de plantillas (`ZVault` — Zentrelab Vault)
* Mantener un repositorio privado separado (`z-media-vault`, solo código fuente `< 2 MB`, sin `node_modules`) organizado en `/presets-esteticos`, `/transiciones`, `/heroes`, `/cierres` y `/checklists`.
* Todo bloque tomado de `21st.dev` o `ui.aceternity.com` se limpia a Tailwind puro + propiedades GPU (`transform`, `opacity`, `clip-path`) antes de incorporarlo al Vault. Ver detalle comercial y 5 nichos en `PLAYBOOK-NICHOS-ZMEDIA.md`.
