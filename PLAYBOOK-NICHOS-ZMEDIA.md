# PLAYBOOK POR NICHOS — Zentrelab (Venta de Diseño Web de Conversión)

> **Propósito:** Guía comercial y de ingeniería creativa para vender sitios web de conversión directa en Chile usando la arquitectura `$0/mes` de Zentrelab (`PLAYBOOK-WEB-ECOMMERCE-AUTO.md`), adaptada a 5 nichos rentables y alimentada por el repositorio interno de plantillas (**ZVault**).

---

## 1. Los 8 Elementos "Efecto WOW" para Vender Nuestro Servicio en 45 Segundos

Estos son los elementos concretos que generan impacto inmediato en una reunión o en un video vertical de prospección en frío (Loom / WhatsApp de 45 s), demostrando superioridad técnica y financiera frente a agencias tradicionales, WordPress lentos, Shopify o GoHighLevel:

1. **Comparativa financiera interactiva vs. Shopify / GHL:** Slider o tabla visual de *Costo Total a 12 meses* (`$0/mes` hosting + sin comisiones extra de plataforma vs. suscripciones mensuales en USD + apps + temas).
2. **Carga instantánea y transiciones de agencia (`< 15 KB` JS):** Transiciones suaves entre rutas (View Transitions API) y revelación editorial al hacer scroll (`clip-path: inset(...)` + `--stg-delay` + `--progress`) corriendo a 60 fps en móvil 4G, sin cargar los `2.5 MB` de scripts pesados que frenan a sitios premiados como `locomotive.ca`.
3. **Checkout Mercado Pago embebido sin salir del sitio:** El cliente paga la seña o producto dentro de la misma página (Secure Fields PCI con altura fija), reduciendo la fricción y la desconfianza frente a redirecciones externas.
4. **Video loop vertical ultra ligero (`MediaSlot` dual WebM/MP4):** Reproducción silenciosa automática que solo descarga al entrar en pantalla (`preload="none"` + `IntersectionObserver`), logrando estética *premium* tipo reels sin consumir los datos móviles ni el ancho de banda de Vercel.
5. **Calificador inteligente anti-curiosos (Patrón Axis a `$0/mes`):** En vez de recibir 30 mensajes de WhatsApp "precio?", un filtro condicional de 3–4 pasos califica presupuesto, urgencia y rubro antes de redirigir a: (a) pago de seña en Mercado Pago, (b) agenda en `Cal.com` o (c) WhatsApp pre-llenado con el resumen del prospecto.
6. **Micro-interacciones de confianza B2B (Copiar en 1 clic + Drawer `<dialog>`):** Botones para copiar RUT, correo, teléfono o dirección con feedback visual instantáneo (inspirado en `locomotive.ca` / `constructiondesourdy.com`) y paneles laterales de cotización/detalle usando `<dialog>` nativo HTML5 con cierre suave de `250 ms` (inspirado en `minifundi.coffee`).
7. **Panel `/admin` propio con stock atómico y mapa de calor real (`$0/mes`):** Ninguna agencia pyme en Chile entrega un panel privado con exclusión automática de IP propia, monitor de cuota, embudo por ruta y heatmap radial SVG sobre capturas móviles reales sin cobrar SaaS externos (Hotjar / Clarity).
8. **Propiedad 100% del cliente y alcance transparente:** Dominio, Mercado Pago y Resend pertenecen al cliente; cero secuestro técnico (*vendor lock-in*) y reglas claras desde el checkout (2 rondas cerradas de revisión).

---

## 2. Playbooks por Nicho

### Nicho A — Servicios Industriales, Minería, Construcción e Inmobiliaria B2B
* **Referencias clave:** `constructiondesourdy.com` (arquitectura editorial Astro/Swup en Vercel) + Demo 2 **FORJAX — Servicios Industriales** (Antofagasta).
* **Estructura de secciones:**
  1. Hero oscuro o mineral de alto contraste con titular de capacidad operativa + botón *"Cotizar en 60 s"* / *"Ver capacidades"*.
  2. Métricas verificables de confianza (años, proyectos, cobertura regional, certificaciones/normas).
  3. Catálogo de servicios/faenas en grilla asimétrica con drawer `<dialog>` de ficha técnica.
  4. Galería de obras/casos con máscaras `clip-path` y parallax suave (`--progress`).
  5. Botones de contacto B2B con *copy-to-clipboard* (correo licitaciones, teléfono, dirección) + calificador rápido pre-WhatsApp.
  6. Footer con descargos y políticas (`/privacidad`, `/terminos`).
