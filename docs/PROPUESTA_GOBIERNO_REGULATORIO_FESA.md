# Propuesta de gobierno regulatorio de SmartCatalog para FESA

Base: SmartCatalog Manager v48.19, rama `ccr-3e0ba4eb-sw1hxs`, commit `89c608c`. **Versión 2 del documento** (refinamiento). Documento de análisis y recomendación. **No cambia código ni comportamiento, y nada de lo que propone está aprobado.** Todas las recomendaciones son provisionales hasta que FESA las decida.

Las 10 decisiones son las de la sección 7 de `GOBIERNO_REGULATORIO_AUDITORIA.md`, sin cambios. El detalle de los 47 controles está en `MATRIZ_REGULATORIA_COMPLETA.md`.

---

## Control de cambios

| Versión | Fecha | Cambio | Estado |
|---|---|---|---|
| 1 | 2026-12-16 | Primera propuesta: 10 decisiones, modelo de gobierno, trazabilidad, orden de implementación. | Superada por la versión 2; su contenido se conserva. |
| 2 | 2026-12-16 | Refinamiento documental (sin código). Ver detalle abajo. | Borrador para revisión de FESA. **No aprobado.** |

**Verificación previa a la edición.** El archivo estaba sin seguimiento de Git (nunca se guardó en un commit). Se comparó con la versión que se mostró al usuario y era idéntica (31 834 bytes), así que no había cambios externos que conservar. La copia de la versión 1 quedó fuera del repositorio. Las 10 decisiones siguen correspondiendo a la sección 7 de `GOBIERNO_REGULATORIO_AUDITORIA.md` y a los 47 controles de `MATRIZ_REGULATORIA_COMPLETA.md` (8 + 4 + 7 + 5 + 4 + 5 + 1 + 1 + 7 + 1 + 4 = 47).

**Qué cambió en la versión 2:**

| Sección | Cambio |
|---|---|
| 3 (decisiones 1, 3, 6, 10) | Se corrigieron referencias a excepciones, identidad y aprobación; se añadió el tipo de bloqueo a cada alternativa. |
| 6 | El modelo se separa en cuatro ejes (procedencia, confirmación de fuente, revisión y aprobación regulatoria, autorización por canal). Los estados de la versión 1 se conservan como referencia. |
| 6 bis (nueva) | Tipos de bloqueo y excepciones. |
| 7 | Tres niveles de identidad y aprobación; trazabilidad mínima corregida. |
| 7 bis (nueva) | Aprobación por familias y versionado de la matriz. |
| 9 | Las 12 decisiones se conservan; se añade un apartado de decisiones derivadas del refinamiento. |
| 10 | Se conservan los riesgos; se añaden cuatro. |
| 11 | Orden de implementación reorganizado en cinco carriles. |
| 12 (nueva) | Condiciones obligatorias antes de iniciar desarrollo. |

**Qué no cambió:** las 10 decisiones, sus alternativas y recomendaciones provisionales, la matriz de responsables, los 47 controles, las 12 aprobaciones formales y los riesgos de la versión 1.

---

## 1. Resumen ejecutivo

SmartCatalog ya detecta frases problemáticas, retiene textos que nadie ha confirmado y bloquea la exportación de medicamentos sin dato de receta. Lo que **no** tiene es el respaldo de FESA: ninguno de los 47 controles está aprobado, ningún fundamento normativo está acreditado y el sistema no sabe quién confirma qué.

La propuesta, en cinco ideas:

1. **Separar dos cosas que hoy se confunden:** confirmar que un texto viene del empaque o del fabricante (trabajo de Catálogo) no es lo mismo que aprobar ese contenido como legal y sanitariamente publicable (Legal y Responsable Sanitario).
2. **Mantener lo que protege hoy** (retener lo no confirmado, bloquear sin receta) como postura conservadora **provisional**, y no agregar bloqueos nuevos hasta que alguien los respalde.
3. **Aprobar por criterio, no producto por producto:** Legal y el Responsable Sanitario aprueban o corrigen la matriz de 47 controles por familias y versión (sección 7 bis); Catálogo confirma fuentes por producto. Una aprobación no se extiende sola a controles nuevos o modificados.
4. **Dejar rastro mínimo** de cada confirmación (quién, cuándo, qué, sobre qué documento) sin crear usuarios ni servidor. Aclaración de la versión 2: un nombre escrito en un campo es una **identidad declarada**, útil para dejar rastro interno, pero no prueba quién es la persona ni que tenga facultad de aprobar (sección 7).
5. **Implementar después de decidir**, en un orden que primero cierre las decisiones de FESA y la documentación, y deje los cambios técnicos y la interfaz para después (sección 11). Ninguna modificación de comportamiento debe adelantarse a las decisiones que la autorizan (sección 12).
6. **Distinguir tipos de bloqueo:** un bloqueo por información incompleta no es lo mismo que una restricción regulatoria confirmada ni que una retención por incertidumbre. Solo el primero podría admitir excepción, y solo con facultad definida por FESA (sección 6 bis).

Lo que necesito de FESA para cerrar esto está en la sección 9.

---

## 2. Situación actual de SmartCatalog

| Qué hace hoy | Controles | Efecto |
|---|---|---|
| Avisa de frases prohibidas o que requieren respaldo | 38 | Advertencia. No impide exportar. En preguntas frecuentes descarta la respuesta con el término. |
| Retiene textos hasta que una persona confirma la fuente | 7 (REG-F) | El texto queda guardado y no se publica. El resto del producto sí se exporta. |
| Bloquea medicamentos sin dato de receta | 1 (REG-B-001) | No se genera la descripción ni se exporta la fila. |
| Informa datos identificativos | 1 (REG-I-001) | Sin restricción. |
| Avisa de cuatro tipos de afirmación para revisión | 4 (REG-R, dentro de los 38) | Aviso sin peso. |

Limitaciones que importan para gobierno:

- Los 47 controles están «Sin aprobar». Los fundamentos están «pendientes de validación»; solo se cita la NOM-141-SSA1/SCFI-2012 porque el código la menciona, con numerales sin verificar.
- Las confirmaciones (OTC, «copiado del empaque») son un campo Sí / No / Sin declarar. **Sin declarar equivale a No.** No guardan quién, cuándo ni con qué documento.
- El registro de cambios masivos guarda campo, valor, conteo y SKU; no guarda a la persona. No hay usuarios.
- La herramienta **no comprueba** nada contra un registro sanitario ni contra el empaque: depende de lo que la persona declara.

Distinciones que guían todo el análisis (obligatorias):

- Confirmación de fuente ≠ aprobación regulatoria.
- Aprobación de contenido ≠ autorización de publicación.
- Advertencia ≠ bloqueo.
- Detección automática ≠ interpretación regulatoria: SmartCatalog detecta palabras y condiciones; no determina si algo es legal.
- Sin evidencia ≠ permitido: que no exista una regla no significa que el contenido esté autorizado.

