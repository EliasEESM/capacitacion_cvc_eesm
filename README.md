# CVCapacitación · Formación Técnica y Organizacional CVC de Occidente

Plataforma modular de capacitación técnica y organizacional de **Centro de Validaciones y Calibraciones de Occidente, S.A. de C.V.**, alineada al sistema de diseño **«Aurora clínica»** y reglas de ingeniería de **CVCore**, lista para compilar y publicar como sitio estático en **GitHub Pages**.

## Módulos Incluidos
1. **Módulo 01 — Temperatura Cinética Media (TCM / MKT):** Fundamentos de Arrhenius, energía de activación ($\Delta H$), constante $R$, análisis dimensional, simulador interactivo, fórmula en una sola celda de Excel y taller práctico de 4 casos.
2. **Módulo 02 — Políticas y Objetivos CVC 2026:** Exposición oficial de 22 tarjetas (1 Política de Calidad, 7 Objetivos Organizacionales, 14 Políticas Complementarias bajo NMX-EC-17025 / ISO/IEC 17025) y dinámica evaluativa de 16 escenarios.
3. **Módulo 03 — Letalidad Acumulada ($F_0$ y `ALeth`):** Marco normativo mexicano (NOM-059-SSA1-2015, NOM-241-SSA1, FEUM, NMX-EC-17025) e internacional (ISO 17665, PDA TR 1, USP $\langle 1229.1\rangle$), puente matemático $F_0 \leftrightarrow \text{ALeth} \leftrightarrow \text{SLR}$, integración trapezoidal Kaye Validator, matriz de reportabilidad en México, descarga de `Plantilla_ALeth.xlsx` y taller de 4 casos.
4. **Módulo 04 — Estimación de Incertidumbre:** Próximamente.

## Comandos de Desarrollo y Quality Gates
```powershell
npm ci                # Instalar dependencias fijadas
npm run dev           # Servidor de desarrollo Rsbuild
npm run guard         # Guardia visual «Aurora clínica» (scripts/design_guard.ps1)
npm run typecheck     # TypeScript estricto (0 errores, 0 any)
npm run test:unit     # Pruebas unitarias matemáticas e integridad (node --test)
npm run build         # Build estático en dist/ para GitHub Pages
```

## Publicación en GitHub Pages
El repositorio incluye [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml), que ejecuta `typecheck`, `test:unit` y `build` sobre la rama `main` y publica `dist/` automáticamente en **GitHub Pages** (`Settings → Pages → Source: GitHub Actions`).