* **Transición estrella:** Revelación escalonada editorial (`opacity` + `translateY` con `--stg-delay` y `cubic-bezier(0.16, 1, 0.3, 1)`) + `clip-path: inset(...)` en fotografías de obra/maquinaria.
* **Cierre ideal:** Calificador B2B de 3 pasos (tipo de faena, plazo, comuna) → `/wa` con resumen técnico o agenda `Cal.com` (sin checkout forzado cuando es licitación).
* **Objeción principal que derriba:** *"Nosotros vendemos por licitación y referencias, no necesitamos una tienda online."* → Se posiciona como carpeta corporativa interactiva que gana credibilidad antes de la reunión técnica.
* **Gancho de prospección en frío (45 s):** *"Revisé su web desde celular en Antofagasta: tarda en cargar y no permite copiar el correo de licitaciones ni cotizar en 1 minuto. Les armé un Hero de ejemplo estilo constructora boutique internacional que carga en menos de 1 segundo."*

---

### Nicho B — Marcas DTC, Alimentos, Suplementos y Café de Especialidad (1–15 SKUs)
* **Referencias clave:** `minifundi.coffee` (lujo visual Tailwind + `8.9 KB` JS + `<dialog>` drawer) + Demo 1 **fwp-24b** (`https://fwp-24b.vercel.app/`).
* **Estructura de secciones:**
  1. Hero directo al beneficio con `MediaSlot` prioritario (`priority={true}`) y selector rápido de pack/SKU.
  2. Prueba visual temprana (video loop `MediaSlot` vertical sin audio de textura/preparación).
  3. Comparativa clara de valor/ingredientes y por qué elegir la marca.
  4. Packs con anclaje de precio (1 / 2 / 3 unidades o suscripción/ahorro) + barra fija móvil discreta.
  5. Checkout embebido Mercado Pago Modo B (sin salir del sitio, precios cerrados en servidor).
  6. FAQs de despacho/uso + enlaces legales.
* **Transición estrella:** Drawer `<dialog>` lateral nativo (`250 ms`) para carrito/resumen + zoom o lightbox limpio en ficha nutricional/etiqueta + `parallax` suave con `IntersectionObserver` + `rAF` en banners de producto.
* **Cierre ideal:** Compra directa inmediata vía Mercado Pago Modo B en rutas cortas (`/<sku-1>`, `/<sku-2>`) + Spokes alineados a cada ángulo de anuncio.
* **Objeción principal que derriba:** *"Ya pago Shopify + apps para vender 3 productos."* → Mostrar cuánto ahorra en 12 meses al eliminar mensualidades y comisiones extra manteniendo estética de marca internacional tipo `minifundi.coffee`.
* **Gancho de prospección en frío (45 s):** *"Tienen un producto de primera pero pagan mensualidad fija y su checkout saca al cliente de la web. Miren este flujo de 1 solo producto (`fwp-24b.vercel.app`) donde el cliente paga dentro de la misma página en 30 segundos y ustedes tienen panel propio `$0/mes`."*

---

### Nicho C — Consultores, Coaches, Clínicas Estéticas y Servicios High-Ticket
* **Referencias clave:** `axis-marketing.com/axis--vsl--main-page` (embudo VSL + filtro condicional, **reemplazando GoHighLevel + Wistia por `$0/mes`**).
* **Estructura de secciones:**
  1. Hero minimalista con promesa específica (cumpliendo políticas Meta/Google Ads) y prueba social verificable.
  2. Bloque Micro-VSL de 60–90 s servido desde `MediaSlot` / **Cloudflare R2 Free** (`10 GB`, `$0` egress) — sin depender de Wistia ni GoHighLevel.
  3. Encuesta / calificador multipaso (`src/config/calificador.ts`) con 3–4 preguntas de filtro (objetivo, urgencia, rango de inversión).
  4. Enrutamiento condicional en cliente/servidor:
     * *Lead calificado + urgente* → Reserva de cupo / evaluación en Mercado Pago Modo B o agenda `Cal.com` (pasando parámetros).
     * *Lead tibio* → Guía educativa (`/guia`) o WhatsApp con contexto.
     * *No califica* → Recurso gratuito sin ocupar tiempo de agenda.
  5. Casos de estudio breves (formato problema → intervención → resultado real sin promesas garantizadas).
