# CLAUDE.md — Constitución Operativa para **CVCapacitación**

> Proyecto independiente de capacitación técnica y organizacional de **CVC de Occidente**, normalizado al estándar de ingeniería y diseño de **CVCore** y compilado como sitio estático para **GitHub Pages** (`https://eliaseesm.github.io/capacitacion_cvc_eesm/`).

---

## 1. Lectura Obligatoria al Iniciar Sesión
1. Lee `ESTADO_PROYECTO.md` para conocer el estado actual y las últimas verificaciones.
2. Lee `DESIGN.md` completo antes de crear o modificar cualquier componente visual.
3. Consulta `docs/MODULES_REGISTRY.md` antes de crear cualquier helper matemático o componente compartido; reutiliza antes que duplicar (`jscpd = 0.00%`).

---

## 2. Stack y Arquitectura Frontend (Paridad CVCore)
- **Empaquetador:** `@rsbuild/core` + `@rsbuild/plugin-react` con `assetPrefix: './'` para GitHub Pages. **Prohibido** `vite`, CDN externos de fuentes o KaTeX remoto.
- **Lenguaje:** TypeScript estricto (`strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true`). **Prohibido `any`**.
- **CSP estricta (`style-src 'self'`):** **Prohibido** `style={{...}}` y `dangerouslySetInnerHTML` en JSX/TSX.
- **UI y Estilos:** React 18 + Tailwind CSS 3 (mapeado exclusivamente a tokens OKLCH de `src/index.css`) + `@radix-ui/react-tooltip` + `@oddbird/popover-polyfill` + `lucide-react` (`stroke-width: 1.75`) + `katex` local + `zod`.
- **Fuentes autoalojadas:** `@fontsource-variable/plus-jakarta-sans` y `@fontsource-variable/outfit` (100 % offline).
- **Enrutamiento:** Hash routing (`src/core/router.tsx`) seguro ante recarga `F5` en GitHub Pages; registro modular lazy-loaded en `src/core/moduleRegistry.ts`.

---

## 3. Sistema Visual Bloqueado («Aurora clínica» — `DESIGN.md`)
- **Único tema claro:** `color-scheme: light`. Prohibido modo oscuro o toggle Dark/Light.
- **Cero colores literales:** 0 `#hex`, `rgb()`, `hsl()` en componentes ni en `src/index.css`; solo tokens OKLCH semánticos.
- **Copy centralizado:** todo texto visible reutilizable y etiquetas semánticas viven en `src/shared/copy/uiDictionary.ts` y `statusDictionary.ts` (sin nombres literales de color ni jerga de implementación).
- **Sin barras laterales de estado, sin *eyebrows* ni tarjetas anidadas.**

---

## 4. Puertas de Calidad Obligatorias (Definition of Done)
Antes de dar por terminado cualquier cambio, ejecuta y reporta la salida real de:
1. `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\design_guard.ps1` → **0 hallazgos**
2. `npm run typecheck` (`tsc --noEmit`) → **0 errores**
3. `npm run test:unit` (`node --import ./tests/register.mjs --test tests/`) → **100 % passed**
4. `npx jscpd src --min-lines 5 --min-tokens 40 --threshold 0` → **0.00 % clones**
5. `npm run build` (`rsbuild build`) → **0 errores** y verificación de `dist/plantillas/Plantilla_ALeth.xlsx`
6. Revisión visual en navegador real (`1280×720`, `1440×900`, `1920×1080` y `390×844`) sin errores de consola ni desbordes horizontales.
7. Actualizar `ESTADO_PROYECTO.md` y `docs/MODULES_REGISTRY.md`.
