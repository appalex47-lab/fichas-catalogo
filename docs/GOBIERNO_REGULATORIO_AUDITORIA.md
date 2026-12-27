# Gobierno y validación regulatoria: auditoría (v48.19, sin commit)

La fase JSON-LD queda pausada: `structured.js`, su documentación y sus pruebas no se tocaron. Esta fase no cambia el CSV de 104 columnas ni el proceso de Magento.

## 1. Alcance real encontrado

Inspeccionados: `regulatory.js`, `logic.js`, `rules.js`, `seo.js`, `content.js`, `bulk.js`, `quality.js`, `magento-readiness.js`, `ai.js`, `knowledge.js`, `connector.js`, `app.js` y las pruebas relacionadas.

**El inventario tenía 45 controles y el código ejecuta 47.** Faltaban dos que ya existían:
- `REG-E-001`: `ACC_MED` (enfermedad mencionada en accesorios; avisa por `quality.js` y `content.js`).
- `REG-B-001`: receta obligatoria en medicamentos (`buildMg` no genera la descripción y `magentoBatch` no exporta la fila). Es el único bloqueo regulatorio que existe hoy.

No se agregaron reglas nuevas ni se cambió ningún comportamiento: solo se documentaron.

**Fuera de la matriz, a propósito:** las 13 palabras «vacías» (`RED` tipo `vacio`: ideal, perfecto, excelente…) son estilo, no regulación; y el aviso de «lenguaje comercial en un medicamento» (`COMERCIAL_RE`, ya dice «Confirma con Regulatorio»). Si FESA quiere tratarlos como regulatorios, es una decisión suya (ver §7).

## 2. Qué controla cada grupo y qué efecto tiene

| Grupo | Ids | Dónde se ejecuta | Efecto real |
|---|---|---|---|
| Claims prohibidos | REG-P-001…008 | `lint`, `faqClaim`, `scanRed` (alt, metas) | Aviso; la pregunta frecuente con el término se descarta. No impide exportar. |
| Cosméticos: promesa absoluta | REG-C-001…004 | `lint` (solo cosméticos), `faqClaim` (cosméticos e higiene) | Ídem. |
| Cosméticos/higiene: acción de medicamento | REG-M-001…007 | ídem | Ídem. |
| Afirmaciones que requieren respaldo | REG-A, REG-X (accesorios), REG-D (dispositivos) | `lint` (CON-012) | Aviso. |
| Accesorios: enfermedad | REG-E-001 | `lint`, `quality.js` | Aviso. |
| Receta obligatoria | REG-B-001 | `buildMg`, `magentoBatch`, MR-002 | **Bloquea** la descripción y la fila. |
| Confirmación de fuente | REG-F-001 (med), REG-F-<cat> (otras 6) | `gateSource` | **Retiene** el texto afectado hasta que una persona confirme. No bloquea el resto del producto. |
| Datos identificativos | REG-I-001 | `buildTitle`, `buildMeta`, MAG-004 | Informa. MAG-004 bloquea datos de IA sin confirmar (regla ya existente). |
| Propuestas de revisión | REG-R-001…004 | REG-002 | Aviso, peso 0. |

La cantidad exacta de cada término sale del código (`F.RED`, etc.); la lista completa está en `MATRIZ_REGULATORIA_COMPLETA.md`, generada con `npm run doc:reg`.

## 3. Los cuatro comportamientos y su clasificación actual

| Tipo | Definición | Controles hoy |
|---|---|---|
| Informativo | Muestra información sin impedir el flujo. | 1 (REG-I-001) |
| Advertencia | Identifica un riesgo; no impide exportar. | 38 |
| Revisión humana | Exige una decisión explícita y guardada de una persona; sin ella, el texto afectado no se publica. | 7 (REG-F-*) |
| Bloqueo | Impide exportar el contenido afectado. | 1 (REG-B-001) |

No se convirtió ninguna regla en bloqueo. La asignación sale de lo que el código hace hoy, no de una opinión legal. Un control pasa a «bloqueo» solo cuando FESA acredite y valide la restricción.

