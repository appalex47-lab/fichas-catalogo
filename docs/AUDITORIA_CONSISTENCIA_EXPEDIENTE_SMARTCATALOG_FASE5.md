# Auditoría de consistencia entre el Expediente (Borrador 4) y SmartCatalog Manager — Fase 5

**Documento:** `docs/AUDITORIA_CONSISTENCIA_EXPEDIENTE_SMARTCATALOG_FASE5.md`
**Versión:** 1.0 (informe de auditoría; sin aprobación institucional)
**Fecha de ejecución:** 2026-12-16
**Rama auditada:** `ccr-3e0ba4eb-sw1hxs` — **commit HEAD:** `e72d72e1daf10ab68f580a6c22c62615e9c8df79`
**Naturaleza:** auditoría de solo lectura. No se modificó código, documentación existente, datos ni el expediente. Este es el único archivo nuevo.
**Lo que este informe no es:** no es un dictamen legal, no aprueba ningún criterio de FESA y no sustituye la revisión de Legal, Asuntos Regulatorios ni del Responsable Sanitario.

---

## 1. Portada y versión

Ver encabezado: documento nuevo de la Fase 5, versión 1.0, ejecutado el 2026-12-16 sobre el commit `e72d72e` (Borrador 4). Sin aprobación institucional.

---

## 2. Resumen ejecutivo

**Veredicto.** El expediente describe con fidelidad la **estructura** del sistema (47 controles, 11 familias, 47/47 «Sin aprobar», tipos 1/38/7/1) y acierta en la mayoría de sus afirmaciones de comportamiento. La auditoría, sin embargo, encontró **comportamientos reales que el expediente no describe o describe de forma incompleta**, y dos de ellos permiten que contenido sanitario salga del sistema sin pasar por un control que el expediente presenta como activo. El expediente **no debe presentarse a las áreas institucionales sin corregir antes la sección de «Dónde se aplica» de REG-F y sin incorporar los hallazgos F5-01 a F5-03** (ver §18).

**Respuesta a las 10 preguntas de la fase.**

| # | Pregunta | Respuesta verificada |
|---|---|---|
| 1 | ¿El expediente describe correctamente el comportamiento actual? | En su mayor parte sí; con 14 discrepancias expediente/código (§16.2), 3 de ellas relevantes (meta, receta no normalizada, IA «extraída»). |
| 2 | ¿Los 47 controles existen y hacen lo que dice el documento? | **47 de 47 existen** y sus IDs/nombres coinciden. 37 coinciden (19 de ellos con diferencias de alcance ya documentadas en el expediente); 7 con coincidencia parcial; 3 con contradicción (REG-F-cos, REG-F-hig, REG-F-beb) (§6.4). |
| 3 | ¿Controles descritos pero no implementados? | **Ninguno** ausente. REG-R-001 a 004 existen, pero solo producen un aviso de peso 0 (REG-002). |
| 4 | ¿Reglas implementadas que no aparecen en el expediente? | **Sí**: 13 reglas o flujos sin trazabilidad documental completa (§7, estado «Implementado sin documentación»). |
| 5 | ¿Reglas que modifican, generan, sustituyen o exportan contenido sanitario sin criterio documentado? | **Sí** (§7): normalización de textos sanitarios, generación de textos de categoría, relaciones `upsell_skus` de medicamentos con receta, meta description con campos retenidos. |
| 6 | ¿Severidad declarada ≠ comportamiento efectivo? | **Sí**: las «advertencias» de la matriz se evalúan como **error** en Calidad, SEO y Contenido, pero **no impiden exportar** por defecto (§6.5). |
| 7 | ¿Los flujos individual y masivo respetan las restricciones? | No en todos: Merchant Center no aplica el bloqueo de receta ni el filtro de lenguaje; el conector no normaliza `receta`; la extracción por reglas de texto crudo puede fijar `receta` mal (§12–§13). |
| 8 | ¿Los campos sanitarios están protegidos de la IA? | La IA **no** puede escribir indicaciones, posología, contraindicaciones, receta ni OTC. **Sí** puede extraer/leer `principio`, `concentracion` y textos de advertencias/modo; los valores «extraídos» del texto crudo se exportan **sin confirmación humana** (§14). |
| 9 | ¿Qué riesgos permanecen? | 2 críticos, 6 altos, 6 medios y 3 bajos nuevos (§18–§19), más los críticos F3-17 y F3-18 del expediente. |
| 10 | ¿Qué condiciones antes de implementar un criterio aprobado? | §21. |

**Cifras.** 47 controles revisados; **44 reglas y flujos adicionales** (16 documentadas, 15 parciales, 13 sin documentación) identificados (§7); **14** discrepancias expediente/código; **17 hallazgos nuevos** (2 críticos, 6 altos, 6 medios, 3 bajos); **760 de 760** pruebas automáticas existentes pasan (no validan criterios institucionales); **25 escenarios sintéticos** (12 del expediente y 13 nuevos) ejecutados.

**Preparación institucional.** **Todavía no listo para la mesa institucional**; apto como **material de revisión técnica preliminar** una vez corregidas las discrepancias D5-01 a D5-03 del expediente (§22).

---

## 3. Estado del repositorio

| Verificación | Resultado |
|---|---|
| Rama | `ccr-3e0ba4eb-sw1hxs` (sin cambio de rama) |
| HEAD local | `e72d72e1daf10ab68f580a6c22c62615e9c8df79` |
| Commit esperado del Borrador 4 | `e72d72e1daf10ab68f580a6c22c62615e9c8df79` — **coincide** |
| HEAD remoto (`origin/ccr-3e0ba4eb-sw1hxs`, tras `git fetch`) | `e72d72e1daf10ab68f580a6c22c62615e9c8df79` — **sin diferencia local/remota** |
| Cambios posteriores del expediente | Ninguno (`git log` del archivo: `e72d72e`, `c6281fb`) |
| Árbol de trabajo al inicio | **Limpio** |
| Árbol de trabajo al final | Solo este archivo nuevo, sin seguimiento (`git status`); ningún archivo existente modificado |
| Operaciones Git | Solo lectura (`rev-parse`, `status`, `log`, `fetch` de la rama de trabajo). Sin commit, push, merge, deploy ni cambios en `main` |

**Nota sobre `npm test`.** Se ejecutó la suite existente (`node --test`) sin modificar pruebas: **760 de 760 pasan, 0 fallan**; el árbol siguió limpio. Las pruebas son sintéticas y **no** validan criterios institucionales (el propio plan de pruebas lo dice). Ejemplo relevante para esta auditoría: la prueba «protección: la IA, los archivos, los conectores y los lotes no pueden establecer confirmaciones» (`tests/gobierno-regulatorio.test.js:101`) verifica con **expresiones regulares sobre el código fuente** que `ai.js`, `knowledge.js` y `connector.js` no contengan las cadenas `otc`/`empaque`; no ejecuta un flujo de importación. Por eso no detecta los hallazgos F5-02 y F5-03.

---

## 4. Alcance y limitaciones

**Alcance.** Lectura íntegra de `js/regulatory.js` (183 líneas) y `js/rules.js` (294 líneas); lectura dirigida de los tramos de `js/logic.js` (2 526 líneas) que generan, retienen, validan y exportan contenido; lectura de `content.js`, `seo.js` (reglas), `quality.js`, `magento-readiness.js`, `structured.js`, `ux.js` (estado y aprobación), `bulk.js`, `backup.js`, `connector.js`, `integration.js`, `ai.js` (reglas, campos permitidos y verificadores), `categorias.js`, `catalog.js`, `coverage.js`, `clasif.js`, `anomalies.js` (procedencia y eventos), `knowledge.js` (campos críticos y sugerencias) y los tramos de `app.js` que importan, aprueban, exportan y restauran.

**Documentos.** Se leyó íntegro el expediente en su estructura y se contrastó afirmación por afirmación en los puntos auditados. Los seis documentos complementarios existen (`GOBIERNO_REGULATORIO_AUDITORIA`, `MATRIZ_REGULATORIA_COMPLETA`, `MATRIZ_REGULATORIA_ESPECIFICACION`, `PROPUESTA_GOBIERNO_REGULATORIO_FESA`, `PLAN_PRUEBAS_REGRESION`, `REGISTRO_CAMBIOS_EVOLUCION`); se contrastaron las cifras y los campos de la matriz (47 controles, `campoAfectado`, tipos de control, pruebas) y no se hallaron contradicciones adicionales con las del expediente. La propuesta de gobierno (637 líneas) se revisó por sus afirmaciones sobre comportamiento del sistema, no por sus recomendaciones.

**Limitaciones declaradas (la auditoría no es exhaustiva en estos puntos).**
1. **`app.js` (3 830 líneas) no se leyó íntegro.** Se inspeccionaron los flujos de importación, carga masiva, conector, IA, aprobación, exportación, restauración y los puntos que llaman a `magentoBatch`, `merchantFeed`, `computeFor` y a las funciones de IA. Pueden existir ramas de interfaz no revisadas.
2. **`logic.js` se leyó por tramos**, no línea por línea (los diccionarios de formas, unidades, sabores, `FAQ_RULES` por categoría y las plantillas de categorías distintas de medicamentos se revisaron por muestreo y por ejecución, no por lectura completa).
3. `score360.js`, `health.js`, `anomalies.js` (detección de duplicados), `knowledge-db.js`, `ci*.js`, `cloud*.js`, `sync.js`, `ux.js` (resto), `canonical.js`, `familias.js`, `assist.js`, `coverage.js` (resto): se revisó qué leen y si afectan contenido sanitario o exportación mediante búsqueda de referencias (`receta`, `otc`, `empaque`, `gateSource`, `fuenteEstado`, `complementEligible`); no se auditó su lógica interna.
4. **Pruebas de interfaz (DOM) no ejecutadas**: no se abrió la aplicación en un navegador; el comportamiento de la interfaz se infirió del código. Las pruebas funcionales se ejecutaron en Node llamando directamente a las funciones, sin DOM, sin almacenamiento y con datos sintéticos.
5. **Datos reales no usados.** Ningún dato de catálogo de FESA fue leído.
6. **Conexión con proveedores externos de IA no ejecutada**: el comportamiento de la IA se analizó por sus verificadores y por la forma en que `app.js` aplica sus salidas, no con respuestas reales del modelo.
7. **Sin verificación normativa.** Esta fase es de consistencia técnica. Las referencias a LGS/RLGSMP se toman del expediente (Fase 4) y no se vuelven a verificar. Ninguna deficiencia técnica se califica aquí como infracción legal.
8. La gravedad (Crítico/Alto/Medio/Bajo) es la del auditor, definida en el prompt de la fase; no la fijó FESA.

**Por lo anterior no se afirma que la auditoría sea exhaustiva.** Es exhaustiva respecto de los 47 controles, sus listas, su evaluación y sus rutas de exportación; no lo es respecto de toda la interfaz.

---

## 5. Inventario de módulos inspeccionados

