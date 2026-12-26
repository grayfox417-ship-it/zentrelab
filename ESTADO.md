# ESTADO

- **Última actualización:** 2026-12-26 14:15
- **Objetivo en curso:** Sitio **Zentrelab** live en `https://zentrelab.vercel.app/` (`team: zmedia1`, `prj_GPH8bfYqlxPVGNwOsVtAxCd3lqid`), reel dual **elevado bajo Hero** (`#reel`) con **despliegue orgánico al scrollear** (`ScrollUnfold` GPU), **bucle continuo con sonido ON** (+ botón `"Apagar sonido"` y desbloqueo en primer toque/clic si el navegador bloquea autoplay con audio), `#nosotros` Opción 1, `0` dimensiones visibles en live (`data-media-spec` + `/admin`), respaldo `8/10` congelado en `/fork1` y **`/admin` abierto temporalmente sin contraseña** (auto-bloquea al setear `ADMIN_PASSWORD`).
- **Dirección artística congelada:** P1 (`#F4F2ED`, `#EAE6DC`, `#111315`, `#D94E1F`, `#DCD8CE`) con `Bricolage Grotesque`, `Plus Jakarta Sans` y `JetBrains Mono`. Presets P1/P2/P3 en `../z-media-vault` (`ZVault`).
- **Completado en esta sesión:**
  - **Reel elevado `#reel` (`HubClient.tsx`, `AboutLabSection.tsx`, `media.ts`):** movido `about-lab-dynamic` inmediatamente bajo el Hero (`1088×612 px` ocultos en `data-media-spec`, `sizes` actualizado, etiqueta `REEL · ZENTRELAB`), sin duplicados en `#nosotros` y reequilibrado `about-lab-static` en tarjeta editorial split `7/5`.
  - **Despliegue orgánico GPU (`ScrollUnfold.tsx`, `globals.css`):** CSS `--unfold` (`0 → 1`) vía `rAF` + `clip-path`/`transform`/`opacity` (`prefers-reduced-motion` instantáneo a `1`).
  - **Sonido ON + `"Apagar sonido"` (`MediaSlot.tsx`):** `preferSoundOn` solo en `/` (`/fork1` sigue mudo). Usa `volume > 0` (`0.02`) + watchdog contra el auto-pause silencioso de Chromium cuando `volume === 0`, desbloquea audio globalmente en el primer gesto (tap/clic/tecla) si el navegador bloquea autoplay frío y respeta permanentemente `"Apagar sonido"`.
  - **Base previa vigente:** minimalismo tipográfico (`-44.7%` palabras vs `/fork1`), `#nosotros` Opción 1 (manifiesto solo en drawer), `/fork1` (`noindex, nofollow`) y `/admin` abierto (`7` slots en tabla).
- **Verificación:**
  - Auditoría `src/` (`53` archivos): `0` `Z-MEDIA`/`zmedia`, `0` términos prohibidos, `0` librerías pesadas. GPU `src/components/transitions/`: `9.101 B` bruto / `2.719 B` gzip (`< 15 KB`).
  - `npx.cmd tsc --noEmit`: exit `0`. `pnpm.cmd build`: exit `0`, `17/17` estáticas (`/` `4.98 kB` / `135 kB`, `/admin` `9.9 kB` / `116 kB`, `/fork1` `11.2 kB` / `137 kB`).
  - QA headless `1280×800` y `375×812` — **Modo A** (autoplay permitido): `#reel` sobre `#nosotros`, `0` dimensiones visibles, `ScrollUnfold` monotónico (`→ 1.00`, `opacity: 1`), `v0.muted=false` + `"Apagar sonido"`, pausa al salir y retoma mudo, cross-fade `01→02` y `02→01`, botones móvil `>= 44 px` con `gap > 4 px`, `/fork1` mudo OK, `/admin` (`1` tabla / `7` filas, `about-lab-dynamic`, `1088×612 px`). **Modo B** (autoplay estricto Chromium sin flag): `before` (`paused=false, muted=true, t=0.118`), `afterUnlock` (`paused=false, muted=false, t=0.382, "Apagar sonido"`), `afterMute` + 2º clic neutro (`paused=false, muted=true, t=1.317, "Activar sonido"`). `0` overflow/errores.
- **Bloqueos / Pendientes manuales:**
  - Cargar env vars en Vercel (`Secret`: `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_PASSWORD` cuando quieras cerrar `/admin`; `Config`: `NEXT_PUBLIC_MP_PUBLIC_KEY`, `WHATSAPP_PHONE`, `CONTACT_EMAIL`), conectar Upstash Redis (`icfg_UQShvDnznSjz3ffEj7VVaU2I`), webhook MP (`/api/payments/webhook`) y redeploy.
  - Faltan `4/7` activos visuales (`demo-fwp24b`, `demo-forjax`, `spoke-dtc-hero`, `spoke-industrial-hero`) + 1 prueba real de pago.
- **Siguiente paso inmediato:** Revisar `#reel` en vivo (`https://zentrelab.vercel.app/`); cargar env vars/Upstash/webhook MP en Vercel (incluyendo `ADMIN_PASSWORD` para proteger `/admin`).

## Historial reciente

- 2026-12-26: Reel elevado bajo Hero con `ScrollUnfold` GPU (`9.1 KB` bruto), sonido ON + `"Apagar sonido"` (fix Chromium `volume > 0`), QA Modo A+B OK y push `main`.
- 2026-12-26: UX tipográfica minimal (`-44.7%` palabras), Opción 1 en `#nosotros`, dimensiones ocultas en `data-media-spec` + `/admin` abierto (`7` filas, `5cd574e`, `READY`).
- 2026-12-26: Copy público `4/10` + respaldo congelado `/fork1` (`8/10`, `noindex`), QA `29/29` OK (`17/17` estáticas) y deploy `ea9536c` (`READY`).
- 2026-12-26: Header pulido (fulgor GPU `brandGleamSweep` + halo en `Zentrelab`, solo `Chile`, `Tiendas`/`Empresas`) y deploy `4d6c182` (`READY`).
- 2026-12-26: Hero `hero-showcase.webp` (`48.1 KB`) + reel dual `16:9` lazy (`06895d2`, `READY` + HTTP `206`).