---

## 3. Análisis de las 10 decisiones

Convención de responsables: **Propone / Revisa / Aprueba / Ejecuta**. Donde no hay evidencia de quién tiene la facultad en FESA, dice «Por definir en FESA».

### Decisión 1. Aprobar, corregir o retirar cada uno de los 47 controles y asignar responsable

**A. Situación actual.** La matriz existe y se aplica, pero nadie la aprobó. Los 47 controles son criterios de la herramienta, tomados de las listas de `logic.js`, no de una política de FESA.

**B. Qué debe decidir FESA.** Si esos criterios son los de FESA, cuáles se corrigen o se eliminan, y quién queda como dueño de cada grupo. Resuelve que hoy la herramienta aplica reglas sin respaldo.

**C. Alternativas.**

| Opción | Cómo funciona | Consecuencia |
|---|---|---|
| 1. Aprobar los 47 uno por uno | Revisión individual por Legal y Responsable Sanitario | Máxima certeza; lenta y costosa. |
| 2. Aprobar por familias (recomendada) | 11 familias, una por prefijo de la matriz (REG-P, C, M, A, X, D, E, B, F, I, R) | Una revisión corta por familia; los términos concretos se revisan como lista. La aprobación queda ligada a la versión de la matriz y a los controles exactos (sección 7 bis). |
| 3. Aprobar solo los que bloquean o retienen | Los 8 de mayor efecto (REG-B-001 y REG-F) primero | Rápido; deja 39 controles (38 avisos y el de datos identificativos) sin respaldo, aunque con menor impacto. |
| 4. Mantener sin aprobar | Sigue como está | Cero costo; la herramienta sigue sin respaldo y no se puede decir que cumple. |

**D. Recomendación.** Opción 2, empezando por lo de la opción 3. Operativamente es una revisión de pocas sesiones; regulatoriamente cubre todo con criterio por familia; tecnológicamente no requiere cambios: cada control ya tiene su estado y su campo de aprobación.

**E. Responsables.** Propone: Ecommerce (con esta matriz). Revisa: Catálogo / Comercial (que los términos sean los que usan en la práctica). Aprueba: Legal para claims y publicidad; Responsable Sanitario para lo sanitario (medicamentos, dispositivos, suplementos). Calidad: Por definir en FESA, si participa. Ejecuta: Tecnología (registrar la aprobación).

**F. Impacto en SmartCatalog.** Registrar la aprobación de cada control (estado, nombre, fecha, documento) y mostrarla en la matriz. Un control rechazado se desactiva o se corrige. Con aprobación no cambia el comportamiento; con corrección sí.

**G. Información pendiente.** Quién en FESA tiene la facultad de aprobar; si existe una política interna de publicidad de salud; con qué periodicidad se revisa.

### Decisión 2. Fundamento normativo de cada control y numerales de la NOM-141-SSA1/SCFI-2012

**A. Situación actual.** Solo REG-C y REG-M (11 controles) citan esa norma, porque el código la nombra. Los numerales no están verificados. Los otros 36 no tienen fundamento.

**B. Qué debe decidir FESA.** Con qué norma, política o criterio se respalda cada control, y si la NOM citada es la correcta y vigente para esas frases.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Legal documenta el fundamento de cada control | Mejor defensa; requiere tiempo de Legal. |
| 2. Solo para los controles que retienen o bloquean (recomendada, en primer lugar) | Cubre lo de mayor efecto; el resto se completa gradualmente. |
| 3. Declarar los controles como «criterio interno de FESA» sin norma | Rápido y honesto si no hay norma aplicable; cada uno queda como política, no como obligación legal. |

**D. Recomendación.** Opción 2, y permitir la opción 3 para los controles que sean criterio de marca. Evita presentar como obligación legal lo que es política interna y evita que la herramienta cite normas sin verificar.

**E. Responsables.** Propone: Legal. Revisa: Responsable Sanitario. Aprueba: Legal (publicidad y marca) y Responsable Sanitario (sanitario). Ejecuta: Tecnología (campo de fundamento).

**F. Impacto.** Completar el campo «fundamento» de cada control con el texto que FESA entregue y marcar su estado. No cambia el comportamiento.

**G. Información pendiente.** Normas aplicables a publicidad de medicamentos, suplementos, cosméticos y dispositivos; si FESA se rige por un manual interno; qué canales cubre (tienda propia, marketplaces).

> No se cita aquí ninguna norma ni numeral: hacerlo sin verificar sería inventarlo.

### Decisión 3. Si algún control debe pasar de advertencia a bloqueo, y con qué base

**A. Situación actual.** Solo REG-B-001 bloquea. Los 38 avisos no impiden exportar: un texto con «cura» sale al CSV con aviso.

**B. Qué debe decidir FESA.** Qué restricciones son obligatorias al punto de impedir la publicación. Resuelve el riesgo de que algo prohibido salga a la tienda porque nadie atendió el aviso.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Mantener todo como advertencia | La persona decide; riesgo de publicar lo prohibido por descuido. |
| 2. Bloquear los claims prohibidos (REG-P, 8 controles) | Protege más; riesgo de falsos positivos («previene» en «prevenir caídas» de un accesorio) que frenen cargas. |
| 3. Bloqueo solo con aprobación, y excepciones solo donde corresponda (recomendada) | Un control bloquea solo si Legal y el Responsable Sanitario lo aprueban como obligatorio. Una excepción solo se admite en bloqueos operativos y con facultad definida; un bloqueo regulatorio confirmado no se elude con una excepción ordinaria (sección 6 bis). |
| 4. Retirar automáticamente la frase | Descartada: modificar texto sin revisión humana. |

**D. Recomendación.** Opción 3, y solo para controles con aprobación y fundamento. Hasta entonces, advertencia. Un bloqueo sin respaldo genera cargas frenadas sin razón demostrable y no defiende a FESA; un aviso sin bloqueo deja un riesgo. Distinguir el tipo de bloqueo equilibra ambos: no se frena sin razón, y lo obligatorio no se puede saltar.

**E. Responsables.** Propone: Ecommerce. Revisa: Catálogo (impacto operativo). Aprueba: Legal y Responsable Sanitario. Ejecuta: Tecnología.

**F. Impacto.** Crear una configuración por control («avisa», «retiene» o «bloquea») y, solo para el tipo que FESA defina, un mecanismo de excepción registrada. Probablemente incorporar un bloqueo y su trazabilidad; modificar la interfaz para mostrarlo.

**G. Información pendiente.** Cuáles frases son prohibidas siempre y cuáles dependen del contexto; **a qué tipo de bloqueo pertenece cada control (pendiente de FESA: no hay fundamento para clasificarlos aquí)**; tolerancia a falsos positivos; quién puede autorizar una excepción y con qué evidencia.

