---
name: code-auditor-qa
description: Evalúa CVCapacitación de extremo a extremo (cálculo matemático puro, datos de módulos, componentes UI, build estático y verificación visual en navegador), detecta fallos o duplicidad y valida mejoras con pruebas automatizadas.
---

# Protocolo de Auditoría, Pruebas y Mejora de Código

1. **Análisis estático y DRY:**
   - Revisa `docs/MODULES_REGISTRY.md` y ejecuta `npx jscpd src --min-lines 5 --min-tokens 40 --threshold 0`.
   - Ejecuta `npm run typecheck` y `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\design_guard.ps1`.
2. **Pruebas unitarias matemáticas y de integridad de datos:**
   - Ejecuta `npm run test:unit` (`node --import ./tests/register.mjs --test tests/`).
   - Verifica casos nominales, valores límite y exactitud numérica de TCM, $F_0$, $F_H$, `ALeth` e integridad de Políticas.
3. **Build de producción y verificación en navegador:**
   - Ejecuta `npm run build` y verifica la presencia e integridad de `dist/plantillas/Plantilla_ALeth.xlsx`.
   - Inspecciona `npm run preview` con Playwright en `390×844`, `1280×720`, `1440×900` y `1920×1080` comprobando 0 errores de consola y 0 desbordes horizontales.