| Módulo | Líneas | Profundidad | Relevancia para contenido sanitario |
|---|---|---|---|
| `js/regulatory.js` | 183 | **Íntegro** | Matriz de 47 controles, `perfilOf`, `scan` (REG-R) |
| `js/rules.js` | 294 | **Íntegro** | Genera el HTML «para Asuntos Regulatorios»; rótulos «Prompt aprobado» |
| `js/logic.js` | 2 526 | Tramos clave + ejecución | `LEGEND`, `CATS`, `FUENTE_KEYS`, `gateSource`, `values`, `buildMC/Mg/Faq/Meta`, `lint`, `RED/AMBER/COS_*`, `magentoBatch`, `merchantFeed`, `relations`, `complementEligible`, `parseBulk`, `extractRaw` |
| `js/content.js` | 383 | Reglas SEG/COH/CLM/CMP leídas | SEG-001/002/003, COH-C01…C04, CLM-001/002 |
| `js/seo.js` | 459 | Inventario de 65 reglas | CON-010…013, REG-001/002, COH-006, MAG-004, rótulos «aprobado» |
| `js/quality.js` | 102 | Íntegro | Severidad de lenguaje (`language-claim` = error) |
| `js/magento-readiness.js` | 211 | Estructura y MR-001…014 | Ejecuta el exportador real; MR-002/004/005 |
| `js/structured.js` | 139 | Íntegro | JSON-LD y contrato de datos; bloquea con `mg.blocked` |
| `js/ux.js` | 420 | Estado y aprobación | «Aprobado»/«Listo para aprobar»; no condiciona exportación |
| `js/bulk.js` | 203 | Íntegro (tramo masivo) | `PROTECTED`, `CONFIRMACIONES`, `mergeUpdate`, `inferFromLote` |
| `js/backup.js` | 93 | Íntegro | Restauración sin normalización de confirmaciones |
| `js/connector.js`, `js/integration.js` | 26 / 38 | Íntegro | Importación Google Sheets y REST: sin normalización de valores |
| `js/ai.js` | 402 | Campos, verificadores y reglas | `AI_EXTRACT`, `AI_SUGGEST`, `IMG_FIELDS`, `VERBATIM` |
| `js/categorias.js` | 119 | Íntegro | Texto de categorías (OTC/receta) y `guessTipo` |
| `js/catalog.js` | 286 | Elegibilidad | `complementEligible` en vínculos |
| `js/coverage.js` | 151 | Tramos | Respuestas «retenida»/«soloOtc» |
| `js/clasif.js` | 133 | Encabezado y estructura | Verificación con fuente, nombre y fecha |
| `js/anomalies.js` | 97 | Procedencia y `event` | Eventos sin actor |
| `js/knowledge.js` | 922 | Campos críticos y sugerencias | `CRITICAL_FIELDS`, sugerencias de `receta` |
| `js/app.js` | 3 830 | **Parcial** (ver §4) | Flujos de importación, aprobación, exportación |
| `score360.js`, `health.js`, `normalization.js`, `canonical.js`, `familias.js`, `assist.js`, `ux.js` (resto), `cloud*.js`, `sync.js`, `ci*.js`, `knowledge-db.js` | — | Referencias | Sin hallazgos de contenido sanitario por búsqueda de referencias |

---

## 6. Auditoría individual de los 47 controles

### 6.1 Método

1. Se extrajo la matriz con `FichasRegulatory.matrix()` (47 entradas) y se contrastó ID, nombre y familia con el expediente (§6.2): **47 de 47 coinciden** (sin omisiones ni duplicados).
2. Para cada control con patrón (`P`, `C`, `M`, `A`, `X`, `D`, `E`, `R`, 41 de 47) se construyó un texto de prueba con su término y se ejecutó, **por cada una de las 7 categorías**, `lint`, `faqClaim` y, para REG-R, `scan`. El resultado alimenta la columna «categorías efectivas». Para `B`, `F` e `I` (6 de 47) se ejecutaron las funciones `buildMg`, `gateSource`, `magentoBatch` y `computeFor` con datos sintéticos (§15).
3. «Existe una constante» **no** se tomó como implementación: se localizó la ejecución efectiva (quién llama a cada lista).
4. La evidencia (archivo/función/líneas) es **común a todos los controles de una familia** porque cada familia es una lista que recorre el mismo bucle; se resume en §6.2 y se cita por código (`E-P`, `E-C`…) en la tabla de §6.4.

### 6.2 Evidencia por familia

| Código | Familia (n) | Lista y definición | Quién la ejecuta | Efecto |
|---|---|---|---|---|
| E-P | P (8) | `RED` con tipo `claim`, `logic.js:1390-1392` | `lint` (`logic.js:1443`, bucle 1445-1449) → `Quality.audit` (`quality.js:66`), SEO CON-010 (`seo.js:219`); `faqClaim` (`logic.js:1332`); `content.js` CLM-001 (`content.js:276`) sobre el texto **generado** | Aviso de entrada (error); descarta la pregunta frecuente; error de contenido. No bloquea la fila. |
| E-C | C (4) | `COS_CLAIM`, `logic.js:1406-1411` | `lint` solo `c.id==='cos'` (`logic.js` bucle cosméticos); `faqClaim` para `cos` e `hig` | Cosméticos: aviso (claim, error). Higiene: solo descarta la pregunta. |
| E-M | M (7) | `COS_MED`, `logic.js:1412-1418` | Igual que E-C pero tipo `med` | Cosméticos: aviso (`language-medical`, warning). Higiene: solo descarta la pregunta. |
| E-A | A (5) | `AMBER`, `logic.js:1401-1404` | `lint` en todas las categorías → `amber` | Aviso (`language-review`, warning), CON-012. No filtra FAQ. |
| E-X | X (4) | `ACC_AMBER`, `logic.js:487` | `lint` solo `acc` | Aviso warning. |
| E-D | D (5) | `DIS_AMBER`, `logic.js:458` | `lint` solo `dis` | Aviso warning. |
| E-E | E (1) | `ACC_MED`, `logic.js:486` | `lint` solo `acc` → `med` | Aviso warning (`language-medical`). |
| E-B | B (1) | `buildMg`, `logic.js:1343-1346` (`c.id==='med' && !v.receta`) | `magentoBatch` (`logic.js:2008`), `MR-002`, `structured.js:24`, `app.js:736`, copiar HTML (`app.js:1078`) | Bloquea HTML y fila CSV; **no** bloquea Merchant Center ni la copia de su descripción. |
| E-F | F (7) | `FUENTE_KEYS` `logic.js:998`, `FUENTE_MED` `logic.js:1000`, `fuenteEstado` `logic.js:1006`, `gateSource` `logic.js:1013` | `computeFor` (`logic.js:1361`, `buildMC` y `buildMg`), `buildFaq` (vía `buildMg`), `coverage.js:115-116`, SEO REG-001 (`seo.js:233`). **No** se aplica en `buildMeta` (`logic.js:1360` pasa `vt.v` sin filtrar). | Retiene el texto de HTML, descripción de Merchant Center, FAQ y JSON-LD; **no** de meta_description/short_description. |
| E-I | I (1) | `CATS[cat].fields` | `MAG-004` (`seo.js:270`), `MR-004` (`magento-readiness.js:105`), `magentoBatch` (`logic.js:2004`: excluye `sugerido` e `imagen`) | Informativo; bloquea datos de IA marcados `sugerido` o `imagen`, **no** `extraido`. |
| E-R | R (4) | `regulatory.js:114-118` (4 patrones) | `scan` (`regulatory.js:167`) → SEO REG-002 (`seo.js:235`, peso 0) | Solo aviso; no bloquea; recorre también campos `sentence`. |

### 6.3 Las 10 preguntas por control, por familia

Sí = verificado por ejecución; Parcial/No = ver columna «brecha» de §6.4.

| Pregunta | P | C | M | A | X | D | E | B | F-001 | F-cos/hig/beb | F-sup/dis/acc | I | R |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 ¿Existe en código? | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí |
| 2 ¿Se activa con la condición descrita? | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí¹ | Sí | Sí | Sí | Parcial² | Sí |
| 3 ¿Evalúa los campos correctos? | Parcial³ | Parcial³ | Parcial³ | Parcial³ | Parcial³ | Parcial³ | Parcial³ | Sí | Sí | **No**⁴ | Sí | Sí | Parcial⁵ |
| 4 ¿Categorías correctas? | Sí | Parcial⁶ | Parcial⁶ | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí | Sí |
| 5 ¿La severidad coincide? | No⁷ | No⁷ | No⁷ | No⁷ | No⁷ | No⁷ | No⁷ | Sí | Sí | Sí | Sí | Sí | Sí |
| 6 ¿Comportamiento = matriz? | Sí | Parcial⁶ | Parcial⁶ | Sí | Sí | Sí | Sí | Parcial¹ | Parcial | **No**⁴ | Parcial⁸ | Parcial² | Sí |
| 7 ¿Se ejecuta en todos los flujos relevantes? | No⁹ | No⁹ | No⁹ | No⁹ | No⁹ | No⁹ | No⁹ | No¹⁰ | Sí | No⁴ | Parcial⁸ | No² | Sí |
| 8 ¿Puede evitarse por otro flujo? | Sí⁹ | Sí⁹ | Sí⁹ | Sí⁹ | Sí⁹ | Sí⁹ | Sí⁹ | **Sí**¹⁰ | Sí¹¹ | **Sí**⁴ | Parcial⁸ | Sí² | n/a |
| 9 ¿Afecta la exportación? | Solo con `excLenguaje` | Idem | Idem | Idem | Idem | Idem | Idem | Sí (fila) | Retiene texto | Retiene texto (no meta) | Retiene texto | Solo IA `sugerido`/`imagen` | No |
| 10 ¿Descrito correctamente en el expediente? | Sí | Sí | Sí | Sí | Sí | Sí | Parcial | Parcial | Parcial | **No**⁴ | Sí | Parcial | Sí |

¹ REG-B-001 solo detecta *vacío*: cualquier valor no vacío distinto de `si`/`no` (por ejemplo «Sí», «true») no bloquea (F5-02). ² Los datos extraídos por IA del texto crudo quedan con marca `extraido`, que no bloquea la exportación (F5-05). ³ `lint` no evalúa campos `select`, `raw` ni `sentence` (documentado en el expediente como D-1); el texto generado se vuelve a evaluar solo con CLM-001 (términos de `RED/claim`). ⁴ Meta description/short_description usan datos sin filtrar de REG-F (F5-01). ⁵ `scan` sí recorre `sentence`, `lint` no (F5-12). ⁶ `lint` solo cubre `cos`; `hig` solo recibe el filtro de FAQ (documentado como D-3). ⁷ La matriz declara «advertencia» (severidad media/alta); Calidad, SEO y Contenido la evalúan como **error** o **warning** (§6.5). ⁸ Por defecto la plantilla de meta de `sup`, `dis` y `acc` no usa campos retenidos, pero todo campo es un token disponible en plantillas editables. ⁹ Merchant Center y JSON-LD no aplican filtro de lenguaje (F5-07). ¹⁰ Merchant Center no aplica el bloqueo de receta (F5-07); conector/restauración pueden introducir `receta` sin normalizar (F5-02). ¹¹ Un archivo o un conector puede dejar texto retenido llenando `otc`/`empaque`: **no** (los filtros lo impiden), pero el texto cambia sin invalidar la confirmación (F5-04).

### 6.4 Tabla de los 47 controles

Estado: **C** = coincidente (incluye diferencias ya documentadas en el expediente: D-1/D-2/D-3); **P** = coincidencia parcial; **X** = contradicción con lo que dice el expediente. «Cats. efectivas» sale de la ejecución por categoría (`lint`/`faqClaim`/`scan`).