### Decisión 4. Retener indicaciones y posología de medicamentos no OTC (REG-F-001), y si debe haber otra vía distinta de «OTC = Sí»

**A. Situación actual.** Sin «OTC = Sí» confirmado por una persona, las indicaciones y la posología no salen en ficha, Merchant Center, preguntas frecuentes ni CSV. El texto queda guardado. «Sin declarar» cuenta como «No». La herramienta no verifica contra el registro sanitario.

**B. Qué debe decidir FESA.** Si publicar o no esos textos en medicamentos de receta y en los sin clasificar, y qué respaldo vale para publicarlos.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Mantener: solo OTC confirmado | Postura conservadora; las fichas de receta quedan sin esos textos. |
| 2. Permitir también medicamentos de receta, con aprobación de contenido por el Responsable Sanitario (recomendada para evaluar) | Más contenido útil; requiere el procedimiento y la evidencia de aprobación. |
| 3. Publicar para cualquier medicamento con texto del inserto confirmado | Más simple; riesgo regulatorio alto, no recomendable sin Legal. |
| 4. Distinguir tipos de texto (indicaciones sí, posología no) | Matiz posible; requiere criterio sanitario. |

**D. Recomendación.** Mantener la opción 1 mientras tanto y que el Responsable Sanitario evalúe la 2 o la 4. No confundir: «OTC = Sí» es la **confirmación de una clasificación**, y la aprobación del texto de un medicamento es otra decisión. Hoy son el mismo campo; separarlas sería lo correcto si FESA decide la opción 2.

**E. Responsables.** Propone: Responsable Sanitario. Revisa: Legal y Calidad (si participa). Aprueba: Responsable Sanitario. Ejecuta: Catálogo (confirmación) y Tecnología.

**F. Impacto.** Mantener el comportamiento (opción 1), o crear un segundo estado de aprobación de contenido con registro (opciones 2 y 4). La clasificación OTC pasaría a poder respaldarse con documento.

**G. Información pendiente.** Fuente que FESA considera válida para el OTC (registro sanitario, ficha del fabricante); si publica indicaciones de receta en otros canales; quién clasifica un producto dudoso.

### Decisión 5. Si exigir confirmación del empaque (REG-F-<cat>) aplica igual a las 6 categorías

**A. Situación actual.** Las seis categorías no medicamento exigen la casilla «copiado del empaque» para publicar: cosméticos (modo de uso, precauciones, beneficio principal, tipo de piel), higiene (+ «dirigido a»), suplementos (modo de consumo, advertencias, «dirigido a»), bebidas (modo, beneficios, «dirigido a»), dispositivos (instrucciones, advertencias) y accesorios (modo de uso, cuidado, advertencias, beneficios). Es el mismo criterio para todas aunque su riesgo difiere.

**B. Qué debe decidir FESA.** Si el mismo nivel de exigencia sirve para todas. Resuelve fricción operativa en categorías de bajo riesgo y posible laxitud en las de alto.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Igual para las seis | Simple y consistente; mucho trabajo de confirmación en accesorios e higiene. |
| 2. Distinto por riesgo (recomendada) | Estricta en suplementos y dispositivos; más ligera en accesorios; menos fricción. |
| 3. Retirar la exigencia en las de bajo riesgo | Menos trabajo; los textos de uso de esas categorías salen sin confirmación. |

**D. Recomendación.** Opción 2, con la clasificación de riesgo que fije el Responsable Sanitario. Hoy la herramienta marca suplementos como riesgo «alto» y las demás «medio», por criterio propio, sin validar. Esa clasificación debe confirmarla FESA, no la herramienta.

**E. Responsables.** Propone: Catálogo / Comercial (impacto) y Ecommerce. Revisa: Responsable Sanitario. Aprueba: Responsable Sanitario y Legal. Ejecuta: Tecnología.

**F. Impacto.** Configuración por categoría (exige o no); cambio de regla si se retira en alguna. Revisión humana ya existe.

**G. Información pendiente.** Clasificación de riesgo por categoría; si las bebidas incluyen nutrición especializada (la herramienta no lo distingue).

### Decisión 6. Si la receta obligatoria (REG-B-001) debe seguir bloqueando

**A. Situación actual.** Un medicamento sin receta capturada no genera descripción y su fila no se exporta. La IA nunca decide la receta.

**B. Qué debe decidir FESA.** Si la falta de ese dato debe impedir la salida del producto o bastar con un aviso.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Mantener el bloqueo (recomendada) | Evita publicar sin saber si requiere receta; frena fichas incompletas. |
| 2. Convertirlo en advertencia | Menos fricción; riesgo alto de publicar sin clasificar. |
| 3. Bloqueo con vía de salida definida por FESA | Solo si FESA decide que existe una vía distinta de capturar el dato (por ejemplo, clasificación por una persona facultada). No es una excepción para publicar sin clasificar. |

**D. Recomendación.** Opción 1, **como medida precautoria provisional**. Mantener el comportamiento actual no significa que el bloqueo tenga fundamento normativo acreditado: no lo tiene. La razón es práctica: el dato se captura a bajo costo y publicar un medicamento sin saber si requiere receta es un riesgo alto. Para convertirlo en política definitiva se necesita, como condición previa, la validación de **Legal y del Responsable Sanitario**, incluyendo a qué tipo de bloqueo pertenece (operativo por información incompleta o regulatorio confirmado), clasificación que queda pendiente de FESA.

**E. Responsables.** Propone: Responsable Sanitario. Revisa: Legal. Aprueba: Responsable Sanitario. Ejecuta: Catálogo (captura) y Tecnología.

**F. Impacto.** Mantener el comportamiento. Si FESA define una vía de salida (opción 3), crearla con trazabilidad y facultad definida.

**G. Información pendiente.** Fuente de la clasificación (registro sanitario, listados oficiales); quién puede capturar la receta.

### Decisión 7. Higiene descarta preguntas con términos de cosméticos sin avisar

**A. Situación actual.** En higiene (`hig`), las listas de cosméticos descartan la pregunta frecuente que las contenga, pero **no avisan** en la ficha. En cosméticos sí avisa y descarta. La diferencia es un resultado de cómo se escribió el código, no una decisión.

**B. Qué debe decidir FESA.** Si higiene debe avisar igual que cosméticos. Resuelve que un término problemático en el texto de higiene pase sin que nadie lo vea.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Avisar como en cosméticos (recomendada) | Consistente; algunos avisos nuevos en higiene. |
| 2. Mantener sin avisar | Sin trabajo extra; invisible para el equipo. |
| 3. Quitar las listas de cosméticos de higiene | Requiere aclarar si higiene está bajo el mismo régimen. |

**D. Recomendación.** Opción 1. Lo silencioso es el peor caso para la trazabilidad. Si Legal decide que higiene no comparte el régimen de cosméticos, pasar a la opción 3.

