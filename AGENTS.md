# AGENTS.md — Gobernanza de Agentes en **CVCapacitación**

Este archivo aplica a **todos** los agentes de IA que trabajen en este repositorio (Claude Code y Gemini en Antigravity). Las reglas técnicas viven en `CLAUDE.md` y `DESIGN.md`, que mandan sobre cualquier preferencia del agente.

## 1. Lectura obligatoria antes de editar
1. `CLAUDE.md`: stack (Rsbuild + React 18 + TS estricto), prohibiciones y puertas de calidad.
2. `DESIGN.md`: sistema visual «Aurora clínica» (OKLCH, único tema claro, sin `#hex`, sin `style={{}}`, sin `any`).
3. `ESTADO_PROYECTO.md`: estado vigente de fases y pruebas.
4. `docs/MODULES_REGISTRY.md`: helpers matemáticos y componentes compartidos existentes.

## 2. Reglas operativas
- **Un archivo, un agente.** No editar los mismos archivos en paralelo.
- **Nada se da por terminado sin evidencia real** de los comandos ejecutados tras la última edición.
- **Sin acciones destructivas ni commits sin autorización:** no ejecutar `git commit`, `git push`, ni alterar `public/plantillas/Plantilla_ALeth.xlsx` sin autorización explícita del usuario.
- **Cero dependencias nuevas no autorizadas:** conservar `package.json` con las dependencias aprobadas y versiones exactas.

## 3. Puertas de calidad (Windows PowerShell, desde la raíz del repo)
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\design_guard.ps1
npm run typecheck
npm run test:unit
npx jscpd src --min-lines 5 --min-tokens 40 --threshold 0
npm run build
```

## 4. Estilo de trabajo
- Responder al usuario en **español**, breve y claro.
- Toda UI nueva reutiliza `src/shared/components/ui`, `src/shared/components/training` y los tokens de `DESIGN.md`.
- Toda fórmula matemática nueva (TCM, Letalidad / $F_0$ / $F_H$) debe tener prueba unitaria en `tests/` verificada con `node --test`.