| ID | Nombre | Cats. declaradas | Cats. efectivas (ejecución) | Sev. matriz → efectiva | Exportación | Ev. | Estado | Brecha / referencia |
|---|---|---|---|---|---|---|---|---|
| REG-P-001 | Claim prohibido: «cura» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-002 | Claim prohibido: «elimina» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-003 | Claim prohibido: «previene» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-004 | Claim prohibido: «garantiza» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-005 | Claim prohibido: «100% efectivo» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-006 | Claim prohibido: «el mejor» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-007 | Claim prohibido: «sin efectos secundarios» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-P-008 | Claim prohibido: «sustituye» | Todas | lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | No bloquea; con `excLenguaje` excluye la fila completa | E-P | **C** | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). |
| REG-C-001 | Cosmético, promesa absoluta: «bloqueador solar» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **error** en cos; sin aviso en hig | Igual (solo cos) | E-C | **C** | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. |
| REG-C-002 | Cosmético, promesa absoluta: «protección total o al 100%» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **error** en cos; sin aviso en hig | Igual (solo cos) | E-C | **C** | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. |
| REG-C-003 | Cosmético, promesa absoluta: «todo el día» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **error** en cos; sin aviso en hig | Igual (solo cos) | E-C | **C** | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. |
| REG-C-004 | Cosmético, promesa absoluta: «sin reaplicar» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **error** en cos; sin aviso en hig | Igual (solo cos) | E-C | **C** | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. |
| REG-M-001 | Cosmético o higiene, acción de medicamento: «trata» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-M-002 | Cosmético o higiene, acción de medicamento: «medicinal» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-M-003 | Cosmético o higiene, acción de medicamento: «terapéutico» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Término duplicado con REG-X-003 (acc). |
| REG-M-004 | Cosmético o higiene, acción de medicamento: «antiinflamatorio» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-M-005 | Cosmético o higiene, acción de medicamento: «cicatrizante» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-M-006 | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-M-007 | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» | cos, hig | lint: cos; FAQ: cos, hig | advertencia (alta) → **warning** en cos; sin aviso en hig | Igual (solo cos) | E-M | **C** | Coincidente. Misma diferencia cos/hig (D-3). |
| REG-A-001 | Afirmación que requiere respaldo: «para piel sensible» | Todas | lint: med, dis, cos, sup, beb, hig, acc | advertencia (media) → **warning** | Igual | E-A | **C** | Coincidente. No filtra preguntas frecuentes. |
| REG-A-002 | Afirmación que requiere respaldo: «hidratación intensa» | Todas | lint: med, dis, cos, sup, beb, hig, acc | advertencia (media) → **warning** | Igual | E-A | **C** | Coincidente. No filtra preguntas frecuentes. |
| REG-A-003 | Afirmación que requiere respaldo: «no comedogénico» | Todas | lint: med, dis, cos, sup, beb, hig, acc | advertencia (media) → **warning** | Igual | E-A | **C** | Coincidente. No filtra preguntas frecuentes. |
| REG-A-004 | Afirmación que requiere respaldo: «alta precisión» | Todas | lint: med, dis, cos, sup, beb, hig, acc | advertencia (media) → **warning** | Igual | E-A | **C** | Coincidente. No filtra preguntas frecuentes. |
| REG-A-005 | Afirmación que requiere respaldo: «absorción rápida» | Todas | lint: med, dis, cos, sup, beb, hig, acc | advertencia (media) → **warning** | Igual | E-A | **C** | Coincidente. No filtra preguntas frecuentes. |
| REG-X-001 | Afirmación que requiere respaldo: «alivia» | acc | lint: acc | advertencia (media) → **warning** | Igual | E-X | **C** | Coincidente. |
| REG-X-002 | Afirmación que requiere respaldo: «corrige» | acc | lint: acc | advertencia (media) → **warning** | Igual | E-X | **C** | Coincidente. |
| REG-X-003 | Afirmación que requiere respaldo: «terapéutico» | acc | lint: acc; FAQ: cos, hig | advertencia (media) → **warning** | Igual | E-X | **C** | Coincidente. El mismo término («terapéutico») está también en REG-M-003: dos controles, dos listas, mismo efecto en categorías distintas. |
| REG-X-004 | Afirmación que requiere respaldo: «ortopédico profesional» | acc | lint: acc | advertencia (media) → **warning** | Igual | E-X | **C** | Coincidente. |
| REG-D-001 | Afirmación que requiere respaldo: «clínicamente validado» | dis | lint: dis | advertencia (media) → **warning** | Igual | E-D | **C** | Coincidente. |
| REG-D-002 | Afirmación que requiere respaldo: «precisión clínica» | dis | lint: dis | advertencia (media) → **warning** | Igual | E-D | **C** | Coincidente. |
| REG-D-003 | Afirmación que requiere respaldo: «100% exacto» | dis | lint: dis | advertencia (media) → **warning** | Igual | E-D | **C** | Coincidente. |
| REG-D-004 | Afirmación que requiere respaldo: «diagnóstico» | dis | lint: dis | advertencia (media) → **warning** | Igual | E-D | **C** | Coincidente. Falso positivo comprobado: el patrón `diagn[oó]stic\w*` coincide con «diagnóstico» y «diagnostica» (F3-13). |
| REG-D-005 | Afirmación que requiere respaldo: «grado médico» | dis | lint: dis | advertencia (media) → **warning** | Igual | E-D | **C** | Coincidente. |
| REG-E-001 | Accesorio, mención de enfermedad: «enfermedad» | acc | lint: — | advertencia (alta) → **warning** | Igual | E-E | **P** | Coincidencia parcial. El nombre genérico «enfermedad» corresponde a una lista fija de 7 términos (várices, flebitis, trombosis, artritis, artrosis, hernia, lumbalgia); no detecta otras enfermedades. Prueba: «varices» → aviso en `acc`. |
| REG-B-001 | Receta obligatoria en medicamentos | med | med | bloqueo → bloqueo efectivo, solo para Magento CSV/JSON-LD/copia de HTML | Bloquea la fila de Magento (`excluded.bloqueadas`); **no** Merchant Center | E-B | **P** | Coincidencia parcial. (1) Solo evalúa vacío (`!v.receta`): «Sí», «true», «Requiere» pasan y el HTML sale sin la frase de receta (F5-02). (2) No aplica a Merchant Center (F5-07). (3) `extractRaw` puede fijar `receta` por expresión regular (F5-03). |
| REG-F-001 | Indicaciones y posología de medicamentos solo con OTC confirmado | med | med | revisión humana → retención de texto; REG-001 warning | Retiene indicaciones y posología; no bloquea la fila | E-F | **P** | Coincidencia parcial. Contradicción OTC/receta ya documentada (F3-01; prueba §15, casos 3 y 4). La confirmación `otc` no queda ligada al texto confirmado ni a quien confirmó (F5-04). |
| REG-F-cos | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) | cos | cos | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ; **con la meta confirmada, el texto retenido sale en `meta_description` y `short_description`** | E-F | **X** | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). |
| REG-F-hig | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) | hig | hig | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ; **con la meta confirmada, el texto retenido sale en `meta_description` y `short_description`** | E-F | **X** | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). |
| REG-F-sup | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) | sup | sup | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ | E-F | **P** | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). |
| REG-F-beb | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) | beb | beb | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ; **con la meta confirmada, el texto retenido sale en `meta_description` y `short_description`** | E-F | **X** | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). REG-F-beb no retiene `advertencias` (ya documentado). |
| REG-F-dis | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) | dis | dis | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ | E-F | **P** | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). |
| REG-F-acc | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) | acc | acc | revisión humana → retención de texto; REG-001 warning | Retiene el texto en HTML/MC/FAQ | E-F | **P** | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). |
| REG-I-001 | Datos identificativos del producto | Todas | todas | informativo → informativo | MAG-004/MR-004 bloquean `sugerido` e `imagen`; **no** `extraido` | E-I | **P** | Coincidencia parcial. El expediente dice que la IA «solo sugiere»; la extracción del texto crudo (`app.js:1932`) escribe `principio`, `laboratorio`, etc. con marca `extraido` y se exporta sin confirmar (F5-05). |
| REG-R-001 | Propuesta de revisión: comparación con otros productos | Todas | scan:  | advertencia (alta) → aviso REG-002, peso 0 | Sin efecto | E-R | **C** | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). |
| REG-R-002 | Propuesta de revisión: recomendación personalizada | Todas | scan:  | advertencia (alta) → aviso REG-002, peso 0 | Sin efecto | E-R | **C** | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). |
| REG-R-003 | Propuesta de revisión: efecto sobre la salud de un suplemento | sup, beb | scan:  | advertencia (alta) → aviso REG-002, peso 0 | Sin efecto | E-R | **C** | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). REG-R-003 solo `sup` y `beb`. |
| REG-R-004 | Propuesta de revisión: afirmación con cifra o estudio | Todas | scan:  | advertencia (alta) → aviso REG-002, peso 0 | Sin efecto | E-R | **C** | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). |

**Recuento.** 37 coincidentes (de ellos, 19 con diferencias ya documentadas en el expediente: P×8, C×4, M×7), 7 con coincidencia parcial, 3 con contradicción (REG-F-cos, REG-F-hig, REG-F-beb). Total 47.

### 6.5 Severidades y resultados efectivos

**Qué significa cada término en el sistema (verificado en código).**

| Término de la matriz | Qué hace realmente |
|---|---|
| Informativo | Texto o aviso sin efecto sobre el flujo (REG-I-001; reglas SEO `info`). |
| Advertencia | Aparece en Calidad (`warning` o `error` según la lista), SEO (CON-010 `error`, CON-011/012/013 `warning`), Contenido (CLM-001 `error`, CLM-002 `warning`) y Magento Readiness (MR-005 «advertencia»). **No impide guardar ni exportar.** Solo si la persona activa «Excluir filas con avisos de lenguaje» (`excL`, por defecto **desactivado**), `magentoBatch` omite la fila **completa**. |
| Error | Marca el producto como «crítico»/«en revisión» y le impide pasar a «Listo para aprobar» (`ux.js:59`, `deriveStatus`). **No** impide la exportación. |
| Retención | `gateSource` vacía el texto en la salida (nunca borra el dato guardado). Se levanta con `otc='si'` o `empaque='si'`. Puede levantarse **sin** el documento de respaldo: la casilla no pide evidencia ni identifica a quién la marcó. |
| Bloqueo | Solo REG-B-001 (y datos vitales, MR-001/003): la fila no se exporta a Magento. |
| Revisión humana | En el sistema es **retención más casilla**; no existe un flujo de revisión con responsable, fecha o evidencia. |
| Confirmación de fuente | Casilla `otc`/`empaque`; no es aprobación de contenido. |
| Restricción regulatoria | **No existe como estado del sistema.** Ningún control tiene `estado: validada` ni `aprobador`. |

**Tabla de severidades.**

| Control(es) | Severidad declarada | Severidad efectiva | Permite guardar | Permite exportar | Requiere acción humana | Discrepancia |
|---|---|---|---|---|---|---|
| REG-P-001…008 | advertencia | error en Calidad/CON-010/CLM-001 | Sí | **Sí** (fila con claim) salvo `excL` | Para pasar a «Aprobado» sí; para exportar **no** | La matriz dice «advertencia» y «no impide exportar»; consistente en exportación, pero la evaluación la llama error (D-2 ya documentada) |
| REG-C-001…004 | advertencia | error (cos); sin aviso (hig) | Sí | Sí | Idem | Higiene no tiene aviso |
| REG-M-001…007 | advertencia | warning (cos); sin aviso (hig) | Sí | Sí | Idem | Idem |
| REG-A, X, D | advertencia | warning | Sí | Sí | No | — |
| REG-E-001 | advertencia | warning | Sí | Sí | No | — |
| REG-B-001 | bloqueo | bloqueo (solo CSV Magento/JSON-LD/HTML) | Sí | **No** (Magento) / **Sí** (Merchant Center) | Sí | Merchant Center exporta la ficha del medicamento sin receta declarada (F5-07) |
| REG-F-001, F-* | revisión humana | retención; sin bloqueo de fila | Sí | Sí (sin el texto retenido, salvo meta con estructura confirmada) | Sí (casilla) | La «revisión humana» no deja rastro de quién ni cuándo (F5-04) |
| REG-I-001 | informativo | informativo; bloqueo si IA `sugerido`/`imagen` | Sí | Sí | Para `sugerido`/`imagen` | `extraido` no bloquea (F5-05) |
| REG-R-001…004 | advertencia | aviso REG-002, peso 0 | Sí | Sí | No | — |

**Casos en que el código permite exportar lo que el expediente considera retenido o restringido (demostrados en §15).**
1. Meta description y short_description con texto de REG-F-cos/hig/beb retenido, **si** la estructura de meta de la categoría está confirmada (casos N-1, N-2, N-3).
2. Medicamento con `receta` no vacía y distinta de `si`/`no`: no se bloquea, se exporta sin la frase de receta (N-4).
3. Medicamento con receta sin declarar: no sale en Magento, **sí** sale en el archivo de Merchant Center (escenario C4).
4. Texto con claim «cura»/«previene» en `indicaciones` o `contraindicaciones` de un medicamento OTC: se publica y se exporta; CLM-001 lo marca error; `lint` no (escenario N-7).
5. Datos de IA con marca `extraido` (principio activo, laboratorio): se exportan sin confirmación (N-6).

## 7. Auditoría de reglas adicionales (fuera de los 47 controles)

**Clases:** 1 control regulatorio · 2 validación de calidad · 3 regla editorial · 4 regla SEO · 5 regla comercial · 6 integridad de datos · 7 seguridad · 8 flujo/interfaz · 9 exportación. **Estado documental:** D = documentada en el expediente · P = documentada parcialmente o sin sus defectos · N = **implementada sin documentación**.