**E. Responsables.** Propone: Ecommerce. Revisa: Legal. Aprueba: Legal. Ejecuta: Tecnología.

**F. Impacto.** Modificar una regla (agregar el aviso). Cambio pequeño; hay que repetir pruebas.

**G. Información pendiente.** Si los productos de higiene de FESA caen en el mismo régimen que los cosméticos.

### Decisión 8. Si las palabras «vacías» y el «lenguaje comercial en medicamentos» son regulatorios o de estilo

**A. Situación actual.** Trece palabras como «ideal», «perfecto», «excelente» generan un aviso de calidad (regla CON-011). Para medicamentos, palabras como «compra», «oferta» o «descuento» generan el aviso «lenguaje comercial: confirma con Regulatorio». Ninguna está en la matriz de 47.

**B. Qué debe decidir FESA.** Si son política de redacción (estilo) o restricciones regulatorias. Define si entran en la matriz.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Estilo, fuera de la matriz | Dueño: Ecommerce o marca; sin Legal. Menos carga regulatoria. |
| 2. Palabras vacías: estilo; lenguaje comercial en medicamentos: regulatorio (recomendada) | Reconoce que la promoción de medicamentos suele tener reglas propias; a confirmar por Legal. |
| 3. Ambos regulatorios | Más estricto y más pesado. |

**D. Recomendación.** Opción 2, sujeta a la opinión de Legal sobre publicidad de medicamentos. No afirmo qué dice la norma: solo que la promoción de medicamentos es un caso que conviene revisar con Legal y no tratar como estilo por omisión.

**E. Responsables.** Propone: Ecommerce. Revisa: Legal. Aprueba: Legal (lo comercial en medicamentos) y Ecommerce (estilo). Ejecuta: Tecnología.

**F. Impacto.** Incorporar al inventario regulatorio el aviso comercial en medicamentos con su fundamento; mantener las palabras vacías como calidad. Sin cambio de comportamiento.

**G. Información pendiente.** Criterio de Legal sobre ofertas y precios de medicamentos en el sitio.

### Decisión 9. Si las 4 propuestas REG-R deben existir y con qué texto

**A. Situación actual.** Cuatro avisos «propuesta» creados por la herramienta, sin respaldo: comparaciones con otros productos, recomendación personalizada, efecto sobre la salud en suplementos y bebidas, y afirmaciones con cifra o estudio. Solo avisan (peso 0).

**B. Qué debe decidir FESA.** Si esos temas merecen revisión humana, si los patrones son razonables y quién revisa el hallazgo.

**C. Alternativas.**

| Opción | Consecuencia |
|---|---|
| 1. Retirar las cuatro | Menos ruido; se pierde un filtro de alto riesgo. |
| 2. Mantenerlas como avisos y que Legal valide cada tema (recomendada) | Conserva el filtro; se vuelven criterios de FESA. |
| 3. Convertirlas en revisión humana con decisión registrada | Evidencia fuerte; más carga de trabajo. |

**D. Recomendación.** Opción 2 ahora, y la 3 solo para los temas que Legal considere críticos (por ejemplo, afirmaciones con cifra o estudio, que requieren documento de respaldo).

**E. Responsables.** Propone: Ecommerce. Revisa: Legal. Aprueba: Legal. Ejecuta: Tecnología.

**F. Impacto.** Mantener (opción 2), o agregar una revisión humana con registro (opción 3).

**G. Información pendiente.** Qué evidencia exige FESA para una afirmación con estudio o comparación.

### Decisión 10. Si hace falta registrar quién confirma

**A. Situación actual.** La confirmación queda como un campo Sí / No. El registro de cambios masivos guarda campo, valor, conteo y SKU, no la persona. No hay usuarios. El deshacer solo recuerda la última acción de la sesión.

**B. Qué debe decidir FESA.** Si necesita saber quién confirmó cada texto, cuándo y con qué documento, y qué nivel de prueba exige.

**C. Alternativas.**

| Opción | Cómo funciona | Consecuencia |
|---|---|---|
| 1. Sin registro | Como hoy | Sin defensa ante una revisión. |
| 2. Registro de identidad declarada (recomendada como mínimo) | Al confirmar, la persona escribe su nombre y opcionalmente el documento; se guarda con fecha | Sin usuarios ni servidor; es un dato autodeclarado, **no prueba identidad ni facultad** (sección 7). Sirve como rastro interno, no como evidencia de aprobación. |
| 3. Identidad autenticada | Inicio de sesión de la copia de la nube | Demuestra quién entró; no demuestra por sí sola que tenga facultad de aprobar. Requiere decidir el modelo de acceso. |
| 4. Aprobación formal verificable | Servidor, roles y firma o evidencia externa | Defendible ante auditoría; costoso y fuera de la arquitectura actual. |

**D. Recomendación.** Opción 2 como mínimo para la confirmación de fuente, entendiendo que es identidad declarada. Si FESA necesita **probar** quién confirmó o aprobó, pasar a la 3 o la 4 según el nivel de prueba que exija. No se justifica hoy un servidor propio sin esa exigencia. Una aprobación regulatoria de contenido no debe apoyarse solo en un nombre escrito: su evidencia es un documento o registro verificable (sección 7).

**E. Responsables.** Propone: Ecommerce. Revisa: Legal y Calidad (si participa). Aprueba: Por definir en FESA. Ejecuta: Tecnología.

**F. Impacto.** Agregar trazabilidad (ver sección 7) y modificar la interfaz de confirmación para pedir el nombre.

**G. Información pendiente.** Nivel de prueba exigible; si hay un sistema de identidad corporativo; cuánto tiempo se conserva el registro.

---

## 4. Tabla ejecutiva

| ID | Decisión | Recomendación | Responsable por definir | Impacto técnico | Validación necesaria |
|---|---|---|---|---|---|
| 1 | Aprobar, corregir o retirar los 47 controles | Aprobar por familias, empezando por los que retienen o bloquean | Aprueba: Legal y Responsable Sanitario (por definir en FESA quién firma) | Bajo: registrar aprobación | Legal + Responsable Sanitario |
| 2 | Fundamento normativo y numerales de la NOM-141 | Fundamentar primero los que retienen o bloquean; el resto como criterio interno si no hay norma | Legal | Bajo: llenar el campo | Legal |
| 3 | ¿Algún aviso pasa a bloqueo? | Solo con aprobación y fundamento; excepciones solo en bloqueos operativos y con facultad definida | Legal + Responsable Sanitario | Medio: configuración y excepción | Legal + Responsable Sanitario |
| 4 | Indicaciones y posología de medicamentos no OTC | Mantener la retención; evaluar aprobación de contenido para medicamentos de receta | Responsable Sanitario | Medio si se separa la aprobación de contenido | Responsable Sanitario + Legal |
| 5 | Confirmación de empaque en las 6 categorías | Exigencia graduada por riesgo | Responsable Sanitario + Catálogo | Bajo a medio: configuración por categoría | Responsable Sanitario |
| 6 | Receta obligatoria bloquea | Mantener el bloqueo como medida precautoria provisional, sin fundamento acreditado | Responsable Sanitario | Ninguno (mantener) | Responsable Sanitario |
| 7 | Higiene sin aviso | Avisar como cosméticos | Legal | Bajo: una regla | Legal |
| 8 | Palabras vacías y lenguaje comercial | Palabras vacías = estilo; comercial en medicamentos = regulatorio, a confirmar | Legal + Ecommerce | Bajo: inventario | Legal |
| 9 | Las 4 propuestas REG-R | Mantener como aviso y validar | Legal | Ninguno a bajo | Legal |
| 10 | Registrar quién confirma | Identidad declarada como mínimo; autenticada o verificable si FESA exige prueba | Por definir en FESA | Medio: trazabilidad e interfaz | Ecommerce + Legal (nivel de prueba) |

