# Registro de Módulos y Helpers Compartidos (`MODULES_REGISTRY`)

Última actualización: **2026-12-14**

> Consultar este registro antes de crear cualquier utilidad, componente o módulo nuevo para mantener `jscpd = 0.00%`.

| Pieza compartida | Ubicación | Propósito | Consumidores |
| :--- | :--- | :--- | :--- |
| `fontScale` | `src/core/fontScale.ts` | Escala tipográfica (`chico`/`normal`/`grande`) en `body[data-font-scale]` | `AppShell`, `main` |
| `sidebarState` | `src/core/sidebarState.ts` | Estado colapsado persistente del menú lateral | `AppShell` |
| `router` | `src/core/router.tsx` | HashRouter F5-safe para GitHub Pages (`AppLink`, `navigate`, `usePathname`) | `AppShell`, `HomePage`, `BrandLogo` |
| `moduleRegistry` | `src/core/moduleRegistry.ts` | Registro lazy-loaded de módulos activos y catálogo futuro | `AppShell`, `HomePage` |
| `statusDictionary` / `uiDictionary` | `src/shared/copy/` | Estatus semánticos y copy centralizado sin jerga ni nombres de color | Todos los módulos |
| `formatDecimal` | `src/shared/lib/formatDecimal.ts` | Formato numérico con coma decimal y precisión controlada | `mathTcm`, `mathLethality`, simuladores |
| `mathTcm` | `src/shared/lib/mathTcm.ts` | Cálculo Arrhenius TCM / MKT, promedio y diferencia | `TcmComparisonSim`, `tests/mathTcm.test.ts` |
| `mathLethality` | `src/shared/lib/mathLethality.ts` | $L_i$, integración trapezoidal, `ALeth` (`SLR`), $F_0$ / $F_H$ | `LethalityDualSim`, `tests/mathLethality.test.ts` |
| `canvasTokens` | `src/shared/lib/canvasTokens.ts` | Lectura segura de CSS vars computadas para Canvas 2D (`readCanvasThemeColors`, `prepareHiDpiCanvas`, `clearCanvasSurface`, `drawAxesLines`, `drawDashedPath`, `prefersReducedMotion`) | `TcmDeltaHCanvas`, `TrapezoidRotationCanvas`, `DzParametersCanvas` |
| `rovingFocus` | `src/shared/lib/rovingFocus.ts` | Navegación WAI-ARIA por flechas/`Home`/`End` | `TabBar`, `SegmentedControl` |
| Primitivos UI | `src/shared/components/ui/` | `Button`, `IconButton`, `Card`, `ModalDialog`, `ModulePageHeader`, `SegmentedControl`, `StatusBadge`, `TabBar`, `Tooltip` | Todos los módulos |
| Componentes de capacitación | `src/shared/components/training/` | `MathFormula`, `CopyFormulaBox`, `StudyCardGrid`, `StudyCardModal`, `PracticeWorkshop`, `TrainingModulePage` | `TcmPage`, `PoliticasPage`, `LetalidadPage` |