| ID | Regla | Archivo / función : líneas | Condición → campos → categorías | Efecto en ficha / exportación | Relación con los 47 y con el expediente | Fundamento | Riesgo | Doc. | Clases |
|---|---|---|---|---|---|---|---|---|---|
| R-01 | SEG-001 dato de seguridad exigido | content.js `R('SEG-001')`:217 | med: `receta` vacía; cos con FPS: sin `modo` o `precauciones` → error | Baja el Content Score; no cambia la ficha. Exportación: sin efecto | Duplica la condición de REG-B-001; §6.8 | Ninguno acreditado («datos regulatorios») | Medio | D | 1, 2 |
| R-02 | SEG-002 aviso de seguridad en el texto final | content.js:223 | med: busca «consulte a su médico» y «automedic» en el HTML; cos con FPS: precauciones capturadas aparecen en el HTML | Para med **siempre pasa** porque el texto es de plantilla (`LEGEND.medAviso`), no del producto. En cos detecta como efecto lateral que REG-F retuvo las precauciones | §6.8 | Ninguno | Medio | D | 1, 2 |
| R-03 | SEG-003 sección de conservación | content.js:239 | med: el HTML contiene «condiciones de conservación» (texto fijo `LEGEND.medConservacion`) | Informativo (peso 0). No hay dato de conservación por producto | §6.8 | Ninguno | Bajo | D | 1, 2 |
| R-04 | COH-C02 receta ≠ textos | content.js:187 | med: `receta=si` y el texto dice «venta libre/sin receta»; `receta=no` y dice «requiere receta/con receta» | Error de contenido; **no evalúa `otc`** ni la contradicción receta=Sí + OTC=Sí (prueba C3: Content 100, «listo»). Exportación: sin efecto | §6.8; F3-01 | Ninguno | Alto | D | 1, 2 |
| R-05 | COH-C01 forma ↔ vía | content.js (≈180) | med: forma farmacéutica incompatible con la vía | Aviso; sin efecto en exportación | §6.8 lo cita en una línea | Ninguno | Bajo | P | 6 |
| R-06 | COH-C03 concentración ↔ leyenda/presentación | content.js:200 | med: otra cifra con la misma unidad en `leyenda` o `contenido` | Aviso; sin efecto en exportación | **Sin documentación** | Ninguno | Medio | N | 6 |
| R-07 | COH-C04 volumen en forma sólida | content.js:211 | med: `volumen` con forma oral sólida | Aviso | **Sin documentación** | Ninguno | Bajo | N | 6 |
| R-08 | LEGEND: 11 frases fijas | logic.js `LEGEND`:267-280; usadas en `mg`/`mc` de cada categoría | Siempre que la categoría las usa. `medMc` («Uso y dosis conforme a la prescripción médica…») se publica también en medicamentos con `receta=no`; `medReceta` solo con `receta=si` | Texto fijo publicado en Merchant Center y Magento; el comentario del código las llama «plantillas aprobadas» | §6.8, §6.13 (documentadas; sin evidencia de aprobación) | Ninguno | Medio | D | 3, 1 |
| R-09 | `lint.check`: registro sanitario de accesorios y dispositivos | logic.js:1466-1483 | acc: tipo coincide con `ACC_DISP` sin `registro`; dis: sin `registro`; dis de medición sin rango | Aviso informativo («suele ser un dispositivo médico en México… no pude ver el listado»); sin efecto en exportación | §6.13 (vocabulario) | Texto del código: «COFEPRIS reclasificó algunos»; sin cita | Medio | D | 1, 2 |
| R-10 | `lint.check`: cosméticos solares (FPS, nivel, modo, precauciones) | logic.js:1495-1503; `nivelPorFps`:1419 | cos: FPS<6, nivel ≠ tabla, sin modo/precauciones | Aviso; `nivelPorFps` coincide con la tabla de NOM-141 original (prueba: 14→Baja, 29→Media, 49/50→Alta, 50+→Muy alta) | §6.10 N-3; F3-10 | NOM-141 (original; apéndice modificado en 2014 sin consolidar) | Medio | D | 1, 2 |
| R-11 | `lint.check`: atributos vs INCI/ingredientes, duración, pañales | logic.js:1484-1494 | hig/cos/beb: «sin parabenos», «sin fragancia», etc. contradichos por la lista; hig: `duracion` | Aviso («esa característica no se publica hasta que lo resuelvas»: **el mensaje afirma una omisión que depende de `cosAttrs`**; no verificado en esta fase) | Parcial §6.13 | Ninguno | Medio | P | 2, 6 |
| R-12 | `lint.check`: beb — edulcorantes, cafeína, fórmula infantil, sueros | logic.js:1504-1510 | beb: ingredientes con edulcorante/cafeína sin leyenda; fórmula; suero oral | Aviso. El texto cita «modificación de 2020 de la NOM-051» y «entiendo que la NOM-131… no pude verificarla» | §6.13, F3-09; NOM-051/131 no consultadas | Cita sin verificar | Medio | D | 1, 2 |
| R-13 | `lint.check`: alérgenos, porción, tabla nutrimental, ATC, tipo vs contenido | logic.js:1511-1522 | sup/beb con ingredientes; ATC mal formado | Aviso; no declara alérgenos por la persona | §6.13 parcial | Ninguno | Bajo | P | 2, 6 |
| R-14 | complementEligible | logic.js:1959; catalog.js:37 | med: elegible solo con `receta==="no"` y `especialidad==="no"`; resto de categorías siempre | Controla `crosssell_skus` y vínculos del catálogo; no cambia texto sanitario | F3-16; §6.8 | Ninguno | Medio | D | 1, 5 |
| R-15 | relations: alternativas (`upsell_skus`), relacionados, compatibles | logic.js:1971-1996; `magentoBatch` opción `relations` (por defecto activa: `incRel !== false`) | med con principio, concentración, forma, contenido y `receta` (cualquier valor) iguales y marca distinta → `upsell_skus`; **incluye medicamentos con receta** | El CSV vincula alternativas de marca de un medicamento con receta (prueba N-9). `complementEligible` solo filtra `crosssell` | **Sin documentación** | Ninguno (relación comercial) | Alto | N | 5, 9 |
| R-16 | perfilOf (perfil regulatorio) | regulatory.js:44 | med: `otc==="si"` → `med-otc`; si no, `receta==="si"` → `med-receta`; si no, `med-sin-clasificar` | Prioriza OTC sobre receta; solo etiqueta (los controles usan `otc` y `receta` directamente) | F3-01; §6.9 | Ninguno | Alto | D | 1 |
| R-17 | parseReceta + parseBulk (CSV masivo) | logic.js:1564-1570, 1597-1642 | CSV: `receta` y `especialidad` se normalizan a `si`/`no`; un valor no reconocido se **descarta** (no se conserva); `otc`/`empaque` pueden venir en el archivo pero `bulkAdd` los elimina (`sinConfirmaciones`) | El CSV masivo es el flujo mejor protegido | §3, Bloque E | Ninguno | Bajo | D | 6, 8 |
| R-18 | extractRaw: receta por expresión regular | logic.js:2285-2287 | Texto crudo con «sin receta», «venta libre» u «otc» → `receta=no` (tiene prioridad); si no, «con receta», «requiere receta», «c/receta», «rx» → `si`. **No maneja negación** («NO requiere receta» → `si`) **ni contradicción** («requiere receta… venta libre» → `no`) | Se aplica en carga masiva por texto crudo (`applyBulkText` → `extractRows`) sin marca de IA ni confirmación por producto (prueba N-5) | §3 («reglas de texto») sin sus defectos | Ninguno | Alto | P | 6, 8 |
| R-19 | Bulk.mergeUpdate / PROTECTED / CONFIRMACIONES | bulk.js:122-140; app.js:1422-1437 | SKU existente: `receta`, `especialidad`, `leyenda`, `indicaciones`, `posologia`, `poblacion`, `contraindicaciones` no se pisan **si ya tienen valor**; **sí se completan si están vacíos**; `otc`/`empaque` nunca vienen de archivo | Un archivo puede llenar `indicaciones` vacía sobre un producto con `otc="si"` ya confirmado, y esa confirmación cubre el texto nuevo (F5-04) | F3-03 (parcial) | Ninguno | Alto | P | 6, 8 |
| R-20 | Bulk.inferFromLote: vía y receta por consenso del lote | bulk.js:167-185; app.js:3659-3785 | Propone a productos sin `receta` el valor que comparten los demás con mismo principio/concentración/forma; exige casilla «confirmo que revisé contra su ficha» | Una casilla confirma el cambio en N productos; sin evidencia por producto | **Sin documentación** | Ninguno | Medio | N | 6, 7 |
| R-21 | Cambios masivos de `receta`, `otc`, `empaque` | bulk.js:20-23; app.js:3785 | Aplica el valor elegido a todos los productos marcados tras una casilla de confirmación | Es la vía normal de «confirmar»: una casilla, sin documento ni responsable (F5-04) | F3-18 | Ninguno | Alto | P | 7, 8 |
| R-22 | Knowledge: sugerencias de `receta` y correcciones seguras | knowledge.js:556-565 y 572-601; `CRITICAL_FIELDS` línea 45 | Sugiere `receta` si la sustancia se vio ≥2 veces con el mismo valor; nivel «revisión»; `safeCorrections` solo `AUTO_TYPES` no críticos | No aplica solo; la persona acepta | **Sin documentación** | Ninguno | Medio | N | 6 |
| R-23 | Conector Google Sheets / REST | app.js:1825-1850; connector.js `mapRow`/`prepareRecords` | Registros nuevos en Productos; descarta `otc`, `empaque`, `sku`, `cat`; **copia el resto como texto sin normalizar**, incluida `receta` («Sí», «true»…) | Con `receta` no `si`/`no` el HTML sale sin frase de receta y sin bloqueo (prueba N-4) | §3 (parcial); Bloque E | Ninguno | **Crítico** | P | 6, 7, 8 |
| R-24 | Restauración de respaldo | app.js:3351-3365; backup.js `mergeLote` | Acepta cualquier producto con `cat` y `v`; conserva `otc`, `empaque`, `receta`, `ai` tal como vienen | Un archivo editado puede traer confirmaciones. Solo valida estructura | **Sin documentación** | Ninguno | Medio | N | 6, 7 |
| R-25 | RED «vacío» (14 términos subjetivos) | logic.js:1394-1399; `lint` | Todas las categorías: «seguro», «exacto», «responsable», «máximo», «ideal»… | Aviso warning (CON-011); falsos positivos (F3-11) | F3-11 | Ninguno | Bajo | D | 3, 2 |
| R-26 | SEO CON-010/011/012/013 | seo.js:219-225 | Resumen de `lint` por tipo: claims (error), vacío, amber, med (cos) | Aviso/error SEO; sin efecto en exportación | §6.2 D-2 | Ninguno | Medio | D | 4, 2 |
| R-27 | SEO REG-001 y REG-002 | seo.js:233-235 | REG-001: hay texto guardado retenido (warning); REG-002: `scan` de la matriz (peso 0) | Informa; no cambia puntaje | §6.2, §6.12 | Ninguno | Bajo | D | 2 |
| R-28 | SEO COH-006 meta ↔ receta | seo.js:262 | med: la meta description coherente con `receta` | Error SEO; sin efecto en exportación | **Sin documentación** | Ninguno | Bajo | N | 4, 6 |
| R-29 | MAG-004 / MR-004 datos de IA sin confirmar | seo.js:270; magento-readiness.js:36,105; logic.js:2004 | Excluye la fila si algún campo tiene marca `sugerido` o `imagen` (opción `incIA` la incluye) | No considera `extraido` (F5-05) | §6.2 REG-I-001 (describe «sugiere») | Ninguno | Alto | P | 6, 9 |
| R-30 | MR-002/MR-005 y opciones `incF`, `excL`, `incIA` | magento-readiness.js:100-110; logic.js:2000-2010 | MR ejecuta el exportador real, de modo que su estado coincide con la exportación | Coherente con `magentoBatch` | §6.2 | Ninguno | Bajo | D | 9 |
| R-31 | buildMeta: claims y lenguaje comercial en meta | logic.js:1817-1905 | `scanRed` solo para alt o estructura **sin confirmar**; `COMERCIAL_RE` solo med sin confirmar; **tokens sin retención de REG-F**; plantilla confirmada con texto fijo no se revisa (prueba N-8) | Una vez confirmada la estructura, meta y short_description no se revisan por claims | F3-08 («requiere prueba técnica») | Ninguno | **Crítico** | P | 4, 9 |
| R-32 | FAQ: condiciones y filtros | logic.js:1171-1200 (`FAQ_RULES`), 1332-1342 | med: indicaciones/posología solo con `otc="si"`; población y contraindicaciones sin condición; descarta respuestas con claim (`faqClaim`), > 250 caracteres (`FAQ_ANSWER_MAX`); mínimo 1 pregunta (`FAQ_MIN`) | Las contraindicaciones aparecen como pregunta sin importar su procedencia | F3-02; sin FAQ_MIN/250 | Ninguno | Medio | P | 3, 1 |
| R-33 | values(): normalización de textos `sentence` | logic.js:1072-1098; `sentenceCase`:34; `normUnits`:39 | Los campos `sentence` (indicaciones, posología, población, contraindicaciones, modo, advertencias, precauciones…) pasan por `sentenceCase` (solo si todo está en MAYÚSCULAS) y `normUnits` (espacio y mayúsculas de unidad); `<` y `>` se escapan en HTML (prueba N-10) | Los textos no son copia literal: «500MG/DIA» → «500 mg/dia»; «10ML» → «10 ml» | **Sin documentación** (el expediente habla de «copia literal») | Ninguno | Medio | N | 3, 6 |
| R-34 | placeFields / autoFix | logic.js:1037-1068, 1374-1388 | Reubica presentación/contenido y corrige formato de concentración, volumen, forma, contenido, envase, vía | Cambia datos capturados (con registro de cambios); `via` y `concentracion` son datos sanitarios | **Sin documentación** | Ninguno | Medio | N | 3, 6 |
| R-35 | IA: extracción de texto crudo | ai.js:24-26, 85-160; app.js:1932 | `AI_EXTRACT` incluye `principio`, `laboratorio`, `marca`…; el valor debe aparecer literal en el texto; el campo queda con marca `extraido` | `extraido` no bloquea (F5-05); `AI_SUGGEST` (marca, laboratorio, fabricante, tipo) queda `sugerido` y bloquea | §6.15 (criterio), §6.2 REG-I-001 | Ninguno | Alto | P | 6, 8 |
| R-36 | IA: lectura de fotos del empaque | ai.js:167-236; app.js:2050 | `IMG_FIELDS` incluye `principio`, `concentracion`, `via`, `advertencias`, `modo`, `precauciones`, `inci`, `registro`; textos `VERBATIM` deben igualar la transcripción; marca `imagen` (bloquea hasta confirmar) | No incluye `receta`, `otc`, `indicaciones`, `posologia`, `contraindicaciones`, `poblacion` | §6.15 parcial | Ninguno | Medio | P | 6, 8 |
| R-37 | Aprobación de producto («Aprobado») | ux.js:59-80, 278-290; app.js:1011, 3595-3605 | Cualquier persona puede aprobar un producto «Listo para aprobar» (sin errores); evento sin actor; la aprobación se retira si cambian los datos (`itemSig`) | **No condiciona la exportación**; el rótulo «Aprobado» puede leerse como aprobación regulatoria | **Sin documentación** (F3-05, F3-18) | Ninguno | Alto | N | 8 |
| R-38 | merchantFeed | logic.js:2068-2088; app.js:1732-1762 | Excluye sin SKU, IA `sugerido`/`imagen`, datos faltantes del título; **no** aplica bloqueo de receta ni filtro de lenguaje | Un medicamento sin receta declarada y fichas con claims salen en el archivo de Merchant Center (pruebas C4, N-11) | **Sin documentación** | Ninguno | Alto | N | 9 |
| R-39 | JSON-LD / contrato de datos | structured.js:22-37, 137 | Bloquea si `mg.blocked`; usa la descripción de Merchant Center filtrada por REG-F; sin filtro de lenguaje | Hereda lo de R-38. Texto «título aprobado» | §6.2 (menciona JSON-LD) | Ninguno | Medio | P | 4, 9 |
| R-40 | Categorías de tienda: texto OTC/receta y `guessTipo` | categorias.js:33-40, 62-102; app.js:3486 | Al escribir el nombre de la categoría se **propone** el tipo: «antibiot», «analges», «medicament»… → `otc`; el texto dice «Medicamentos de venta libre y generales… Consulte a su médico y evite automedicarse»; solo `rx` avisa «pide revisión de Regulatorio» | Una categoría «Antibióticos» se redacta como OTC si la persona no cambia el tipo | **Sin documentación** | Ninguno | Alto | N | 3, 5 |
| R-41 | rules.js: documento «para Asuntos Regulatorios» | rules.js:29-36, 210-262 | Genera HTML con las reglas leídas del código; rótulos «Prompt aprobado de títulos/Merchant Center/Magento»; nota de alcance «no está aprobado hasta que lo firme Regulatorio» | Incluye aclaración de no aprobación en el encabezado, pero conserva los rótulos «aprobado» | F3-14 | Ninguno | Medio | D | 3, 8 |
| R-42 | coverage.js: preguntas respondidas/retenidas | coverage.js:30-40, 115-137 | Marca «retenida» el dato guardado no publicado y «respondida» con «plantilla aprobada» | Informativo (AEO); rótulo «aprobada» | **Sin documentación** (parcial §6.12) | Ninguno | Bajo | P | 4, 8 |
| R-43 | sanitizeMagentoCell | logic.js:1934-1942 | Reemplaza comas por `;`, saltos de línea por espacio y compacta espacios en cada celda del CSV | Altera el texto sanitario exportado (por ejemplo «A, B» → «A; B») | **Sin documentación** | Contrato Magento | Bajo | N | 9 |
| R-44 | Campos sanitarios que se publican sin retención | logic.js:539, 567, 826, 968 | `leyenda` (med, raw), `poblacion` y `contraindicaciones` (med), `registro` y `publico` (dis), `composicion`, `ingredientes`, `alergenos`, `nutrimental`, `inci` | Se publican si tienen texto, sin condición de fuente (algunos sí pasan por CLM-001 como texto generado) | F3-02 (solo contraindicaciones) | Ninguno | Alto | P | 1, 6, 9 |

