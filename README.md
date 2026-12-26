# Zentrelab — Laboratorio de Ingeniería Web y Conversión Directa

Sitio comercial (Hub & Spoke) y arquitectura base **`$0/mes`** de **Zentrelab** (*Zen + Central*: calma operativa + central de ventas) para pymes, marcas DTC (1–15 SKUs) y servicios industriales B2B en Chile (base Antofagasta, cobertura 100% remota).

## Dirección artística congelada

- **Identidad oficial:** **P1 · Editorial Mineral & Acero** (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`).
- **Tipografías variables (`next/font/google`):** `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`.
- **Presets adicionales (P1/P2/P3):** mantenidos en el repositorio interno **ZVault** (`z-media-vault`) para aplicarlos según el nicho de cada cliente.

## Stack, rendimiento y cumplimiento

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript estricto + Tailwind CSS `3.4`.
- **Transiciones GPU ligeras:** `6.86 KB` bruto / `2.96 KB` gzip (`< 15 KB`, sin bundles WebGL/Three.js). Solo `transform`, `opacity` y `clip-path`, con soporte `@media (prefers-reduced-motion: reduce)`.
- **SEO técnico:** `metadataBase`, `canonical` por ruta, OpenGraph/Twitter dinámicos (`next/og`), `favicon` PNG dinámico, `robots.txt`, `sitemap.xml`, `X-Robots-Tag: noindex, nofollow` en `/wa`, y datos estructurados **JSON-LD** (`ProfessionalService`, `WebSite`, `FAQPage`, `Service`, `BreadcrumbList`).
- **Privacidad y cookies:** `enableAdPixels: false` por defecto — cero banner de cookies mientras no se carguen píxeles publicitarios de terceros (cookies técnicas `HttpOnly`, antifraude PCI y analítica propia `/api/track` sin PII, declarado en `/privacidad` bajo **Ley N° 21.719 Chile**).

## Mapa de rutas

| Ruta | Propósito | Indexación |
| :--- | :--- | :--- |
| `/` | Hub principal (Hero, `#nosotros` Zen + Central con slots estático/dinámico, 3 planes con anclaje Opción B, calculadora 12m vs. Shopify, calificador Axis `$0/mes`, demos `fwp-24b` + `FORJAX`, FAQs) | `index, follow` |
| `/marcas-dtc` | Spoke 01 para marcas de productos físicos (1–15 SKUs) | `index, follow` |
| `/servicios-industriales` | Spoke 02 para empresas industriales y B2B | `index, follow` |
| `/privacidad` · `/terminos` | Legales (Ley N° 21.719 Chile y acuerdo de alcance cerrado) | `index, follow` |
| `/robots.txt` · `/sitemap.xml` | Rastreo e indexación dinámica | Público |
| `/opengraph-image` · `/icon` | Tarjeta social `1200×630` y favicon `32×32` (`next/og`) | Público |
| `/wa` | Redirección `307` a WhatsApp (usar `prefetch={false}` en `<Link>`) | `noindex` |
| `/ok` · `/pend` · `/err` | Estados de transacción de checkout | `noindex` |
| `/admin` | Panel privado (stock atómico Lua, cuota Redis, exclusión IP, heatmap SVG, reset) | `noindex` |
| `/api/*` | `checkout-config`, `payments/create-order` (`POST /v1/orders`), `payments/webhook` (HMAC), `leads`, `track`, `admin/*` | Privado / API |

## Variables de entorno en Vercel

> **Cero secretos en Git.** Cargar únicamente en *Vercel → Settings → Environment Variables* (y opcionalmente conectar Upstash Redis desde Vercel Marketplace).

| Variable | Tipo en Vercel | Requerida | Uso |
| :--- | :--- | :--- | :--- |
| `MP_ACCESS_TOKEN` | `Secret` | Para cobro online | Token servidor Mercado Pago Orders API (`POST /v1/orders`) |
| `MP_WEBHOOK_SECRET` | `Secret` | Para webhooks | Verificación HMAC-SHA256 `x-signature` |
| `NEXT_PUBLIC_MP_PUBLIC_KEY` | `Config` | Para cobro online | Clave pública SDK v2 PCI Secure Fields |
| `RESEND_API_KEY` | `Secret` | Para correos | Envío HTTPS transaccional vía Resend API |
| `RESEND_FROM_EMAIL` | `Config` | Opcional | Remitente verificado (default `onboarding@resend.dev`) |
| `ADMIN_PASSWORD` | `Secret` | Para `/admin` | Clave de acceso al panel privado (fail-closed si falta) |
| `WHATSAPP_PHONE` | `Config` | Recomendada | Número destino en `/wa` (ej. `56912345678`) |
| `CONTACT_EMAIL` | `Config` | Recomendada | Correo receptor de alertas de ventas, leads y stock bajo |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `Config` | Opcional | Correo público visible en footer y botón copiar |
| `NEXT_PUBLIC_SITE_URL` | `Config` | Recomendada | URL canónica de producción (ej. `https://zentrelab.vercel.app`) |
| `ADMIN_IGNORED_IPS` | `Config` | Opcional | IPs separadas por coma excluidas de `/api/track` |
| `KV_REST_API_URL` / `KV_REST_API_TOKEN` | `Secret` | Opcional | Inyectadas por Upstash Redis (Marketplace) o `UPSTASH_REDIS_REST_*` |

## Desarrollo local (Windows PowerShell 5.1)

```powershell
# Anteponer Node portable si no está en PATH
$env:Path = "$env:LOCALAPPDATA\Programs\nodejs;$env:Path"

pnpm.cmd install
pnpm.cmd dev
npx.cmd tsc --noEmit
pnpm.cmd build
```

## Protocolo operativo

Ver `PLAN.md` (estrategia), `ESTADO.md` (bitácora operativa `< 80` líneas), `AGENTS.md`, `DAY0-BRIEF-ZMEDIA.md`, `PLAYBOOK-WEB-ECOMMERCE-AUTO.md` y `PLAYBOOK-NICHOS-ZMEDIA.md`.
