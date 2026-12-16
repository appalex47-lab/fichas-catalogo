# Plan de pruebas de regresión

## Resultado real de la última ejecución
`npm test` sobre el árbol de trabajo v48.17: **739 pruebas, 739 pasan, 0 fallan** (incluye `verificacion-v4817.test.js`, 11 pruebas de la revisión final). Todas son automáticas con datos sintéticos (unitarias, de integración y de regresión en jsdom).

## Cobertura por requisito
| Requisito | Prueba | Tipo |
|---|---|---|
| Ningún contenido histórico desaparece | `regulatory.test.js`: ficha vieja queda pendiente, el texto guardado no cambia, nada se confirma solo | regresión, sintética |
| Sin claims no autorizados publicados | `logic.test.js` (listas, `faqClaim`), REG-002 | unitaria |
| La IA no confirma sus sugerencias | `regulatory.test.js`: contenido sugerido por IA excluido; MAG-004 | integración |
| FAQ no inventa respuestas | `logic.test.js`, `coverage-structured.test.js` | unitaria |
| El evaluador no duplica reglas | REG-001/002 leen `regulatory.js` y `fuenteEstado`; la matriz lee las listas | unitaria |
| JSON-LD no contradice la ficha | `coverage-structured.test.js` (`contradicciones`) | unitaria |
| Contrato de exportación sin cambios | `magento-contract.test.js` (columnas pobladas) | regresión |
| Confirmación masiva reversible y protegida | `regulatory.test.js` | integración |

## No ejecutado (no afirmar que pasa)
- Catálogo real: no probado.
- Validación humana regulatoria: pendiente.
- Importación en Magento: pendiente (`GUIA_PRUEBA_IMPORTACION_MAGENTO.md`).
- Pruebas de navegador reales (solo jsdom).
- Procedencia que sobrevive a ediciones, historial de versiones, copia de Category Intelligence en la nube: no implementados, sin prueba.