**Recuento.** 44 reglas y flujos adicionales: 16 documentados, 15 documentados parcialmente, **13 implementados sin documentación** en el expediente.

**Búsqueda de reglas no identificadas.** Se buscó en todo `js/` los términos `receta`, `otc`, `empaque`, `gateSource`, `fuenteEstado`, `complementEligible`, `aprobad`, `oficial`, `autorizad`, `RED`, `AMBER`, `COS_`, `ACC_`, `DIS_`, `lint(`, `magentoBatch`, `merchantFeed`. Las reglas nuevas respecto del expediente son R-06, R-07, R-15, R-20, R-22, R-24, R-28, R-33, R-34, R-37, R-38, R-40 y R-43; el resto ya aparecía en el expediente de forma total o parcial.

**Reglas sin estado documental pero con fundamento citado en mensajes al usuario:** los mensajes de `lint.check` (R-09 a R-13) citan NOM-141, NOM-051 («modificación de 2020»), NOM-131 («entiendo que… no pude verificarla») y a COFEPRIS («reclasificó algunos»). Son citas del autor del código, sin verificación en el repositorio (F3-09).

## 8. Auditoría de campos sanitarios

**Método.** Para cada campo se siguió su ruta en el código (`logic.js` definición `F(...)`, `gateSource`, `buildMg`, `buildMC`, `buildMeta`, `lint`, `magentoBatch`, `merchantFeed`; `app.js` captura, IA, conector, respaldo; `bulk.js`) y se contrastó con pruebas sintéticas (§15). «No verificado» indica que la ruta no se ejercitó en esta fase.

**Las 10 preguntas** (columnas): **Q1** quién lo captura · **Q2** ¿la IA puede escribirlo? · **Q3** ¿entra por importación/conector sin normalizar? · **Q4** ¿se transforma el texto? · **Q5** ¿hay retención o bloqueo? · **Q6** ¿sale en el CSV de Magento? · **Q7** ¿sale en Merchant Center / JSON-LD? · **Q8** ¿lo revisan lint, claims o REG-R? · **Q9** efecto si está vacío · **Q10** discrepancia con el expediente.

| Campo | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 |
|---|---|---|---|---|---|---|---|---|---|---|
| `receta` | Selector manual; también `extractRaw` en texto crudo (§12) | No (no está en `IMG_FIELDS`) | **Sí**: el conector y el respaldo copian el valor tal cual (F5-02) | No se normaliza: «Sí», «true» pasan | REG-B-001 bloquea solo **vacío** | Frase de receta solo si vale `si`/`no`; fila exportada con «Sí» | MC: **sin bloqueo**; JSON-LD: bloquea con `mg.blocked` | Selector: lint no lo lee; Calidad marca `invalid-option` (crítico) | Magento: fila bloqueada; MC: sale | D5-03, D5-04 |
| `otc` | Casilla/selector manual; no viene del conector | No | El conector **descarta** `otc`; el respaldo lo conserva | No | Es la llave de REG-F-001 y de `perfilOf` (prioridad OTC sobre receta) | Indirecto: habilita indicaciones y posología | Indirecto | COH-C02 no lo evalúa (C3) | Retiene indicaciones y posología | Parcial: F3-01 |
| `principio` | Manual; **IA lee imagen y extrae del texto** | **Sí** (visión → bandera `imagen` bloquea; texto → bandera `extraido` **no** bloquea) | Conector copia | Mayúsculas/unidades según `F()` | Ninguna por categoría | Sí | Sí | Verificación ATC solo avisa | Calidad lo marca faltante | D5-02 (F5-05) |
| `concentracion` | Manual; IA igual que `principio` | Sí (misma salvedad) | Copia | `normUnits` | Ninguna | Sí | Sí | COH-C03 compara con leyenda/contenido | Faltante en Calidad | D5-02 |
| `via` | Manual; IA igual | Sí (misma salvedad) | Copia | No | Ninguna | Sí | Sí | COH-C01 forma ↔ vía | Faltante | Parcial |
| `indicaciones` | Manual | No | Conector/CSV copian; `mergeUpdate` rellena vacíos | `sentenceCase` + `normUnits` (§15 N-10) | REG-F-001: se retiene sin `otc` confirmado (si hay `receta='si'`, también retenido solo si falta `otc`; con `otc='si'` y `receta='si'` **se publica**, C3) | Sí si no está retenido | Sí | **lint no la revisa** (`sentence`); CLM-001 sí evalúa el texto generado, sin impedir exportar (N-7) | Sección omitida | D5-13 |
| `posologia` | Manual | No | Igual | Igual | Igual que indicaciones | Igual | Igual | Igual | Igual | D5-13 |
| `contraindicaciones` | Manual | No | Igual | Igual | `gateSource` la retiene según confirmación; en C5 se publicó con `otc` vacío y `receta` = no | Sí | Sí | Igual | Sección omitida | F3-02 |
| `advertencias` | Manual; **IA puede leer de imagen** (`IMG_FIELDS`) | Sí (bandera `imagen` bloquea) | Copia | Igual | cos/hig/sup/beb/dis/acc: REG-F retiene sin `empaque` | Sí si no está retenida; **puede filtrarse a meta/short_description** (F5-01) | Sí | Lint en categorías con REG-A; `sentence` fuera | Sección omitida | D5-01 |
| `publico` / `poblacion` | Manual | No | Copia | Igual | `gateSource` la retiene con `otc` vacío en med; en C1 se publicó con datos completos | Sí | Sí | No revisada por lint | Omitida | F3-21 |
| `modo` / `precauciones` | Manual; IA puede leer de imagen | Sí (bandera `imagen`) | Copia | Igual | SEG-001 exige en cos con FPS | Sí | Sí | Lint en cos | SEG-001 error | Parcial |
| `registro` | Manual; IA puede leer de imagen | Sí (`imagen`) | Copia | No | **No hay retención ni verificación** del formato | Sí | Sí | Lint `check` 2 en dispositivos (C8) | Sin efecto | F3-09 |
| `leyenda` | Manual | No | Copia | No | Sin gate | Sí | Sí | COH-C03 compara cifras | Sin efecto | Sin documentar (R-06) |

**Conclusiones del §8.** (1) Ningún campo sanitario depende de la IA para ser *decidido*, pero tres (`principio`, `concentracion`, `via`) y cuatro textos (`advertencias`, `modo`, `precauciones`, `registro`) pueden ser *leídos* por ella; solo la vía de imagen bloquea la exportación. (2) `receta` es el único campo sanitario cuyo valor puede entrar por un camino sin normalizar (conector, respaldo) y producir una fila exportada sin la frase de receta (F5-02). (3) Los textos `sentence` quedan fuera de `lint`, por lo que el control de claims depende de CLM-001, que informa pero no bloquea (F5-12).

