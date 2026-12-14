---
name: cvcore-design
description: Úsala antes de crear o cambiar cualquier pantalla, componente, estilo o texto visible del frontend de CVCapacitación (React/TSX o src/index.css). Carga el sistema visual «Aurora clínica» de DESIGN.md, obliga a reutilizar src/shared/components y aplica la guardia scripts/design_guard.ps1.
---

# Diseño en CVCapacitación («Aurora clínica»)

Sistema visual propio heredado de **CVCore**; no depende de herramientas externas ni de red.

## Antes de editar UI
1. Lee `DESIGN.md` completo: tokens OKLCH, vidrio, tipografía, movimiento, prohibiciones y la «Receta para pantallas y funciones nuevas».
2. Busca el componente en `src/shared/components/ui`, `src/shared/components/training` y `docs/MODULES_REGISTRY.md`. Reutiliza antes que duplicar.
3. Estilos nuevos: clases `.cv-*` en `src/index.css` con tokens `var(--…)`. Si necesitas un color nuevo, decláralo como token `--…` en `:root` (OKLCH) y documéntalo en `DESIGN.md`.

## Lista de verificación obligatoria
- [ ] Solo tema claro; sin `#hex`, `rgb()`, `hsl()`, `style={{…}}`, `dangerouslySetInnerHTML` ni `any`.
- [ ] Texto ≥ 12 px; tamaños con la escala `rem` × `--font-scale`; espaciado en múltiplos de 4 px.
- [ ] Petróleo solo para acción, foco y opción activa; acero para selección y datos; cálidos solo en estatus vía `statusDictionary.ts` (nunca nombres literales de color).
- [ ] Contraste AA: texto ≥ 4.5:1 (también sobre vidrio), controles y trazos gráficos ≥ 3:1.
- [ ] Sin texto con gradiente, sombras de brillo, retículas decorativas, *eyebrows*, tarjetas anidadas, barras de un lado para selección o estado, ni «número grande + etiqueta».
- [ ] Íconos Lucide delineados (`AppIcon`, `stroke-width 1.75`); botones solo ícono con `IconButton` (`aria-label` + `title`).
- [ ] Sin desbordes horizontales ni textos recortados en `390×844`, `1280×720`, `1440×900` y `1920×1080`.

## Verificación
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\design_guard.ps1
npm run typecheck
npm run build
```
