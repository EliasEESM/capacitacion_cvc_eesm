# Design — CVCapacitación «Aurora clínica»

> Sistema visual heredado y normalizado con **CVCore** («Aurora clínica»).
> **Vinculante:** toda pantalla, ficha, simulador o componente nuevo sigue la «Receta para pantallas y funciones nuevas» y pasa `scripts/design_guard.ps1` con **0 hallazgos**.

## Tesis
Interfaz técnica y formativa de laboratorio de mediciones especiales: superficies blancas y grises fríos muy claros, líneas finas, contraste suficiente sin estridencia y un fondo vivo de destellos que se mueven despacio detrás de paneles de vidrio. Se rechaza el SaaS genérico, el modo oscuro y el exceso decorativo.

## Escena de uso
Capacitación técnica en oficina, laboratorio, proyector y consulta rápida en campo (`390×844` hasta `1920×1080`), luz de oficina → **único tema claro** (`color-scheme: light`), sin modo oscuro ni toggle Dark/Light.

## Color (OKLCH; estrategia Restringida con acento)
| Rol | Token | Valor |
|---|---|---|
| Lienzo | `--bg-canvas` | `oklch(97.8% 0.004 220)` |
| Superficie sólida | `--bg-surface` | `oklch(100% 0 0)` |
| Sutil / muted | `--bg-subtle` / `--bg-muted` | `oklch(95% 0.005 220)` / `oklch(92.5% 0.007 220)` |
| Vidrio | `--glass-bg` / `--glass-bg-strong` / `--glass-border` | `oklch(100% 0 0 / 0.62)` / `oklch(100% 0 0 / 0.86)` / `oklch(100% 0 0 / 0.8)`, `blur(20px) saturate(1.2)` |
| Líneas | `--border-subtle` / `--border-default` / `--border-strong` | `oklch(90% 0.008 220)` / `oklch(82% 0.010 220)` / `oklch(66% 0.014 220)` |
| Texto | `--text-primary` / `--text-secondary` / `--text-muted` | `oklch(27% 0.012 220)` / `oklch(46% 0.013 220)` / `oklch(53% 0.012 220)` |
| Acción (petróleo) | `--action-primary` (+ hover/active/subtle/border) | `oklch(46% 0.085 188)`, `41%`, `37% 0.08`, `oklch(93.5% 0.020 195)`, `oklch(88% 0.030 195)` |
| Acento acero | `--accent-steel` / `-subtle` / `-border` | `oklch(48% 0.080 235)` / `oklch(95% 0.018 235)` / `oklch(86% 0.030 235)` |
| Acento glaciar | `--accent-glacier` / `-subtle` | `oklch(56% 0.075 198)` / `oklch(95.5% 0.020 198)` |
| Zafiro blindado | `--accent-shield` / `-subtle` / `-border` | `oklch(44% 0.105 250)` / `oklch(95.5% 0.022 250)` / `oklch(80% 0.060 250)` |
| Foco | `--focus-ring` | `oklch(50% 0.110 188)` |
| Estatus semánticos | `--status-{info,success,warning,caution,critical,quote}` | Cálidos solo en estatus; **cero violeta `270°–330°`** |

- El **petróleo** es solo para acciones primarias, foco y opción activa.
- El **acero** es para selección y series de datos secundarias.
- Contraste medido: texto ≥ 4.5:1 (también sobre vidrio), controles y trazos gráficos ≥ 3:1.

## Fondo vivo
`AmbientAurora`: cuatro destellos circulares difuminados (`blur(48px)`, petróleo, acero, aqua grisáceo) sin bordes rectangulares que derivan lentamente en bucle alterno (`transform`/`opacity` únicamente; estáticos con `prefers-reduced-motion`).

## Vidrio
Solo sobre el fondo vivo: menú lateral, encabezado, tarjetas de primer nivel y diálogos (`--glass-bg-strong` + `--glass-filter`). Las tablas, formularios, gráficas de simuladores y fórmulas van sobre superficie sólida (`--bg-surface` / `--bg-subtle`) para lectura nítida. Nunca vidrio dentro de vidrio.

## Tipografía
- Texto: **Plus Jakarta Sans Variable** autoalojada, base `1rem` = 12 pt en `body` (`chico`: `0.875rem`, `normal`: `1rem`, `grande`: `1.125rem`). Mínimo `12 px`.
- Datos, cifras, fórmulas Excel y lecturas (`.font-mono` / `.tabular`): misma **Plus Jakarta Sans Variable** con `tabular-nums`, `font-size: max(0.75rem, calc(1em - 0.083rem))`, peso `600`. Sin fuente monoespaciada externa.
- Logotipo: **Outfit Variable** + `CapLogoIcon` (`logo_cap.svg` adaptado a `currentColor`) en **`CVCapacitación`**; al contraer el menú lateral, `apacitación` se repliega y `CVC` gira 3D mostrando `CapLogoIcon`.
- Encabezados de tabla (`thead th`): `12 px`, peso `600`, mayúsculas, `letter-spacing: 0.04em`, en `--text-secondary`.

## Forma, espacio y movimiento
- Escala estricta de `4 px` (`--space-1` a `--space-12`). Radios: `4 / 8 / 12 / 16 px`.
- Sin tarjetas anidadas: dentro de `.cv-card` se separa con líneas finas (`--border-subtle`) y espaciado.
- Movimiento solo en `transform`/`opacity`, `160 ms` `cubic-bezier(0.22, 1, 0.36, 1)`, elevación `-2 px` en botones y `-1 px` en menú/tarjetas bajo `@media (prefers-reduced-motion: no-preference)`. Hover solo con `@media (hover: hover) and (pointer: fine)`.

## Prohibido (lo hace cumplir `scripts/design_guard.ps1`)
- Modo oscuro, `#hex` literales, `rgb()`/`hsl()`/`hsla()`, `style={{…}}`, `dangerouslySetInnerHTML`, `any`, tamaños arbitrarios en `px` (`text-[13px]`), texto `< 12 px`.
- Barras de un lado (`border-left: 4px`) en cajas redondeadas para indicar selección o estado.
- Texto con gradiente, sombras de brillo, retículas decorativas, *eyebrows* en mayúsculas sobre encabezados, tarjetas dentro de tarjetas y plantilla «número grande + etiqueta».

## Receta para pantallas y funciones nuevas
Antes de crear un componente, revisa `src/shared/components/ui`, `src/shared/components/training` y `docs/MODULES_REGISTRY.md`.

| Necesidad | Componente |
|---|---|
| Encabezado de módulo | `ModulePageHeader` |
| Pestañas de sección | `TabBar` + `TabPanel` |
| Filtro excluyente | `SegmentedControl` |
| Botones y acciones | `Button` (`primary` máximo uno por vista) / `IconButton` (`label` obligatorio) |
| Diálogos | `ModalDialog` (`<dialog>` nativo, cierre drag-safe) |
| Estatus y metadatos | `StatusBadge` / `StatusText` / `MetaText` vía `statusDictionary.ts` |
| Ayudas | `Tooltip` (Radix) o `<title>` en SVG |
| Fórmulas matemáticas | `MathFormula` (`katex.render` vía `ref`, sin `dangerouslySetInnerHTML`) |
| Fórmulas de Excel | `CopyFormulaBox` |
| Fichas de estudio | `StudyCardGrid` + `StudyCardModal` |
| Talleres con calculadora | `PracticeWorkshop` |