---

## 5. Matriz de responsables propuestos

Es una propuesta de roles según el tipo de decisión. **No hay evidencia organizacional de quién ocupa cada rol ni de sus facultades:** FESA debe confirmarlo.

| Tipo de decisión | Propone | Revisa | Aprueba | Ejecuta |
|---|---|---|---|---|
| Política de claims y publicidad (1, 2, 3, 7, 8, 9) | Ecommerce | Catálogo / Comercial | Legal | Tecnología |
| Clasificación y contenido sanitario (4, 5, 6) | Responsable Sanitario | Legal, Calidad (si participa) | Responsable Sanitario | Catálogo (captura), Tecnología |
| Confirmación de fuente de cada producto | Catálogo / Comercial | Por definir en FESA | Por definir en FESA | Catálogo |
| Trazabilidad y nivel de prueba (10) | Ecommerce | Legal, Calidad | Por definir en FESA | Tecnología |
| Excepciones a un bloqueo | Catálogo | Responsable Sanitario o Legal según el caso | Por definir en FESA | Tecnología |

---

## 6. Modelo de gobierno regulatorio

Flujo propuesto, de lo que hace la herramienta a lo que decide una persona:

| Etapa | Qué ocurre | Quién |
|---|---|---|
| 1. Detección | SmartCatalog encuentra una frase o condición. | Automática |
| 2. Clasificación | El hallazgo se asocia a un control (informativo, advertencia, revisión humana o bloqueo). | Automática, según la matriz aprobada |
| 3. Revisión de la fuente | Una persona verifica el texto contra el empaque, ficha del fabricante o registro sanitario. | Catálogo |
| 4. Revisión regulatoria | Solo cuando el control o el producto lo exige. | Legal / Responsable Sanitario |
| 5. Decisión | Confirmar, rechazar o autorizar una excepción. | Persona autorizada |
| 6. Registro | Queda quién, cuándo, qué, sobre qué documento y por qué. | Tecnología (mecanismo), persona (dato) |
| 7. Aplicación | SmartCatalog publica, retiene o bloquea según el estado. | Automática |
| 8. Revisión posterior | Si cambia el texto o la regla, la decisión pierde vigencia. | Automática (marca) y persona (revisión) |

### Estados: cuáles hacen falta

| Estado propuesto | ¿Necesario? | Razón |
|---|---|---|
| Sin revisar | Sí | Es el de partida (hoy «Sin declarar»). |
| Fuente identificada | No | Se puede resumir en «fuente confirmada» con el documento indicado. |
| Fuente confirmada | Sí | Es lo que hoy hace la casilla de empaque / OTC. |
| Pendiente de revisión regulatoria | **Sí, solo para lo que la exige** | Evita confundir confirmación con aprobación. |
| Aprobado | Sí | Aprobación de contenido, con nombre y fecha. |
| Rechazado | Sí | Hoy existe como «No» y debe seguir. |
| Requiere actualización | Sí, **derivado** | No se captura a mano: aparece cuando el texto cambió después de aprobarse o cuando cambió la regla. |

Se recomienda **seis estados** (sin «fuente identificada»), y que los tres pasos finales (pendiente de revisión, aprobado, requiere actualización) solo existan donde FESA lo exija: medicamentos de receta, afirmaciones con estudio y, si FESA lo decide, suplementos. En lo demás basta «fuente confirmada».

> **Nota de la versión 2.** La lista anterior mezcla en un solo estado cosas distintas (de dónde viene un texto, si alguien lo confirmó, si se aprobó y si se puede publicar). Se conserva como referencia, pero **no debe implementarse como un único estado**. El modelo propuesto está en 6.1.

### 6.1 Cuatro ejes separados

Cada producto y cada texto tendría un valor independiente en cuatro ejes. Cambiar uno no cambia los otros.

| Eje | Pregunta que responde | Valores propuestos | Quién lo establece | Qué demuestra | Qué **no** demuestra |
|---|---|---|---|---|---|
| 1. Procedencia del contenido | ¿De dónde salió este texto? | Capturado a mano · cargado desde archivo · leído de empaque por IA (sugerido) · importado de un conector · sin origen conocido | Se registra al entrar (ya existe en parte: `provenanceFor`) | El origen técnico del dato | Que sea correcto, ni que alguien lo haya revisado |
| 2. Confirmación de fuente | ¿Una persona comprobó que coincide con su fuente (empaque, fabricante, registro)? | Sin revisar · fuente confirmada · rechazada · requiere actualización (derivado) | Catálogo (por definir en FESA quién) | Que alguien contrastó el texto con un documento | Que el texto sea legal o sanitariamente publicable |
| 3. Revisión y aprobación regulatoria | ¿Legal o el Responsable Sanitario revisaron este contenido o criterio? | No requerida · pendiente de revisión · aprobado · rechazado · vencido | Legal / Responsable Sanitario, con facultad por definir en FESA | Una decisión regulatoria, con su evidencia, sobre una versión concreta | Que pueda publicarse en cualquier canal |
| 4. Autorización de uso o publicación por canal | ¿Puede usarse en este canal (tienda, marketplace, Merchant Center, material impreso)? | No autorizado · autorizado para el canal X · retirado | Por definir en FESA (puede ser Ecommerce con la aprobación del eje 3 como condición) | Que existe permiso para ese canal | Que el contenido siga vigente si cambió |

Reglas de relación (propuestas, no implementadas):
- El eje 1 no concede nada: una sugerencia de IA no pasa a «confirmada» ni «aprobada» sola.
- El eje 2 es condición para publicar lo que hoy retiene la herramienta (REG-F), pero **no equivale** al eje 3.
- El eje 3 solo se exige donde FESA lo defina (por ejemplo, medicamentos de receta o afirmaciones con estudio). Donde no se exija, el eje 3 queda «no requerida», no «aprobada».
- El eje 4 puede ser más restrictivo que el 3 (algo aprobado puede no estar autorizado para un canal).
- Un cambio en el texto o en el control reinicia los ejes 2 y 3 («requiere actualización») sin borrar el historial.