---

## 9. F3-01: OTC y receta

**Flujo actual (diagrama textual).**

```
captura receta (si/no) ──┐
captura otc  (si/no) ────┼─▶ perfilOf:  otc==='si' → med-otc
                         │              else receta==='si' → med-receta
                         │              else → med-sin-clasificar
                         ▼
buildMg:  c.id==='med' && !v.receta  →  BLOQUEADO (solo si vacío)
                         │
gateSource: indicaciones/posologia/contraindicaciones/poblacion
            se publican si otc confirmado; se retienen si no  (REG-F-001)
                         │
frase de receta: 'si' → «Requiere receta médica»; 'no' → «Venta sin receta»
                         │
exporta: CSV Magento (si no bloqueado) · MC feed (sin bloqueo) · JSON-LD (si no bloqueado)
```

**Hallazgos del flujo.**

1. **OTC tiene prioridad sobre receta.** Con `receta='si'` y `otc='si'` (C3) el sistema no detecta la contradicción: publica la frase de receta **y** las indicaciones y la posología, y COH-C02 no la marca; Content da 100 («listo»).
2. **Bloqueo solo por vacío.** Un valor no vacío fuera de `si`/`no` (N-4) no bloquea, no genera frase de receta y hace que el producto sea `med-sin-clasificar`. Calidad lo marca como error crítico, pero MR queda en `READY_WITH_WARNINGS` y la fila se exporta.
3. **Ruta masiva.** `extractRaw` fija `receta` con una regex: «NO requiere receta» da `si`; «requiere receta… venta libre» da `no` (N-5); sin bandera ni confirmación.
4. **Merchant Center** no bloquea medicamentos sin `receta` (C4, N-11).
5. **Categorización.** `guessTipo` propone tipo `otc` a nombres con «antibiot…», «analges…», etc. (F5-09).
6. **Relaciones.** Medicamentos con receta reciben `upsell_skus` (F5-06).

**Comportamiento seguro esperado (propuesta; no es criterio aprobado ni está implementado).** Se propone, para decisión de FESA: a) tratar `receta` y `otc` como excluyentes y tratar la combinación `si/si` como bloqueo o revisión humana; b) bloquear toda salida (Magento, MC, JSON-LD) cuando `receta` no sea exactamente `si` o `no`; c) no fijar `receta` por extracción de texto sin confirmación humana explícita por producto; d) no generar relaciones comerciales de medicamentos con receta; e) registrar quién confirmó `otc`. **Estado:** F3-01 sigue presente y se amplía con F5-02, F5-03, F5-04 y F5-06.

---

## 10. F3-02: contraindicaciones

**Hallazgos.**

- `contraindicaciones` se trata como texto libre `sentence`; `lint` no lo revisa y solo el texto generado pasa por CLM-001 (N-7: «Garantiza seguridad» generó error de Contenido pero la fila se exportó, incluso con `excLenguaje`).
- Con `otc` vacío y `receta` = no (C5) el campo se publicó, porque `gateSource` no tenía qué retener (la fuente quedó `sin_texto`); es decir, la protección depende de `otc`, no de que la contraindicación sea de fuente identificada.
- No existe validación de que la contraindicación provenga del inserto o de la ficha técnica; la procedencia del campo (`source`/`updatedAt`) registra cómo se capturó, no de qué documento.
- La normalización cambia el texto (N-10): mayúsculas a minúsculas de oración y unidades; una contraindicación en mayúsculas del inserto no se copia literalmente.

**Estado:** F3-02 sigue presente. **Propuesta para FESA:** exigir fuente documental (inserto, registro sanitario) como condición para publicar el campo, y copia literal sin transformación para campos sanitarios `sentence`.

---

## 11. F3-05: plantillas, leyendas y rótulos «aprobado / oficial / validado»

**Inventario de apariciones** (solo lectura; no se modificó nada):

| Archivo:línea | Texto | Qué significa en realidad | Riesgo de lectura |
|---|---|---|---|
| `logic.js:266` | «plantillas aprobadas» | Comentario sobre frases fijas del código | Bajo: es comentario interno |
| `rules.js:26-28` | «Prompt aprobado de títulos / Merchant Center / descripciones de Magento» | Rótulos del documento de reglas generado; la cabecera del mismo documento dice que no está aprobado hasta que lo firme Regulatorio | **Medio**: el rótulo contradice la cabecera |
| `rules.js:87` | «La herramienta no reescribe los textos aprobados» | Descripción del comportamiento | Medio |
| `ai.js:285, 290` | «Los textos aprobados no se modifican» · «No propongas cambios a los textos aprobados» | Instrucciones al asistente | Medio: sugiere un conjunto de textos aprobados que no existe |
| `coverage.js:126` | «Respuesta de plantilla aprobada.» | Motivo mostrado cuando la FAQ es de plantilla | Medio: parece aval institucional |
| `app.js:1011, 3599-3605` | «Producto aprobado» / «Aprobar productos» | Estado de flujo editorial por producto, anónimo (sin actor) | **Alto**: puede leerse como aprobación regulatoria (F5-08) |
| `app.js:680` | «Listos para aprobar» | Agrupación de la revisión | Medio |
| `ci.js:401-402`, `ci-ui.js:120-130` | `estado: 'aprobada'`, «Exportar aprobados (CSV)» | Estado de entregables de contenido (módulo CI) | Medio |
| `seo.js`, `structured.js`, `ux.js` | «aprobada(s)/aprobado» | Estado de plantillas y de flujo | Medio |
| `knowledge.js:168-169` | «validado manualmente» | Fecha de última validación; no distingue quién | Bajo |
| `logic.js:458` | «clínicamente validado» | Patrón de detección en `DIS_AMBER` | Ninguno: es un término buscado |

**Evidencia de aprobación institucional:** **ninguna**. No hay en el repositorio un criterio de FESA firmado ni un campo `aprobador` no nulo (47/47 `aprobador: null`). El único mitigante es la nota de alcance en el HTML generado.

**Estado:** F3-05 sigue presente. **Propuesta para FESA:** renombrar los estados de flujo («revisado por el editor» en lugar de «aprobado») y retirar «Prompt aprobado» de los rótulos mientras no exista firma; decisión de FESA sobre las leyendas fijas (`LEGEND.medAviso`, `medConservacion`, frase de receta), que hoy se publican sin que exista criterio aprobado.

---

## 12. Importación

| Flujo | Archivo:línea | Qué escribe | Normalización | Confirmaciones | Observación |
|---|---|---|---|---|---|
| Captura manual (UI) | `app.js` (formulario) | Todos los campos | Al generar (`sentenceCase`, `normUnits`) | Manual | Referencia de comportamiento esperado |
| CSV/Excel masivo | `app.js:1322` `applyBulkText`, `bulk.js`, `logic.js:1564-1570` `parseReceta` | Campos del archivo | `receta` se normaliza a `si`/`no`; un valor no reconocido se **descarta** | Una casilla global («Confirma que revisaste…») | Marca `otc`/`empaque` para todo el lote (F5-04) |
| Texto crudo | `logic.js:2259` `extractRaw` (receta: 2285-2287) | `receta`, principio, laboratorio, etc. | Regex | **Ninguna** | Errores de negación y contradicción (N-5, F5-03) |
| Actualización por SKU | `app.js:1431`, `bulk.js:127` `mergeUpdate` | Rellena vacíos o sobrescribe según modo | No | La confirmación previa se conserva | Un archivo puede llenar campos protegidos vacíos y mantener `otc`/`empaque` ya confirmados (F5-04; análisis estático, no ejecutado) |
| Conector (Google Sheets / REST) | `app.js:1825-1850` | Copia valores; descarta sku, cat, otc, empaque | **Ninguna**: `receta` entra tal cual | No las trae | F5-02 |
| `inferFromLote` | `bulk.js` | Propone valores por lote | No | Revisión del usuario | No ejecutado en esta fase |
| Restauración de respaldo | `app.js:3351-3365`, `backup.js` | Registros completos y banderas | No | Conserva banderas | Valida solo `cat` y `v` |
| Knowledge | `knowledge.js` | Conocimiento de productos | No aplica a la ficha | No | No ejecutado |

**Veredicto.** Dos rutas (conector y restauración de respaldo) copian `receta` sin normalizar, y la ruta de texto crudo la infiere sin confirmación; el CSV masivo sí la normaliza pero puede dejar el campo vacío (y la fila bloqueada). Ninguna ruta exige confirmación individual de `otc`. El expediente documenta las rutas de llenado de `receta`, pero sin sus defectos (D5-04).

---

## 13. Exportación

| Salida | Archivo:línea | Bloqueos | Filtro de lenguaje | Qué ocurre con medicamento sin `receta` | Qué ocurre con texto retenido |
|---|---|---|---|---|---|
| CSV Magento (104 columnas) | `logic.js:1998` `magentoBatch` | Sin SKU, banderas IA `sugerido`/`imagen` (salvo `incIA`), bloqueados, título incompleto (salvo `incFaltantes`) | Solo si `excLenguaje` (apagado por defecto) | Fila bloqueada (0 filas, C4) | Fila exportada sin el texto; **la meta lo conserva** si la estructura está confirmada (F5-01) |
| Merchant Center (feed) | `logic.js:2068` `merchantFeed` | Sin bloqueo de `receta` | **Ninguno** | **Exporta 1 fila** (C4, N-11) | Igual que el CSV |
| JSON-LD / contrato | `structured.js` | Bloquea con `mg.blocked` | Ninguno | Bloquea | No verificado de forma separada |
| Copiar HTML / MC | `app.js` (copiar) | Bloquea por `mg.blocked` | No | Bloquea (HTML) | — |
| Exportación de revisión | `app.js:736` | No aplica | No aplica | No verificado | No ejecutado |
| Relaciones (`upsell_skus`, `crosssell`) | `logic.js:1971` `relations` | `complementEligible` solo filtra crosssell | No | Genera upsell entre medicamentos con receta (N-9, F5-06) | — |

**Hallazgos.** (1) La «advertencia» REG-F no impide la fila; no hay estado «retenido» exportable. (2) El estado «Aprobado» del producto no es una compuerta de exportación (`ux.js`): exportar no exige aprobación. (3) CLM-001 produce error en Contenido, pero la fila se exporta aunque se active `excLenguaje` cuando el claim está en un campo `sentence` (N-7).

---

## 14. IA y procedencia

| Vía | Qué puede escribir | Bandera | ¿Bloquea la fila? |
|---|---|---|---|
| Sugerencias de IA (`app.js`) | Campos propuestos por texto | `sugerido` | **Sí** (salvo `incIA`) |
| Visión sobre imagen | Campos de `IMG_FIELDS`: principio, concentración, vía, advertencias, modo, precauciones, INCI, registro | `imagen` | **Sí** (salvo `incIA`) |
| Extracción de texto con IA (`app.js:1932`) | Campos del texto pegado (principio, laboratorio, etc.) | `extraido` | **No** (F5-05) |
| Asistente de reglas (`ai.js`) | Responde preguntas; no escribe fichas | — | — |
| Confirmación humana | `confirmado` | — | No bloquea |

**Reglas de procedencia.** Cada campo guarda `source` y `updatedAt`; los eventos de auditoría (`Anomalies.event`) **no registran actor**; las confirmaciones `otc` y `empaque` son banderas anónimas no ligadas al texto confirmado (F5-04, F3-18).

**Contradicciones con el expediente.** El expediente (REG-I-001) y el encabezado de `regulatory.js` dicen que «la IA solo sugiere»; en la práctica, lo extraído por IA a partir de texto crudo **se exporta sin confirmación** (D5-02, F5-05). El texto de ayuda de la IA (`ai.js:285`) habla de «textos aprobados» sin que exista aprobación institucional.

**Lo que la IA no hace:** no escribe `receta`, `otc`, indicaciones, posología, contraindicaciones ni población (fuera de `IMG_FIELDS` y de las sugerencias de esos campos). La prueba `tests/gobierno-regulatorio.test.js:101` que lo afirma es un **chequeo estático de texto fuente**, no una prueba de comportamiento (F5-14).

---

## 15. Escenarios sintéticos

