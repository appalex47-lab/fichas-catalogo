# Arquitectura objetivo

Principio: ampliar los módulos existentes, sin backend nuevo ni framework, sin duplicar reglas.

| Capa | Módulo | Estado |
|---|---|---|
| Reglas de frases | `logic.js` (RED, AMBER, COS_*, ACC_*, DIS_*) | Existe. Única fuente. |
| Matriz regulatoria | `regulatory.js` lee esas listas y agrega confirmaciones y propuestas de revisión | Nuevo (v48.17). Sin aprobaciones. |
| Confirmación de fuente | `logic.fuenteEstado` | Existe (v48.16), corregido en v48.17. |
| Preguntas y respuestas | `logic.buildFaq` + `coverage.js` (solo mide) | Nuevo `coverage.js`; no genera FAQ. |
| Datos estructurados | `structured.js` (contrato de datos) | Nuevo. No publica: lo publica Magento. |
| Procedencia | `anomalies.provenanceFor` | Existe. Ampliar según `TRAZABILIDAD_DOCUMENTAL_ESPECIFICACION.md` (no hecho). |
| Evaluación | `seo.js` (REG-001/002 nuevas), `content.js`, `score360.js` | Existe. El evaluador integral (P2) queda como diseño: agrupar por dimensión SEO / AEO / GEO / Regulatorio sin copiar reglas; el regulatorio bloquea de forma independiente. |
| Historial de versiones (P2) | Tabla en IndexedDB con `{sku, versión, fecha, campos, motivo}`, compatible con eventos de auditoría | Solo diseño. |
| Copia de Category Intelligence (P2) | Subir `fichas.ci.*` a `cloud.js` por clave, sin migración destructiva, con conflicto resuelto por fecha | Solo diseño. |

Reglas de diseño: la IA nunca decide receta, OTC, principio activo, concentración ni autorización; la IA no puede convertir una sugerencia en evidencia; lo interno (matriz, evidencia, procedencia) no aparece en el contenido público; no se inventa GTIN, precio, disponibilidad ni rutas de navegación.