**Viabilidad técnica.** Hoy existen el eje 1 (procedencia por campo) y una forma simple del eje 2 (los campos OTC y «copiado del empaque», más rechazo). Los ejes 3 y 4 no existen. Pueden añadirse sin romper la arquitectura (como registros adicionales por producto y por control, guardados en el mismo almacenamiento que ya usa la herramienta), pero **el modelo de datos definitivo no se define aquí.** Introducir los cuatro ejes completos para todos los productos sería complejo; por eso se recomienda activar el eje 3 y el 4 solo donde FESA los exija.

---

## 6 bis. Tipos de bloqueo y excepciones

La versión 1 hablaba de «bloqueo con excepción» de forma genérica. Eso es incorrecto: no todos los bloqueos son iguales ni admiten salida. Se distinguen tres tipos:

| Tipo | Qué es | ¿Admite excepción? | Quién podría autorizarla | Evidencia necesaria |
|---|---|---|---|---|
| A. Bloqueo operativo por información incompleta | Falta un dato que la herramienta necesita para generar el contenido. Se resuelve capturando el dato. | Normalmente no hace falta excepción: se corrige el dato. Una salida alternativa solo si FESA la define. | Por definir en FESA | El dato capturado, o la razón documentada de por qué no puede capturarse |
| B. Bloqueo por restricción regulatoria confirmada | Una restricción obligatoria, con fundamento acreditado y validado por Legal o el Responsable Sanitario. | **No admite excepción ordinaria.** Solo podría salir con una decisión regulatoria formal, de nivel y procedimiento que FESA debe definir. | Por definir en FESA (facultad regulatoria, no operativa) | Aprobación regulatoria verificable (eje 3), no un nombre escrito |
| C. Retención por incertidumbre o revisión pendiente | El texto se guarda pero no se publica porque nadie ha confirmado o aprobado algo. No dice que sea ilegal; dice que falta respaldo. | Se levanta cumpliendo la condición (confirmar la fuente, completar la revisión), no con una excepción. | La persona facultada para confirmar o aprobar, según el eje | La confirmación o aprobación correspondiente |

Reglas propuestas:
1. Una excepción **no es una vía general para saltar bloqueos**. Solo existe para el tipo que FESA defina, con motivo, persona facultada y evidencia.
2. Ninguna excepción se concede con una identidad solo declarada (sección 7).
3. Un bloqueo del tipo B no puede eludirse con una excepción ordinaria bajo ninguna alternativa de este documento.
4. Toda excepción caduca o se revisa; no se vuelve permanente.

**Clasificación de los controles actuales: pendiente de FESA.** No existe fundamento en el repositorio para asignar cada control a un tipo. Lo que se puede decir hoy, sin pretender que sea decisión:

| Control | Comportamiento actual | Tipo posible | Estado de la clasificación |
|---|---|---|---|
| REG-B-001 (receta) | Bloquea descripción y fila | A (falta un dato) y quizá B (si Legal acredita que es obligatorio) | **Pendiente de FESA.** Hoy es medida precautoria provisional. |
| REG-F-001 y REG-F-<cat> | Retienen el texto | C (retención por falta de confirmación) | **Pendiente de FESA.** |
| REG-P, C, M, A, X, D, E | Avisan, no bloquean | No son bloqueos hoy | Si FESA decide bloquear alguno, debe clasificarlo (A, B o C) con fundamento. |
| REG-I-001, REG-R | Informativo o aviso | No son bloqueos | No aplica. |

---

## 7. Propuesta de estados y trazabilidad

### 7.1 Tres niveles de identidad y aprobación

No son lo mismo y no deben presentarse como equivalentes.

| Nivel | Qué es | Cómo se obtendría | Qué demuestra | Qué **no** demuestra |
|---|---|---|---|---|
| 1. Identidad declarada | La persona escribe su nombre al confirmar. | Un campo de texto. Sin usuarios ni servidor. | Que alguien indicó ese nombre en ese momento (rastro interno). | Quién es realmente la persona, que sea quien dice, ni que tenga facultad para confirmar o aprobar. Cualquiera puede escribir cualquier nombre. |
| 2. Identidad autenticada | La persona entra con una cuenta y la herramienta sabe con qué cuenta actuó. | Inicio de sesión (la copia de la nube ya usa correo y contraseña; extenderlo exigiría decisiones de acceso). | Que esa cuenta realizó la acción. | Que la cuenta tenga facultad de aprobar, ni que la persona sea la titular real si se comparten credenciales. |
| 3. Aprobación formal verificable | Una decisión regulatoria respaldada por evidencia externa y verificable de quien tiene la facultad. | Documento, oficio, ticket o firma que FESA reconozca, referenciado en el registro. | Que quien tiene la facultad decidió sobre una versión concreta, con prueba que puede revisarse. | Que el contenido siga siendo correcto si cambió después. Depende de que la evidencia exista y se conserve. |

**Aplicación recomendada (provisional):**
- Confirmación de fuente (eje 2): nivel 1 como mínimo.
- Aprobación regulatoria (eje 3), excepciones y bloqueos tipo B: nivel 3. Un nombre escrito no es evidencia de facultad de aprobación.
- El nivel 2 solo se justifica si FESA necesita saber con qué cuenta se hizo cada acción. No es indispensable para empezar y no sustituye al nivel 3.

### 7.2 Trazabilidad mínima

**Nivel mínimo recomendado** (suficiente para responder «¿quién confirmó esto, cuándo y con qué?»):

| Dato | Mínimo | Nota |
|---|---|---|
| Responsable | Nombre que la persona escribe al confirmar (identidad declarada) | No prueba identidad ni facultad. En aprobaciones, se acompaña de evidencia de nivel 3. |
| Fecha y hora | Sí | Automática. |
| Tipo de decisión | Confirmar fuente, aprobar contenido, rechazar, excepción | |
| Campo o contenido afectado | Sí | Ya se guarda en el cambio masivo. |
| SKU | Sí | Ya se guarda. |
| Fuente documental | Nombre y versión o fecha del documento (referencia, no el archivo) | Opcional en la confirmación de empaque; obligatorio en la aprobación de contenido. |
| Motivo | Texto breve | Obligatorio en rechazos y excepciones. |
| Estado anterior y nuevo | Sí | Ya existe para deshacer. |
| Evidencia de aprobación | Referencia (correo, número de oficio, ticket) | Solo en lo que exija aprobación. |