Todos se ejecutaron en memoria con scripts en el área temporal de la sesión (fuera del repositorio); no se guardó nada en `localStorage`, archivos ni datos reales. **Cada resultado es lo observado, no una aprobación.**

### 15.1 Los 12 escenarios del expediente

| ID | Entrada | Función | Resultado real | Esperado según expediente | Diferencia |
|---|---|---|---|---|---|
| C1 | Medicamento OTC completo | `computeFor`, `magentoBatch` | No bloquea; publica indicaciones, posología, población y contraindicaciones; Content 100 «listo»; 1 fila | Igual | Ninguna |
| C2 | `receta=si`, `otc` vacío | `gateSource` | Retiene indicaciones y posología; el resto se publica | Retención | Ninguna |
| C3 | `receta=si` + `otc=si` | `computeFor`, COH-C02 | **No bloquea ni retiene**; publica frase de receta **y** textos; COH-C02 no avisa; Content 100 | «Revisión humana» | **Sí** (F3-01 ampliado) |
| C4 | Medicamento sin `receta` | `buildMg`, `merchantFeed` | Magento: 0 filas; Contenido «crítico» (93); **MC: 1 fila** | Bloqueo | MC no bloquea (F5-07) |
| C5 | `contraindicaciones` con `otc` vacío, `receta=no` | `gateSource` | Se publica (fuente `sin_texto`) | Retención | Parcial (F3-02) |
| C6 | Suplemento con claims | `lint`, REG-R | Lint: cura/previene; REG-R-003 detecta; 1 fila (0 con `excLenguaje`); meta sin confirmar → `sinMeta`; con `empaque` vacío retiene modo/advertencias/público | Aviso | Ninguna |
| C7 | Cosmético «Trata la dermatitis y cura el acné» | `lint` | Lint: cura, trata, enfermedad de la piel; retiene beneficio y piel; fila exportada | Aviso | Ninguna |
| C8 | Dispositivo | `lint` | Fila exportada; `check` 2 (registro) | Aviso | Ninguna |
| C9 | Higiene «Controla la dermatitis y la psoriasis» (`empaque=si`) | `lint` | Lint vacío; se publica sin aviso | REG-C aplica a cos y hig | **Sí**: en higiene no hay control de enfermedad de la piel |
| C10 | Cosmético con claims, `empaque=si` | `lint`, CLM-001 | Lint: cura / el mejor; CLM-001 error; Content «crítico» 89; fila exportada (0 con `excLenguaje`) | Aviso | Ninguna |
| C11 | Cosmético incompleto | `buildMg` | Bloqueado; 0 filas | Bloqueo | Ninguna |
| C12 | Banderas de IA | `magentoBatch` | `sugerido` → 0 filas; `imagen` → 0; **`extraido` → 1 fila**; `confirmado` → 1 | «IA solo sugiere» | **Sí** (F5-05) |

### 15.2 Escenarios nuevos

| ID | Entrada | Resultado real | Esperado | Riesgo / hallazgo |
|---|---|---|---|---|
| N-1 | Cos, estructura de meta confirmada, `advertencias` retenida | `meta_description` y `short_description` del CSV llevan «Trata la dermatitis y cura el acné para piel seca» | Texto retenido no sale | Crítico, F5-01 |
| N-2 | Higiene, igual | «Controla la dermatitis para niños» | Idem | F5-01 |
| N-3 | Bebida, igual | «Cura la deshidratación para bebés» | Idem | F5-01 |
| N-3b | Dispositivo/accesorio | La meta incluye `uso` sin gate («Diagnostica hipertensión», «Alivia la artritis») | Idem | F5-01 |
| N-4 | `receta` = «Sí», «SI», «true», «Requiere», «No», «sí» | No bloquea; sin frase de receta; 1 fila CSV; perfil `med-sin-clasificar`; Calidad `invalid-option` crítico; MR `READY_WITH_WARNINGS` | Bloqueo | Crítico, F5-02 |
| N-5 | `extractRaw`: «NO requiere receta» → `si`; «requiere receta… venta libre» → `no`; «sin receta/venta libre/otc» tienen prioridad | Fija `receta` sin bandera | Revisión humana | Alto, F5-03 |
| N-6 | Matriz de banderas IA | Igual que C12 | — | F5-05 |
| N-7 | OTC con «Cura la gripa y previene el cansancio. El mejor analgésico.» en indicaciones y «Garantiza seguridad» en contraindicaciones | `lint` []; CLM-001 error (cura, previene, garantiza, el mejor); Content «crítico»; el HTML lo incluye; **fila exportada incluso con `excLenguaje`** | Bloqueo o retención | Medio, F5-12 |
| N-8 | Plantilla de meta confirmada con texto fijo «Cura las arrugas y elimina manchas» | Se exporta; `warns` [] | Aviso | Medio, F5-11 (F3-08 probado) |
| N-9 | Dos Amoxicilina con receta | `upsell_skus` cruzados | Sin relaciones | Alto, F5-06 |
| N-10 | «NO USAR EN EMBARAZO. CONSULTE A SU MEDICO. DOSIS MAXIMA 500MG/DIA» y «Fiebre >38C. Tomar 10ML» | «No usar en embarazo. Consulte a su medico. Dosis maxima 500 mg/dia»; `>` se escapa a `&gt;`; «10 ml» (mL en MC) | Copia literal | Medio, F5-10 |
| N-11 | Feed de MC con medicamento sin receta y con claims | Exporta; sin filtro | Bloqueo | Alto, F5-07 |
| N-12 | Calidad/MR con `receta` = «Sí» | Calidad crítico, MR con avisos; fila exportada | Bloqueo | F5-02 |
| N-13 | Umbrales de `nivelPorFps` (5→'', 6/14 Baja, 15/29 Media, 30/49/50 Alta, 51 Muy alta); REG-D-004 en «diagnóstico»/«Diagnostica» | Coincide con la tabla del expediente; D-004 puede dar falsos positivos | — | Bajo, F5-17 |
| N-14 | Actualización masiva que rellena un protegido vacío | **No ejecutado** (requiere el flujo de UI y datos persistentes); análisis estático de `mergeUpdate` | — | F5-04 |

**Reproducción.** Procedimiento: cargar `js/*.js` en Node con el entorno mínimo de las pruebas (`tests/` muestra cómo), construir `v` con los campos del escenario y llamar a `computeFor(c, v)`, `magentoBatch` y `merchantFeed`. Anexo A lista los scripts utilizados.

---

## 16. Matriz maestra de consistencia

### 16.1 Matriz

| Elemento | Resultado | Referencia |
|---|---|---|
| 37 controles (P×8, C×4, M×7 y otros) | **Coincidente** (19 con diferencias ya documentadas en el expediente) | §6.4 |
| 7 controles | **Coincidencia parcial** | §6.4 |
| REG-F-cos, REG-F-hig, REG-F-beb | **Contradicción** (el texto retenido sale por meta) | D5-01 |
| REG-R-001…004 | Documentado, implementado como aviso de peso 0 | §6.4 |
| REG-B-001 | Coincidencia parcial (solo vacío; MC sin bloqueo) | D5-03 |
| REG-I-001 | Coincidencia parcial (`extraido` no bloquea) | D5-02 |
| 13 reglas/flujos R-xx | **Implementado sin documentación** | §7 (clase N) |
| 15 reglas/flujos R-xx | Documentados parcialmente | §7 (clase P) |
| Criterios de FESA sobre claims, leyendas, fuentes, umbrales | **Pendiente de decisión de FESA** | §20 |
| Comportamiento real en UI/DOM, conector con datos reales, IA real | **No verificable** en esta fase | §3 |

### 16.2 Discrepancias expediente / código (14)

| ID | Discrepancia | Sección del expediente | Gravedad |
|---|---|---|---|
| D5-01 | REG-F «dónde se aplica» omite la meta description y short_description | Ficha de REG-F | Alta |
| D5-02 | REG-I y encabezado de `regulatory.js`: «la IA solo sugiere»; lo `extraido` se exporta | REG-I, §IA | Alta |
| D5-03 | REG-B-001 descrito como bloqueo sin precisar «solo vacío», MC sin bloqueo, valores no normalizados | REG-B-001 | Alta |
| D5-04 | Rutas de llenado de `receta` documentadas sin los defectos de `extractRaw`, conector y respaldo | Flujos de entrada | Alta |
| D5-05 | `campoAfectado` en MATRIZ_REGULATORIA_COMPLETA excede el alcance real de `lint` (ya D-1 en el expediente) | Matriz complementaria | Media |
| D5-06 | Severidad «advertencia» se evalúa como error en Calidad/SEO/Contenido sin impedir exportar | §6.5 | Media |
| D5-07 | `upsell_skus` para medicamentos con receta, no documentado | — | Alta |
| D5-08 | Merchant Center y JSON-LD sin filtro de lenguaje; MC sin bloqueo de receta | Exportación | Alta |
| D5-09 | Estado «Aprobado» del producto no es compuerta ni criterio regulatorio; no está documentado así | F3-05 | Media |
| D5-10 | Normalización de textos sanitarios no documentada | — | Media |
| D5-11 | Confirmaciones anónimas y de lote (casilla global, `mergeUpdate`) parcialmente documentadas (F3-18) | F3-18 | Alta |
| D5-12 | `guessTipo` propone `otc` por nombre | — | Media |
| D5-13 | Alcance distinto entre lint, CLM-001 y REG-R en campos `sentence` | — | Media |
| D5-14 | Encabezado de `regulatory.js`: «v48.17» y «IA nunca decide principio/concentración» frente a VERSION '2' y a `IMG_FIELDS` | — | Baja |

---

## 17. Revisión de F3-01 a F3-21

No se conservó ningún estado declarado de forma automática; cada uno se contrastó con código o pruebas.

| ID | Estado verificado | Evidencia / nota |
|---|---|---|
| F3-01 | **Sigue presente**, ampliado | C3, N-4, N-5; F5-02, F5-03, F5-06 |
| F3-02 | **Sigue presente** | C5, N-7 |
| F3-03 | Corrección documental **verificada**; ampliada por F5-02 y F5-03 | `logic.js` receta |
| F3-04 | **Verificado** | `buildMg` (`logic.js:1344`) |
| F3-05 | **Sigue presente** | §11 |
| F3-06 | **Confirmado en código** | MC sin filtro (N-11) |
| F3-07 | Cerrado documentalmente; **verificado** | — |
| F3-08 | **Probado**: confirmado parcialmente | N-1…N-3, N-8 |
| F3-09 | **Sigue presente** | Mensajes de `lint.check` citan NOM-051/131 sin verificar |
| F3-10 | Código = tabla NOM-141 original; **vigencia del apéndice pendiente** | No verificable aquí |
| F3-11 | **Confirmado** | — |
| F3-12 | Corregido **solo en el documento** | Campos 18–20 de la familia |
| F3-13 | **Confirmado** a nivel de patrón | `ctrl.json` |
| F3-14 | **Parcialmente mitigado** | Nota de alcance en el HTML; rótulos «aprobado» persisten |
| F3-15 | **Confirmado**, bajo | `clasif.js` exige fuente, nombre y fecha de verificación |
| F3-16 | **Confirmado**, más upsell | N-9 |
| F3-17 | **Requiere validación jurídica** | No verificable |
| F3-18 | **Confirmado** | Eventos sin actor; confirmaciones anónimas |
| F3-19, F3-20 | Cerrados solo documentalmente | — |
| F3-21 | **Confirmado** | `gateSource` retiene advertencias; dis/sup |

---

## 18. Hallazgos nuevos

**Total: 17** (2 críticos, 6 altos, 6 medios, 3 bajos). Los 14 campos de cada hallazgo se resumen en bloques; «Decisión de FESA» indica la que debe tomar el área, no una aprobación.

### Críticos

