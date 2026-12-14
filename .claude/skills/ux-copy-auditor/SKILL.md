---
name: ux-copy-auditor
description: Audita textos visibles del frontend para eliminar etiquetas redundantes, nombres de colores literales y jerga técnica, estandarizándolos en src/shared/copy/uiDictionary.ts y statusDictionary.ts.
---

# Protocolo de Auditoría de UX Writing
1. Escanea archivos en `src/` buscando etiquetas de estatus, encabezados, botones, errores, retroalimentación y leyendas.
2. Detecta anti-patrones: textos que repiten nombres de colores ("Rojo", "Verde"), jerga interna de desarrollo o inconsistencias de verbos.
3. Centraliza los textos aprobados en `src/shared/copy/uiDictionary.ts` y `src/shared/copy/statusDictionary.ts` y refactoriza las vistas para consumirlos.