**Sin usuarios ni servidor para empezar.** Con un registro guardado en el navegador y en la copia de la nube que ya existe, la identidad declarada y la fecha bastan para dejar rastro **interno** de confirmaciones de fuente. No bastan como evidencia ante una autoridad o auditoría. Cuentas y servidor (opciones 3 y 4 de la decisión 10) serían indispensables si FESA necesita **probar** quién fue o quién aprobó. Hasta que lo exija, el costo no se justifica, pero tampoco debe presentarse el registro declarado como prueba.

Limitaciones que se deben aceptar explícitamente: el nombre puede ser falso; el registro del navegador puede borrarse; el deshacer es de una sola acción. Si alguna es inaceptable para FESA, eso es lo que justifica pasar al siguiente nivel.

---

## 7 bis. Aprobación por familias y versionado de la matriz

Aprobar por familias (decisión 1) solo es defendible si cada aprobación dice **exactamente qué aprobó**. Una aprobación debería registrar, como mínimo:

| Dato | Qué debe decir |
|---|---|
| Versión de la matriz | Número de versión de `regulatory.js` (hoy 2) y fecha de revisión. |
| Controles incluidos | Lista exacta de identificadores aprobados (por ejemplo, REG-F-001, REG-F-cos…). |
| Controles excluidos | Identificadores que se revisaron y no se aprobaron, con motivo. |
| Controles modificados | Identificadores cuya redacción, patrón o efecto cambió respecto de la versión anterior, y qué cambió. |
| Controles pendientes | Identificadores sin decisión. |
| Responsable y facultad | Quién aprueba y de dónde proviene su facultad. **Por definir en FESA.** |
| Fecha | De la aprobación. |
| Evidencia documental | Referencia al documento o registro (nivel 3 de la sección 7). |
| Vigencia y condición de revisión | Hasta cuándo vale y qué obliga a revisarla (cambio de norma, de la matriz o de los textos). |

Reglas propuestas:
1. **Una aprobación no se extiende sola** a controles nuevos ni modificados. Si cambia un patrón, un término o un efecto, ese control vuelve a «pendiente».
2. Agregar un control a una familia ya aprobada no lo aprueba: queda pendiente y la familia queda «aprobada parcialmente».
3. Una versión nueva de la matriz no hereda aprobaciones; cada control conserva la versión con la que fue aprobado.
4. La aprobación de un criterio (la matriz) es distinta de la aprobación del contenido de un producto (eje 3).

**Ejemplo ilustrativo, no una aprobación** (los datos entre corchetes los define FESA):

| Campo | Valor |
|---|---|
| Matriz | versión [pendiente] |
| Familia | [por ejemplo, REG-F] |
| Incluidos | [lista] |
| Excluidos / modificados / pendientes | [lista] |
| Aprobador y facultad | [por definir en FESA] |
| Fecha | [pendiente] |
| Evidencia | [pendiente] |
| Vigencia / revisión | [pendiente] |

Hoy ningún control tiene una aprobación de este tipo. Los 47 están «Sin aprobar».

---

## 8. Impacto tecnológico estimado

Estimaciones **cualitativas**, sin horas ni fechas: dependen de lo que FESA decida.

| Cambio futuro | Decisiones | Tamaño |
|---|---|---|
| Registrar aprobación y fundamento por control | 1, 2 | Pequeño |
| Agregar aviso en higiene | 7 | Pequeño |
| Incorporar aviso de lenguaje comercial en medicamentos al inventario | 8 | Pequeño |
| Configuración por control (avisa o bloquea) y excepción registrada | 3, 6 | Mediano |
| Exigencia de empaque graduada por categoría | 5 | Pequeño a mediano |
| Separar «OTC confirmado» de «contenido aprobado» | 4 | Mediano |
| Registro de quién (identidad declarada), cuándo, documento y motivo | 10 | Mediano |
| Tipos de bloqueo (A, B, C) y excepción restringida | 3, 6 | Mediano |
| Ejes de confirmación, aprobación y autorización por canal | 4, modelo | Mediano a grande; solo donde FESA lo exija |
| Versionado de aprobaciones por familia | 1 | Mediano |
| Estado «requiere actualización» derivado | 10, modelo | Mediano |
| Interfaz de gobierno (pestaña Regulatorio) | todas | Mediano; al final |
| Cuentas e identidad verificada | 10, solo si se exige | Grande; fuera de la arquitectura actual |

Cada cambio exigiría pruebas de regresión (hoy 760) y no debe tocar el CSV de 104 columnas ni JSON-LD.

---

## 9. Decisiones que requieren aprobación formal de FESA

1. Quién aprueba qué: confirmar los roles de la sección 5 con nombre y cargo.
2. Aprobar o corregir los controles, por familias (decisión 1).
3. Fundamento o declaración de criterio interno (decisión 2).
4. Qué controles deben bloquear y cómo se autoriza una excepción (decisión 3).
5. Política de medicamentos de receta e indicaciones (decisión 4).
6. Exigencia por categoría (decisión 5).
7. Receta obligatoria (decisión 6).
8. Higiene (decisión 7).
9. Estilo frente a regulatorio (decisión 8).
10. Propuestas REG-R (decisión 9).
11. Nivel de trazabilidad exigido (decisión 10).
12. Si «aprobación de contenido» se separa de «confirmación de fuente» y para qué productos.

Esta propuesta no es una aprobación: ninguna de estas recomendaciones está adoptada.

**Decisiones adicionales derivadas del refinamiento** (se suman a las 12; no las reemplazan):

| ID | Decisión de FESA |
|---|---|
| A1 | A qué tipo (A, B o C, sección 6 bis) pertenece cada control que retiene o bloquea. |
| A2 | Qué tipo de bloqueo admite excepción, quién tiene la facultad de concederla y qué evidencia exige. |
| A3 | Qué nivel de identidad y evidencia (declarada, autenticada, verificable) se exige para cada tipo de decisión. |
| A4 | Si se activan los ejes 3 y 4 (aprobación regulatoria y autorización por canal) y para qué productos y canales. |
| A5 | Cómo se versiona y se vence una aprobación por familia. |

---

## 10. Riesgos de implementar sin resolver estas decisiones

| Riesgo | Consecuencia |
|---|---|
| Construir la pestaña Regulatorio antes de definir quién aprueba | Una interfaz que aparenta gobierno sin que alguien gobierne. |
| Agregar bloqueos sin fundamento | Cargas frenadas sin razón demostrable; sin defensa. |
| Tratar la confirmación de fuente como aprobación | Contenido publicado como «validado» sin que Legal ni el Responsable Sanitario lo hayan visto. |
| Registrar un nombre autodeclarado como si fuera firma | Falsa seguridad ante una revisión. |
| Retirar la retención de indicaciones para ganar contenido | Publicación de textos de medicamentos sin respaldo. |
| Citar normas o numerales sin verificarlos | Referencias incorrectas con apariencia de autoridad. |
| No decidir nada | La matriz seguirá sin aprobarse; la herramienta no podrá afirmar que cumple. |
| Mantener lo silencioso (higiene) | Términos problemáticos que nadie ve. |
| Permitir excepciones genéricas a cualquier bloqueo | Restricciones obligatorias que se eluden con un nombre y un motivo. |
| Tratar un nombre escrito como identidad o facultad | Aprobaciones que no resistirían una revisión. |
| Extender una aprobación a controles nuevos o modificados | Reglas en uso que nadie revisó, aunque parezcan aprobadas. |
| Mezclar confirmación de fuente, aprobación y autorización en un solo estado | Contenido que parece listo para publicar sin haber sido revisado por quien corresponde. |