* **Transición estrella:** Transiciones de paso tipo *slide/fade* GPU (`transform` + `opacity`) entre preguntas del calificador + `View Transitions API` hacia página de confirmación/agenda.
* **Cierre ideal:** Seña de evaluación reembolsable/descontable vía Mercado Pago o agenda filtrada en `Cal.com`.
* **Objeción principal que derriba:** *"Ya uso GoHighLevel o linktree y pierdo tiempo filtrando curiosos en WhatsApp."* → El Playbook replica el enrutamiento inteligente sin mensualidad fija de plataforma (`~$97–$297 USD/mes`), sin scripts duplicados ni textos placeholder en el HTML.
* **Gancho de prospección en frío (45 s):** *"Hoy pagan USD mensuales por una landing que incluso carga scripts duplicados o tarda en abrir desde Instagram. Podemos mover ese mismo VSL + filtro inteligente a código propio ultrarrápido con costo fijo `$0/mes`."*

---

### Nicho D — Estudios, Agencias Creativas, Productoras, Talento y Eventos
* **Referencias clave:** `dulcedo.com` (carrito de selección B2B *"Cast Cart"*) + `locomotive.ca` (micro-interacciones de hover y modales **sin** su bundle de `2.55 MB`) + `destigmatize.ca` (animaciones Rive ligeras y progreso por sección).
* **Estructura de secciones:**
  1. Hero tipográfico de impacto con fuente variable expresiva y reel corto en loop (`MediaSlot` / R2).
  2. Índice filtrable de talento / portafolio / servicios con previsualización al hover (solo en Desktop).
  3. **"Cast Cart" de cotización B2B:** el prospecto selecciona 1 o varios talentos/servicios/paquetes en un drawer `<dialog>` y envía la lista completa en 1 clic a WhatsApp o correo (vía Resend API).
  4. Sección editorial de casos destacados con barra/variable `--progress` por sección.
  5. Contacto rápido con *copy-to-clipboard* y modal de brief inicial.
* **Transición estrella:** `View Transitions API` entre casos + `Splitline` CSS ligero en titulares + micro-animación vectorial **Rive** opcional (`15–60 KB`) solo en hero o ícono de marca.
* **Cierre ideal:** Envío de "lista corta de interés" (*Cast Cart*) + reunión agendada o reserva de fecha con seña 50%.
* **Objeción principal que derriba:** *"Queremos una web con vibra de agencia premiada, pero sin pagar $5–10 millones ni esperar 4 meses."* → Entregamos esa sensación visual con `< 15 KB` de JS y transiciones GPU limpias.
* **Gancho de prospección en frío (45 s):** *"Su trabajo visual es brutal, pero su web obliga a escribir un correo desde cero para cotizar. Imaginen que el cliente vaya marcando sus servicios/talentos favoritos como en un carrito de casting (`dulcedo.com`) y les llegue la lista exacta a WhatsApp en 1 clic."*

---

### Nicho E — Catálogos Masivos Híbridos (16–300 SKUs — Opción B)
* **Referencias clave:** Carril híbrido definido en `PLAN.md` (Shopify / Jumpseller para gestión de inventario + 1 Landing Playbook ultrarrápida para pauta).
* **Estructura de secciones:**
  1. Tienda principal en **Shopify o Jumpseller** (carrito multi-SKU, variantes, ERP, boleta electrónica e inventario masivo gestionado por el cliente; suscripciones externas a cargo del cliente).
  2. **Landing Playbook Zentrelab** dedicada a los 1–3 productos estrella o packs de campaña (Meta Ads / Google Ads) con carga `< 1 s`, prueba visual `MediaSlot` y checkout directo o salto limpio a la variante exacta del catálogo.
  3. Automatización de respuestas (ManyChat / flujo base) para comentarios y DMs de pauta.