Notas de honestidad:
- REG-F-* **retiene texto** aunque ningún responsable lo haya validado. Es una postura conservadora de la herramienta, no una exigencia acreditada. Está en la lista de decisiones (§7).
- REG-B-001 bloquea hoy y su base normativa no está validada.
- Las propuestas REG-R no guardan decisión de nadie; por eso son «advertencia» y no «revisión humana».

## 4. Fundamentos

Ningún control tiene fundamento normativo acreditado. Solo REG-C y REG-M citan la **NOM-141-SSA1/SCFI-2012**, porque el propio código la nombra en un comentario y `seo.js` dice «numerales por confirmar por Regulatorio». Se muestra como «referencia sin verificar». El resto dice «pendiente de validación». No se inventó ningún artículo, numeral ni criterio.

## 5. Protección de contenido y fichas existentes

| Requisito | Estado | Evidencia |
|---|---|---|
| La IA no aprueba contenido regulatorio | Verificado | `ai.js`, `knowledge.js`, `connector.js` no mencionan `otc` ni `empaque`; una confirmación humana borra la marca de IA del campo. La IA nunca decide la receta (`ai.js`). |
| Los CSV no establecen confirmaciones | **Corregido en esta fase** | Carga masiva y actualización ya estaban cubiertas (v48.18). **Hallazgo nuevo:** el importador de conectores (Google Sheets / REST) aceptaba `otc` y `empaque` desde el mapeo. Ahora los omite. |
| Cambios masivos respetan confirmaciones | Verificado | Solo actúan sobre los marcados; deshacer devuelve la ficha exacta; los archivos no cambian confirmaciones. |
| Contenido sin confirmar no se publica | Verificado | Ficha, Merchant Center, preguntas frecuentes y CSV; el CSV cuenta lo retenido. |
| Fichas existentes conservan su texto | Verificado | Calcular, exportar, confirmar y deshacer dejan la ficha idéntica. |
| Confirmar y deshacer reversibles y trazables | Parcial | Reversibles: sí. Trazables: el evento de auditoría guarda campo, valor, conteo y SKU, pero **no quién** (no hay usuarios) y el deshacer solo recuerda la última acción de la sesión. |

## 6. Interfaz

Existente: el documento de reglas (`rules.js`) muestra la matriz; la ficha muestra «Guardado, pero no publicado»; la evaluación muestra REG-001 y REG-002; Cambios masivos permite confirmar.

Implementado ahora: la sección «3 bis» del documento de reglas muestra, por control, nombre, categorías, campo afectado, clasificación, tipo de control, efecto real, severidad, fundamento, responsable y estado de aprobación (hoy «Sin aprobar» en los 47).

Propuesta, sin implementar (para no abrir un sistema de aprobación):
1. Una pestaña «Regulatorio» en Ajustes con la misma tabla, filtrable por categoría y tipo.
2. En cada aviso de la ficha, un enlace al id del control (motivo, campo, evidencia esperada).
3. Un campo de aprobación en `regulatory.js` (nombre y fecha de quien valida, editado en el código y revisado en el repositorio), sin usuarios ni permisos, hasta que FESA decida si necesita más.

## 7. Decisiones que requieren validación de FESA

1. Aprobar, corregir o retirar cada uno de los 47 controles y asignar responsable (Legal / Responsable Sanitario).
2. Fundamento normativo de cada uno; confirmar los numerales de la NOM-141-SSA1/SCFI-2012 citada.
3. Si algún control debe pasar de advertencia a bloqueo y con qué base.
4. Si retener indicaciones y posología de medicamentos no OTC (REG-F-001) es lo correcto, y si debe haber otra vía distinta de «OTC = Sí».
5. Si exigir confirmación del empaque (REG-F-<cat>) aplica igual a las 6 categorías.
6. Si la receta obligatoria (REG-B-001) debe seguir bloqueando.
7. Higiene: hoy descarta preguntas con términos de cosméticos **sin avisar**; decidir si debe avisar como en cosméticos.
8. Si las palabras «vacías» y el «lenguaje comercial en medicamentos» son regulatorios o de estilo.
9. Si las 4 propuestas REG-R deben existir, y con qué texto.
10. Si hace falta registrar quién confirma (hoy no se guarda el usuario).

## 8. Pruebas

Todas sintéticas. Ver `PLAN_PRUEBAS_REGRESION.md`. Ninguna constituye validación regulatoria.