---

## 11. Recomendación de orden de implementación

Principio: **ninguna modificación de comportamiento se hace antes de contar con la decisión y la aprobación que la autorizan.** El orden separa cinco carriles; cada uno depende del anterior.

### Carril 1. Decisiones de FESA (sin trabajo técnico)
1. Confirmar roles y facultades (sección 9, punto 1; A2 y A3).
2. Decidir 6 (receta) y 4 (medicamentos): son las de mayor riesgo y las que ya tienen comportamiento.
3. Decidir 1 y 2 para los controles que retienen o bloquean, y clasificar su tipo (A1).
4. Decidir 3, 5, 7, 8, 9 y 10 según su prioridad.

### Carril 2. Documentación y gobierno (sin tocar código)
5. Registrar las decisiones tomadas, con versión de la matriz, fecha y evidencia (sección 7 bis).
6. Actualizar los documentos de la matriz y de auditoría con lo aprobado, sin modificar reglas.
7. Definir el procedimiento de revisión y vencimiento.

### Carril 3. Cambios técnicos (solo con las condiciones de la sección 12)
8. Registrar aprobación y fundamento por control (1, 2).
9. Aviso de higiene (7) y alta del aviso comercial en medicamentos (8), solo si FESA lo decidió.
10. Registro de quién (identidad declarada), cuándo, documento y motivo (10).
11. Estado «requiere actualización» derivado.
12. Solo si FESA lo decide: tipos de bloqueo y excepción restringida (3), exigencia graduada por categoría (5), separación de confirmación y aprobación (4), ejes 3 y 4.
13. Al final: interfaz de gobierno (pestaña Regulatorio), cuando existan estados y registro que mostrar.

### Carril 4. Validaciones y pruebas
14. Pruebas de regresión completas tras cada cambio (hoy 760 sintéticas), manteniendo el CSV de 104 columnas y JSON-LD sin cambios.
15. Pruebas específicas del cambio. **Siguen siendo pruebas sintéticas; no sustituyen la validación de Legal ni del Responsable Sanitario.**
16. Revisión de las fichas existentes para comprobar que no se pierde texto.

### Carril 5. Despliegue (autorización independiente)
17. Fusión a `main` y publicación requieren una autorización expresa distinta de la aprobación de las decisiones y del desarrollo.

No se recomienda iniciar el carril 3 antes de cerrar los pasos 1 a 3 del carril 1 y de cumplir las condiciones de la sección 12.

---

## Anexo: qué NO hace esta propuesta (previo a la sección 12)

No cambia código, reglas, confirmaciones, CSV, JSON-LD, Magento, pruebas ni fichas. No asigna responsables definitivos, no declara aprobada ninguna regla y no cita ninguna norma ni numeral. Todo lo que dice «recomendación» es provisional.

---

## 12. Condiciones obligatorias antes de iniciar desarrollo

Ningún cambio técnico debe iniciarse sin que FESA haya tomado y documentado las decisiones indicadas. «Decisión» significa una determinación formal de FESA, no una recomendación de este documento.

| Tipo de cambio técnico | Decisiones de FESA indispensables | Evidencia mínima | Prohibido hacer antes |
|---|---|---|---|
| Registrar aprobación y fundamento por control | Roles y facultad de aprobación (punto 1 de la sección 9); decisión 1 y 2 sobre los controles incluidos | Aprobación con versión de la matriz, controles incluidos y evidencia (sección 7 bis) | Mostrar un control como «aprobado» sin esa aprobación |
| Cambiar una regla existente (por ejemplo, avisar en higiene) | La decisión correspondiente (7) y quién la aprueba | Aprobación de Legal | Modificar el comportamiento «por consistencia» |
| Añadir un control al inventario (por ejemplo, lenguaje comercial en medicamentos) | Decisión 8 y su fundamento o declaración de criterio interno | Aprobación de Legal | Añadirlo como aprobado |
| Convertir un aviso en bloqueo | Decisiones 3 y A1; fundamento acreditado; tipo de bloqueo | Aprobación regulatoria verificable de Legal y Responsable Sanitario | Bloquear con base solo en la recomendación de este documento |
| Crear una excepción | A2: tipo que la admite, facultad y evidencia | Procedimiento aprobado por FESA | Una excepción genérica o concedida con identidad solo declarada |
| Cambiar REG-B-001 (receta) | Decisión 6; validación de Legal y Responsable Sanitario | Aprobación regulatoria verificable | Retirar o endurecer el bloqueo sin esa validación. Mientras tanto se mantiene como medida precautoria provisional |
| Cambiar REG-F-001 (medicamentos no OTC) | Decisión 4 y 12 de la sección 9 (separar confirmación de aprobación) | Aprobación del Responsable Sanitario | Publicar indicaciones o posología de medicamentos sin esa decisión |
| Cambiar la exigencia de empaque por categoría | Decisión 5 y clasificación de riesgo de FESA | Aprobación del Responsable Sanitario y Legal | Aflojar la exigencia en una categoría |
| Registro de quién, cuándo, documento y motivo | Decisión 10 y A3 (nivel de identidad exigido) | Definición del nivel y de la conservación del registro | Presentar el nombre escrito como firma o aprobación |
| Cuentas e identidad autenticada | A3: que FESA exija nivel 2 y justifique su necesidad | Definición del modelo de acceso | Crear un sistema de usuarios o un servidor sin esa decisión |
| Ejes 3 y 4 (aprobación y autorización por canal) | A4; roles y facultades; canales definidos | Procedimiento aprobado | Construir estados de aprobación sin saber quién aprueba |
| Versionado de aprobaciones | A5 | Regla de vigencia aprobada | Heredar aprobaciones entre versiones |
| Interfaz de gobierno (pestaña Regulatorio) | Las anteriores que determinan qué se muestra; roles definidos | Diseño aprobado | Construirla antes de que existan estados y registro reales |
| Cualquier despliegue | Autorización expresa independiente | Autorización del responsable del proyecto | Fusionar o publicar con las decisiones sin tomar |

Regla general: si una condición de esta tabla no está cumplida, el cambio no se inicia, aunque sea pequeño y aunque las pruebas lo permitan.

---
