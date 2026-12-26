# Day-0 Brief — Z-MEDIA

```text
1. Nombre del proyecto y dominio objetivo (o subdominio vercel.app):
   Z-MEDIA (temporal: z-media.vercel.app; dominio propio a conectar tras 1ª venta).

2. Temática, propuesta de valor y público objetivo:
   Estudio web de conversión directa para pymes y negocios en Chile. Construye sitios rápidos con pasarela embebida, correos automáticos y panel propio sin mensualidades de Shopify (1–15 SKUs/servicios), más soluciones híbridas de catálogo masivo (hasta 300 SKUs) y automatización de respuestas.

3. Dirección estética deseada (referencias, energía visual, claro/oscuro):
   Por definir. Antigravity debe generar primero 2–3 propuestas visuales (Hero + grilla de planes + paleta/tipografía) inspiradas en replo.app/templates, lapa.ninja, 21st.dev, ui.aceternity.com, onepagelove y drinklmnt.com. Referentes primarios de transiciones editoriales ligeras (< 15 KB JS): constructiondesourdy.com (clip-path, --stg-delay, --progress) y minifundi.coffee (Tailwind + drawers <dialog> nativos). Micro-interacciones selectivas (sin bundles WebGL pesados): dulcedo.com (carrito de selección B2B), locomotive.ca (copy-to-clipboard y hover rings) y destigmatize.ca (Rive opcional ligero).

4. Catálogo y precios autoritativos (SKUs, unidades, despacho/zonas):
   - Pack Base (1–15 SKUs, Playbook): Lista $480.000 CLP | Cupo Fundador $350.000 CLP (seña 50%: $175.000 CLP).
   - Pack Embudo Pro (Playbook + Spokes + ManyChat): Lista $750.000 CLP | Cupo Fundador $550.000 CLP (seña 50%: $275.000 CLP).
   - Pack Catálogo Masivo — Opción B (hasta 300 SKUs Shopify/Jumpseller + Bot + 1 Landing): Lista $1.650.000+ CLP | Cupo Fundador $1.250.000 CLP (cotización/reserva).
   - Mantención opcional: $45.000 CLP/mes.
   - Cobertura: 100% remoto todo Chile (base Antofagasta).

5. Canales de cierre (pasarela online, WhatsApp/contacto, email avisos):
   Filtro previo de calificación rápida (< 30 s, patrón Axis $0/mes) antes de derivar a reserva online vía Mercado Pago Modo B (seña Cupo Fundador) o redirección /wa a WhatsApp personal (por ahora), más checkbox obligatorio de Acuerdo de Alcance Cerrado (2 rondas de revisión). Notificaciones vía Resend API a correo personal (por ahora).

6. Reglas de cumplimiento / términos prohibidos (Meta Ads, Google Ads, normativa local):
   Cero promesas garantizadas de ventas o retorno ("duplica tus ventas garantizado", "ingresos asegurados"). Indicar claramente que los valores son netos y que suscripciones de terceros en Opción B corren por cuenta del cliente.

7. Stock inicial, tope anti-sobreventa y umbral de alerta de reposición:
   Cupos Fundador iniciales: 3 cupos totales (stockCap oculto = 3, alerta al quedar 1 cupo disponible).

8. Rutas/ángulos iniciales de adquisición (Hub + Spokes necesarios):
   - Hub (/): Z-MEDIA completo con comparativa de planes y vitrina de demos piloto (fwp-24b live: https://fwp-24b.vercel.app/ + FORJAX).
   - Spoke 1 (/marcas-dtc): enfocado en marcas de productos físicos / e-commerce directo (referencia demo fwp-24b).
   - Spoke 2 (/servicios-industriales): enfocado en servicios B2B industriales / locales de alto ticket (referencia demo FORJAX).
   - Rutas operativas: /wa, /ok, /pend, /err, /privacidad, /terminos, /admin.
```

---

## Prompt copy-paste para iniciar en Antigravity

```text
Activa gemini-antigravity-sync. Lee PLAN.md, ESTADO.md, AGENTS.md, DAY0-BRIEF-ZMEDIA.md y PLAYBOOK-WEB-ECOMMERCE-AUTO.md.

Antes de construir el sitio completo de Z-MEDIA, ejecuta la Fase 0:
1. Inicializa el proyecto Next.js + TypeScript + Tailwind y crea 2–3 propuestas rápidas de dirección artística (Hero + sección de los 3 planes de Z-MEDIA) inspiradas en las referencias de DAY0-BRIEF-ZMEDIA.md, usando solo fuentes variables y animaciones GPU ligeras.
2. Muéstrame capturas (1280x800 y 375x812) para elegir la dirección artística ganadora.

Una vez aprobada la estética, ejecuta de forma autónoma toda la Fase 1 (src/config/, Hub & Spoke, vitrina para fwp-24b y FORJAX, MediaSlot polimórfico, Mercado Pago Modo B, Resend API, /admin con stock atómico y tracking con exclusión de IP propia, auditoría grep, tsc, build, QA, push a GitHub y despliegue Vercel vía MCP). Detente únicamente para pedirme:
1) aprobación de la dirección artística,
2) credenciales secretas y contacto (WhatsApp/correo) para Vercel,
3) activos visuales originales (previa ficha de medidas),
4) prueba real de pago final.
```