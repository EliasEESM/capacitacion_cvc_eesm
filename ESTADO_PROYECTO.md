# ESTADO_PROYECTO — **CVCapacitación** (`plataforma-capacitacion-cvc`)

> **Instrucción para agentes:** Lee este archivo al iniciar sesión para conocer el estado vigente, la arquitectura activa y las puertas de calidad. Actualízalo al cerrar cada fase.

## 1. Estado Actual
- **Fase activa:** Reescritura integral completada (Fases 0–5); pendiente únicamente verificación visual en navegador real.
- **Versión:** `0.1.0`
- **Despliegue destino:** GitHub Pages (`https://eliaseesm.github.io/capacitacion_cvc_eesm/`).
- **Última actualización:** 2026-12-14 (`America/Mexico_City`).

## 2. Decisiones Bloqueadas
- **Proyecto independiente de CVCore:** Solo comparte enlace externo desde CVCore; sin backend ni dependencias de servidor.
- **Stack:** React 18 + TypeScript 5.9 estricto (`0 any`) + Rsbuild + Tailwind CSS 3 + Radix Tooltip + `@oddbird/popover-polyfill` + Lucide React + KaTeX local + Zod + `node --test`. Prohibido `vite` y CDNs externos.
- **Visual («Aurora clínica» — `DESIGN.md`):** Único tema claro (`color-scheme: light`), tokens OKLCH, `Plus Jakarta Sans Variable` (`12 pt` base + `tabular-nums`), `Outfit Variable` en `CVCapacitación` + `CapLogoIcon` (`logo_cap.svg`), `0 #hex`, `0 style={{}}`, `0 dangerouslySetInnerHTML`, `0` *eyebrows*, `0` barras laterales de estado, `0` tarjetas anidadas.
- **Módulos y contenido:**
  - Portal con 3 módulos activos + Módulo 04 (*Estimación de Incertidumbre en Mediciones Especiales*) en estado *Próximamente*.
  - Módulo 01 (TCM / MKT): 6 fichas + simulador SVG + animación Canvas $\Delta H$ + inspector + 4 casos.
  - Módulo 02 (Políticas y Objetivos CVC 2026): 22 fichas + 16 escenarios + 5 avatares + Web Audio API unificados en «Aurora clínica».
  - Módulo 03 (Letalidad Acumulada y $F_0$): reescritura en 5 bloques con normativa mexicana (NOM-059-SSA1-2015, NOM-241-SSA1, FEUM, NMX-EC-17025) e internacional (ISO 17665, PDA TR 1, USP ⟨1229.1⟩/⟨1229.8⟩), puente $F_0 \leftrightarrow \text{ALeth} \leftrightarrow \text{SLR}$, checklist de reportabilidad CVC vs COFEPRIS, `Plantilla_ALeth.xlsx` intacta y Caso 3 corregido a Calor Seco estándar ($F_H$, $T_{\text{ref}} = 160{,}0\,^\circ\text{C}$, $z = 20{,}0\,^\circ\text{C}$).

## 3. Evidencia de Puertas de Calidad (última ejecución)
- `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\design_guard.ps1` → `0` hallazgos en `52` archivos TS/TSX + `index.css` (`exit 0`).
- `npm run typecheck` → `tsc --noEmit` sin errores (`exit 0`).
- `npm run test:unit` → `14/14` pruebas aprobadas (`mathTcm`, `mathLethality`, `politicasData`, `exit 0`).
- `npx jscpd src --min-lines 5 --min-tokens 40 --threshold 0` → `0` clones (`0.00%` en `50` archivos / `8050` líneas / `51799` tokens, `exit 0`).
- `npm run build` → `Rsbuild v2.3.7` compilado en `0.70 s` (`1909.6 kB` total, `exit 0`).
- `dist\plantillas\Plantilla_ALeth.xlsx` verificado con SHA-256 `4D4DA414BB39F7D70DE4F8B0569236FED1E7F7DC632E932A51A5CDB0CFC652CD` (idéntico byte a byte al original) y `dist\.nojekyll` presente.
- Carpetas heredadas `core/`, `modulos/` y `assets/` eliminadas; `logo_cap.svg` conservado en la raíz.
- **Verificación visual en navegador:** bloqueada temporalmente porque Chrome no tiene habilitada la depuración remota (`DevToolsActivePort` ENOENT en `C:\Users\elias\AppData\Local\Google\Chrome\User Data`). Requiere habilitar `chrome://inspect/#remote-debugging` y re-ejecutar la auditoría sobre `npm run preview` (`http://localhost:3000/`).