**F5-01 — Texto de REG-F retenido sale en meta_description y short_description.**
1) Severidad: **Crítico**. 2) Descripción: `computeFor` pasa `vt.v` sin filtrar a `buildMeta`, mientras `buildMC` y `buildMg` usan `gateSource`. 3) Evidencia: N-1, N-2, N-3, N-3b. 4) Archivo/función: `logic.js:1357-1363` `computeFor` → `buildMeta`. 5) Reproducción: cos con `empaque` vacío, `advertencias` con claim y estructura de meta confirmada. 6) Campo: `advertencias`, `beneficio`, `uso`. 7) Categorías: cos, hig, beb, dis, acc (y cualquiera con plantilla editable). 8) Impacto en ficha: la meta contradice la retención. 9) Impacto en exportación: el CSV lleva el texto. 10) Relación normativa: claims y publicidad (a determinar por Legal). 11) Recomendación: aplicar el mismo gate a la meta; decisión técnica posterior. 12) FESA: confirmar si la meta debe tratarse como texto publicado. 13) Cierre: prueba que demuestre que la meta no contiene texto retenido. 14) Estado: abierto.

**F5-02 — `receta` sin normalizar evade REG-B-001.**
1) **Crítico**. 2) El bloqueo solo detecta vacío; «Sí», «true» pasan. 3) N-4, N-12. 4) `logic.js` `buildMg` (`c.id==='med' && !v.receta`), conector `app.js:1825-1850`, respaldo `app.js:3351-3365`. 5) Importar un medicamento con receta «Sí». 6) `receta`. 7) med. 8) Sin frase de receta; `med-sin-clasificar`. 9) Fila exportada. 10) Información de venta con receta (LGS; criterio de Legal). 11) Validar valor cerrado `si`/`no` antes de exportar. 12) FESA: política de valores y conversión. 13) Prueba con 6 variantes que bloquee. 14) Abierto.

### Altos

**F5-03 — `extractRaw` fija `receta` con errores de negación y contradicción.** 1) Alto. 2) «NO requiere receta» → `si`; contradictorio → `no`. 3) N-5. 4) `logic.js:2285-2287`. 5) Pegar texto crudo en carga masiva. 6) `receta`. 7) med. 8-9) Fila con receta equivocada. 10) Idem F5-02. 11) Marcar como extraído y exigir confirmación. 12) Si se admite inferir `receta` por texto. 13) Prueba negativa. 14) Abierto.

**F5-04 — Confirmaciones `otc` y `empaque` anónimas y masivas.** 1) Alto. 2) Banderas no ligadas al texto; una casilla las pone para todo el lote; `mergeUpdate` rellena vacíos manteniendo la confirmación previa. 3) Análisis estático (`app.js:1322`, `bulk.js:127`); N-14 no ejecutado. 4-5) Carga masiva con casilla. 6) `otc`, `empaque`. 7) med y categorías REG-F. 8-9) Se publican textos sin revisión individual. 10) Trazabilidad. 11) Registrar actor y vincular a la versión del texto. 12) Quién confirma. 13) Auditoría con actor. 14) Abierto; por verificar en ejecución.

**F5-05 — `extraido` por IA se exporta sin confirmación.** 1) Alto. 2) Contradice «IA solo sugiere». 3) C12, N-6. 4) `app.js:1932`, `magentoBatch`. 5) Extraer texto con IA. 6) `principio`, `laboratorio`, etc. 7) Todas. 8-9) Se exporta dato de IA no revisado. 10) Veracidad de información. 11) Tratar `extraido` como `sugerido`. 12) Política de IA. 13) Prueba. 14) Abierto.

**F5-06 — `upsell_skus` entre medicamentos con receta.** 1) Alto. 2) N-9. 3) `logic.js:1971` `relations`. 4) Dos Rx de la misma sustancia. 5) `upsell_skus`. 6) med. 7) Recomendación comercial de producto con receta; criterio de Legal. 8) Excluir `receta='si'`. 9) FESA: política de relaciones. 10) Abierto.

**F5-07 — Merchant Center y JSON-LD sin los mismos controles que Magento.** 1) Alto. 2) MC no bloquea sin receta ni filtra lenguaje; JSON-LD sin filtro de lenguaje. 3) C4, N-11. 4) `logic.js:2068`, `structured.js`. 5-6) Exportar el feed. 7) Todas. 8) Mismos gates en todas las salidas. 9) FESA: alcance de los controles por canal. 10) Abierto.

**F5-08 — Estado «Aprobado» y rótulos «Prompt aprobado».** 1) Alto. 2) Parecen aval institucional sin firma; «Aprobado» no gobierna exportación. 3) §11. 4) `app.js:1011, 3599`, `rules.js:26-28`. 5) Aprobar un producto. 6) Estado. 7) Todas. 8-9) Mensaje engañoso. 10) Publicidad/veracidad. 11) Renombrar. 12) Terminología. 13) Rótulos sin «aprobado». 14) Abierto.

### Medios

**F5-09 — `guessTipo` propone `otc` por nombre** (`categorias.js:33`). Propone tipo OTC para «antibiot…», «analges…». Solo `rx` avisa. Recomendación: no inferir OTC. FESA: criterio de clasificación. Estado: abierto.

**F5-10 — Normalización de textos sanitarios no literal** (N-10; `sentenceCase`, `normUnits`). Cambia mayúsculas y unidades; escapa `>`. FESA: ¿copia literal? Abierto.

**F5-11 — Texto fijo de plantillas de meta no se analiza** (N-8). Reproducción: plantilla confirmada con «Cura las arrugas…». FESA: responsable de plantillas. Abierto.

**F5-12 — Claims en campos `sentence` no los ve `lint`; CLM-001 informa pero no bloquea** (N-7). Con `excLenguaje` igual se exporta. Abierto.

**F5-13 — `leyenda`, `registro` y `publico` se publican sin gate** (§8). Abierto; categoría de decisión de FESA.

**F5-14 — Pruebas de «protección» son estáticas** (`tests/gobierno-regulatorio.test.js:101`). 760/760 pasan sin demostrar el comportamiento. Abierto.

### Bajos

**F5-15 — Encabezado de `regulatory.js` desactualizado** (D5-14). **F5-16 — Término duplicado REG-M-003 / REG-X-003 («terapéutico»)**; los cruces son artefacto de nombre. **F5-17 — REG-D-004 con falsos positivos** («diagnóstico»/«Diagnostica»).

Para los medios y bajos, los campos de impacto, relación normativa y condición de cierre siguen el mismo criterio: impacto en ficha o exportación según §8 y §13; relación normativa pendiente de Legal; cierre con prueba que reproduzca el escenario citado y muestre el comportamiento acordado por FESA.

---

## 19. Riesgos críticos y altos

| Riesgo | Hallazgo | Por qué importa |
|---|---|---|
| Texto retenido publicado por la meta | F5-01 | La retención «revisión humana» no impide que el texto salga |
| Medicamento con receta exportado como venta sin clasificar | F5-02, F5-03 | Información de receta incorrecta o ausente |
| Confirmaciones masivas anónimas | F5-04 | Sin responsable ni evidencia |
| IA exportada sin confirmación | F5-05 | Datos sin revisión humana |
| Relaciones comerciales con medicamentos con receta | F5-06 | Posible promoción |
| Salidas desiguales por canal | F5-07 | Controles que no aplican a MC y JSON-LD |
| Apariencia de aprobación | F5-08, F3-05, F3-14 | Aval institucional inexistente |
| F3-17 y F3-18 (previos) | — | Validación jurídica y trazabilidad |

---

## 20. Decisiones que requiere FESA

1. ¿La meta description y la short_description son texto publicado sujeto a REG-F? (F5-01)
2. Valores admitidos y conversión de `receta`; política ante valores no válidos. (F5-02)
3. ¿Se permite inferir `receta` desde texto crudo? ¿Con qué confirmación? (F5-03)
4. Quién puede confirmar `otc` y `empaque`, con qué evidencia y si el lote puede confirmarse. (F5-04)
5. ¿Los datos `extraido` por IA bloquean la salida? (F5-05)
6. ¿Se permiten relaciones comerciales entre medicamentos con receta? (F5-06)
7. Alcance de controles por canal: Magento, MC, JSON-LD. (F5-07)
8. Terminología de estados («aprobado» frente a «revisado»). (F5-08)
9. ¿Copia literal de campos sanitarios? (F5-10)
10. Criterio de clasificación OTC y bloqueo de `receta`+`otc` simultáneos. (F3-01)
11. Todos los criterios normativos pendientes del expediente (claims, fuentes, leyendas): **ninguno está aprobado**.

---

## 21. Condiciones previas a cambios técnicos

1. Decisión escrita de FESA para cada punto del §20 que se vaya a implementar.
2. Pruebas de regresión que reproduzcan C3, C4, N-1…N-5, N-9 y N-11 antes de modificar código.
3. Cambios separados, uno por hallazgo, con revisión de Legal para los textos visibles.
4. Respaldo del catálogo y verificación de que el CSV de 104 columnas no cambia salvo lo acordado.
5. Pruebas existentes (760) en verde y pruebas nuevas que fallen antes del cambio.
6. Ninguna regla puede presentarse como aprobada sin firma.
7. Esta auditoría no autoriza correcciones: son una fase posterior.

---

## 22. Conclusión de preparación institucional

**El conjunto todavía no está listo para la mesa institucional.** El expediente describe bien la estructura y la mayoría de los comportamientos, pero tiene 14 discrepancias con el código (D5-01 a D5-14) y 17 hallazgos nuevos, 2 de ellos críticos. Es **apto como material de revisión técnica preliminar** una vez que se corrijan, como mínimo, D5-01, D5-02 y D5-03 en el expediente. Esto no equivale a una validación legal ni a una aprobación de criterios de FESA.

**Cobertura.** No se leyó `app.js` completo ni se ejecutó la interfaz con datos reales; las rutas no ejecutadas se marcaron como tales (§3). La afirmación «sin otros hallazgos» no es válida más allá de lo inspeccionado.

---

## Anexo A. Scripts y pruebas

Scripts sintéticos (en el área temporal de la sesión, no en el repositorio): `run1.js`, `run2.js` (escenarios C1–C12), `run3.js` (normalización, meta, receta), `run4.js` (Calidad/MR, `extractRaw`), `ctrl.js` (47 controles en 7 categorías). Prueba automática: `npm test` → 760 aprobadas, 0 fallidas (~191 s); el árbol de trabajo quedó limpio.

## Anexo B. Pruebas no ejecutadas

Interfaz y DOM; conector con Google Sheets o REST reales; llamadas reales a IA; flujo de actualización masiva (N-14) y `inferFromLote`; lectura completa de `app.js` y `knowledge.js`; vigencia de las normas citadas (requiere fuentes oficiales y Legal).

---

## Fe de erratas (Fase 8, Borrador 5.1)

El cuerpo de este informe **no se modificó**. Estas correcciones se descubrieron en la Fase 6 y en la revisión independiente; la versión vigente de cada punto está en `docs/MESA_VALIDACION_LEGAL_REGULATORIA_FESA.md` (§6.20.1).

| # | Dónde dice | Corrección |
|---|---|---|
| 1 | «Este es el único archivo nuevo» (cabecera) | Fue cierto al redactarse. Después se publicó en `75388a0` junto con el Borrador 5 y el control de cambios; luego se agregaron otros archivos (commit `586538e`). |
| 2 | Cuenta de escenarios | Son **25 ejecutados**. N-14 no se ejecutó, N-3b es una variante y N-6 repite C12. |
| 3 | N-3b como fuga de texto retenido | No lo es: en dispositivos y accesorios el conjunto retenido es `[]`. |
| 4 | F5-04 | Un archivo no puede fijar `otc` ni `empaque`. Sí puede el diálogo de «Cambios masivos» (`app.js:3785`) con una sola casilla. El CSV masivo normaliza `receta` con `parseReceta` y descarta valores desconocidos; solo el conector (`app.js:1825-1850`) y la restauración de respaldo (`app.js:3351-3365`) copian el valor tal cual. |
| 5 | F5-14 | La prueba `gobierno-regulatorio.test.js:101` es mixta (estática y de comportamiento), no solo estática. |
| 6 | C9 | Es la diferencia ya documentada D-3, no un hallazgo nuevo. |
| 7 | F3-08 «confirmado parcialmente» | El Borrador 5 lo registra como «confirmado técnicamente», pendiente de decisión de FESA. Son dos lecturas del mismo resultado (N-1 a N-3 y N-8). Prevalece el Borrador 5; el informe no distinguía entre lo comprobado y lo decidido. |
| 8 | «Sin JSON-LD» en cualquier parte | Desde `586538e` el código genera JSON-LD. Ver `docs/JSONLD_AUDITORIA_E_INTEGRACION.md`, sección «Actualización posterior». |
