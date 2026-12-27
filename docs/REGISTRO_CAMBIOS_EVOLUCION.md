# Registro de cambios (v48.17, sin commit)

## Hecho
- `logic.js`: `fuenteEstado`, `fuenteKeys`; `gateSource` no destruye ni oculta con mensaje falso; contador `sinFuente` en la exportación; nota «Guardado, pero no publicado» (`app.js`).
- `bulk.js`: campos `otc` y `empaque` con confirmación humana y deshacer; protegidos contra archivos.
- `regulatory.js` nuevo; reglas REG-001/002 en `seo.js`; sección 3 bis en `rules.js`; documento de reglas regenerado.
- `coverage.js` y `structured.js` nuevos (sin interfaz).
- `scripts/gen-magento-prueba.js` y `GUIA_PRUEBA_IMPORTACION_MAGENTO.md`.
- Pruebas: `regulatory.test.js`, `coverage-structured.test.js`, `magento-contract.test.js` (contrato de columnas), ajustes en `logic.test.js`.
- `index.html`: versión 48.17 y tres scripts nuevos.

- Revisión final: las cargas por archivo ya no pueden poner `otc` ni `empaque` (antes podían completarlos si estaban vacíos); el registro del cambio masivo anota ahora los SKU afectados; pruebas en `verificacion-v4817.test.js`.

## No hecho
Trazabilidad documental (solo diseño), evaluador integral SEO/AEO/GEO, historial de versiones, copia de Category Intelligence en la nube, subcategorías, pantallas para cobertura y JSON-LD, validación en Magento real.

## Riesgos
1. Fichas antiguas quedan con secciones retenidas hasta confirmarlas: no se pierde texto, pero hay trabajo humano.
2. El CSV puede modificar productos existentes en Magento (`product_online`, `use_config_*`, `name`): sin validar.
3. Catálogo de preguntas AEO y matriz regulatoria sin aprobación.
4. El árbol tiene cambios sin commit encima de v48.16, que tampoco está fusionado.

## v48.19: gobierno regulatorio (sin commit)
- `regulatory.js` v2: 47 controles; campos de gobierno; `TIPOS_CONTROL`, `CLASIFICACION`, `porTipo`.
- Hallazgo corregido: el importador de conectores aceptaba `otc` y `empaque`.
- `logic.js`: se exportan `ACC_MED` y `faqClaim` (sin cambio de comportamiento).
- `rules.js`: tabla de la matriz ampliada. `scripts/build-reg-doc.js` y `npm run doc:reg`.
- Documentos: `GOBIERNO_REGULATORIO_AUDITORIA.md`, `MATRIZ_REGULATORIA_COMPLETA.md`. Pruebas: `gobierno-regulatorio.test.js`.
- JSON-LD: sin cambios.