* **Transición estrella:** Consistencia visual de tipografía/paleta entre la Landing Playbook y la tienda principal, con drawer de tabla comparativa/tallas en `<dialog>`.
* **Cierre ideal:** Venta directa de alto volumen sin sobrecargar el código del Playbook propio (límite estricto: Playbook puro solo para **1–15 SKUs**).
* **Objeción principal que derriba:** *"Tengo 180 productos con tallas y colores; no sé si un sitio a medida me sirve."* → Honestidad técnica: no forzamos un e-commerce complejo a medida; combinamos la potencia operativa de Shopify/Jumpseller con una landing de campaña rápida para escalar anuncios.
* **Gancho de prospección en frío (45 s):** *"Para 150+ SKUs no necesitas rehacer tu tienda entera: necesitas una landing de campaña que convierta el tráfico de Instagram sin distraer al comprador y conectada directo a tu carrito."*

---

## 3. Blueprint del Repositorio Interno (`ZVault` — Zentrelab Vault)

Para escoger plantillas, transiciones y estilos en `< 10 minutos` por cada nuevo cliente **sin inflar el almacenamiento local** (1 sola instalación de dependencias con `pnpm` o copiando únicamente los archivos fuente `.tsx`/`.css`), organizar un repo privado independiente llamado **`z-media-vault`**:

```text
z-media-vault/
├── README.md                  # Índice visual + reglas de compatibilidad Tailwind/GPU
├── presets-esteticos/         # Tokens CSS + fuentes variables next/font/google
│   ├── industrial-b2b.ts      # (Ref. Désourdy / FORJAX: mineral, contraste alto)
│   ├── boutique-dtc.ts        # (Ref. Minifundi / fwp-24b: editorial cálido/limpio)
│   ├── vsl-high-ticket.ts     # (Ref. Axis: foco total en video y filtro)
│   └── estudio-creativo.ts    # (Ref. Dulcedo / Destigmatize: tipografía display)
├── transiciones/              # Módulos GPU < 15 KB listos para copiar
│   ├── RevealOnScroll.tsx     # IntersectionObserver + --stg-delay + clip-path
│   ├── ScrollProgress.tsx     # IntersectionObserver + rAF -> var(--progress)
│   ├── NativeDrawer.tsx       # <dialog> HTML5 accesible con cierre suave 250ms
│   ├── ViewTransitionWrap.tsx # Transiciones entre rutas (View Transitions API)
│   └── CopyToClipboard.tsx    # Micro-interacción B2B con toast integrado
├── heroes/                    # 4–6 variantes de Hero (con MediaSlot integrado)
├── cierres/                   # Bloques de conversión reutilizables
│   ├── PricingAnchor3Tier.tsx # Tabla 3 planes con anclaje de valor
│   ├── ShopifySavingsCalc.tsx # Calculadora interactiva costo 12 meses vs Shopify
│   ├── QualifierFlow.tsx      # Calificador condicional (patrón Axis $0/mes)
│   ├── CastCartDrawer.tsx     # Carrito de selección/cotización B2B (patrón Dulcedo)
│   └── ScopeCheckbox.tsx      # Acuerdo de alcance cerrado pre-pago
└── checklists/                # QA, auditoría grep por rubro y ficha de medidas
```

### Regla de almacenamiento y curación
* Guardar **solo código fuente** (`< 2 MB` el repo completo, sin `node_modules` ni videos pesados).
* Cuando un componente venga de `21st.dev` o `ui.aceternity.com`, **limpiarlo antes de subirlo al Vault**: quitar dependencias de WebGL/Three.js pesadas, reemplazar animaciones JS por CSS (`transform`, `opacity`, `clip-path`), asegurar soporte `prefers-reduced-motion` y validar en `375×812` (`scrollWidth <= clientWidth`).
* Los videos de demo o VSL largos viven fuera de Git en **Cloudflare R2 Free Tier** (`10 GB` gratis, `$0` de transferencia saliente).
