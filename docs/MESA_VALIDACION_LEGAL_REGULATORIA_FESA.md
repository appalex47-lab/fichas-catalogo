# Expediente técnico de validación legal y regulatoria para la construcción de fichas de producto E-commerce de FESA

**Documento de trabajo para la mesa de validación. Borrador 5 — Consolidación documental posterior a auditoría técnica Fase 5 (Fase 6; incluye las fases 2, 3 y 4). Fecha de elaboración: 2026-12-16. Las fuentes normativas conservan su fecha de consulta (2026-12-16).**
Base técnica: SmartCatalog Manager v48.19; matriz regulatoria `js/regulatory.js` versión 2 (revisada 2026-12-16); rama `ccr-3e0ba4eb-sw1hxs`; commit de referencia del Borrador 4: `e72d72e1daf10ab68f580a6c22c62615e9c8df79`.

> **Alcance y límites de este documento.**
> 1. Está elaborado desde la perspectiva de una persona especialista en asuntos regulatorios, **sin serlo de FESA**: no es opinión legal, no sustituye al Responsable Sanitario ni a Legal, y no declara aprobado ningún criterio.
> 2. Todo lo que aparece como «criterio propuesto», «tratamiento propuesto» o «recomendación» es una **propuesta para validar**. Nada de esto es política vigente de FESA ni mandato de COFEPRIS.
> 3. No garantiza el cumplimiento legal de ninguna ficha. Un criterio que la mesa apruebe reduce riesgos conocidos; no los elimina.
> 4. Las referencias normativas marcadas como **verificadas** se leyeron en texto oficial el 2026-12-16 (sección 14, Anexo C, incluido C.4 de la Fase 2). «Verificada» significa que se leyó el texto del numeral en la fuente oficial indicada; **no** significa que la norma aplique a una ficha en línea (eso es [IJ]). Todo lo demás está marcado literalmente como **«Pendiente de validación normativa»**.
> 5. No modifica código, reglas, comportamiento de SmartCatalog, el CSV de 104 columnas, JSON-LD, Magento ni pruebas. Los 47 controles y sus identificadores se citan tal como existen hoy y siguen **«Sin aprobar»**.

## Control documental del Borrador 5

| Dato | Valor |
|---|---|
| Versión | **Borrador 5** (consolida el Borrador 4 y los resultados verificables de la Fase 5) |
| Fecha de elaboración | 2026-12-16 |
| Rama y commit de referencia | `ccr-3e0ba4eb-sw1hxs`. Borrador 4 en `e72d72e1daf10ab68f580a6c22c62615e9c8df79`. **Borrador 5 publicado en el commit `75388a073ad374a8fafb91ff26a2640bf3d3af5b`** (documento, control de cambios e informe de la Fase 5). Después se agregó el commit `586538e` (código de JSON-LD y su documentación; no cambia este expediente, pero sí lo descrito sobre JSON-LD: ver 5.1) |
| Estado del Borrador 5 | **Confirmado y publicado en la rama** en `75388a0`. La actualización 5.1 (Fase 8) se registra abajo y estaba **sin confirmar en Git** al redactarse |
| Informe de la Fase 5 | `docs/AUDITORIA_CONSISTENCIA_EXPEDIENTE_SMARTCATALOG_FASE5.md`: publicado en el remoto en `75388a0`. Lleva una **fe de erratas** (Fase 8) al final; el cuerpo del informe no se modificó |
| Alcance | Documental. No modifica código, reglas, pruebas, CSV de 104 columnas, JSON-LD, Magento ni datos de catálogo |
| Estado de validación | **Ninguna decisión institucional tomada.** 47 de 47 controles «Sin aprobar». No hay aprobación de Legal, Asuntos Regulatorios ni del Responsable Sanitario |
| Qué agrega | §6.20 (integración de la Fase 5), correcciones señaladas «Borrador 5» en REG-B-001, REG-F-*, REG-I-001, §6.9.3 y §6.14, y el Anexo H quater |
| **Actualización 5.1 (Fase 8)** | Correcciones documentales que no dependen de decisiones de FESA: A-05, A-06, A-07, A-08, A-09 (nota de lectura), A-12 y JSON-LD (A-13). **Siguen abiertos** A-01 a A-04, A-10 y A-11, que requieren decisión de FESA o trabajo técnico. Detalle en `docs/CONTROL_CAMBIOS_BORRADOR_5.md`, §7 |
| **A-13 (JSON-LD)** | Desde el commit `586538e` el código **sí genera** JSON-LD (FAQPage y, en med, dis y sup, un bloque de categoría) al final de `description` del CSV, con interruptor de esquema en Ajustes (encendido por defecto). Donde este expediente diga «no hay JSON-LD», léase «hasta el Borrador 5». El criterio OTC y los canales de §6.20.7 **no** contemplan este canal: queda **pendiente de decisión de FESA** |
| Registro de cambios | `docs/CONTROL_CAMBIOS_BORRADOR_5.md` |
| **Advertencia** | **Este documento no constituye aprobación legal ni regulatoria.** Describir un comportamiento del software no lo aprueba |

**Nota de lectura sobre «prohibido/prohibida» (A-09, Borrador 5.1).** En los nombres de control («Claim prohibido: …») y en la clase «prohibida» del software, «prohibido» designa el **tipo de regla que implementó el equipo técnico** (una lista de términos que la herramienta avisa). **No es una prohibición normativa** ni una conclusión legal. Si un término está o no permitido para FESA lo decide Legal y Asuntos Regulatorios, no este documento.

**Estructura y continuidad.** Para no romper las referencias cruzadas existentes, el Borrador 5 **conserva la numeración del Borrador 4** y añade el material nuevo en §6.20 y Anexo H quater; no se creó un documento alterno. El mapa entre la estructura mínima de la Fase 6 y las secciones está en «1 bis».

## Cómo leer este documento (para quien nunca ha usado SmartCatalog)

- **SmartCatalog** es la herramienta con la que Ecommerce y Catálogo capturan datos de un producto y generan su ficha (título, descripción, preguntas frecuentes, datos para Google y para Magento). Exporta un archivo CSV de 104 columnas para Magento.
- **Control**: una regla que SmartCatalog aplica hoy para detectar un riesgo regulatorio (por ejemplo, una frase como «cura»). Hay **47 controles** en **11 familias**. Todos están **sin aprobar**; los puso la herramienta, no FESA.
- **Advertencia**: avisa a quien captura; con la configuración por defecto no impide exportar (**Fase 3:** dos ajustes opcionales sí lo impiden: «excluir filas con lenguaje por revisar» y, por defecto activo, la exclusión de datos de IA sin confirmar; ver F3-06). **Revisión humana / retención**: el texto queda guardado, pero no se publica hasta que una persona confirme algo. **Bloqueo**: impide generar la descripción y exportar la fila. Hoy solo hay **un** bloqueo (REG-B-001, receta).
- **Confirmación de fuente**: una persona declara «este texto viene del empaque» (o «este medicamento es de venta libre / OTC»). SmartCatalog **no comprueba** esa declaración; la registra y actúa en consecuencia.
- **Ficha / PDP**: la página de producto en la tienda en línea.

### Etiquetas de naturaleza normativa (se usan en todo el documento)

| Etiqueta | Significado |
|---|---|
| **[OE]** Obligación normativa expresa | El texto de la ley o reglamento lo dice. Se cita el artículo solo si se verificó. |
| **[CO]** Criterio u orientación oficial | Guía, criterio o lineamiento de una autoridad (por ejemplo COFEPRIS). En la Fase 2 se leyeron la página de COFEPRIS «Autorización Publicitaria» y una alerta sanitaria (C.4); los criterios y oficios que esa página enumera fueron **revocados** por el oficio S00/219/2019 (25-06-2019, leído en la Fase 4); las guías vigentes que la página publica no se leyeron. |
| **[IJ]** Interpretación jurídica | Lectura de cómo una obligación aplica a una ficha en línea. **Requiere validación de Legal.** |
| **[PI]** Política interna de FESA | Decisión de FESA que puede ser más estricta que la norma. |
| **[BP]** Buena práctica editorial o de gobierno de contenido | Útil, pero no es obligación sanitaria. Incluye prácticas SEO/AEO. |

Regla de este expediente: **una práctica SEO o editorial no se presenta como obligación sanitaria, y una recomendación interna no se presenta como mandato de COFEPRIS.**

### Tratamientos posibles en SmartCatalog (vocabulario común)

1. **Permitir.** 2. **Permitir condicionado** (solo con un dato o confirmación previa). 3. **Advertencia** (avisa, no impide). 4. **Solicitar confirmación de fuente.** 5. **Retener para revisión humana** (texto guardado, no publicado). 6. **Bloquear** (no se genera ni exporta). 7. **Solicitar evidencia** (adjuntar o referenciar documento). 8. **Exigir aprobación de una autoridad** (persona con facultad registrada).
Cada criterio de este expediente indica cuál de estos tratamientos se propone y **por qué** (fundamento, riesgo y decisión institucional que lo justifica). No todo tema necesita bloqueo.

---

## 1. Resumen ejecutivo

**Qué se pide a la mesa.** Definir los criterios institucionales con los que se construirán las fichas de producto del ecommerce de FESA y que SmartCatalog aplicará. No se pide revisar ficha por ficha, sino aprobar, modificar o rechazar criterios.

**Situación hoy (verificada en código y documentos).**
- SmartCatalog ejecuta **47 controles** en **11 familias**; **47 de 47 están «Sin aprobar»**, ninguno tiene aprobador y todos tienen fundamento «pendiente de validación» (solo REG-C y REG-M citan la NOM-141-SSA1/SCFI-2012; en la Fase 2 se leyó su texto original en el DOF, pero **sin numerales acreditados en el código** y con la vigencia del Apéndice A **por confirmar**; ver C.4).
- Tipos: 1 informativo, 38 advertencias (incluyen 4 propuestas REG-R), 7 de revisión humana (REG-F), 1 bloqueo (REG-B-001, «medida precautoria provisional pendiente de validación»).
- Existen 12 aprobaciones formales y 5 aprobaciones adicionales (A1–A5) identificadas en la propuesta de gobierno regulatorio y 10 decisiones en la auditoría. Ninguna está tomada.

**Lo que esta investigación normativa permitió verificar** (texto oficial, 2026-12-16): la Ley General de Salud (reformas hasta DOF 15-01-2026) y el Reglamento de la Ley General de Salud en Materia de Publicidad (reforma DOF 08-09-2022) contienen disposiciones **expresas** que se relacionan con varias familias de controles; por ejemplo, el art. 270 de la LGS prohíbe atribuir a cosméticos acciones propias de medicamentos «tales como curar o ser una solución definitiva de enfermedades», y los arts. 43 y 44 del Reglamento limitan la publicidad de medicamentos dirigida al público general. **Hallazgo relevante:** para cosméticos existe base expresa en el art. 270 de la LGS y, **además**, la NOM-141-SSA1/SCFI-2012 que cita el código contiene numerales concretos sobre protectores solares y sobre acciones de medicamento (5.1.8.3, 5.1.9.2, Apéndice A; ver C.4), pero esa NOM regula la **etiqueta**; si aplica a la ficha en línea es [IJ]. La mesa debe decidir qué base se acredita por familia.

**Fase 2 amplió la verificación** (texto oficial, 2026-12-16): Reglamento de Insumos para la Salud (arts. 24, 33–35, 69–70, 82–83, 97, 206–207), RLGSMP arts. 22 Bis, 78–80 y 86–87 (permiso y aviso de publicidad), NOM-141-SSA1/SCFI-2012 (texto original), NOM-072-SSA1-2012 (numerales 5.12, 6.1, 6.2.1.4), el Acuerdo del DOF 07-07-2025 sobre dispositivos de bajo riesgo, la página de COFEPRIS «Autorización Publicitaria» y la alerta sanitaria COFEPRIS del 09-02-2026. Ver C.4.

**Cerrado en la Fase 4 (fuentes oficiales, 2026-12-16):** NOM-141 y NOM-072-SSA1-2012 figuran como **vigentes** en la ficha oficial de la Secretaría de Economía; el PROY-NOM-072-SSA1-2025 es un **proyecto en consulta, no una norma**; los criterios y oficios de publicidad de COFEPRIS de 2014 y 2017 fueron **revocados** (oficio S00/219/2019); la LFPC (arts. 32, 34, 76 Bis) y los arts. 78–80 y 87 del Reglamento de Publicidad se leyeron (ver §6.10). **Sigue pendiente:** texto consolidado del Apéndice A de NOM-141 posterior a 2014, discrepancia de fechas de reforma del Reglamento de Control Sanitario de Productos y Servicios, NOM-051 y NOM-131, información para prescribir, y —sobre todo— si una ficha de producto en línea es «publicidad» en sentido del Reglamento (**[IJ] de Legal**; la alerta de COFEPRIS de 2026 trata los anuncios en plataformas digitales como publicidad de los productos que cita, pero es un acto sobre productos específicos, no un criterio general).

**Las seis decisiones de mayor impacto para la mesa** (detalle en sección 7): (1) qué base normativa se acredita para cada familia; (2) si alguna advertencia debe pasar a bloqueo y con qué base; (3) cómo tratar indicaciones y posología de medicamentos que no son de venta libre; (4) si la confirmación del empaque aplica igual a las seis categorías no medicamento; (5) si la receta obligatoria (REG-B-001) se mantiene como bloqueo; (6) quién puede aprobar, con qué facultad y qué evidencia queda.

**Estado de preparación del expediente (autoevaluación Fase 3, no es aprobación).** «Listo para revisión técnica preliminar» (nivel B). Fase 3 corrigió errores propios, verificó la contradicción OTC/receta en código y añadió el universo de reglas fuera de los 47 (§6.8), la auditoría sanitaria especial (§6.9), la revisión por especialista (§7.5) y el Anexo I de hallazgos. **No** se declara «listo para mesa de validación institucional» porque persisten brechas normativas críticas: (1) si la ficha en línea es «publicidad» ([IJ] de Legal); (2) vigencia consolidada de NOM-141 y NOM-072; (3) contenido de los criterios de COFEPRIS, solo conocidos por nombre; (4) responsables y facultades de FESA sin definir. Ver Anexo G y Anexo H.

**Qué recibe Tecnología al cierre** (sección 11): criterios aprobados, versionados y con responsable; nada técnico se implementa sin ellos.

**Actualización del Borrador 5 (Fase 6, 2026-12-16).** La auditoría técnica de la Fase 5 contrastó este expediente con el código: de los 47 controles, 37 coinciden con lo descrito, 7 coinciden parcialmente y 3 (REG-F-cos, REG-F-hig, REG-F-beb) **contradecían** el Borrador 4; encontró además 44 reglas fuera de los 47 (13 sin documentar), 14 discrepancias (D5-01 a D5-14) y 17 hallazgos nuevos (2 críticos, 6 altos, 6 medios, 3 bajos). Los dos críticos son: (F5-01) el texto que REG-F retiene puede salir por `meta_description` y `short_description` cuando la estructura de meta está confirmada, y (F5-02) un valor de `receta` no normalizado evade el único bloqueo. **Este Borrador 5 corrige el texto del expediente (D5), pero no corrige el software**: los hallazgos técnicos siguen abiertos y dependen de decisiones institucionales (DF5-01 a DF5-15, §6.20.9). Se registra además, como **criterio propuesto sin aprobar**, el complemento sobre clasificación OTC (§6.20.8-C, DF5-08). **Estado de preparación: no listo para la mesa institucional**; apto como material de revisión técnica por especialistas. Ninguna decisión de FESA ha sido tomada.

### 1 bis. Mapa de la estructura de 21 partes de la Fase 4

Para no duplicar contenido, las 21 partes que pide la Fase 4 se ubican en las secciones existentes: resumen y estado (§1); alcance y metodología (encabezado, «Cómo leer», §8–§9); estado de la rama y del árbol (Anexo H ter); marco normativo y fichas por disposición (§6.10, Anexo C, Anexo K); publicidad en la ficha de producto (§6.11); 47 controles individuales y tabla final (§6.2); reglas fuera de los 47 (§6.4, §6.8, §6.8 bis); matriz de campos (§6.12); vocabulario de estatus (§6.13); hallazgos F3-01 a F3-21 (§6.14, Anexo I); criterios de IA y procedencia (§6.15); criterios de contenido (§6.16); casos representativos (§6.17); correspondencia entre los tres niveles (§6.5, §6.18); criterios de aprobación y plan de validación (§6.19); decisiones por competencia (§7, §7.6); riesgos y cierre (§12, §13); trazabilidad de fuentes (Anexo K); limitaciones y cambios (Anexos H, H bis, H ter).

**Mapa de la estructura de la Fase 6 (Borrador 5).** Portada y control documental (antes de «Cómo leer»); propósito y alcance (encabezado, §2); resumen ejecutivo (§1); uso en la mesa (§8–§9); modelo de tres niveles (§4 y 6.20.14); marco normativo (§6.10, Anexo C, Anexo K y 6.20.13); familias y categorías (§5, Bloques A–J); criterios regulatorios (§6.16); 47 controles (§6.2 y 6.20.5); reglas adicionales (§6.4, §6.8, 6.20.6); campos sanitarios y fuentes (§6.12 y 6.20.8); procedencia, confirmación y aprobación (6.20.8); gobierno de IA (§6.15 y 6.20.8); publicidad y contenido digital (§6.11); canales (6.20.7); hallazgos de la Fase 3 (§6.14, 6.20.10); hallazgos de la Fase 5 (6.20.3); discrepancias D5 (6.20.4); casos (§6.17, 6.20.11); riesgos (§12, 6.20.12); decisiones por área (§7, 6.20.9); correspondencia normativa-documental-técnica (§6.5, §6.18); plan y criterios de aceptación (§6.19, 6.20.14); limitaciones (Anexos H a H quater); anexos de evidencia (Anexos A a K).

## 2. Objetivo de la mesa

**Objetivo.** Establecer **criterios institucionales** de contenido para las fichas, con fundamento identificado, responsable facultado, evidencia y vigencia, de modo que (a) Ecommerce y Catálogo sepan qué se puede y qué no se puede publicar; (b) Legal y Regulatorio revisen **reglas**, no miles de fichas; (c) SmartCatalog aplique solo criterios aprobados.

**La mesa sí hace:** decide criterios, excepciones, quién autoriza y qué evidencia se conserva; clasifica cada decisión (sección 10).
**La mesa no hace:** revisar fichas individuales; aprobar código; interpretar por la autoridad; declarar cumplimiento global.

**Quiénes participan (propuesta, por confirmar por FESA):** Legal; Asuntos Regulatorios / Responsable Sanitario; Ecommerce; Catálogo; Tecnología (apoyo, sin voto en criterios); Calidad (si FESA la designa). Los nombres, facultades y suplencias son **«Por definir en FESA»**: el repositorio no contiene evidencia de ellos.

## 3. Qué queremos construir en Ecommerce

Una ficha de producto es la suma de bloques de información. La aplicabilidad depende de la categoría (medicamentos, dispositivos médicos, cosméticos, suplementos, bebidas, higiene, accesorios).

| Bloque de la ficha | Qué es | Dónde aparece hoy en SmartCatalog | Aplica a (según categoría; por validar) |
|---|---|---|---|
| Nombre del producto | Título con marca, producto, concentración/forma, contenido | Datos identificativos (REG-I-001) | Todas |
| Marca / fabricante | Quién lo fabrica o comercializa | Datos capturados | Todas; «titular del registro» solo donde hay registro |
| Presentación | Forma, contenido, medidas | Datos capturados | Todas |
| Descripción | Texto comercial/informativo | Generada y revisada con claims y confirmaciones | Todas, con límites por categoría |
| Composición / ingredientes | Qué contiene | Datos capturados | Todas donde exista declaración en empaque |
| Indicaciones | Para qué se usa | **REG-F-001 (medicamentos): solo con OTC = Sí** | Medicamentos; dispositivos con registro |
| Modo de uso / posología | Cómo y cuánto | REG-F-001 (med) y REG-F-<cat> (otras 6) | Según categoría |
| Advertencias y precauciones | Riesgos y cuidados | REG-F-<cat> (confirmación del empaque, 6 categorías). En medicamentos, la regla de contenido SEG-002 avisa si falta «Consulte a su médico» o «evite automedicarse» (advertencia, `content.js`); no es parte de los 47 controles | Según categoría |
| Contraindicaciones | Cuándo no usar | Campo existente en medicamentos. **Corrección Fase 3:** no es un campo «protegido» en sentido absoluto: la IA no lo lee de fotos, pero una importación de archivo puede llenarlo si está vacío (nunca sobrescribe uno ya capturado). **Ningún control de los 47 lo evalúa** (brecha a registrar como necesidad de definición) | Medicamentos, dispositivos; suplementos por validar |
| Conservación | Cómo almacenar | Dato capturable; sin control regulatorio | Medicamentos, alimentos/suplementos, cosméticos por validar |
| Registro sanitario | Clave o número de registro | Campo opcional (medicamentos, dispositivos, algunos accesorios), tal como aparece en el empaque; **no se valida** contra la fuente oficial; un accesorio de tipo dispositivo sin registro genera un aviso | Medicamentos; dispositivos no exentos (LGS art. 376, ver Anexo C); cosméticos: Pendiente de validación normativa |
| Preguntas frecuentes (FAQ) | Respuestas generadas | Se descartan respuestas con términos prohibidos; sujetas a confirmaciones | Todas |
| Claims (afirmaciones) | Beneficios o promesas | REG-P/C/M/A/X/D/E/R | Todas |
| Empaque y documentación | Foto, inserto, etiqueta, ficha de origen | «Copiado del empaque» (declaración humana) | Todas |

Aplicabilidad exacta por categoría: **Pendiente de validación normativa** (la mesa debe fijarla en el bloque A).

## 4. Principios de gobierno del contenido (propuestos, [PI]/[BP])

Cada principio incluye ejemplo sencillo. Son **propuestas**; ninguno está aprobado.

1. **El texto lo respalda una fuente, no una inferencia.** Ejemplo: «hidratación intensa» solo si el empaque o la ficha de origen lo dice (hoy REG-A-002 avisa).
2. **Lo que no está confirmado no se publica, pero no se destruye.** Ejemplo: si no se confirma que el texto viene del empaque, queda guardado y se retira de lo publicado.
3. **La IA propone, una persona decide.** Ejemplo: la IA nunca fija «es OTC» ni «requiere receta» (**matiz Borrador 5.1, A-05:** el principio «la IA propone, una persona decide» tiene una excepción verificada: los datos con indicador `extraido` no bloquean y se exportan sin confirmar, F5-05; ver 6.20.8). **Matiz de la Fase 3 (verificado en código):** «OTC» solo lo declara una persona (ni archivo ni IA lo llenan); «receta» puede además llenarse por **importación de archivo** y por **lectura de texto con reglas de código** (frases como «con receta», «sin receta», «venta libre»), no por IA.
4. **Una declaración humana no es una verificación.** Ejemplo: «copiado del empaque = Sí» no prueba que el empaque diga eso; solo registra que alguien lo afirmó.
5. **La severidad se justifica.** Ejemplo: un bloqueo requiere restricción obligatoria documentada; una advertencia basta para riesgo de estilo.
6. **Distinguir estilo de regulación.** Ejemplo: «el mejor» puede ser un asunto de veracidad publicitaria; «vacío» como palabra es de estilo.
7. **Todo criterio tiene responsable, evidencia y vigencia.** Ejemplo: sin fecha de revisión, un criterio queda «vencido».
8. **Lo pendiente se muestra como pendiente.** Ejemplo: un control sin aprobar se muestra «Sin aprobar», nunca como política de FESA.
9. **La excepción es explícita.** Ejemplo: publicar indicaciones de un no-OTC requiere autorización registrada, no un clic.
10. **Cambiar un criterio cambia su versión.** Ejemplo: modificar REG-F-001 genera nueva versión y avisa qué fichas toca.

## Marco único de criterios aprobados (requisito rector del expediente)

Este expediente asume **un solo marco** con tres niveles; la mesa aprueba el nivel 1, y los niveles 2 y 3 se derivan sin añadir criterios.

| Nivel | Qué es | Qué contiene | Quién lo gobierna |
|---|---|---|---|
| **1. Documento institucional de criterios** | La fuente de verdad aprobada por FESA | Criterio; fundamento; categorías; campos; condiciones; restricciones y excepciones; responsable facultado; evidencia de aprobación; vigencia y revisión | Legal / Regulatorio / Responsable Sanitario (según competencia) |
| **2. Matriz maestra** | Índice operativo del nivel 1 | ID único por criterio, enlazado a sección del documento; fundamento/fuente; versión aprobada; categorías y campos; condición; tratamiento; excepciones; autoridad; evidencia; vigencia. **No puede contener criterios que no estén en el documento aprobado.** | Regulatorio con apoyo de Catálogo |
| **3. Implementación en SmartCatalog** | Reglas ejecutables | Solo criterios aprobados y vigentes; cada regla identifica el ID de la matriz | Tecnología, **sin facultad de crear criterios** |

**Reglas de correspondencia obligatorias (propuestas):** (1) toda regla regulatoria activa debe tener criterio aprobado; (2) todo criterio aprobado debe tener implementación identificable o justificación documentada de por qué no se implementa; (3) ningún cambio técnico puede alterar un criterio aprobado sin nueva validación; (4) un cambio normativo debe identificar reglas, categorías y fichas afectadas; (5) las reglas pendientes se muestran como pendientes, no como política oficial de FESA.

**Prohibido por iniciativa técnica:** nuevas restricciones regulatorias, bloqueos, excepciones, condiciones de aprobación, interpretaciones normativas o afirmaciones sobre qué contenido está permitido o prohibido. Lo que falte se registra como **«necesidad de definición»**.

**Orden de control de cambios:** 1) cambio normativo o decisión institucional; 2) actualización del documento de criterios; 3) aprobación por la autoridad facultada; 4) actualización de la matriz maestra y su versión; 5) análisis de impacto en reglas, categorías y fichas; 6) cambio técnico autorizado; 7) pruebas y evidencia de correspondencia; 8) despliegue con autorización independiente.

**Estado actual frente al marco (hallazgo).** Hoy existe el nivel 3 (47 controles en código) y una matriz parcial en `js/regulatory.js` / `docs/MATRIZ_REGULATORIA_COMPLETA.md`; **no existe el nivel 1** (documento institucional aprobado) y la «matriz» actual **no está sustentada por él**. Este expediente es el insumo para construir el nivel 1; **no lo es en sí mismo**.

## 5. Mapa de temas por bloques A–J

Cada bloque se desarrolla en **diez partes**, seguidas de preguntas de resolución (no de descubrimiento), objeciones previsibles, evidencia, participantes y pendientes. Las referencias a artículos son **solo** las del Anexo C (verificadas el 2026-12-16). «Hoy» describe lo que el código y los documentos del repositorio hacen; no es evidencia de validación institucional.

| Bloque | Tema | Familias de controles que toca |
|---|---|---|
| A | Clasificación y alcance de productos | Todas (determina qué control aplica) |
| B | Fuentes válidas | REG-F-001, REG-F-<cat>, REG-I-001 |
| C | Descripciones comerciales y claims | REG-P, REG-C, REG-M, REG-A, REG-X, REG-D, REG-E, REG-R |
| D | Indicaciones, modo de uso y posología | REG-F-001, REG-F-<cat> |
| E | Advertencias y contraindicaciones | REG-F-<cat>; fuera de los 47: SEG-002 |
| F | Empaque y confirmación documental | REG-F-<cat>, REG-F-001 |
| G | FAQ e inteligencia artificial | Todas (filtro de preguntas frecuentes) |
| H | Faltantes, contradicciones y bloqueos | REG-B-001; MAG-* (no regulatorios) |
| I | Autorización por canal | Ninguno (eje no activo) |
| J | Responsabilidades y trazabilidad | Todas (aprobación) |

---

### Bloque A. Clasificación y alcance de productos

1. **Contexto.** Todo criterio depende de qué es el producto. FESA usa siete categorías en la herramienta (medicamentos, dispositivos médicos, dermacosméticos/cosméticos, suplementos alimenticios, bebidas e hidratación, cuidado personal e higiene, accesorios y generales). Resolver aquí quién asigna la clasificación sanitaria evita aplicar a un producto los criterios de otro. *Por qué:* un suplemento tratado como alimento o un accesorio que en realidad es dispositivo médico recibiría controles equivocados.
2. **Situación actual en SmartCatalog.** La categoría la elige la persona al capturar. Los medicamentos se separan en venta libre / con receta por el dato OTC y receta (perfiles `med-otc`, `med-receta`, `med-sin-clasificar`; las otras seis categorías usan perfil `generico`). La IA no fija categoría regulatoria. Un accesorio con nombre de tipo dispositivo sin registro genera un aviso.
3. **Aplicación en Ecommerce/PDP.** La clasificación decide qué campos se muestran, qué afirmaciones se vigilan y si se exige OTC o empaque.
4. **Análisis normativo.** Verificado: la LGS define medicamento (art. 221 fr. I; incluye el caso de preparados con nutrimentos en concentraciones superiores a las de los alimentos naturales, en forma farmacéutica definida y con indicación terapéutica, preventiva o rehabilitatoria) **[OE]**; suplementos alimenticios (art. 215 fr. V) **[OE]**; dispositivos médicos (art. 262) **[OE]**; productos cosméticos (art. 269, que además excluye lo destinado a ser ingerido, inhalado, inyectado o implantado) **[OE]**; y exige registro sanitario a medicamentos y a dispositivos «con excepción de aquellos determinados como de bajo riesgo» (art. 376) **[OE]**. **Pendiente de validación normativa:** el listado oficial de dispositivos de bajo riesgo exentos de registro y los acuerdos de clasificación por producto.
5. **Interpretación y límites.** La frontera entre categorías (suplemento vs. medicamento, accesorio vs. dispositivo, cosmético vs. higiénico) se decide por producto; este documento no clasifica ningún SKU. Cómo FESA agrupa productos en sus siete categorías es **[PI]**, no una clasificación legal. La herramienta no comprueba el registro sanitario.
6. **Riesgos.** Legal/sanitario: publicar como libre un producto que requiere control. Operativo: recategorizar masivamente cambia qué controles aplican.
7. **Criterio propuesto [IJ/PI].** (a) Cada SKU conserva una clasificación sanitaria asignada y su evidencia (registro, etiqueta o dictamen). (b) Los productos «frontera» definidos por la mesa pasan por validación de Regulatorio antes de publicar. (c) La categoría de SmartCatalog es una de las siete de FESA y **no** equivale a una clasificación legal.
8. **Alternativas.** (1) *Catálogo clasifica y Regulatorio valida solo los casos frontera* (recomendada: menor carga, riesgo controlado por la lista de frontera). (2) *Regulatorio valida toda clasificación* (más seguro, no escala). (3) *Catálogo clasifica sin validación* (rápido, no recomendable para productos con riesgo sanitario).
9. **Validación por competencia.** *Legal:* si la lista de frontera es suficiente y qué efectos tiene clasificar mal. *Asuntos Regulatorios / Responsable Sanitario:* la clasificación de cada tipo de producto y el listado de exentos de registro. *Ecommerce/Catálogo:* viabilidad operativa de la lista.
10. **Resultado esperado.** Lista de tipos de producto frontera; responsable de asignar clasificación; evidencia mínima; criterio de reclasificación.

**Preguntas de resolución**
- **A.1 ¿Quién asigna la clasificación sanitaria final de un SKU y con qué evidencia mínima?** *Contexto:* hoy la asigna quien captura. *Escenarios:* (i) medicamento con registro; (ii) suplemento en forma farmacéutica con vitaminas; (iii) accesorio de uso médico. *Propuesta:* Catálogo asigna; Regulatorio valida los de lista frontera. *Riesgo:* clasificación errónea no detectada. *Decisión requerida:* sí/no a la propuesta y definir la lista frontera.
- **A.2 ¿Qué tipos de producto integran la lista frontera?** *Propuesta inicial para discutir:* suplementos con forma farmacéutica o vitaminas/minerales; cosméticos con protección solar o promesas dermatológicas; accesorios con uso médico; dispositivos sin registro. *Decisión requerida:* lista cerrada aprobada o ajustada.
- **A.3 ¿Cuáles dispositivos médicos FESA considera exentos de registro y con qué evidencia?** *Contexto:* LGS art. 376 admite excepción para bajo riesgo determinados por la autoridad. *Decisión requerida:* Regulatorio indica el listado oficial aplicable; hasta entonces: **Pendiente de validación normativa**.

**Objeciones previsibles.** *Legal:* «el criterio no puede depender de cómo la herramienta agrupa». → Se declara que la categoría de SmartCatalog no es clasificación legal. *Regulatorio:* «la lista frontera es incompleta». → Es lista viva con versión y revisión periódica. *Catálogo:* «no tenemos evidencia de todos los SKU». → Los SKU sin evidencia quedan «Pendiente de evidencia».

**Evidencia a reunir:** inventario de SKU por categoría; registros sanitarios disponibles; listado de dispositivos con/sin registro. **Participantes:** Regulatorio (lidera), Legal, Catálogo. **Pendientes:** aplicabilidad exacta por categoría de cada campo de la sección 3.
**Comportamiento SmartCatalog si se aprueba:** permitir condicionado (perfil de control por clasificación); retener para revisión humana los SKU de lista frontera sin validación. No se propone bloquear.

---

### Bloque B. Fuentes válidas

1. **Contexto.** Una ficha solo es defendible si cada afirmación remite a una fuente aceptada por FESA. Hoy el texto de las indicaciones se pide «tal cual del inserto o del registro sanitario».
2. **Situación actual.** Dos declaraciones humanas: «OTC = Sí» (medicamentos) y «los textos están copiados del empaque = Sí» (otras seis categorías). SmartCatalog **no comprueba** ninguna; sin declarar cuenta como No. Importaciones CSV, carga masiva, conector e IA no pueden fijarlas.
3. **En el PDP.** Determina qué texto se publica. Sin confirmación, el texto queda guardado y se retira de lo publicado.
4. **Normativo.** Verificado: el Reglamento de Publicidad exige que la publicidad se refiera a «características, propiedades y empleos reales o reconocidos por la Secretaría» (art. 7 fr. I) **[OE]**, sea congruente con las autorizaciones (art. 6 fr. I) **[OE]** y que el anunciante pueda comprobar sus aseveraciones cuando la Secretaría lo requiera (art. 11) **[OE]**. La LGS art. 306 exige información comprobable y elementos acordes a la autorización sanitaria **[OE]**. Una jerarquía de fuentes concreta (qué documento prevalece) **no** está verificada como obligación: **Pendiente de validación normativa**.
5. **Interpretación.** Que una ficha en línea esté sujeta al art. 7 depende de si es «publicidad» (el Reglamento la define como actividad de creación y difusión de anuncios «en los medios de comunicación con el fin de promover la venta o consumo», art. 2 fr. IX) **[IJ, Legal]**. Hasta que Legal lo decida, el expediente trata la ficha como **si** estuviera sujeta (postura prudente), sin afirmarlo.
6. **Riesgos.** Fuente obsoleta (el empaque cambió); fuente no oficial (ficha de proveedor sin respaldo); texto copiado de la competencia.
7. **Criterio propuesto [PI].** Jerarquía: (1) autorización/registro sanitario; (2) etiqueta o inserto vigente; (3) ficha técnica del titular; (4) otra fuente solo con aprobación. Cada confirmación debe poder remitir a un documento identificable. Vigencia de la confirmación: **por definir** (ante cambio de presentación o del empaque).
8. **Alternativas.** (1) Declaración humana sin evidencia (hoy; rápida; débil). (2) Declaración + referencia al documento (recomendada: sin carga técnica alta, deja rastro). (3) Carga del documento como adjunto (más fuerte; requiere almacenamiento y retención definidos; **no existe hoy**).
9. **Competencia.** *Legal:* valor probatorio de la declaración. *Regulatorio/RS:* qué documentos son «fuente reconocida» por categoría. *Catálogo:* viabilidad de citar documento.
10. **Resultado.** Jerarquía de fuentes aprobada; regla de vigencia; nivel de evidencia (referencia o adjunto).

**Preguntas de resolución**
- **B.1 ¿Se acepta la jerarquía de fuentes propuesta, y qué fuentes quedan excluidas?** *Escenarios:* ficha del proveedor sin registro; empaque de otra presentación; página de competidor. *Riesgo:* afirmar propiedades no reconocidas. *Decisión:* aprobar jerarquía.
- **B.2 ¿Cada cuánto o ante qué evento debe reconfirmarse la fuente?** *Propuesta:* ante cambio de presentación, proveedor o empaque, y revisión periódica de plazo a fijar por Regulatorio (**valor no propuesto: sin base**).
- **B.3 ¿Basta citar el documento o debe adjuntarse?** *Costo:* adjuntar exige almacenamiento y política de retención. *Decisión:* nivel mínimo aprobado.

**Objeciones.** *Legal:* «una declaración sin identidad no es evidencia». → Se vincula con bloque J. *Regulatorio:* «el empaque no es la fuente primaria de indicaciones de un medicamento». → Se acepta; para medicamentos prevalece el registro (jerarquía). *Catálogo:* «no siempre hay inserto digital». → Caso «Pendiente de evidencia», no se publica.

**Evidencia:** muestra de 10 SKU por categoría con su fuente real. **Participantes:** Regulatorio, Legal, Catálogo. **Pendientes:** plazo de vigencia; formato de referencia.
**Comportamiento SmartCatalog:** solicitar confirmación de fuente (existente); solicitar evidencia (referencia) **solo si la mesa lo aprueba**.

---

### Bloque C. Descripciones comerciales y claims

1. **Contexto.** Es el bloque con más controles (REG-P ×8, C ×4, M ×7, A ×5, X ×4, D ×5, E ×1, R ×4 = 38). Todos detectan frases por palabra o patrón; hoy todos son advertencias.
2. **Situación actual.** Los términos prohibidos y las frases que requieren respaldo salen de listas en el código (RED, COS_CLAIM, COS_MED, AMBER, ACC_AMBER, DIS_AMBER, ACC_MED). Avisan en la evaluación y retiran de las preguntas frecuentes la respuesta que los contenga; **no modifican la ficha** ni impiden exportar. Las cuatro propuestas REG-R avisan con peso 0.
3. **En el PDP.** Título, descripción, meta, textos alternativos, FAQ y datos para Magento/Google.
4. **Normativo (verificado).** LGS art. 270: no pueden atribuirse a los cosméticos «acciones propias de los medicamentos, tales como curar o ser una solución definitiva de enfermedades, regular el peso o combatir la obesidad», en nombre, indicaciones, instrucciones o publicidad **[OE]**. Reglamento de Publicidad: art. 6 (no atribuir cualidades preventivas, terapéuticas, rehabilitatorias, nutritivas, estimulantes u otras que no correspondan; no indicar propiedades de las que se carezca) **[OE]**; art. 9 (la publicidad no es comprobable cuando induce al error, oculta contraindicaciones, exagera propiedades, sugiere que el producto es factor determinante de características físicas, intelectuales o sexuales sin pruebas, o compara productos de ingredientes diferentes generando riesgos) **[OE]**; art. 61 (perfumería y belleza: no atribuir cualidades terapéuticas, preventivas o rehabilitatorias; no insinuar modificaciones de proporciones corporales; no presentar como indispensables) **[OE]**; art. 55 (higiénicos: no atribuir cualidades preventivas, terapéuticas o rehabilitatorias salvo comprobadas plenamente; precauciones si se usa en cavidades o piel) **[OE]**; art. 22 fr. VII (alimentos, suplementos y bebidas: no declarar propiedades que no puedan comprobarse ni utilidad para prevenir, aliviar, tratar o curar) **[OE]**; art. 44 (medicamentos a población general: no solución definitiva; no otros síntomas; no alterar posología; no testimoniales que confundan) **[OE]**; art. 51 (calidad solo si reconocida en la autorización) **[OE]**; art. 52 (dispositivos: publicidad según características y fines con que fueron registrados) **[OE]**. **No verificado:** la NOM-141-SSA1/SCFI-2012 que cita el código y cualquier criterio de COFEPRIS sobre claims: **Pendiente de validación normativa**.
5. **Interpretación y límites.** Que una **frase concreta** infrinja un artículo es **[IJ]**. Por ejemplo, el art. 270 menciona «curar»; extender el mismo juicio a «elimina» o «sustituye» no es texto expreso. Palabras como «bloqueador solar», «todo el día» o «sin reaplicar» no aparecen en los artículos verificados: su base sería la prohibición de promesas no comprobables (art. 9) **[IJ]**, o criterios de etiquetado de cosméticos **[Pendiente de validación normativa]**. «El mejor» es un superlativo cuyo tratamiento depende de si «exagera» (art. 9 fr. III) **[IJ]**. Un detector por palabra produce falsos positivos (p. ej. «cura» como sustantivo en un accesorio de curación; «previene» en un texto que niega la prevención) y falsos negativos (sinónimos).
6. **Riesgos.** Sanitario (inducir uso terapéutico no autorizado); legal (infracción de publicidad); reputacional; operativo (alertas ignoradas por exceso de falsos positivos).
7. **Criterio propuesto [IJ/PI].** Tratar por **tipo de afirmación**, no por palabra: (a) acción terapéutica o curativa atribuida a cosmético, higiene, suplemento o bebida → **candidata a bloqueo** de la frase (decisión de la mesa); (b) absolutos y superlativos → advertencia y exigir evidencia; (c) beneficios que requieren respaldo → permitir condicionado a fuente confirmada; (d) comparaciones, recomendaciones personalizadas, efectos de salud en suplementos y cifras o estudios → revisión humana; (e) menciones de enfermedad en accesorios → advertencia, con lista revisada. **Cada tratamiento debe indicar la base** (**[OE]**, **[IJ]** o **[PI]**) y quién puede autorizar excepción.
8. **Alternativas.** (1) *Mantener todo como advertencia* (menor fricción; no refleja prohibiciones expresas; riesgo: se publica con aviso ignorado). (2) *Bloquear solo lo que tenga texto expreso verificado* (p. ej. acciones de medicamento en cosméticos, art. 270; recomendada **si Legal confirma que la ficha es publicidad**). (3) *Bloquear toda la lista* (alto riesgo de falsos positivos; no recomendada sin evidencia de eficacia). **La mesa decide; ninguna alternativa está aprobada.**
9. **Competencia.** *Legal:* si la ficha es «publicidad» y qué frases son infracción; excepciones. *Regulatorio/RS:* alcance sanitario de cada término por categoría. *Ecommerce:* impacto comercial de retirar un término.
10. **Resultado.** Tabla aprobada término → categorías → tratamiento → base → autoridad de excepción; lista de términos corregida (altas, bajas, sinónimos).

**Preguntas de resolución**
- **C.1 ¿Las frases que atribuyen acción de medicamento (REG-M, REG-P-001/003 en no medicamentos) pasan de advertencia a bloqueo de esa frase?** *Contexto:* hoy avisan; art. 270 LGS es texto expreso para cosméticos. *Escenarios:* «alivia la inflamación» en una crema; «previene gripe» en un suplemento. *Propuesta:* bloqueo de la frase (no de la ficha) para cosméticos/higiene, con base art. 270 / art. 61 / art. 55 si Legal confirma. *Riesgo de no hacerlo:* publicación con aviso ignorado. *Riesgo de hacerlo:* falsos positivos. *Quién valida qué:* Legal confirma la base y alcance; RS confirma términos. *Decisión requerida:* sí/no por familia.
- **C.2 ¿Las promesas absolutas de protección solar (REG-C-001…004) aplican a cosméticos e higiene o solo a cosméticos?** *Contexto:* la matriz dice cos+hig; el lint avisa solo en cosméticos; FAQ descarta en ambos. *Propuesta:* unificar tras decisión; hasta entonces dejar como está y registrado como discrepancia. *Decisión requerida:* alcance y tratamiento.
- **C.3 ¿Cómo debe tratarse «el mejor» (REG-P-006) cuando es opinión comercial de superioridad?** *Alternativas:* advertir y exigir evidencia comparativa; permitir con calificativo subjetivo; bloquear. *Base:* art. 9 fr. III y V **[IJ]**. *Decisión requerida.*
- **C.4 ¿Se conservan las cuatro propuestas REG-R (comparación, recomendación personalizada, efecto de salud de suplemento, afirmación con cifra o estudio)?** *Propuesta:* mantenerlas como revisión humana solo si Legal confirma su base; REG-R-003 se relaciona con art. 22 fr. VII RLGSMP; REG-R-004 con art. 11 (comprobación). *Decisión requerida.*
- **C.5 ¿Las afirmaciones «que requieren respaldo» (REG-A, X, D) admiten el respaldo «empaque» o exigen documento?** *Ejemplos:* «clínicamente validado» en un dispositivo (art. 52: debe ceñirse al registro). *Propuesta:* dispositivos: respaldo solo con registro o estudio referenciado. *Decisión requerida.*

**Objeciones previsibles.** *Legal:* «bloquear por palabra es sobrecumplimiento». → Se propone bloquear la **frase**, no el producto, y solo con base aprobada. *Regulatorio:* «falta contexto de uso». → Se mantiene revisión humana para ambigüedad. *Ecommerce:* «perdemos conversión». → Alternativa con sustitución de redacción aprobada (lista de equivalentes) **[PI]**.

**Evidencia:** lista de términos con frecuencia real en el catálogo; ejemplos de falsos positivos; criterios COFEPRIS si existen (**Pendiente de validación normativa**). **Participantes:** Legal, RS, Ecommerce. **Pendientes:** sinónimos; vigencia consolidada de la NOM-141 y aplicación de sus numerales a la ficha (C.4); contenido de los criterios COFEPRIS.
**Comportamiento SmartCatalog:** advertencia (hoy); permitir condicionado; retener para revisión humana; bloquear **solo** lo que la mesa apruebe con base.

---

### Bloque D. Indicaciones, modo de uso y posología

1. **Contexto.** Indicaciones y posología son el contenido de mayor riesgo en medicamentos: orientan a un tratamiento. El criterio debe distinguir medicamentos de venta libre, con receta y las otras seis categorías.
2. **Situación actual.** REG-F-001: en medicamentos, indicaciones y posología se publican solo si «OTC = Sí» confirmado por una persona; sin declarar cuenta como No. El texto queda guardado; no se publica. En las otras categorías, REG-F-<cat> retiene modo de uso/consumo, instrucciones, beneficios y público hasta confirmar empaque.
3. **En el PDP.** Una ficha de medicamento no OTC saldría sin indicaciones ni cómo se usa.
4. **Normativo (verificado).** LGS art. 310: la publicidad de medicamentos se clasifica en dirigida a profesionales y a población general; a la población general solo de medicamentos de libre venta y remedios herbolarios, con «Consulte a su médico» y las leyendas que determine la Secretaría; ambas se limitan a características generales, propiedades terapéuticas y modalidades de empleo, con conveniencia de consulta médica **[OE]**. LGS art. 311 (solo se autoriza con base en los fines del registro) y art. 226 (condiciones de venta por tipo de receta) **[OE]**. Reglamento de Publicidad: art. 40 (clasificación), art. 41 (puede describir enfermedades, diagnóstico y tratamiento «en los términos de su registro sanitario», identificando al emisor), art. 43 (ajustarse a las indicaciones aprobadas; leyenda «Consulte a su médico»), art. 44 fr. II y III (no sugerir otras sintomatologías; no alterar la posología autorizada), art. 42 (publicidad a profesionales solo en medios de ese sector y con clave del registro) **[OE]**. **Pendiente de validación normativa:** el contenido exacto de la información para prescribir y los textos obligatorios por tipo de medicamento (Reglamento de Insumos para la Salud y NOM aplicables no se obtuvieron).
5. **Interpretación y límites.** Dos lecturas distintas: **[IJ]** (a) la ficha de una tienda es «publicidad dirigida a población general» y por tanto solo OTC puede mostrar indicaciones; (b) la ficha es información comercial/informativa y otras reglas aplican. Que «OTC = Sí» equivalga a «medicamento de libre venta» **no está validado**. Cómo opera un medicamento OTC con restricciones (por ejemplo, con receta para ciertas presentaciones) **[IJ]**.
6. **Riesgos.** Sanitario (automedicación); legal (publicidad no autorizada); operativo (fichas Rx sin información útil, caída de conversión); contradictorio (REG-F-001 retiene solo en publicación, no impide exportar el resto).
7. **Criterio propuesto [IJ].** Mientras Legal no decida otra cosa: (a) medicamentos con receta: sin indicaciones ni posología publicadas, con leyenda de consulta médica; (b) OTC confirmado: indicaciones y posología textuales de la fuente aprobada, sin alteración; (c) cualquier otro caso: «Pendiente de interpretación», retenido. Es una **medida provisional**.
8. **Alternativas.** (1) *Mantener la retención actual* (recomendada como provisional; consecuencia: fichas Rx austeras). (2) *Permitir información para todos con leyendas* (mayor utilidad al usuario; exige que Legal confirme que no es publicidad prohibida; riesgo alto si se equivoca). (3) *Zona de profesionales con acceso restringido* (cumple art. 42 en teoría; exige control de acceso fuera de alcance).
9. **Competencia.** *Legal:* si la ficha es publicidad y a qué público. *RS:* qué información del inserto es publicable; qué productos son OTC y con qué evidencia. *Ecommerce:* alcance del impacto.
10. **Resultado.** Decisión sobre alternativa 1/2/3; texto aprobado de leyendas; qué evidencia respalda «OTC = Sí».

**Preguntas de resolución**
- **D.1 ¿Se mantiene la retención de indicaciones y posología de medicamentos no OTC o se habilita otra vía?** *Escenarios:* (i) analgésico OTC con registro; (ii) antibiótico con receta; (iii) medicamento OTC cuyo empaque cambia. *Propuesta:* mantener retención (provisional) y definir vía para casos (iii). *Riesgo:* sobre-retención / sub-retención. *Decisión requerida:* alternativa 1/2/3.
- **D.2 ¿Qué evidencia respalda «OTC = Sí» y quién puede declararlo?** *Propuesta:* RS o quien designe; referencia a registro. Hoy cualquier persona con acceso lo marca.
- **D.3 ¿Qué texto de leyendas («Consulte a su médico», precauciones adicionales) es obligatorio en la ficha de cada tipo de medicamento y quién lo aprueba?** *Base:* art. 310 LGS, art. 43 fr. II RLGSMP; texto adicional **Pendiente de validación normativa**.

**Objeciones.** *Legal:* «OTC no equivale a libre venta ante la autoridad». → Se registra como pendiente. *RS:* «la retención oculta información de seguridad». → Ver bloque E. *Ecommerce:* «las fichas Rx salen casi vacías». → Es consecuencia aceptada de la medida provisional, o se elige otra alternativa.

**Evidencia:** lista de medicamentos OTC y Rx del catálogo; criterio de COFEPRIS (si existe). **Participantes:** Legal, RS, Ecommerce. **Pendientes:** textos de leyendas; vía para excepciones.
**Comportamiento SmartCatalog:** retener para revisión humana (hoy); permitir condicionado a OTC confirmado; exigir aprobación de autoridad para excepciones (no existe hoy).

---

### Bloque E. Advertencias y contraindicaciones

1. **Contexto.** Una advertencia faltante puede ser tan grave como un claim indebido. La política debe decir cuáles son mínimas y de dónde se toman.
2. **Situación actual.** Las advertencias son un campo capturado. REG-F-<cat> **retiene** «Precauciones», «Advertencias» o equivalentes de cosméticos, higiene, suplementos, dispositivos y accesorios si el empaque no está confirmado. En medicamentos, «contraindicaciones» es un campo (la IA no lo lee de fotos; una importación puede llenarlo si está vacío) que **ningún control de los 47 evalúa**. La regla de contenido SEG-002 (fuera de los 47) avisa si falta «Consulte a su médico» o «evite automedicarse».
3. **En el PDP.** Aparecen en la descripción y en preguntas como «¿Quién no debe usarlo?».
4. **Normativo (verificado).** LGS art. 310 («Consulte a su médico» y leyendas) y 312 (textos de advertencia de riesgos adicionales que determine la Secretaría) **[OE]**; Reglamento de Publicidad: art. 9 fr. II (no es comprobable la publicidad que «oculte las contraindicaciones necesarias»), art. 43 fr. II, art. 44 fr. VIII (omitir las leyendas del art. 43), art. 45 fr. III (remedios herbolarios), art. 28 (suplementos: leyenda que determine la autorización), art. 54 (mensajes que eviten el autotratamiento en equipos médicos, prótesis, agentes de diagnóstico, insumos odontológicos, material quirúrgico y de curación y productos higiénicos, cuando se requiera) y art. 55 último párrafo (precauciones si el uso es en cavidades o piel) **[OE]**. **Pendiente de validación normativa:** textos específicos de NOM y autorizaciones.
5. **Interpretación y límites.** Cuáles advertencias son «necesarias» según el producto es **[IJ]** de RS. Si la ficha debe publicarse sin advertencia cuando falta confirmación de empaque es una **tensión no resuelta**: la retención evita publicar advertencias no confirmadas pero puede dejar la ficha sin advertencias.
6. **Riesgos.** Ocultar contraindicaciones (art. 9 fr. II); publicar advertencias inventadas por IA; inconsistencia entre categorías.
7. **Criterio propuesto [IJ/PI].** (a) Las advertencias se publican **solo** desde fuente aprobada; (b) para categorías con riesgo, la ausencia de advertencia confirmada **no** debe resultar en una ficha sin advertencia: la ficha se retiene como «Pendiente de evidencia» (decisión de la mesa); (c) contraindicaciones de medicamentos: tratamiento definido por RS (control nuevo solo si la mesa lo aprueba: **necesidad de definición**).
8. **Alternativas.** (1) *Retener el campo y publicar el resto* (hoy; riesgo de ficha sin advertencia). (2) *Retener la ficha completa hasta confirmar* (más seguro; reduce publicación). (3) *Publicar una leyenda genérica aprobada mientras se confirma* (equilibrio; requiere texto aprobado por RS).
9. **Competencia.** *RS:* leyendas mínimas por categoría. *Legal:* consecuencia de publicar sin advertencia. *Catálogo:* carga de confirmar.
10. **Resultado.** Leyendas mínimas por categoría; decisión sobre alternativa 1/2/3; si existe control nuevo de contraindicaciones.

**Preguntas de resolución**
- **E.1 ¿Una ficha cuyo texto de advertencias queda retenido puede publicarse?** *Escenario:* cosmético con «Precauciones» sin confirmar. *Propuesta:* alternativa 3 (leyenda genérica aprobada) o 2 según categoría. *Decisión:* por categoría.
- **E.2 ¿Qué leyenda mínima aplica a cada categoría?** *Base:* art. 54 y 55 RLGSMP para higiene/dispositivos; art. 28 para suplementos; art. 310 LGS para medicamentos. *Decisión:* texto aprobado por RS.
- **E.3 ¿Se exige un control propio para contraindicaciones de medicamentos?** *Propuesta:* registrar como necesidad de definición; no implementar sin criterio aprobado.

**Objeciones.** *RS:* «una leyenda genérica no sustituye la del producto». → Es transitoria y declarada como tal. *Legal:* «publicar sin la completa es riesgo». → Alternativa 2 disponible. *Ecommerce:* «bloquear ficha completa frena el catálogo». → Se limita a categorías de riesgo.

**Evidencia:** insertos o etiquetas de muestra por categoría. **Participantes:** RS (lidera), Legal, Catálogo. **Pendientes:** leyendas por categoría; contraindicaciones.
**Comportamiento SmartCatalog:** retener para revisión humana (campo); advertencia (SEG-002); bloqueo solo si la mesa lo aprueba con base **[OE]**.

**Análisis ampliado de la Fase 2:** contraindicaciones (§6.7 A), advertencias y empaque (§6.7 B); propuestas P-01, P-02 y P-03 en §6.6. Hallazgo clave: las contraindicaciones se publican aunque el medicamento no sea OTC y ningún control las evalúa.

---

### Bloque F. Empaque y confirmación documental

1. **Contexto.** El empaque es la fuente más usada y la más fácil de afirmar sin comprobar.
2. **Situación actual.** Siete controles REG-F (1 por medicamentos con OTC y 6 por categoría con empaque). Exigen que la persona confirme «copiado del empaque». Hay cuatro tipos de campos retenidos por categoría (ver Anexo A). La herramienta no guarda el nombre de quien confirma ni evidencia: el evento de auditoría guarda campo, valor, conteo y SKU, no persona; deshacer solo revierte la última acción de la sesión.
3. **En el PDP.** Los textos retenidos no salen.
4. **Normativo.** Verificado solo en términos generales: art. 6, 7, 9 y 11 RLGSMP (ver bloque B). Las **normas de etiquetado** que dicen qué debe contener un empaque (**NOM aplicables**) **no se verificaron**: **Pendiente de validación normativa**.
5. **Interpretación y límites.** Que el empaque sea evidencia suficiente de una afirmación depende de la categoría **[IJ]**. Exigir la misma confirmación en las seis categorías es una decisión **[PI]**: la carga no es igual para un cosmético que para una bebida.
6. **Riesgos.** Sobrecarga operativa; confirmaciones masivas sin lectura; ausencia de rastro.
7. **Criterio propuesto [PI].** Mantener la confirmación del empaque para campos con afirmaciones de salud o uso; evaluar si bebidas e higiene admiten un tratamiento más ligero **por categoría y campo**; registrar quién confirma y cuándo en el nivel de identidad que decida el bloque J.
8. **Alternativas.** (1) *Uniforme en seis categorías* (hoy; consistente; costoso). (2) *Diferenciada por categoría y campo* (recomendada para análisis; requiere criterio por categoría y no es una decisión técnica). (3) *Confirmación masiva con muestreo* (rápida; menos defendible).
9. **Competencia.** *Legal:* valor de la confirmación; *RS:* qué campos requieren confirmación; *Catálogo:* carga.
10. **Resultado.** Decisión sobre alternativa; lista de campos por categoría; evidencia mínima.

**Preguntas de resolución**
- **F.1 ¿La confirmación del empaque aplica igual a las seis categorías (cosméticos, higiene, suplementos, bebidas, dispositivos, accesorios)?** *Escenarios:* bebida isotónica vs suplemento; accesorio de sujeción vs dispositivo. *Propuesta:* mantener uniforme provisionalmente; diferenciar solo con criterio aprobado.
- **F.2 ¿Quién puede confirmar el empaque y con qué rastro?** *Contexto:* hoy cualquiera con acceso; no queda persona registrada. *Propuesta:* ver J.1.
- **F.3 ¿Es válida la confirmación masiva?** *Contexto:* la carga masiva existe, afecta solo IDs seleccionados y es reversible (última acción). *Propuesta:* permitir con registro de lote, si el nivel de identidad lo soporta.

**Objeciones.** *Legal:* «confirmar en masa debilita la prueba». → Se exige muestreo o evidencia por lote (alternativa 3 con límites). *Catálogo:* «el volumen es alto». → Alternativa 2.

**Evidencia:** volumen de SKU por categoría; muestra de fichas confirmadas. **Participantes:** Catálogo, RS, Legal. **Pendientes:** nivel de identidad; evidencia por lote.
**Comportamiento SmartCatalog:** solicitar confirmación de fuente (hoy); retener para revisión humana; solicitar evidencia si se aprueba.

**Análisis ampliado de la Fase 2:** existencia frente a aprobación de publicación y fuente documental alterna (§6.7 B); REG-B-001 (§6.7 C); clasificación por régimen (§6.7 D).

---

### Bloque G. FAQ e inteligencia artificial

1. **Contexto.** Las preguntas frecuentes y los textos asistidos por IA son contenido nuevo que FESA publica como propio.
2. **Situación actual.** La respuesta de FAQ con términos de las listas se **descarta**; en higiene el descarte puede ocurrir **sin aviso** (asimetría ya documentada: cos avisa, hig solo descarta). La IA nunca fija OTC ni empaque; sus textos requieren confirmación humana antes de exportar (MAG-004).
3. **En el PDP.** FAQ visible y datos estructurados (JSON-LD está en pausa).
4. **Normativo.** Se aplican los mismos arts. del bloque C a cualquier texto publicado. **Pendiente de validación normativa:** disposición específica sobre contenido generado con IA (no verificada).
5. **Interpretación.** FESA responde por lo que publica, lo haya redactado una persona o una herramienta **[IJ]**. Si el descarte silencioso de higiene es un error o una decisión es **[PI]**.
6. **Riesgos.** Promesas generadas por IA; FAQ que contradice la ficha; descarte silencioso que oculta el problema.
7. **Criterio propuesto [PI/BP].** (a) La IA es una fuente **no confiable**: sus textos pasan los mismos controles y requieren confirmación; (b) la FAQ se construye solo con campos confirmados; (c) todo descarte genera aviso visible (**decisión 7**).
8. **Alternativas.** (1) *Mantener asimetría* (menos avisos; esconde información). (2) *Avisar siempre* (recomendada: coherencia). (3) *Prohibir FAQ generadas para categorías de riesgo* (más estricta).
9. **Competencia.** *Legal:* responsabilidad por texto generado; *RS:* categorías de riesgo; *Ecommerce:* valor SEO de la FAQ **[BP, no obligación sanitaria]**.
10. **Resultado.** Criterio de FAQ/IA por categoría; decisión sobre aviso.

**Preguntas de resolución**
- **G.1 ¿Se avisa siempre cuando se descarta una respuesta de FAQ?** *Escenario:* higiene con «trata». *Propuesta:* sí. *Decisión.*
- **G.2 ¿Se permite que la IA redacte descripciones de medicamentos?** *Contexto:* hoy sí como borrador, con confirmación; campos críticos no sobrescritos por importaciones (pero sí completados si están vacíos; Fase 3). *Propuesta:* mantener con revisión humana; no ampliar.

**Objeciones.** *Ecommerce:* «la FAQ es clave para SEO». → Es **[BP]**; no prevalece sobre un riesgo regulatorio. *Legal:* «la IA no puede ser fuente». → Coincide con la propuesta.

**Evidencia:** muestra de FAQ descartadas. **Participantes:** Ecommerce, Legal, Tecnología (apoyo). **Pendientes:** normas sobre IA.
**Comportamiento SmartCatalog:** advertencia; retener para revisión humana.

---

### Bloque H. Faltantes, contradicciones y bloqueos

1. **Contexto.** ¿Cuándo debe impedirse exportar? Un bloqueo es la medida más fuerte y exige base.
2. **Situación actual.** El **único** bloqueo de los 47 es REG-B-001: sin dato de receta en un medicamento, no se genera la descripción de Magento y la fila no se exporta. Su base normativa no está acreditada; se describe como **medida precautoria provisional pendiente de validación**, no como política aprobada. Hay otras reglas de calidad (MAG-*) que bloquean por motivos técnicos, no regulatorios.
3. **En el PDP.** Un producto sin receta capturada no sale.
4. **Normativo.** LGS art. 226 define condiciones de venta según receta **[OE]**; no establece que una **ficha** deba bloquearse por falta de captura. El bloqueo es una **decisión de control de datos** **[PI]**, no una orden normativa.
5. **Interpretación.** REG-B-001 corresponde al tipo A (operativo por información incompleta), no al tipo B (restricción regulatoria confirmada). Las contradicciones (por ejemplo OTC = Sí con receta = Sí) deben definirse. **Verificado en la Fase 3 (ejecución de solo lectura sobre el código, datos sintéticos): la herramienta NO detecta esa contradicción**; con OTC = Sí prevalece el perfil de venta libre y se publican indicaciones y posología. Ver hallazgo F3-01 (Anexo I).
6. **Riesgos.** Bloquear sin base; no bloquear lo que debería.
7. **Criterio propuesto.** Distinguir **tres tipos de bloqueo** (A operativo por información incompleta; B restricción regulatoria confirmada, sin excepción ordinaria; C retención por incertidumbre) y exigir que cada bloqueo declare tipo, base y quién puede liberarlo. REG-B-001 se declara **tipo A provisional**.
8. **Alternativas.** (1) *Mantener REG-B-001 como está* (recomendada hasta decisión). (2) *Convertirlo en advertencia* (menos fricción; reduce el control). (3) *Reforzarlo con evidencia de registro* (más defendible; requiere almacenamiento).
9. **Competencia.** *Legal:* si el bloqueo tiene base; *RS:* qué datos son imprescindibles; *Tecnología:* cómo se comunica.
10. **Resultado.** Clasificación aprobada de cada bloqueo; reglas de excepción; lista de datos mínimos.

**Preguntas de resolución**
- **H.1 ¿REG-B-001 se mantiene como bloqueo de tipo A?** *Escenarios:* medicamento nuevo sin receta capturada; carga masiva de 500 medicamentos. *Propuesta:* mantener provisionalmente. *Decisión:* sí/no + base.
- **H.2 ¿Qué excepciones admite un bloqueo tipo A y quién las autoriza?** *Propuesta:* ninguna sin persona facultada y evidencia (aprobación A2).
- **H.3 ¿Qué contradicciones entre campos deben tratarse como bloqueo, advertencia o revisión?** *Decisión:* lista cerrada.

**Objeciones.** *Legal:* «un bloqueo sin norma es riesgo de reclamación comercial». → Se declara provisional. *Ecommerce:* «bloquea el catálogo». → Alternativa 3 o 2 con riesgo declarado.

**Evidencia:** número de medicamentos sin receta capturada; razones. **Participantes:** Legal, RS, Ecommerce. **Pendientes:** contradicciones.
**Comportamiento SmartCatalog:** bloquear (solo REG-B-001); solicitar evidencia; exigir aprobación de autoridad para excepciones (**no existe hoy**).

---

### Bloque I. Autorización por canal

1. **Contexto.** La publicidad de ciertos productos requiere autorización o aviso, y el canal (tienda propia, marketplace, anuncios) puede cambiar la exigencia.
2. **Situación actual.** SmartCatalog **no tiene** control de autorización por canal; el eje 4 (autorización por canal) de la propuesta no está activo.
3. **En el PDP.** Una ficha no muestra clave de autorización o aviso.
4. **Normativo (verificado).** LGS arts. 300 y 301 (autorización de la publicidad que se refiera a la salud, tratamiento de enfermedades y a existencia, calidad, características y venta de insumos para la salud) y 301 bis (aviso en lugar de autorización según reglamento) **[OE]**. Reglamento de Publicidad: art. 76 (los anunciantes deben obtener, en su caso, la autorización o el aviso sellado, según el producto), art. 62 Bis (aviso para productos de perfumería y belleza por marca en formato oficial), art. 5 (ofertas exclusivamente de precio no están sujetas al Reglamento, pero si nombran el producto o marca deben incluir la leyenda que corresponda) **[OE]**. **No verificado:** qué productos de FESA requieren autorización vs aviso; formato y vigencia.
5. **Interpretación.** Si la ficha de un producto en el ecommerce de FESA requiere autorización o aviso es **[IJ]**. Las políticas de plataformas externas (Google Merchant Center, marketplaces) son requisitos contractuales de terceros **[BP/PI]**, no obligaciones de la Ley.
6. **Riesgos.** Publicar sin autorización/aviso; desconocer qué canal exige qué.
7. **Criterio propuesto.** Registrar **si el producto cuenta con autorización/aviso de publicidad y su evidencia**, sin que SmartCatalog la valide; activar un control solo tras decisión de la mesa.
8. **Alternativas.** (1) *No controlar* (hoy). (2) *Registrar dato y evidencia* (recomendada; bajo costo). (3) *Bloquear sin autorización* (solo si Legal confirma obligación).
9. **Competencia.** *Legal:* obligación por producto/canal; *RS:* clave y vigencia; *Ecommerce:* canales activos.
10. **Resultado.** Matriz producto→canal→requisito→evidencia.

**Preguntas de resolución**
- **I.1 ¿Qué productos de FESA tienen autorización o aviso de publicidad y dónde está la evidencia?** *Escenario:* cosmético por marca (art. 62 Bis). *Decisión:* inventario aprobado.
- **I.2 ¿Aplica el mismo requisito a tienda propia, marketplaces y anuncios?** *Decisión:* por canal.

**Objeciones.** *Legal:* «el eje 4 requiere facultades que nadie tiene hoy». → Se registra como «Por definir en FESA». *Tecnología:* «sin criterio no se construye». → Coincide.

**Evidencia:** autorizaciones/avisos disponibles. **Participantes:** Legal, RS, Ecommerce. **Pendientes:** todo lo no verificado.
**Comportamiento SmartCatalog:** ninguno hoy; solicitar evidencia / exigir aprobación de autoridad **solo si se aprueba**.

---

### Bloque J. Responsabilidades y trazabilidad

1. **Contexto.** Un criterio sin responsable no existe: debe saberse quién aprobó qué, con qué facultad y cuándo.
2. **Situación actual.** Los 47 controles tienen `aprobador: null`, responsable de validación «Legal y/o Responsable Sanitario de FESA (por asignar)». La herramienta no autentica personas; el registro de auditoría guarda campo, valor, conteo y SKU, no persona. Deshacer revierte solo la última acción de la sesión.
3. **En el PDP.** No visible.
4. **Normativo.** No se verificó una norma que defina el responsable de contenido en tiendas en línea; el **Responsable Sanitario** de establecimientos aparece regulado en la LGS (arts. 257–260 localizados, **no leídos**): **Pendiente de validación normativa** para saber si le corresponde la ficha.
5. **Interpretación.** Quién firma qué es **[PI]**. FESA no ha asignado responsables en el repositorio; este expediente no los inventa.
6. **Riesgos.** Aprobación sin facultad; evidencia no verificable; falta de suplencia.
7. **Criterio propuesto [PI].** Tres niveles de identidad: declarada, autenticada, aprobación formal verificable; para decisiones regulatorias se propone el tercer nivel. Registro mínimo: criterio y versión, responsable y facultad, fecha, evidencia, vigencia (ver Anexo F).
8. **Alternativas.** (1) *Declaración de nombre* (barata; débil). (2) *Cuenta autenticada* (más fuerte). (3) *Firma de aprobación fuera de la herramienta registrada en el expediente* (recomendada inicialmente: no exige desarrollo).
9. **Competencia.** *Legal:* facultades y valor probatorio; *Calidad* (si FESA la designa): control documental; *Tecnología:* implementable.
10. **Resultado.** Responsable por familia; suplencias; nivel de identidad por decisión; formato de registro.

**Preguntas de resolución**
- **J.1 ¿Qué nivel de identidad exige cada tipo de decisión (aprobar un criterio, confirmar empaque, declarar OTC, autorizar excepción)?** *Propuesta:* aprobar criterios y excepciones: nivel 3; confirmaciones: nivel por decidir. *Decisión.*
- **J.2 ¿Quién es la persona facultada y su suplente por familia?** **Por definir en FESA.**
- **J.3 ¿Por cuánto tiempo se conserva la evidencia?** **Pendiente de validación normativa**; hasta entonces ningún plazo se propone.

**Objeciones.** *Legal:* «sin firma no hay aprobación». → Alternativa 3. *Tecnología:* «no hay identidad en la herramienta». → Se reconoce; es una necesidad de definición.

**Evidencia:** organigrama de facultades. **Participantes:** Legal, Calidad (si FESA la designa), Ecommerce. **Pendientes:** nombres y facultades.
**Comportamiento SmartCatalog:** exigir aprobación de autoridad; solicitar evidencia (**no existen hoy**).

---

## 6. Validación de los 47 controles por familia

**Qué es esta sección.** Resumen ejecutivo por familia (6.1) y análisis individual de cada control (6.2). Los identificadores y nombres son **exactamente** los del código (`js/regulatory.js`, versión 2). **Ningún control se aprueba, modifica ni reclasifica aquí:** las columnas «tratamiento propuesto» son hipótesis para la mesa. El inventario completo está en el Anexo A.

### 6.1 Resumen por familia

| Familia | Controles | Tema | Categorías | Tipo hoy | Base normativa posible (ver Anexo C) | Tratamiento que se propone discutir |
|---|---|---|---|---|---|---|
| REG-P | 8 | Claims prohibidos genéricos | Todas | Advertencia | LGS 270 (cosméticos) [OE]; RLGSMP 6, 9, 22 fr. VII, 44, 55, 61 [OE]; palabra por palabra [IJ] | Diferenciar por categoría; candidata a bloqueo de frase solo con base aprobada |
| REG-C | 4 | Promesas absolutas en cosméticos | cos, hig (matriz); lint solo cos | Advertencia | RLGSMP 9 fr. III, 62 [OE general]; NOM-141: texto original leído en Fase 2, vigencia del Apéndice A por confirmar (C.4) | Unificar alcance y decidir tratamiento |
| REG-M | 7 | Acción de medicamento en cosmético/higiene | cos, hig | Advertencia | LGS 270 [OE]; RLGSMP 55 fr. II, 61 fr. I [OE] | Candidata a bloqueo de frase (decisión) |
| REG-A | 5 | Afirmaciones que requieren respaldo | Todas | Advertencia | RLGSMP 7 fr. I, 9, 11 [OE general]; término [IJ] | Permitir condicionado a fuente confirmada; ajustar categorías |
| REG-X | 4 | Afirmaciones en accesorios | acc | Advertencia | RLGSMP 6 fr. I [OE]; LGS 262 si es dispositivo [IJ] | Permitir condicionado; revisar clasificación |
| REG-D | 5 | Afirmaciones en dispositivos | dis | Advertencia | RLGSMP 52–54 [OE]; LGS 262, 376 [OE] | Condicionar al registro sanitario |
| REG-E | 1 | Mención de enfermedad en accesorios | acc | Advertencia | RLGSMP 6 fr. I [OE]; clasificación [IJ] | Revisar alcance; sustituir por criterio por contexto |
| REG-B | 1 | Receta obligatoria | med | **Bloqueo** | LGS 226 [OE]; bloqueo [PI] | Mantener provisional (tipo A) |
| REG-F | 7 | Confirmación de fuente / retención | med (OTC), 6 categorías (empaque) | Revisión humana | LGS 310, RLGSMP 43–44 (med); por categoría [OE parcial] | Decidir uniformidad y rastro |
| REG-I | 1 | Datos identificativos | Todas | Informativo | No aplica norma directa; datos capturados | Mantener |
| REG-R | 4 | Propuestas de revisión | Según control | Advertencia (peso 0) | RLGSMP 9 fr. IV–V, 11, 21, 22 [OE parcial] | Confirmar o retirar |
| **Total** | **47** | | | 1 informativo, 38 advertencias, 7 revisión humana, 1 bloqueo | | |

**Conteo verificable:** P 8 + C 4 + M 7 + A 5 + X 4 + D 5 + E 1 + B 1 + F 7 + I 1 + R 4 = **47**.

### 6.2 Análisis individual

**Cómo se lee cada ficha.** Cada control tiene 22 campos. Los campos 1 a 7 salen del código y de la matriz (verificados por script contra `regulatory.js` y revisados a mano contra `logic.js`, `content.js` y `seo.js`); los campos 8 a 22 son análisis. «Sin fundamento normativo» significa que **no se identificó** una disposición expresa; no significa que no exista. Todo tratamiento y comportamiento propuesto es **hipótesis para la mesa; ninguno está aprobado**. Discrepancias generales: **D-1** (campo evaluado), **D-2** (severidad «advertencia» vs. `error`), **D-3** (cosméticos vs. higiene).


#### Familia REG-P — Claims prohibidos genéricos (8 controles)

- **Riesgo que previene:** Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar.
- **Competencia que valida:** Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial.
- **Fundamento posible (de la familia):** Texto expreso verificado y de alcance general: Reglamento de Publicidad arts. 6 (cualidades preventivas, terapéuticas… que no correspondan; propiedades de las que se carezca) y 9 (induce al error, exagera) [OE]. Por categoría: LGS art. 270 y Reglamento art. 61 (cosméticos), art. 55 (higiénicos), art. 22 fr. VII (alimentos, suplementos, bebidas), art. 44 (medicamentos a población general) [OE]. Que **esta palabra** infrinja el artículo es [IJ].


##### REG-P-001: Claim prohibido: «cura»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-001` — Claim prohibido: «cura» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bcur(?:a\|ar\|an\|as)\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | El patrón detecta «cura», «curar», «curan» y «curas»; por eso también aparece cuando «cura» es sustantivo (p. ej. descripción neutral en un accesorio de curación). Base específica: LGS art. 270 (curar, en cosméticos), Reglamento art. 22 fr. VII (curar, en alimentos, suplementos y bebidas) y art. 44 fr. I (solución definitiva, en medicamentos a población general) [OE]. En medicamentos con indicación aprobada la palabra puede ser lícita según registro [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente; [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Falsos positivos que desgastan la confianza en el aviso y llevan a ignorarlo. |
| 14. Riesgo de no aplicarlo | Que se publique una promesa de curación sin respaldo. |
| 15. Evaluación crítica del planteamiento actual | «Cura» es de los términos con mejor respaldo textual (cosméticos, alimentos y suplementos, medicamentos a público general), pero el patrón también detecta «cura» como sustantivo (p. ej. «cura» de heridas en un apósito) y se aplica igual a medicamentos con indicación registrada. |
| 16. Tratamiento propuesto | Modificar (dividir por categoría) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir en med y dis con registro; propuesta: retener la frase (no la ficha) en cos, hig, sup y beb si Legal confirma la base — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta «cura» en medicamento con indicación registrada si coincide con el registro? ¿Y en dispositivos de curación? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (dividir por categoría)», con comportamiento «Advertir en med y dis con registro». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-002: Claim prohibido: «elimina»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-002` — Claim prohibido: «elimina» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\belimin(?:a\|an\|ar)\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | No aparece como término expreso en los artículos verificados. «Elimina bacterias u olores» puede ser una función descriptiva legítima en higiene o desinfección; «elimina la enfermedad» no. **Propuesta de división** por objeto de la acción (olor, microorganismo, enfermedad) [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Revisiones innecesarias en higiene y desinfección. |
| 14. Riesgo de no aplicarlo | Que «elimina la infección» o «elimina el 99.9% de los gérmenes» se publique sin prueba. |
| 15. Evaluación crítica del planteamiento actual | El verbo «elimina» describe funciones legítimas (olores, residuos, microorganismos en un desinfectante) y también promesas inadmisibles (enfermedad, arrugas, manchas); el control no distingue el objeto. |
| 16. Tratamiento propuesto | Dividir por objeto de la acción (olor/residuo, microorganismo, enfermedad, signo cosmético) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada si el objeto es microorganismo o enfermedad — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué objetos de «elimina» son descriptivos y cuáles requieren sustento documentado, por categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Dividir por objeto de la acción (olor/residuo, microorganismo, enfermedad, signo cosmético)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-003: Claim prohibido: «previene»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-003` — Claim prohibido: «previene» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bprevien(?:e\|en)\b\|\bprevenir\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | El Reglamento nombra expresamente la cualidad «preventiva» no correspondiente (art. 6 fr. I; arts. 55 fr. II, 61 fr. I y 22 fr. VII) [OE]. Matiz: la definición legal de cosmético (LGS art. 269) incluye «atenuar o prevenir deficiencias o alteraciones en el funcionamiento de la piel sana» [OE]; por tanto una prohibición absoluta de «previene» en cosméticos podría exceder el texto. **Debe decidirlo Legal.** |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Bloquear indicaciones autorizadas de un medicamento OTC. |
| 14. Riesgo de no aplicarlo | Que un suplemento o cosmético prometa prevenir una enfermedad. |
| 15. Evaluación crítica del planteamiento actual | «Previene» atribuye cualidad preventiva: prohibida expresamente para cosméticos y alimentos/suplementos; para medicamentos y algunos dispositivos puede ser indicación autorizada. Coincide también con usos neutros («previene derrames»). |
| 16. Tratamiento propuesto | Modificar (condicionar a categoría y a indicación registrada) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada en sup, beb, cos e hig; permitir solo si coincide con el texto registrado en med y dis — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Cómo se acredita que «previene X» coincide con la indicación autorizada del medicamento o dispositivo? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (condicionar a categoría y a indicación registrada)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-004: Claim prohibido: «garantiza»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-004` — Claim prohibido: «garantiza» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bgarantiz(?:a\|an\|ado\|ada\|ados\|adas)\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Una garantía es una promesa de resultado; base: art. 9 fr. I y III [IJ]. Los sinónimos («asegura») no están en la lista. Distinguir garantía comercial (devolución) de garantía de eficacia: la lista hoy no los distingue. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Confundir garantía comercial con garantía de resultado sanitario. |
| 14. Riesgo de no aplicarlo | Que se prometa un efecto asegurado. |
| 15. Evaluación crítica del planteamiento actual | «Garantiza» se refiere a resultado garantizado (inadmisible sin respaldo comprobable, LFPC 32); su uso como garantía comercial del proveedor es distinto y legítimo, y el patrón solo detecta la forma verbal. |
| 16. Tratamiento propuesto | Mantener con aclaración de alcance — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿La garantía comercial («garantizamos la devolución») queda fuera del control? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener con aclaración de alcance», con comportamiento «Advertir». Severidad propuesta: **media** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-005: Claim prohibido: «100% efectivo»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-005` — Claim prohibido: «100% efectivo» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/100\s?%\s*efectiv[oa]/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Porcentajes absolutos de eficacia: art. 9 fr. III (exagerar) y art. 11 (comprobación) [IJ]. El patrón exige «100% efectivo/a»; otras expresiones equivalentes («totalmente eficaz») no están. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Falsa sensación de cobertura completa. |
| 14. Riesgo de no aplicarlo | Que una afirmación de eficacia absoluta se publique. |
| 15. Evaluación crítica del planteamiento actual | Es una expresión exagerada y absoluta; el patrón solo detecta «100% efectivo/a», no variantes («totalmente efectivo», «99%», «eficacia absoluta»; parte de ellas las cubre REG-R-004). |
| 16. Tratamiento propuesto | Mantener; ampliar variantes solo tras decisión — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta alguna cifra de eficacia solo con estudio citado? ¿Quién valida la cifra? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener; ampliar variantes solo tras decisión», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-006: Claim prohibido: «el mejor»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-006` — Claim prohibido: «el mejor» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b(?:el\|la\|los\|las)\s+mejor(?:es)?\b\|\bmejor opción\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Superlativo de superioridad. Base: art. 9 fr. III y V (exageración; comparaciones) [IJ]. El patrón incluye «el/la/los/las mejor(es)» y «mejor opción»: da falsos positivos en frases neutras («el mejor momento para usarlo»). La mesa debe decidir si es un asunto regulatorio o de estilo/veracidad comercial [PI/BP]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Tratar una práctica editorial como si fuera prohibición legal. |
| 14. Riesgo de no aplicarlo | Que se publique una comparación de superioridad sin prueba. |
| 15. Evaluación crítica del planteamiento actual | Es una afirmación subjetiva/comparativa; no consta como prohibición sanitaria expresa; su análisis es de publicidad comparativa y veracidad (LFPC 32; RLGSMP 9 fr. V solo para comparaciones de productos con ingredientes distintos). El patrón también detecta usos inocuos («los mejores precios»). |
| 16. Tratamiento propuesto | Modificar (reclasificar como [BP]/[IJ], no como prohibición sanitaria) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿«El mejor» es una afirmación a evitar por política interna o una infracción en sí? ¿Con qué evidencia podría usarse? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (reclasificar como [BP]/[IJ], no como prohibición sanitaria)», con comportamiento «Advertir». Severidad propuesta: **baja** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-007: Claim prohibido: «sin efectos secundarios»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-007` — Claim prohibido: «sin efectos secundarios» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/sin efectos secundarios/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Afirmar ausencia de efectos secundarios puede ocultar contraindicaciones (art. 9 fr. II) [OE general]. Es de especial relevancia en medicamentos y suplementos [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Casi ninguno; posible falso positivo en dispositivos mecánicos. |
| 14. Riesgo de no aplicarlo | Ocultar riesgos conocidos. |
| 15. Evaluación crítica del planteamiento actual | Contradice el deber de informar contraindicaciones y riesgos; «sin efectos secundarios» es difícil de comprobar para cualquier medicamento o suplemento. Es de los términos con mejor justificación. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada; candidata a retención de la frase en med, sup y beb — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se retiene la frase o solo se advierte? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-P-008: Claim prohibido: «sustituye»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-P-008` — Claim prohibido: «sustituye» |
| 2. Familia | REG-P — Claims prohibidos genéricos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bsustituy(?:e\|en)\b\|\bsustituir\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. Efecto: Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción declarada en `regulatory.js`: «No se publica; se avisa en la evaluación y en el CSV de Magento». **Corrección Borrador 5.1 (A-05):** lo verificado en la Fase 5 es distinto: el texto **sí se publica** y la fila **sí se exporta**; solo se avisa (CLM-001 como error en Calidad y Contenido). Con `excLenguaje` activo la fila se excluye únicamente si `lint` detecta el término (N-7, F3-06). Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Tres lecturas: (a) en medicamentos, solo los genéricos intercambiables pueden inducir la idea de «sustitutivo del producto original» (Reglamento art. 50 fr. III) [OE]; (b) en alimentos y suplementos, afirmar que llenan por sí solos los requerimientos nutricionales (art. 22 fr. II) [OE]; (c) «sustituir» como verbo neutral («sustituir el filtro») en accesorios: falso positivo. Se propone **dividir** por contexto. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar descripciones neutras de accesorios. |
| 14. Riesgo de no aplicarlo | Que se sugiera que el producto reemplaza tratamiento médico o alimentación. |
| 15. Evaluación crítica del planteamiento actual | «Sustituye» tiene sentidos distintos: sustitución de alimentos o de tratamiento médico (inadmisible), y sustitución de un producto de marca por un genérico (restringida por el art. 50 del Reglamento de Publicidad) o de una pieza de repuesto (neutro). |
| 16. Tratamiento propuesto | Dividir por sentido — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada en sup y med — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS sobre el término por categoría; ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |
| 20. Área competente para validar | Legal y Responsable Sanitario / Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué sentidos de «sustituye» son aceptables por categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Dividir por sentido», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-C — Promesas absolutas en cosméticos (4 controles)

- **Riesgo que previene:** Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso.
- **Competencia que valida:** Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia).
- **Fundamento posible (de la familia):** Reglamento de Publicidad art. 9 fr. I y III (error, exageración) y art. 62 (tratamiento cosmético: apegarse a la finalidad de uso) [OE de alcance general]. La NOM-141-SSA1/SCFI-2012 que cita el código: texto original leído en la Fase 2 (numerales en C.4); **vigencia consolidada y aplicación a la ficha en línea siguen pendientes**.

- **Estado de la NOM-141-SSA1/SCFI-2012 (verificado Fase 4):** la ficha oficial de la Secretaría de Economía (PLATIICA, consultada 2026-12-16) la lista como **vigente**, publicada en el DOF el 19-09-2012 y en vigor desde 18-12-2012; el texto de modificación publicado en el DOF del 14-02-2014 cambia los numerales 5.1.1, 5.1.10.2.2, 5.2.6, 5.3.1 y 5.3.7.18, el segundo transitorio y el Apéndice Normativo A «Protectores solares». El texto de esa modificación que se obtuvo reproduce, del Apéndice A, solo el numeral A.4.1; por eso las citas de A.1.1.2.1, A.1.1.2.2, A.1.2 y A.2.2.1 provienen del **texto original** y **no se pudo comprobar con un texto consolidado** que sigan idénticas. Es una reserva, no una conclusión de cambio.


##### REG-C-001: Cosmético, promesa absoluta: «bloqueador solar»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-C-001` — Cosmético, promesa absoluta: «bloqueador solar» |
| 2. Familia | REG-C — Cosméticos: promesas absolutas |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bbloqueador(?:es)?\b\|\bbloqueante(?:s)?\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos: sin promesas absolutas de protección. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. **Específica:** El nombre dice «bloqueador solar»; el patrón detecta «bloqueador/bloqueante» en general. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Promete bloqueo total de la radiación. **Fase 2:** el texto original de la NOM-141-SSA1/SCFI-2012 (DOF 19-09-2012), Apéndice A, numeral A.1.1.2.1, dice que no deben hacerse declaraciones de protección al 100 % frente a la radiación UV «(como «bloqueador o bloqueante solar» o «protección total»)». Es una disposición sobre la **etiqueta** [OE para etiqueta]; su aplicación a la ficha en línea es [IJ]. **Reserva de vigencia:** la modificación DOF 14-02-2014 reemplazó texto del Apéndice A; no se verificó que A.1.1.2.1 conserve esa redacción (**Pendiente de validación normativa**). Base general adicional: RLGSMP art. 9 [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar textos de otros productos. |
| 14. Riesgo de no aplicarlo | Que se prometa bloqueo total de radiación. |
| 15. Evaluación crítica del planteamiento actual | El patrón detecta «bloqueador/bloqueante» aunque el nombre del control dice «bloqueador solar»; es más amplio que su nombre (p. ej. «bloqueante» en otro contexto). Alineado con la prohibición de declarar bloqueo total de la radiación. |
| 16. Tratamiento propuesto | Modificar (alinear nombre y patrón; condicionar a protectores solares) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Para duraciones o protección: prueba documentada del producto. |
| 19. Evidencia necesaria | Prueba de FPS y duración (si existe); decisión de RS sobre el texto de la NOM-141 que corresponde aplicar a la ficha. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios; Legal para el alcance de la NOM. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se limita al contexto de protector solar o a toda la categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (alinear nombre y patrón; condicionar a protectores solares)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: NOM-141-SSA1/SCFI-2012, **sin numerales**.. |


##### REG-C-002: Cosmético, promesa absoluta: «protección total o al 100%»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-C-002` — Cosmético, promesa absoluta: «protección total o al 100%» |
| 2. Familia | REG-C — Cosméticos: promesas absolutas |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bprotecci[oó]n total\b\|\bprotecci[oó]n al 100\s?%\|\b100\s?% de protecci[oó]n\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos: sin promesas absolutas de protección. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Promesa de protección absoluta; art. 9 fr. III [IJ]. **Fase 2:** NOM-141 original, Apéndice A, A.1.1.2.1 menciona expresamente «protección total» y A.1.2 exige advertir que no constituyen protección al 100 % (misma reserva de vigencia y de aplicación a la etiqueta que en REG-C-001). Más defendible que REG-C-001 por su carácter absoluto, no por el producto. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| 13. Riesgo de aplicarlo incorrectamente | Pocos falsos positivos. |
| 14. Riesgo de no aplicarlo | Que se prometa protección absoluta. |
| 15. Evaluación crítica del planteamiento actual | Complementa a C-001: protección total o al 100% contradice el sentido de las declaraciones de FPS. Es el control con mejor respaldo documental de la familia (texto original del Apéndice A). |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; candidata a retención de la frase si Legal confirma la base — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Para duraciones o protección: prueba documentada del producto. |
| 19. Evidencia necesaria | Prueba de FPS y duración (si existe); decisión de RS sobre el texto de la NOM-141 que corresponde aplicar a la ficha. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios; Legal para el alcance de la NOM. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta retener la frase o solo advertir? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación.. |


##### REG-C-003: Cosmético, promesa absoluta: «todo el día»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-C-003` — Cosmético, promesa absoluta: «todo el día» |
| 2. Familia | REG-C — Cosméticos: promesas absolutas |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\btodo el d[ií]a\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos: sin promesas absolutas de protección. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Duración de efecto sin límite verificable: art. 9 fr. III y art. 11 [IJ]. **Fase 2:** NOM-141 original, A.1.1.2.2, ejemplifica como declaración no admisible «prevención durante todo el día» al afirmar que no es necesario repetir la aplicación (misma reserva de vigencia). Puede coexistir con una prueba de duración documentada; el control no distingue. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar fichas de hidratantes y desodorantes con prueba. |
| 14. Riesgo de no aplicarlo | Que se anuncie protección continua sin reaplicar. |
| 15. Evaluación crítica del planteamiento actual | «Todo el día» puede describir duración de uso o de efecto; solo en protectores solares equivale a la declaración que A.1.1.2.2 ejemplifica como no admisible. Fuera de ese contexto (hidratación, desodorante) puede ser descriptivo con prueba. |
| 16. Tratamiento propuesto | Modificar (condicionar a protectores solares y a prueba de duración) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir evidencia de duración fuera de protectores solares — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Para duraciones o protección: prueba documentada del producto. |
| 19. Evidencia necesaria | Prueba de FPS y duración (si existe); decisión de RS sobre el texto de la NOM-141 que corresponde aplicar a la ficha. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios; Legal para el alcance de la NOM. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué evidencia de duración bastaría para productos no solares? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (condicionar a protectores solares y a prueba de duración)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación.. |


##### REG-C-004: Cosmético, promesa absoluta: «sin reaplicar»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-C-004` — Cosmético, promesa absoluta: «sin reaplicar» |
| 2. Familia | REG-C — Cosméticos: promesas absolutas |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bsin (?:necesidad de )?reaplicar\b\|\bno (?:necesitas\|requiere) reaplicar\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos: sin promesas absolutas de protección. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-2:** la matriz la llama «advertencia»; el evaluador emite `error` (peso alto) para `language-claim` (Anexo G #16); `error` degrada a warning si el contexto no está confirmado o la regla es provisional. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | **Fase 2:** NOM-141 original, numeral 5.1.8.3.2: en protectores solares debe indicarse repetir con frecuencia la aplicación para mantener la protección; A.1.1.2.2: no declarar que no es necesario repetirla [OE para etiqueta; reserva de vigencia]. Puede inducir a omitir una precaución de uso; qué instrucción de reaplicación corresponde a cada producto lo define el empaque y Regulatorio [IJ]. Base específica: Pendiente de validación normativa. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| 13. Riesgo de aplicarlo incorrectamente | Doble aviso por la misma frase. |
| 14. Riesgo de no aplicarlo | Que se omita la recomendación de reaplicar. |
| 15. Evaluación crítica del planteamiento actual | Reiteración de C-003 enfocada en «no necesitas reaplicar»: coincide con el ejemplo de la norma de que no es necesario repetir la aplicación. Duplica parcialmente C-003. |
| 16. Tratamiento propuesto | Fusionar con C-003 (propuesta) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Para duraciones o protección: prueba documentada del producto. |
| 19. Evidencia necesaria | Prueba de FPS y duración (si existe); decisión de RS sobre el texto de la NOM-141 que corresponde aplicar a la ficha. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios; Legal para el alcance de la NOM. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Conviene fusionar C-003 y C-004 en un control sobre «promesas de duración sin reaplicar»? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Fusionar con C-003 (propuesta)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación.. |


#### Familia REG-M — Acción de medicamento en cosméticos o higiene (7 controles)

- **Riesgo que previene:** Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar).
- **Competencia que valida:** Legal (base y alcance) y Responsable Sanitario (términos).
- **Fundamento posible (de la familia):** Texto expreso verificado: LGS art. 270 («No podrán atribuirse a los productos cosméticos acciones propias de los medicamentos, tales como curar o ser una solución definitiva de enfermedades, regular el peso o combatir la obesidad… en el nombre, indicaciones, instrucciones para su empleo o publicidad») [OE]; Reglamento art. 61 fr. I (perfumería y belleza: no atribuir cualidades terapéuticas, preventivas o rehabilitatorias) [OE]; art. 55 fr. II (higiénicos: no atribuir cualidades preventivas, terapéuticas o rehabilitatorias en el tratamiento de una enfermedad, salvo comprobación plena) [OE]. Que **este término** sea «acción propia de medicamento» es [IJ]. El código cita la NOM-141 (sin verificar); el texto expreso verificado es otro: la mesa decide qué base se acredita.


##### REG-M-001: Cosmético o higiene, acción de medicamento: «trata»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-001` — Cosmético o higiene, acción de medicamento: «trata» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\btrat(?:a\|an\|ar)\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Trata» es la expresión central de la acción de medicamento; art. 270 LGS [OE]. Debe verificarse si el detector distingue el uso terapéutico de otros usos del verbo («trata de…» en sentido no terapéutico). |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Marcar usos no terapéuticos de «trata». |
| 14. Riesgo de no aplicarlo | Que un cosmético publique acción terapéutica. |
| 15. Evaluación crítica del planteamiento actual | «Trata» es la expresión central de acción de medicamento, pero el verbo tiene usos no terapéuticos; en higiene el art. 55 admite una excepción por comprobación plena que el control no contempla. |
| 16. Tratamiento propuesto | Modificar (condicionar a contexto terapéutico) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta «trata» con respaldo en higiene (art. 55) y qué respaldo? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (condicionar a contexto terapéutico)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-002: Cosmético o higiene, acción de medicamento: «medicinal»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-002` — Cosmético o higiene, acción de medicamento: «medicinal» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bmedicinal(?:es)?\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Medicinal» sugiere calidad de medicamento; art. 270 y art. 61 fr. I [IJ]. Para plantas «medicinales» como ingrediente, debe decidirse el contexto. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Marcar nombres de marca. |
| 14. Riesgo de no aplicarlo | Que un cosmético parezca medicamento. |
| 15. Evaluación crítica del planteamiento actual | «Medicinal» atribuye carácter de medicamento; en cosméticos suele ser un claim engañoso; en productos de higiene puede aparecer en nombres de marca. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué hacer con nombres de marca que incluyan el término? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-003: Cosmético o higiene, acción de medicamento: «terapéutico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-003` — Cosmético o higiene, acción de medicamento: «terapéutico» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bterap[eé]utic[oa]s?\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | El mismo término está en REG-X-003 (accesorios). «Terapéutico» es literal en art. 61 fr. I y 55 fr. II [OE]. Un mismo término aparece en dos familias con categorías distintas: puede unificarse en el criterio. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Que un cosmético atribuya efecto terapéutico. |
| 15. Evaluación crítica del planteamiento actual | «Terapéutico» es atributo reservado a medicamentos y a algunos dispositivos; REG-X-003 lo repite para accesorios. En cosméticos choca con el art. 61 fr. I del Reglamento de Publicidad. |
| 16. Tratamiento propuesto | Mantener; coordinar con X-003 — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; candidata a retención en cos — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se unifica el término entre M-003 y X-003 con diferencia por categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener; coordinar con X-003», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-004: Cosmético o higiene, acción de medicamento: «antiinflamatorio»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-004` — Cosmético o higiene, acción de medicamento: «antiinflamatorio» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bantiinflamatori[oa]s?\b\|\bdesinflam\w+/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Acción farmacológica; art. 270 y 61 fr. I [IJ]. No hay texto expreso del término. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Falsos positivos por la raíz «desinflam». |
| 14. Riesgo de no aplicarlo | Que un cosmético prometa acción antiinflamatoria. |
| 15. Evaluación crítica del planteamiento actual | «Antiinflamatorio/desinflama» es acción farmacológica; el patrón también detecta «desinflama*» en contextos descriptivos (p. ej., «desinflama la bolsa de aire»). |
| 16. Tratamiento propuesto | Modificar — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué términos adyacentes (p. ej. «calmante») caben? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-005: Cosmético o higiene, acción de medicamento: «cicatrizante»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-005` — Cosmético o higiene, acción de medicamento: «cicatrizante» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bcicatriz\w*/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. **Específica:** El patrón `cicatriz*` detecta también «cicatrices» como apariencia. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Acción de curación de heridas; art. 270 [IJ]. **Alcance real del patrón:** `\bcicatriz\w*` también detecta «cicatriz» y «cicatrices» (p. ej. «reduce la apariencia de cicatrices», «para cicatrices»), es decir, declaraciones sobre la **apariencia** de cicatrices, además de «cicatrizante/cicatrizar»; la mesa debe decidir si ambas se tratan igual. NOM-141 original 5.1.9.2: no atribuir a cosméticos acciones propias de medicamentos [OE para etiqueta]. Es un término de dermocosmética de uso extendido: requiere decisión explícita de Legal y RS. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Marcar «mejora la apariencia de cicatrices». |
| 14. Riesgo de no aplicarlo | Que un cosmético prometa curar o cerrar heridas. |
| 15. Evaluación crítica del planteamiento actual | «Cicatriz*» detecta tanto la acción cicatrizante (medicamento) como la apariencia de cicatrices (cosmético permitido con respaldo); el control no los distingue. Hallazgo G#25. |
| 16. Tratamiento propuesto | Dividir (acción cicatrizante vs. apariencia de cicatriz) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; la mesa decide si la apariencia requiere respaldo — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿La «apariencia de cicatrices» es claim cosmético permitido, condicionado o prohibido? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Dividir (acción cicatrizante vs. apariencia de cicatriz)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-006: Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-006` — Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bantibi[oó]tic[oa]s?\b\|\bantimic[oó]tic[oa]s?\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Agrupa dos términos (antibiótico, antimicótico) en un solo control: **propuesta de dividir** para que cada uno tenga su propia decisión. Acciones propias de medicamentos: art. 270 [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Bajo (nombre de ingrediente en lista INCI no aplica a estos términos). |
| 14. Riesgo de no aplicarlo | Que un producto no medicamento prometa acción antimicrobiana de medicamento. |
| 15. Evaluación crítica del planteamiento actual | Antibiótico/antimicótico son categorías de medicamento; en cosméticos o higiene indican acción terapéutica. Término claro y con riesgo alto. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; candidata a retención de la frase en cos e hig — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Y «antibacterial» en higiene (no cubierto por el patrón)? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


##### REG-M-007: Cosmético o higiene, acción de medicamento: «enfermedad de la piel»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-M-007` — Cosmético o higiene, acción de medicamento: «enfermedad de la piel» |
| 2. Familia | REG-M — Cosméticos e higiene: acción de medicamento |
| 3. Categorías afectadas | Dermocosméticos/cosméticos, Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b(?:dermatitis\|psoriasis\|rosacea\|rosácea\|eczema\|eccema)\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). Efecto: Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Cosméticos e higiene: no se atribuyen acciones de medicamentos. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **D-3:** la matriz aplica a cosméticos e higiene; el aviso (CON-010/CON-013) opera solo en cosméticos y el descarte de FAQ en ambos. **Específica:** El nombre dice «enfermedad de la piel»; el patrón solo detecta seis términos (dermatitis, psoriasis, rosácea, eczema, eccema). |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Nombrar enfermedades de la piel relaciona el producto con tratamiento; art. 270 y 61 fr. I [IJ]. El patrón detecta solo dermatitis, psoriasis, rosácea/rosacea y eczema/eccema (no «acné», «vitiligo», «micosis», etc.). NOM-141 original 5.1.9.2 [OE para etiqueta]. Puede coincidir con REG-E-001 (accesorios). |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| 13. Riesgo de aplicarlo incorrectamente | Marcar ingredientes para piel con tendencia a… sin atribuir tratamiento. |
| 14. Riesgo de no aplicarlo | Que un cosmético sugiera tratar una enfermedad. |
| 15. Evaluación crítica del planteamiento actual | Lista cerrada de seis enfermedades de piel (dermatitis, psoriasis, rosácea, eczema/eccema); el nombre del control dice «enfermedad de la piel», pero solo detecta esos términos. Sirve para detectar atribución terapéutica, no para listar todas las enfermedades. |
| 16. Tratamiento propuesto | Modificar (aclarar nombre; decidir si se amplía) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). El respaldo debe ser la autorización de producto o la decisión de RS de que el término no atribuye acción de medicamento. |
| 19. Evidencia necesaria | Autorización del producto (cosmético: aviso de funcionamiento/etiqueta); criterio de RS. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿La mera mención de la enfermedad (p. ej. «apta para piel con dermatitis») es claim? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (aclarar nombre; decidir si se amplía)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación.. |


#### Familia REG-A — Afirmaciones que requieren respaldo (5 controles)

- **Riesgo que previene:** Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde.
- **Competencia que valida:** Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente).
- **Fundamento posible (de la familia):** Reglamento de Publicidad art. 7 fr. I (propiedades reales o reconocidas), art. 9 (comprobabilidad) y art. 11 (el anunciante debe poder comprobar) [OE de alcance general]. Que el término concreto requiera respaldo, y de qué tipo, es [IJ]/[PI].


##### REG-A-001: Afirmación que requiere respaldo: «para piel sensible»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-A-001` — Afirmación que requiere respaldo: «para piel sensible» |
| 2. Familia | REG-A — Afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/piel sensible/i`. Solo si el empaque o la ficha de origen lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Afirma tolerancia en una población; el respaldo típico es una prueba o criterio técnico, no solo el empaque; cuál debe exigirse es [PI]/[IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente; [PI] política interna propuesta. |
| 12. Problema que busca prevenir | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| 13. Riesgo de aplicarlo incorrectamente | Aviso en categorías ajenas. |
| 14. Riesgo de no aplicarlo | Que se afirme tolerancia sin respaldo. |
| 15. Evaluación crítica del planteamiento actual | «Piel sensible» es una afirmación de dermocosmética con respaldo típico en pruebas; se aplica a todas las categorías aunque es propia de cosméticos e higiene. |
| 16. Tratamiento propuesto | Modificar (limitar categorías) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: documento citado en la columna «Evidencia». |
| 19. Evidencia necesaria | Empaque o ficha de origen; para pruebas de tolerancia o comedogenicidad, el informe del fabricante. Evidencia declarada en el código: Empaque o ficha de origen. |
| 20. Área competente para validar | Asuntos Regulatorios y Calidad; RS si afecta salud. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué documento acredita «para piel sensible»? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (limitar categorías)», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-A-002: Afirmación que requiere respaldo: «hidratación intensa»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-A-002` — Afirmación que requiere respaldo: «hidratación intensa» |
| 2. Familia | REG-A — Afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/hidratación intensa/i`. Solo si el empaque o la ficha de origen lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Intensa» es un cuantificador no medible por sí mismo; art. 9 fr. III [IJ]. Respaldo: empaque o ficha. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Claim de eficacia sin prueba. |
| 15. Evaluación crítica del planteamiento actual | «Hidratación intensa» es claim cosmético con respaldo por pruebas instrumentales; el adjetivo «intensa» es exagerado si no hay prueba. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: documento citado en la columna «Evidencia». |
| 19. Evidencia necesaria | Empaque o ficha de origen; para pruebas de tolerancia o comedogenicidad, el informe del fabricante. Evidencia declarada en el código: Empaque o ficha de origen. |
| 20. Área competente para validar | Asuntos Regulatorios y Calidad; RS si afecta salud. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta lo que diga el empaque como suficiente? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-A-003: Afirmación que requiere respaldo: «no comedogénico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-A-003` — Afirmación que requiere respaldo: «no comedogénico» |
| 2. Familia | REG-A — Afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/comedog/i`. Solo si el empaque o la ficha de origen lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Afirmación técnica (no obstruye poros) que normalmente depende de una prueba; qué prueba, [IJ] por RS. Propuesta: exigir evidencia referenciada y no solo empaque. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar descripciones neutras. |
| 14. Riesgo de no aplicarlo | Que se afirme una propiedad sin ensayo. |
| 15. Evaluación crítica del planteamiento actual | «No comedogénico» es afirmación que requiere prueba específica; la detección es por la raíz «comedog», que también detecta «comedogénico» sin negación. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: documento citado en la columna «Evidencia». |
| 19. Evidencia necesaria | Empaque o ficha de origen; para pruebas de tolerancia o comedogenicidad, el informe del fabricante. Evidencia declarada en el código: Empaque o ficha de origen. |
| 20. Área competente para validar | Asuntos Regulatorios y Calidad; RS si afecta salud. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué prueba acredita «no comedogénico»? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-A-004: Afirmación que requiere respaldo: «alta precisión»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-A-004` — Afirmación que requiere respaldo: «alta precisión» |
| 2. Familia | REG-A — Afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/alta precisión/i`. Solo si el empaque o la ficha de origen lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Más propia de dispositivos de medición que de otras categorías; el control aplica a todas: **proponer reasignar** a dispositivos y accesorios. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| 13. Riesgo de aplicarlo incorrectamente | Ruido en categorías ajenas. |
| 14. Riesgo de no aplicarlo | Que un medidor prometa una exactitud no certificada. |
| 15. Evaluación crítica del planteamiento actual | «Alta precisión» afecta sobre todo a dispositivos de medición, no a todas las categorías; aplicar a todas genera ruido. |
| 16. Tratamiento propuesto | Modificar (limitar a dis y acc) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente (registro o ficha) — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: documento citado en la columna «Evidencia». |
| 19. Evidencia necesaria | Empaque o ficha de origen; para pruebas de tolerancia o comedogenicidad, el informe del fabricante. Evidencia declarada en el código: Empaque o ficha de origen. |
| 20. Área competente para validar | Asuntos Regulatorios y Calidad; RS si afecta salud. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Quién acredita la exactitud declarada? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (limitar a dis y acc)», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-A-005: Afirmación que requiere respaldo: «absorción rápida»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-A-005` — Afirmación que requiere respaldo: «absorción rápida» |
| 2. Familia | REG-A — Afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/absorción rápida/i`. Solo si el empaque o la ficha de origen lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Característica de formulación (cosméticos); depende de ficha técnica o empaque. Aplica a todas, aunque su sentido es cosmético: ajustar categorías. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Atribuir propiedad sin prueba. |
| 15. Evaluación crítica del planteamiento actual | «Absorción rápida» es claim de producto (cosmético o medicamento tópico); respaldo por prueba; riesgo sanitario bajo-medio. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: documento citado en la columna «Evidencia». |
| 19. Evidencia necesaria | Empaque o ficha de origen; para pruebas de tolerancia o comedogenicidad, el informe del fabricante. Evidencia declarada en el código: Empaque o ficha de origen. |
| 20. Área competente para validar | Asuntos Regulatorios y Calidad; RS si afecta salud. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Requiere prueba documental o basta empaque? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-X — Afirmaciones en accesorios (4 controles)

- **Riesgo que previene:** Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación.
- **Competencia que valida:** Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal.
- **Fundamento posible (de la familia):** Reglamento art. 6 fr. I [OE general]. Si el accesorio es ortesis o equipo, aplicaría LGS art. 262 (dispositivos médicos) y Reglamento arts. 52–53 [OE] — **esa clasificación es [IJ]** y es el bloque A.


##### REG-X-001: Afirmación que requiere respaldo: «alivia»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-X-001` — Afirmación que requiere respaldo: «alivia» |
| 2. Familia | REG-X — Accesorios: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\baliv(?:ia\|io\|ian\|iar\|ios)\b/i`. Solo si el empaque lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Alivia» es una acción sintomática; para un accesorio puede ser legítima si el empaque lo declara; en caso contrario es acción terapéutica (art. 6 fr. I) [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Que un accesorio prometa alivio sin autorización. |
| 15. Evaluación crítica del planteamiento actual | «Alivia» implica efecto terapéutico sobre una dolencia; en un accesorio puede sugerir dispositivo o medicamento. Es de las palabras más sensibles de la familia. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada y confirmación de empaque — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: empaque o documentación del producto y confirmación de clasificación. |
| 19. Evidencia necesaria | Empaque y clasificación del producto confirmada por Asuntos Regulatorios. Evidencia declarada en el código: Empaque. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Cuándo un accesorio que «alivia» pasa a ser dispositivo? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-X-002: Afirmación que requiere respaldo: «corrige»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-X-002` — Afirmación que requiere respaldo: «corrige» |
| 2. Familia | REG-X — Accesorios: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bcorrig\w+/i`. Solo si el empaque lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **Específica:** El patrón `corrig\w+` es más amplio que su descripción. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Corrige» (postura, deformidad) sugiere acción ortopédica; podría implicar dispositivo médico (LGS art. 262) [IJ]. Clasificación del producto es el punto de partida. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| 13. Riesgo de aplicarlo incorrectamente | Falsos positivos. |
| 14. Riesgo de no aplicarlo | Que un accesorio actúe como dispositivo sin registro. |
| 15. Evaluación crítica del planteamiento actual | El patrón `\bcorrig\w+` es amplio (corrige, corrector, corrigiendo) y puede detectar usos no sanitarios («corrige postura al sentarse»); la implicación ortopédica depende de la clasificación. |
| 16. Tratamiento propuesto | Modificar (acotar; condicionar a clasificación) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: empaque o documentación del producto y confirmación de clasificación. |
| 19. Evidencia necesaria | Empaque y clasificación del producto confirmada por Asuntos Regulatorios. Evidencia declarada en el código: Empaque. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué evidencia determina que «corrige» es ortopédico? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (acotar; condicionar a clasificación)», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-X-003: Afirmación que requiere respaldo: «terapéutico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-X-003` — Afirmación que requiere respaldo: «terapéutico» |
| 2. Familia | REG-X — Accesorios: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bterap[eé]utic\w*/i`. Solo si el empaque lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Coincide en término con REG-M-003 (cos/hig). En accesorios, «terapéutico» sugiere uso terapéutico no registrado [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| 13. Riesgo de aplicarlo incorrectamente | Doble regla. |
| 14. Riesgo de no aplicarlo | Que se atribuya efecto terapéutico. |
| 15. Evaluación crítica del planteamiento actual | Duplica M-003 («terapéutico») para accesorios; si el accesorio es terapéutico, probablemente es dispositivo. |
| 16. Tratamiento propuesto | Fusionar con M-003 — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: empaque o documentación del producto y confirmación de clasificación. |
| 19. Evidencia necesaria | Empaque y clasificación del producto confirmada por Asuntos Regulatorios. Evidencia declarada en el código: Empaque. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se fusiona con M-003 o se mantiene por categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Fusionar con M-003», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-X-004: Afirmación que requiere respaldo: «ortopédico profesional»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-X-004` — Afirmación que requiere respaldo: «ortopédico profesional» |
| 2. Familia | REG-X — Accesorios: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bortop[eé]dic[oa]s? profesional/i`. Solo si el empaque lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | «Ortopédico profesional» afirma una calidad de aparato; puede corresponder a ortesis (art. 262 fr. II) [IJ]; depende de la clasificación y del registro. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Que un accesorio aparente uso profesional. |
| 15. Evaluación crítica del planteamiento actual | «Ortopédico profesional» sugiere uso clínico; es término de calidad que podría implicar clasificación como dispositivo. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: empaque o documentación del producto y confirmación de clasificación. |
| 19. Evidencia necesaria | Empaque y clasificación del producto confirmada por Asuntos Regulatorios. Evidencia declarada en el código: Empaque. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué evidencia respalda «uso profesional»? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-D — Afirmaciones en dispositivos médicos (5 controles)

- **Riesgo que previene:** Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara.
- **Competencia que valida:** Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal.
- **Fundamento posible (de la familia):** LGS art. 262 (dispositivos médicos) y art. 376 (registro, salvo bajo riesgo determinados) [OE]; Reglamento arts. 52–54 (publicidad conforme a características y fines del registro; bases de publicidad; mensajes que eviten autotratamiento) [OE]. Qué estudio respalda «validado clínicamente» [IJ] / Pendiente de validación normativa (Reglamento de Insumos no obtenido).


##### REG-D-001: Afirmación que requiere respaldo: «clínicamente validado»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-D-001` — Afirmación que requiere respaldo: «clínicamente validado» |
| 2. Familia | REG-D — Dispositivos: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bcl[ií]nicamente (?:validad\|probad\|comprobad)\w*/i`. Solo si el empaque o el registro sanitario lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Afirma una validación; art. 52 (publicidad conforme a los fines del registro) [OE]. Respaldo: registro o estudio referenciado. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Afirmar validación inexistente. |
| 15. Evaluación crítica del planteamiento actual | «Clínicamente validado» requiere estudio o certificado; para dispositivos con registro puede constar en la documentación. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: registro sanitario o instrucciones de uso. |
| 19. Evidencia necesaria | Registro sanitario vigente y texto de instrucciones de uso. Evidencia declarada en el código: Empaque o registro sanitario. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se acepta cita del documento de registro? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-D-002: Afirmación que requiere respaldo: «precisión clínica»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-D-002` — Afirmación que requiere respaldo: «precisión clínica» |
| 2. Familia | REG-D — Dispositivos: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bprecisi[oó]n cl[ií]nica\b/i`. Solo si el empaque o el registro sanitario lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: «Precisión clínica» sugiere desempeño comparable con un estándar clínico; respaldo: estudio o registro (Pendiente de validación normativa: criterios de desempeño). |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Afirmar exactitud sin soporte. |
| 15. Evaluación crítica del planteamiento actual | «Precisión clínica» equivale a exactitud de un estándar de referencia; requiere método y condiciones. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: registro sanitario o instrucciones de uso. |
| 19. Evidencia necesaria | Registro sanitario vigente y texto de instrucciones de uso. Evidencia declarada en el código: Empaque o registro sanitario. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué estándar documenta la precisión? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-D-003: Afirmación que requiere respaldo: «100% exacto»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-D-003` — Afirmación que requiere respaldo: «100% exacto» |
| 2. Familia | REG-D — Dispositivos: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b100\s?%\s*(?:exact\|precis)\w*/i`. Solo si el empaque o el registro sanitario lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Porcentaje absoluto de exactitud; en dispositivos de medición, incompatible con toda tolerancia declarada; art. 9 fr. III [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente. |
| 12. Problema que busca prevenir | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Prometer exactitud absoluta. |
| 15. Evaluación crítica del planteamiento actual | «100% exacto/preciso» es afirmación imposible de sustentar; combina con REG-P-005. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; candidata a retención de la frase — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: registro sanitario o instrucciones de uso. |
| 19. Evidencia necesaria | Registro sanitario vigente y texto de instrucciones de uso. Evidencia declarada en el código: Empaque o registro sanitario. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se retiene o solo se advierte? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-D-004: Afirmación que requiere respaldo: «diagnóstico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-D-004` — Afirmación que requiere respaldo: «diagnóstico» |
| 2. Familia | REG-D — Dispositivos: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bdiagn[oó]stic\w*/i`. Solo si el empaque o el registro sanitario lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **Específica:** El patrón `diagn[oó]stic*` también detecta «agentes de diagnóstico». |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: En dispositivos registrados como agentes de diagnóstico (LGS art. 262 fr. III) el término puede ser el propio nombre; el control debe condicionarse al registro y no solo avisar. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| 13. Riesgo de aplicarlo incorrectamente | Falsos positivos en productos de diagnóstico registrados. |
| 14. Riesgo de no aplicarlo | Que un dispositivo sin indicación de diagnóstico lo prometa. |
| 15. Evaluación crítica del planteamiento actual | El patrón `diagn[oó]stic*` detecta también «agentes de diagnóstico» y «autodiagnóstico» en dispositivos que sí pueden anunciarlo con registro; avisa sin considerar el registro. |
| 16. Tratamiento propuesto | Modificar (condicionar al registro y al texto autorizado) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de registro — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: registro sanitario o instrucciones de uso. |
| 19. Evidencia necesaria | Registro sanitario vigente y texto de instrucciones de uso. Evidencia declarada en el código: Empaque o registro sanitario. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Cómo se confirma que el registro incluye «diagnóstico» y qué texto es el autorizado? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (condicionar al registro y al texto autorizado)», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-D-005: Afirmación que requiere respaldo: «grado médico»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-D-005` — Afirmación que requiere respaldo: «grado médico» |
| 2. Familia | REG-D — Dispositivos: afirmaciones que requieren respaldo |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b(?:grado\|nivel) m[eé]dic[oa]\b/i`. Solo si el empaque o el registro sanitario lo declara. |
| 6. Comportamiento actual del código | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Dónde se aplica: lint (CON-012). Efecto: Aviso (CON-012). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: «Grado médico» no se define en los artículos verificados; Pendiente de validación normativa; en el interim, condicionar a registro. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Inducir a error sobre la clasificación. |
| 15. Evaluación crítica del planteamiento actual | «Grado/nivel médico» alude a calidad médica; puede inducir a creer que es dispositivo médico. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir confirmación de registro — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: registro sanitario o instrucciones de uso. |
| 19. Evidencia necesaria | Registro sanitario vigente y texto de instrucciones de uso. Evidencia declarada en el código: Empaque o registro sanitario. |
| 20. Área competente para validar | Asuntos Regulatorios y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué documentos acreditan «grado médico»? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Advertir». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-E — Mención de enfermedad en accesorios (1 control)

- **Riesgo que previene:** Que un accesorio se relacione con una enfermedad y se trate, en la práctica, como producto médico sin serlo.
- **Competencia que valida:** Responsable Sanitario y Legal.
- **Fundamento posible (de la familia):** Reglamento art. 6 fr. I [OE general]; LGS art. 262 si cumple la definición de dispositivo [IJ]. **Nota de corrección (Fase 2):** el control detecta siete nombres de enfermedad, no el término genérico; no cubre otras condiciones.


##### REG-E-001: Accesorio, mención de enfermedad: «enfermedad»

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-E-001` — Accesorio, mención de enfermedad: «enfermedad» |
| 2. Familia | REG-E — Accesorios: mención de enfermedad |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bv[aá]rices\b\|\bflebitis\b\|\btrombosis\b\|\bartritis\b\|\bartrosis\b\|\bhernia\b\|\blumbalgia\b/i`. Coincidencia del patrón con el texto evaluado. |
| 6. Comportamiento actual del código | Avisa que el término requiere revisión. Dónde se aplica: lint (quality.js language-medical; content.js lista de términos). Efecto: Aviso de calidad (language-medical) y listado en la evaluación de contenido. No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «prohibida». Restricción: Accesorios: una enfermedad nombrada en el texto se avisa para revisión. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. **Específica:** El nombre dice «enfermedad»; el patrón detecta siete enfermedades nombradas. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Término amplio; ver ficha de familia. Origen: lista ACC_MED; se aplica en `quality.js` (language-medical) y en `content.js`. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que un accesorio se relacione con una enfermedad y se trate, en la práctica, como producto médico sin serlo. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar usos descriptivos («faja para hernia» con fines de soporte). |
| 14. Riesgo de no aplicarlo | Que un accesorio sugiera tratar una enfermedad. |
| 15. Evaluación crítica del planteamiento actual | Detecta siete nombres de enfermedad (várices, flebitis, trombosis, artritis, artrosis, hernia, lumbalgia) y no «enfermedad» en general; el nombre del control confunde. En accesorios mencionar una enfermedad sugiere uso terapéutico. |
| 16. Tratamiento propuesto | Modificar (corregir nombre; decidir si la lista cerrada es suficiente) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Advertir; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No hay retención que levantar (solo aviso; en preguntas frecuentes, descarte). El aviso se considera atendido cuando una persona identificada modifica el texto o documenta el respaldo y queda registrada la decisión (hoy el aviso no guarda decisión). Respaldo: decisión de RS sobre el uso declarado del accesorio. |
| 19. Evidencia necesaria | Documento de uso declarado del accesorio; clasificación confirmada. |
| 20. Área competente para validar | Responsable Sanitario y Legal. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿La mención de enfermedad en un accesorio con registro/uso declarado se permite? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (corregir nombre; decidir si la lista cerrada es suficiente)», con comportamiento «Advertir». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-B — Receta obligatoria (1 control)

- **Riesgo que previene:** Que un medicamento se publique sin saber si requiere receta, es decir, sin la condición de venta definida.
- **Competencia que valida:** Legal y Responsable Sanitario (base) y Ecommerce (impacto).
- **Fundamento posible (de la familia):** LGS art. 226 (condiciones de venta y suministro por tipo de receta) [OE]. Que la **falta de captura** deba bloquear la ficha es [PI]; no se verificó norma que ordene bloquear una ficha.


##### REG-B-001: Receta obligatoria en medicamentos

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-B-001` — Receta obligatoria en medicamentos |
| 2. Familia | REG-B — Bloqueo de receta |
| 3. Categorías afectadas | Medicamentos |
| 4. Campo(s) que evalúa | ¿Requiere receta médica |
| 5. Condición que activa el control | En medicamentos, la receta la declara una persona; sin ese dato la descripción de Magento no se genera y la fila no se exporta. La IA nunca la decide. |
| 6. Comportamiento actual del código | No genera la descripción de Magento ni exporta la fila hasta que una persona declare si requiere receta. Dónde se aplica: buildMg, magentoBatch (excluded.bloqueadas), MR-002. Efecto: Bloquea la descripción y la fila del CSV de ese producto. Es un bloqueo ya existente: su base normativa no está validada. **Corrección Borrador 5 (D5-03, D5-04; F5-02, F5-03, F5-07):** el bloqueo se activa **solo con `receta` vacía**; un valor no vacío distinto de `si`/`no` (p. ej. «Sí», «true») no bloquea, no genera la frase de receta y la fila se exporta (confirmado técnicamente). No aplica a Merchant Center. La frase «La IA nunca la decide» sigue siendo cierta para la IA, pero `receta` puede quedar fijada por `extractRaw` (reglas de texto, sin IA), por el conector y por la restauración de respaldos (ver 6.20.3-B). |
| 7. Comportamiento descrito en la matriz | Tipo de control **bloqueo**; severidad **alta**; riesgo **alto**; clase «condicionada». Restricción: Sin receta capturada: no se genera la descripción y no se exporta la fila. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** El nombre «Receta obligatoria en medicamentos» sugiere bloqueo cuando la receta es Sí; el código bloquea cuando **no está declarada** (`buildMg`: `c.id==="med" && !v.receta`). |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Único bloqueo. Descripción actual en la matriz: «dato regulatorio obligatorio: requiere receta». Debe permanecer descrito como **medida precautoria provisional pendiente de validación**, no como política aprobada. Hallazgo: no distingue «sin dato» de «dato incorrecto»: la herramienta no comprueba la receta. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que un medicamento se publique sin saber si requiere receta, es decir, sin la condición de venta definida. |
| 13. Riesgo de aplicarlo incorrectamente | Frenar el trabajo por falta de un dato conocido. |
| 14. Riesgo de no aplicarlo | Publicar sin saber si requiere receta. |
| 15. Evaluación crítica del planteamiento actual | Control de integridad de datos: impide generar la descripción si no se declaró la receta. No bloquea productos con receta = Sí (los publica con leyenda). No comprueba el dato declarado. |
| 16. Tratamiento propuesto | Mantener como medida precautoria provisional pendiente de validación; decidir aparte qué se hace con fichas de productos con receta — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Bloquear (tipo A operativo) la descripción/fila hasta que exista el dato — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Una persona declara receta Sí/No con evidencia (registro sanitario o empaque). **No** se levanta por la sola presencia de texto en la ficha. |
| 19. Evidencia necesaria | Registro sanitario o empaque; criterio de Legal/RS sobre fichas de medicamentos con receta. Evidencia declarada en el código: Registro sanitario o empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Basta una declaración humana o se requiere evidencia del registro? ¿Qué hacer cuando OTC y receta se contradicen (F3-01)? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener como medida precautoria provisional pendiente de validación; decidir aparte qué se hace con fichas de productos con receta», con comportamiento «Bloquear (tipo A operativo) la descripción/fila hasta que exista el dato». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-F — Confirmación de fuente (7 controles)

- **Riesgo que previene:** Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias).
- **Competencia que valida:** Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga).
- **Fundamento posible (de la familia):** Medicamentos: LGS art. 310 y 311; Reglamento arts. 41, 43, 44 [OE]. Otras categorías: Reglamento art. 7 fr. I, art. 9, art. 11 (propiedades reales o reconocidas; comprobabilidad) [OE general]; leyendas específicas: art. 28 (suplementos), arts. 54–55 (higiénicos y dispositivos) [OE]. Exigir «copiado del empaque» como mecanismo es [PI]. Normas de etiquetado: Pendiente de validación normativa.


##### REG-F-001: Indicaciones y posología de medicamentos solo con OTC confirmado

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-001` — Indicaciones y posología de medicamentos solo con OTC confirmado |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Medicamentos |
| 4. Campo(s) que evalúa | Indicaciones, Posología o cómo se usa. |
| 5. Condición que activa el control | Se publican solo con el campo OTC en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene indicaciones y posología de lo publicado hasta que una persona confirme que es OTC. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Nota Borrador 5 (D5-01):** no se observó fuga a la meta con la plantilla por defecto de medicamentos (C1–C3). Sigue abierta la contradicción OTC/receta (F3-01) y el hecho de que `otc` es una bandera anónima (F5-04). |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **alta**; riesgo **alto**; clase «condicionada». Restricción: Medicamentos sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** El nombre dice «solo con OTC confirmado»; el código retiene cuando OTC≠Sí y **no considera** el dato de receta (F3-01). |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Retiene Indicaciones y Posología. Perfil `med-otc`. «Sin declarar» cuenta como No. Pendiente: si «OTC = Sí» equivale a medicamento de libre venta ante la autoridad (Legal/RS), y qué ocurre con medicamentos con receta (bloque D). |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Retener texto legítimo de un OTC. |
| 14. Riesgo de no aplicarlo | Publicar usos y dosis de un medicamento no anunciable al público. |
| 15. Evaluación crítica del planteamiento actual | Retiene indicaciones y posología salvo que OTC = Sí; las «contraindicaciones» no se retienen. La confirmación OTC mezcla venta libre con «se puede anunciar al público». No detecta contradicción con receta. |
| 16. Tratamiento propuesto | Modificar (separar «venta libre» de «anunciable» y vincular con receta) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Retener hasta confirmar; exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Registro sanitario o empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué evidencia confirma OTC y quién la verifica? ¿Debe cruzarse con receta? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (separar «venta libre» de «anunciable» y vincular con receta)», con comportamiento «Retener hasta confirmar». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-cos: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-cos` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Dermocosméticos/cosméticos |
| 4. Campo(s) que evalúa | Modo de uso, Precauciones, Beneficio principal, Tipo de piel o necesidad declarada. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Corrección Borrador 5 (D5-01, F5-01; confirmado técnicamente):** la afirmación «no sale en … CSV» es **inexacta** para `meta_description` y `short_description`. `computeFor` entrega a `buildMeta` los valores sin el filtro de retención; con las plantillas por defecto de esta categoría (`{beneficio_piel}`), el texto retenido (`beneficio`, `piel`) se copia a esas dos columnas **cuando la estructura de meta de la categoría está confirmada** (por defecto solo lo está medicamentos). La retención de este control **no impide**, por sí sola, que el texto salga por esa ruta. Hoy la ruta está latente mientras no se confirme la estructura. Ver 6.20.3-A. |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Campos retenidos: Modo de uso, Precauciones, Beneficio principal, Tipo de piel o necesidad declarada. Base específica: Reglamento arts. 60–62 [OE]; NOM de etiquetado: Pendiente de validación normativa. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Ficha sin advertencias. |
| 14. Riesgo de no aplicarlo | Beneficio sin cotejo. |
| 15. Evaluación crítica del planteamiento actual | Retiene modo de uso, precauciones, beneficio y tipo de piel hasta confirmar «copiado del empaque»; la advertencia retenida desaparece de la ficha. |
| 16. Tratamiento propuesto | Modificar (diferenciar advertencias de beneficios) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Retener beneficios; decidir aparte si las advertencias se retienen o se publican con aviso — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Una advertencia del empaque se retiene o se publica con marca de pendiente? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (diferenciar advertencias de beneficios)», con comportamiento «Retener beneficios». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-hig: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-hig` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Cuidado personal e higiene |
| 4. Campo(s) que evalúa | Modo de uso, Precauciones, Beneficio principal, Dirigido a. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Corrección Borrador 5 (D5-01, F5-01; confirmado técnicamente):** la afirmación «no sale en … CSV» es **inexacta** para `meta_description` y `short_description`: con la estructura de meta confirmada, el texto retenido (`beneficio`, `publico`) se copia a esas columnas (plantilla `{beneficio_pub}`). La retención **no impide** por sí sola la salida por esa ruta; está latente mientras no se confirme la estructura. Ver 6.20.3-A. |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Campos retenidos: Modo de uso, Precauciones, Beneficio principal, Dirigido a. Base específica: Reglamento arts. 54–56 [OE]. Relación con REG-M/REG-C en higiene (asimetría documentada). |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Ficha sin precauciones exigidas. |
| 14. Riesgo de no aplicarlo | Beneficio sin cotejo. |
| 15. Evaluación crítica del planteamiento actual | Misma mecánica que F-cos para higiene; el art. 55 exige expresar precauciones de uso en cavidades o piel, lo que hace la retención de precauciones delicada. |
| 16. Tratamiento propuesto | Modificar (no retener precauciones) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Retener beneficios; publicar precauciones con marca — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se permite publicar precauciones aún sin confirmar? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (no retener precauciones)», con comportamiento «Retener beneficios». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-sup: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-sup` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Suplementos alimenticios |
| 4. Campo(s) que evalúa | Modo de consumo, Advertencias, Dirigido a. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Nota Borrador 5 (D5-01):** `computeFor` no aplica el filtro de retención a la meta; la plantilla por defecto de esta categoría no usa campos retenidos y **no se reprodujo fuga**, pero toda clave de campo es un token disponible en plantillas editables (F5-01). |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **alta**; riesgo **alto**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Campos retenidos: Modo de consumo, Advertencias, Dirigido a. Base específica: Reglamento art. 28 (leyenda determinada en la autorización de la publicidad), arts. 20–22 [OE]. La FEUM no se asume aplicable a suplementos: Pendiente de validación normativa. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Ficha sin advertencias. |
| 14. Riesgo de no aplicarlo | Texto sin cotejo. |
| 15. Evaluación crítica del planteamiento actual | Retiene modo de consumo, advertencias y público en suplementos, categoría de riesgo alto; sin confirmación la ficha no muestra advertencias del suplemento. |
| 16. Tratamiento propuesto | Modificar (separar advertencias) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Retener beneficios; decidir sobre advertencias — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué criterio de fuente exige un suplemento (empaque, registro, titular)? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (separar advertencias)», con comportamiento «Retener beneficios». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-beb: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-beb` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Bebidas e hidratación |
| 4. Campo(s) que evalúa | Modo de consumo, Beneficio principal, Beneficios, Dirigido a. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Corrección Borrador 5 (D5-01, F5-01; confirmado técnicamente):** la afirmación «no sale en … CSV» es **inexacta** para `meta_description` y `short_description`: con la estructura de meta confirmada, el texto retenido (`beneficio`, `publico`) se copia a esas columnas. La retención **no impide** por sí sola la salida por esa ruta; está latente mientras no se confirme la estructura. Ver 6.20.3-A. |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Campos retenidos: Modo de consumo, Beneficio principal, Beneficios, Dirigido a. Base específica: LGS art. 307 y Reglamento arts. 20–22 [OE]. «Advertencias» no forma parte de los campos retenidos en esta categoría; si debe retenerse es decisión pendiente. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Ignorar la diferencia de categoría. |
| 14. Riesgo de no aplicarlo | Texto sin cotejo. |
| 15. Evaluación crítica del planteamiento actual | Misma mecánica para bebidas e hidratación; no distingue nutrición especializada (alimentos para propósitos médicos), que tiene reglas propias. |
| 16. Tratamiento propuesto | Modificar (distinguir nutrición especializada) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Retener; exigir revisión especializada en nutrición especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Nutrición especializada se separa como categoría? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (distinguir nutrición especializada)», con comportamiento «Retener». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-dis: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-dis` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Dispositivos médicos |
| 4. Campo(s) que evalúa | Instrucciones de uso, Advertencias. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Nota Borrador 5 (D5-01):** igual que REG-F-sup: sin fuga reproducida con la plantilla por defecto (campos retenidos `[]` en la prueba), pero la meta no pasa por el filtro (F5-01, F5-13). |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Campos retenidos: Instrucciones de uso, Advertencias. Base específica: Reglamento arts. 52–54 y LGS art. 262, 376 [OE]. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Ficha sin advertencias. |
| 14. Riesgo de no aplicarlo | Indicación no autorizada. |
| 15. Evaluación crítica del planteamiento actual | Retiene texto de uso y advertencias de dispositivos; para dispositivos el uso autorizado consta en registro/instrucciones, no solo en el empaque. |
| 16. Tratamiento propuesto | Modificar (fuente = registro o instrucciones de uso) — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir confirmación de fuente; retener beneficios — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué documento del dispositivo es fuente válida? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Modificar (fuente = registro o instrucciones de uso)», con comportamiento «Exigir confirmación de fuente». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


##### REG-F-acc: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales)

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-F-acc` — Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) |
| 2. Familia | REG-F — Retención por fuente no confirmada |
| 3. Categorías afectadas | Accesorios y generales |
| 4. Campo(s) que evalúa | Modo de uso, Cuidado y limpieza, Advertencias, Beneficios. |
| 5. Condición que activa el control | Se publican solo con «Los textos están copiados del empaque» en «Sí», confirmado por una persona. Sin declarar cuenta como No. |
| 6. Comportamiento actual del código | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). Efecto: El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. **Nota Borrador 5 (D5-01):** igual que REG-F-sup: sin fuga reproducida con la plantilla por defecto; la meta no pasa por el filtro (F5-01). |
| 7. Comportamiento descrito en la matriz | Tipo de control **revision_humana**; severidad **media**; riesgo **medio**; clase «condicionada». Restricción: Sin confirmar: el texto sigue guardado y no se publica. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** «Sin declarar cuenta como No» (la retención opera por defecto). La confirmación es una casilla: no registra persona, fecha ni versión del empaque. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Campos retenidos: Modo de uso, Cuidado y limpieza, Advertencias, Beneficios. Base normativa específica: Pendiente de validación normativa (accesorios y generales no tienen una categoría normativa propia verificada). |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| 13. Riesgo de aplicarlo incorrectamente | Bajo. |
| 14. Riesgo de no aplicarlo | Indicación sin respaldo. |
| 15. Evaluación crítica del planteamiento actual | Misma mecánica para accesorios; la clasificación accesorio/dispositivo define si el texto necesita registro. |
| 16. Tratamiento propuesto | Mantener con condición de clasificación — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir confirmación de fuente — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Confirmación por persona identificada, con fecha y versión del empaque cotejado; propuesta: dejar rastro de la confirmación (hoy es una casilla). |
| 19. Evidencia necesaria | Empaque (versión y fecha) y regla de quién confirma. Evidencia declarada en el código: Empaque. La herramienta no lo comprueba. |
| 20. Área competente para validar | Responsable Sanitario y Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Cómo se determina la categoría del producto? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener con condición de clasificación», con comportamiento «Exigir confirmación de fuente». Severidad propuesta: **media** (actual: media). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio.. |


#### Familia REG-I — Datos identificativos (1 control)

- **Riesgo que previene:** Riesgo bajo: son datos capturados; el riesgo está en que la IA los sugiera mal.
- **Competencia que valida:** Catálogo (calidad del dato) y Regulatorio (qué dato es crítico).
- **Fundamento posible (de la familia):** No aplica norma directa verificada. Lo que se considera dato verificable lo define FESA [PI].


##### REG-I-001: Datos identificativos del producto

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-I-001` — Datos identificativos del producto |
| 2. Familia | REG-I — Datos identificativos |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Datos capturados por una persona; la IA solo los sugiere y requieren confirmación antes de exportar (MAG-004). |
| 6. Comportamiento actual del código | Usa los datos capturados. La IA solo sugiere y no se exporta sin confirmación humana (MAG-004). Dónde se aplica: buildTitle, buildMeta, buildMC, buildMg. Efecto: Sin restricción propia; MAG-004 bloquea datos de IA sin confirmar (regla existente). **Corrección Borrador 5 (D5-02, F5-05):** el principio «la IA solo sugiere» no se cumple en una ruta: los datos extraídos por IA del texto crudo (marca `extraido`) **se exportan sin confirmación**; solo `sugerido` e `imagen` bloquean. Ver 6.20.8. |
| 7. Comportamiento descrito en la matriz | Tipo de control **informativo**; severidad **baja**; riesgo **bajo**; clase «identificativa». Restricción: sin restricción propia. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **Específica:** La matriz lo lista como control «informativo» sin restricción; la restricción real es MAG-004 (regla externa). |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Agrupa muchos datos (marca, producto, concentración, forma, contenido, fabricante, categoría, FPS, medidas, ingredientes) en un solo control: no es un control sancionable sino una nota. Propuesta: mantener como informativo y no tratarlo como regla regulatoria. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Riesgo bajo: son datos capturados; el riesgo está en que la IA los sugiera mal. |
| 13. Riesgo de aplicarlo incorrectamente | Ninguno. |
| 14. Riesgo de no aplicarlo | Tratar datos de IA como verificados. |
| 15. Evaluación crítica del planteamiento actual | Regla informativa, sin restricción; sirve de punto de partida para MAG-004 (datos de IA sin confirmar). «Dato verificable» lo define FESA. |
| 16. Tratamiento propuesto | Mantener — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Permitir; exigir confirmación de fuente para datos de IA — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | No aplica (no hay retención). |
| 19. Evidencia necesaria | Definición de FESA de «dato verificable» y fuente de cada dato. |
| 20. Área competente para validar | Ecommerce/Calidad con Asuntos Regulatorios. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué cuenta como dato verificado y con qué fuente? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener», con comportamiento «Permitir». Severidad propuesta: **baja** (actual: baja). Fundamento registrado en el código: No aplica: son datos capturados, no afirmaciones. Qué se considera dato verificable lo define FESA: pendiente de validación.. |


#### Familia REG-R — Propuestas de revisión (4 controles)

- **Riesgo que previene:** Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba.
- **Competencia que valida:** Legal (base y alcance) y Responsable Sanitario.
- **Fundamento posible (de la familia):** Propuesta de la herramienta sin base acreditada en el repositorio. Texto expreso verificado cercano: Reglamento art. 9 fr. IV–V, art. 11, art. 21, art. 22 [OE]. Que el control cubra el supuesto es [IJ].


##### REG-R-001: Propuesta de revisión: comparación con otros productos

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-R-001` — Propuesta de revisión: comparación con otros productos |
| 2. Familia | REG-R — Propuestas de revisión |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b(?:m[aá]s\|menos) (?:efica[zc]\|efectiv[oa]\|seguro\|potente)s? que\b\|\bmejor que\b\|\bsuperior a\b\|\bm[aá]s r[aá]pido que\b/i`. Una persona revisa el texto antes de exportar. |
| 6. Comportamiento actual del código | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Dónde se aplica: REG-002. Efecto: Aviso REG-002 (peso 0). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «revision». Restricción: Solo avisa; no bloquea. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Relacionado con art. 9 fr. V (comparaciones entre productos de ingredientes diferentes que puedan generar riesgos) y art. 22 fr. IV [OE]. Solo avisa; el alcance exacto de «comparación» es [IJ]. |
| 11. Naturaleza del fundamento | [IJ] interpretación jurídica pendiente; [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar comparaciones inocuas (precio, tamaño). |
| 14. Riesgo de no aplicarlo | Publicidad comparativa engañosa. |
| 15. Evaluación crítica del planteamiento actual | Detecta comparaciones («más eficaz que», «mejor que», «superior a»); es una hipótesis de la herramienta; RLGSMP 9 fr. V solo regula comparaciones de ingredientes distintos con riesgo. |
| 16. Tratamiento propuesto | Mantener como revisión humana — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Revisión humana del texto con registro de decisión (hoy REG-002 con peso 0 no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS; documento que respalde la afirmación revisada. Evidencia declarada en el código: Documento que respalde la afirmación. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Se prohíbe toda comparación con otros productos o solo la sanitaria? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener como revisión humana», con comportamiento «Exigir revisión especializada». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación.. |


##### REG-R-002: Propuesta de revisión: recomendación personalizada

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-R-002` — Propuesta de revisión: recomendación personalizada |
| 2. Familia | REG-R — Propuestas de revisión |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\b(?:te\|le) recomendamos\b\|\bsi (?:tienes\|padeces\|sufres)\b\|\brecomendad[oa] para (?:personas\|pacientes) con\b\|\bideal para (?:diab[eé]ticos\|hipertensos\|pacientes)\b/i`. Una persona revisa el texto antes de exportar. |
| 6. Comportamiento actual del código | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Dónde se aplica: REG-002. Efecto: Aviso REG-002 (peso 0). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «revision». Restricción: Solo avisa; no bloquea. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Sin disposición expresa identificada. Nota del análisis: Una recomendación dirigida a una persona puede entenderse como consejo de salud o prescripción; base no verificada (ejercicio profesional: LGS art. 79 localizado, no leído): Pendiente de validación normativa. |
| 11. Naturaleza del fundamento | **Sin fundamento normativo directo identificado.** Se trata como política interna propuesta [PI] o interpretación pendiente [IJ] hasta que Legal o RS indiquen otra cosa. No es una obligación legal. |
| 12. Problema que busca prevenir | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar tono comercial normal. |
| 14. Riesgo de no aplicarlo | Consejo médico implícito. |
| 15. Evaluación crítica del planteamiento actual | Detecta recomendaciones personalizadas («te recomendamos», «si tienes…»); pueden interpretarse como consejo de salud; base no verificada. |
| 16. Tratamiento propuesto | Mantener como revisión humana — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Revisión humana del texto con registro de decisión (hoy REG-002 con peso 0 no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS; documento que respalde la afirmación revisada. Evidencia declarada en el código: Documento que respalde la afirmación. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué es consejo de salud y qué es recomendación comercial? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener como revisión humana», con comportamiento «Exigir revisión especializada». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación.. |


##### REG-R-003: Propuesta de revisión: efecto sobre la salud de un suplemento

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-R-003` — Propuesta de revisión: efecto sobre la salud de un suplemento |
| 2. Familia | REG-R — Propuestas de revisión |
| 3. Categorías afectadas | Suplementos alimenticios, Bebidas e hidratación |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bayuda a (?:prevenir\|combatir\|controlar\|reducir)\b\|\bref(?:uerza\|uerzan) (?:tus \|las \|el )?(?:defensas\|sistema inmun\w*)\b\|\bfortalece (?:tus \|las \|el )?(?:defensas\|sistema inmun\w*)\b\|\bmejora (?:tu\|la) salud\b/i`. Una persona revisa el texto antes de exportar. |
| 6. Comportamiento actual del código | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Dónde se aplica: REG-002. Efecto: Aviso REG-002 (peso 0). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «revision». Restricción: Solo avisa; no bloquea. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Aplica a suplementos y bebidas. Relacionado con art. 21 y 22 fr. VII (no presentar como estimulantes ni como útiles para prevenir, aliviar, tratar o curar) [OE]. Para distinguir «efecto de salud» permitido de uno prohibido se requiere criterio de RS. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar funciones nutricionales legítimas. |
| 14. Riesgo de no aplicarlo | Atribución de efecto de salud sin respaldo. |
| 15. Evaluación crítica del planteamiento actual | Detecta efecto sobre la salud de suplementos («ayuda a prevenir», «refuerza defensas»); relacionado con RLGSMP 22 fr. VII; sin aviso hoy más que peso 0. |
| 16. Tratamiento propuesto | Mantener; ampliar criterio con P-003 — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir revisión especializada — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Revisión humana del texto con registro de decisión (hoy REG-002 con peso 0 no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS; documento que respalde la afirmación revisada. Evidencia declarada en el código: Documento que respalde la afirmación. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Qué alegaciones de función son aceptables en suplementos? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener; ampliar criterio con P-003», con comportamiento «Exigir revisión especializada». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación.. |


##### REG-R-004: Propuesta de revisión: afirmación con cifra o estudio

| Campo | Análisis |
|---|---|
| 1. ID y nombre | `REG-R-004` — Propuesta de revisión: afirmación con cifra o estudio |
| 2. Familia | REG-R — Propuestas de revisión |
| 3. Categorías afectadas | Todas las categorías (med, dis, cos, sup, beb, hig, acc) |
| 4. Campo(s) que evalúa | Cualquier campo de texto de la ficha y los textos generados (descripción, meta, alt, preguntas frecuentes). |
| 5. Condición que activa el control | Patrón en el código: `/\bcl[ií]nicamente (?:probad\|comprobad\|demostrad)\w*\|\bestudios? (?:cl[ií]nicos? )?(?:demuestran\|comprueban)\b\|\b\d{1,3}\s?% (?:de )?(?:efectividad\|eficacia\|de las personas\|de los usuarios)\b/i`. Una persona revisa el texto antes de exportar. |
| 6. Comportamiento actual del código | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Dónde se aplica: REG-002. Efecto: Aviso REG-002 (peso 0). No impide exportar. |
| 7. Comportamiento descrito en la matriz | Tipo de control **advertencia**; severidad **alta**; riesgo **alto**; clase «revision». Restricción: Solo avisa; no bloquea. Estado: **Sin aprobar**; responsable «Legal y/o Responsable Sanitario de FESA (por asignar)». |
| 8. Discrepancias detectadas | **D-1:** la matriz dice «cualquier campo de texto»; el aviso de entrada (`lint`) omite los campos de copia literal (`select`, `raw`, `sentence`), aunque el texto ya publicado lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes. |
| 9. Disposición normativa relacionada y 10. artículo o numeral | Citar cifras o estudios exige poder comprobarlos (art. 11) y, si se atribuyen características físicas o intelectuales, «pruebas fehacientes» (art. 9 fr. IV) [OE]. Debe referenciarse el estudio. |
| 11. Naturaleza del fundamento | [OE] obligación normativa expresa. Lo marcado [OE] se refiere a la disposición citada, no a que **esta palabra concreta** la infrinja: eso es [IJ]. |
| 12. Problema que busca prevenir | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| 13. Riesgo de aplicarlo incorrectamente | Marcar citas bibliográficas legítimas. |
| 14. Riesgo de no aplicarlo | Cifra no sustentada. |
| 15. Evaluación crítica del planteamiento actual | Detecta cifras de eficacia y estudios («clínicamente probado», «X% efectividad»); coincide con las pruebas de sustento exigidas en el trámite publicitario (RLGSMP 80 fr. VI). |
| 16. Tratamiento propuesto | Mantener como revisión humana — **propuesta, no aprobada.** |
| 17. Comportamiento propuesto en SmartCatalog | Exigir revisión especializada y evidencia — **propuesta, no aprobada.** |
| 18. Condiciones para levantar una retención o bloqueo | Revisión humana del texto con registro de decisión (hoy REG-002 con peso 0 no guarda decisión). |
| 19. Evidencia necesaria | Decisión de Legal/RS; documento que respalde la afirmación revisada. Evidencia declarada en el código: Documento que respalde la afirmación. |
| 20. Área competente para validar | Legal y Responsable Sanitario. Los nombres, facultades y suplencias siguen **por definir en FESA**. |
| 21. Pregunta concreta para FESA | ¿Dónde se guarda y quién valida el estudio citado? |
| 22. Recomendación técnica razonada | Conservar el control tal como existe hasta que se decida; si Legal/RS confirman el criterio, el tratamiento sugerido es «Mantener como revisión humana», con comportamiento «Exigir revisión especializada y evidencia». Severidad propuesta: **alta** (actual: alta). Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación.. |


#### Tabla resumen de los 47 controles

Verificación: 47 filas, sin duplicados ni omisiones (comprobado contra `regulatory.js`). Todas las columnas de tratamiento, severidad y comportamiento son **propuestas sin aprobar**.

| ID | Nombre | Tratamiento propuesto | Fundamento | Severidad propuesta | Comportamiento esperado | Responsable de validación | Estado de resolución |
|---|---|---|---|---|---|---|---|
| REG-P-001 | Claim prohibido: «cura» | Modificar (dividir por categoría) | [IJ]/[OE] | alta | Advertir en med y dis con registro | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-002 | Claim prohibido: «elimina» | Dividir por objeto de la acción (olor/residuo, microorganismo, enfermedad, signo cosmético) | [IJ] | alta | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-003 | Claim prohibido: «previene» | Modificar (condicionar a categoría y a indicación registrada) | [OE] | alta | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-004 | Claim prohibido: «garantiza» | Mantener con aclaración de alcance | [IJ] | media | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-005 | Claim prohibido: «100% efectivo» | Mantener; ampliar variantes solo tras decisión | [IJ] | alta | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-006 | Claim prohibido: «el mejor» | Modificar (reclasificar como [BP]/[IJ], no como prohibición sanitaria) | [IJ] | baja | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-007 | Claim prohibido: «sin efectos secundarios» | Mantener | [IJ] | alta | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-P-008 | Claim prohibido: «sustituye» | Dividir por sentido | [OE] | alta | Advertir | Legal y Responsable Sanitario / Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-C-001 | Cosmético, promesa absoluta: «bloqueador solar» | Modificar (alinear nombre y patrón; condicionar a protectores solares) | [IJ] | alta | Advertir | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-C-002 | Cosmético, promesa absoluta: «protección total o al 100%» | Mantener | [IJ] | alta | Advertir | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-C-003 | Cosmético, promesa absoluta: «todo el día» | Modificar (condicionar a protectores solares y a prueba de duración) | [IJ] | alta | Advertir | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-C-004 | Cosmético, promesa absoluta: «sin reaplicar» | Fusionar con C-003 (propuesta) | [IJ] | alta | Advertir | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-M-001 | Cosmético o higiene, acción de medicamento: «trata» | Modificar (condicionar a contexto terapéutico) | [OE] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-002 | Cosmético o higiene, acción de medicamento: «medicinal» | Mantener | [IJ] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-003 | Cosmético o higiene, acción de medicamento: «terapéutico» | Mantener; coordinar con X-003 | [OE] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-004 | Cosmético o higiene, acción de medicamento: «antiinflamatorio» | Modificar | [IJ] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-005 | Cosmético o higiene, acción de medicamento: «cicatrizante» | Dividir (acción cicatrizante vs. apariencia de cicatriz) | [IJ] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-006 | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» | Mantener | [IJ] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-M-007 | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» | Modificar (aclarar nombre; decidir si se amplía) | [IJ] | alta | Advertir | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-A-001 | Afirmación que requiere respaldo: «para piel sensible» | Modificar (limitar categorías) | [IJ]/[PI] | media | Advertir | Asuntos Regulatorios y Calidad | Pendiente de decisión institucional |
| REG-A-002 | Afirmación que requiere respaldo: «hidratación intensa» | Mantener | [IJ] | media | Advertir | Asuntos Regulatorios y Calidad | Pendiente de decisión institucional |
| REG-A-003 | Afirmación que requiere respaldo: «no comedogénico» | Mantener | [IJ] | media | Advertir | Asuntos Regulatorios y Calidad | Pendiente de decisión institucional |
| REG-A-004 | Afirmación que requiere respaldo: «alta precisión» | Modificar (limitar a dis y acc) | sin fundamento directo ([PI]/[IJ]) | media | Advertir | Asuntos Regulatorios y Calidad | Pendiente de decisión institucional |
| REG-A-005 | Afirmación que requiere respaldo: «absorción rápida» | Mantener | sin fundamento directo ([PI]/[IJ]) | media | Advertir | Asuntos Regulatorios y Calidad | Pendiente de decisión institucional |
| REG-X-001 | Afirmación que requiere respaldo: «alivia» | Mantener | [IJ] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-X-002 | Afirmación que requiere respaldo: «corrige» | Modificar (acotar; condicionar a clasificación) | [IJ] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-X-003 | Afirmación que requiere respaldo: «terapéutico» | Fusionar con M-003 | [IJ] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-X-004 | Afirmación que requiere respaldo: «ortopédico profesional» | Mantener | [IJ] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-D-001 | Afirmación que requiere respaldo: «clínicamente validado» | Mantener | [OE] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-D-002 | Afirmación que requiere respaldo: «precisión clínica» | Mantener | sin fundamento directo ([PI]/[IJ]) | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-D-003 | Afirmación que requiere respaldo: «100% exacto» | Mantener | [IJ] | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-D-004 | Afirmación que requiere respaldo: «diagnóstico» | Modificar (condicionar al registro y al texto autorizado) | sin fundamento directo ([PI]/[IJ]) | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-D-005 | Afirmación que requiere respaldo: «grado médico» | Mantener | sin fundamento directo ([PI]/[IJ]) | media | Advertir | Asuntos Regulatorios y Responsable Sanitario | Pendiente de decisión institucional |
| REG-E-001 | Accesorio, mención de enfermedad: «enfermedad» | Modificar (corregir nombre; decidir si la lista cerrada es suficiente) | sin fundamento directo ([PI]/[IJ]) | alta | Advertir | Responsable Sanitario y Legal | Pendiente de decisión institucional |
| REG-B-001 | Receta obligatoria en medicamentos | Mantener como medida precautoria provisional pendiente de validación; decidir aparte qué se hace con fichas de productos con receta | sin fundamento directo ([PI]/[IJ]) | alta | Bloquear (tipo A operativo) la descripción/fila hasta que exista el dato | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-F-001 | Indicaciones y posología de medicamentos solo con OTC confirmado | Modificar (separar «venta libre» de «anunciable» y vincular con receta) | sin fundamento directo ([PI]/[IJ]) | alta | Retener hasta confirmar | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-cos | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) | Modificar (diferenciar advertencias de beneficios) | [OE] | media | Retener beneficios | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-hig | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) | Modificar (no retener precauciones) | [OE] | media | Retener beneficios | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-sup | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) | Modificar (separar advertencias) | [OE] | alta | Retener beneficios | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-beb | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) | Modificar (distinguir nutrición especializada) | [OE] | media | Retener | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-dis | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) | Modificar (fuente = registro o instrucciones de uso) | [OE] | media | Exigir confirmación de fuente | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-F-acc | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) | Mantener con condición de clasificación | sin fundamento directo ([PI]/[IJ]) | media | Exigir confirmación de fuente | Responsable Sanitario y Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-I-001 | Datos identificativos del producto | Mantener | sin fundamento directo ([PI]/[IJ]) | baja | Permitir | Ecommerce/Calidad con Asuntos Regulatorios | Pendiente de decisión institucional |
| REG-R-001 | Propuesta de revisión: comparación con otros productos | Mantener como revisión humana | [IJ]/[OE] | alta | Exigir revisión especializada | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-R-002 | Propuesta de revisión: recomendación personalizada | Mantener como revisión humana | sin fundamento directo ([PI]/[IJ]) | alta | Exigir revisión especializada | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-R-003 | Propuesta de revisión: efecto sobre la salud de un suplemento | Mantener; ampliar criterio con P-003 | [OE] | alta | Exigir revisión especializada | Legal y Responsable Sanitario | Pendiente de decisión institucional |
| REG-R-004 | Propuesta de revisión: afirmación con cifra o estudio | Mantener como revisión humana | [OE] | alta | Exigir revisión especializada y evidencia | Legal y Responsable Sanitario | Pendiente de decisión institucional |

**Campo de resolución institucional por control** (se llena en la mesa; hoy vacío): ☐ Aprobado ☐ Aprobado con modificaciones ☐ Rechazado ☐ Pendiente de evidencia ☐ Pendiente de interpretación ☐ Fuera de alcance. Ver Anexo F.


### 6.3 Re-auditoría de los 47 controles contra código y matriz (Fase 2)

**Método.** Se leyó `js/regulatory.js` completo, `docs/MATRIZ_REGULATORIA_COMPLETA.md` completa (incluida la tabla de patrones) y los puntos de aplicación en `logic.js` (`lint`, `faqClaim`, `scanRed`, `gateSource`, `LEGEND`), `content.js`, `seo.js` y `quality.js`. **No se cambió ningún ID, ni el código, ni la matriz.** Las fichas individuales de §6.2 se corrigieron donde el código demostró un error (REG-E-001, «campo evaluado», REG-C, REG-M-005, REG-M-007). Lo que sigue es la lectura por familia con las columnas pedidas.

| Familia (n) | Campo evaluado real | Condición de activación | Acción real | Severidad: matriz → evaluador | En publicación / exportación | Responsable propuesto | Aprobación |
|---|---|---|---|---|---|---|---|
| REG-P (8) | Campos de texto libre y textos generados (meta, alt, FAQ); **omite** campos de copia literal (`select`, `raw`, `sentence`) | Coincidencia de patrón por palabra; categorías: todas | Avisa (CON-010, CLM-001, ALT-004) y descarta la respuesta de FAQ que lo contiene; no modifica la ficha | «advertencia» → declarada **`error`** en CON-010 y CLM-001 (`language-claim` = error en `quality.js`) | La matriz dice «no impide exportar». El error pesa en Health (20 pts) y en Score 360; **no se verificó en ejecución** si algún flujo masivo excluye filas con error | Legal + RS | Sin aprobar |
| REG-C (4) | Ídem | Patrón; lint **solo en cos**; FAQ en cos e hig | Cos: aviso y descarte; hig: descarte sin aviso | «advertencia» → `error` (language-claim) | Ídem | Legal + RS | Sin aprobar |
| REG-M (7) | Ídem | Patrón; lint **solo en cos** (CON-013); FAQ en cos e hig | Ídem | «advertencia» → warning (`COS_MED`) | No impide exportar | Legal + RS | Sin aprobar |
| REG-A (5) | Ídem | Patrón; todas las categorías | Aviso CON-012 | advertencia → warning | No impide exportar | Regulatorio + Catálogo | Sin aprobar |
| REG-X (4) | Ídem | Patrón; solo accesorios (`ACC_AMBER`/`ACC_MED`) | Aviso CON-012 | advertencia → warning | No impide exportar | RS + Legal | Sin aprobar |
| REG-D (5) | Ídem | Patrón; solo dispositivos (`DIS_AMBER`) | Aviso CON-012 | advertencia → warning | No impide exportar | RS + Legal | Sin aprobar |
| REG-E (1) | Ídem; **siete nombres de enfermedad**, no el término genérico | Patrón; solo accesorios | Aviso `language-medical` | advertencia → warning | No impide exportar | RS + Legal | Sin aprobar |
| REG-B (1) | «¿Requiere receta médica?» (dato declarado) | **Corrección Fase 3:** el dato de receta está **sin declarar** (vacío). Con receta = Sí la ficha **sí se genera** (con leyenda de receta; indicaciones y posología quedan retenidas si OTC no es Sí) | **Bloquea** descripción y fila del CSV | bloqueo → bloqueo | No se genera ni exporta | Legal + RS | Sin aprobar («medida precautoria provisional pendiente de validación») |
| REG-F (7) | Medicamentos: Indicaciones y Posología (se retienen salvo OTC = Sí); otras 6 categorías: campos de uso/beneficio/advertencias **según la tabla de §6.2** (REG-F-beb no retiene «Advertencias») | «Copiado del empaque» ≠ Sí (en med: OTC ≠ Sí) | **Retiene**: el texto no sale en ficha, Merchant Center, FAQ ni CSV; el producto sí se exporta | revisión humana → revisión humana | Parte del producto se exporta sin esos campos | RS (+ Legal) | Sin aprobar |
| REG-I (1) | No evalúa texto: nota informativa | Siempre | Ninguna | informativo | Sin efecto | Catálogo | Sin aprobar |
| REG-R (4) | Campos de texto, **incluidos** los de copia literal tipo `sentence`; omite `select` y `raw` | Patrón; todas | Aviso REG-002 (peso 0) | advertencia → warning (peso 0) | No impide exportar | Legal + RS | Sin aprobar |

**Fundamento por familia (resumen, ver §6.2 y Anexo C):** P, A, X, D, E sin fundamento acreditado en el repositorio; C y M citan NOM-141 sin numerales (la Fase 2 localizó numerales en su texto original; ver C.4); B y F sin fundamento acreditado; R, propuesta de la herramienta; I, no aplica.

**Solapes y vacíos entre patrones (verificados en la tabla de patrones de la matriz).** «terapéutico» aparece en REG-M-003 (cos/hig) y en REG-X-003 (acc); «clínicamente probado/comprobado» en REG-D-001 y REG-R-004; «previene» en REG-P-003 y «ayuda a prevenir» en REG-R-003; REG-M-007 y REG-E-001 pueden coincidir en el mismo texto; REG-X-002 (`corrig\w+`) y REG-M-001 (`trat(a|an|ar)`) son amplios y pueden dar falsos positivos («corrige el tamaño», «trata de…»). La mesa debe saber que los patrones **no** distinguen contexto.

**Diferencia de severidad.** La matriz llama «advertencia» a REG-P y REG-C; en el evaluador de calidad esos avisos son de severidad `error`. Es una discrepancia de **lectura** para usuarios y para Legal (Anexo G, hallazgo 16), no un bloqueo.

### 6.4 Reglas existentes fuera de los 47 controles (inventario complementario, **sin aprobar**)

Estas reglas existen en SmartCatalog, tienen efecto sobre contenido sanitario y **no son parte de los 47**; no se agregan a ellos ni se presentan como aprobadas. Su inclusión en el expediente evita que la mesa crea que lo regulatorio se agota en los 47.

| Regla / mecanismo | Qué hace | Efecto | Observación |
|---|---|---|---|
| SEG-001 | Exige receta declarada (med) y modo de uso + precauciones en protectores solares | `error` (peso 5) | Dato de seguridad que la categoría «exige» según el código; sin fundamento acreditado |
| SEG-002 | Avisa si faltan «consulte a su médico» y «evite automedicarse» en texto de medicamentos | warning | Se relaciona con LGS 310, RLGSMP 43 y NOM-072 6.2.1.7 (verificados); la regla no cita fundamento |
| SEG-003 | Informa que la conservación es texto de plantilla | info | La herramienta no tiene dato de conservación por producto |
| COH-C02 | Detecta contradicción entre receta declarada y textos | `error` (peso 4) | |
| CON-011 | 13 palabras «vacías» | estilo | No es regulatorio |
| `LEGEND` (código) | Textos fijos: receta, aviso «Dosis: la que el médico señale / Léase instructivo / Consulte a su médico / Evite automedicarse», «Este producto no es un medicamento», responsabilidad de suplementos, conservación, etc. | Se publican en la ficha | El comentario del código las llama «plantillas aprobadas»; **no hay evidencia en el repositorio de quién, cuándo ni con qué base se aprobaron**; ninguna está entre los 47 |
| `lint.check` (FPS, modo de uso, edulcorantes/cafeína, sueros orales, fórmulas infantiles, alérgenos, ATC) | Mensajes de aviso con referencias normativas en texto (FPS mínimo 6 y tabla de nivel por FPS; «modificación de 2020 de la NOM-051»; «NOM-131-SSA1-2012… no pude verificarla») | Aviso | **Las citas normativas del código no están verificadas** salvo la coincidencia de FPS mínimo 6 con NOM-141 original A.2.2.1 (ver C.4, reserva de vigencia) |
| Campo OTC | Etiqueta literal «¿Es de venta libre (OTC) y se puede anunciar al público?» | Habilita Indicaciones y Posología | Mezcla dos conceptos legales (condición de venta, LGS 226; y posibilidad de publicidad al público, LGS 310) en una sola declaración humana |

**Qué pide este inventario a la mesa:** decidir si cada mecanismo se **incorpora como criterio del nivel 1** (y entonces entra al flujo de aprobación) o se retira. **No lo decide este expediente.**

### 6.5 Correspondencia expediente ↔ matriz maestra ↔ SmartCatalog

| Punto | Documento institucional (nivel 1) | Matriz (nivel 2) | SmartCatalog (nivel 3) | Brecha |
|---|---|---|---|---|
| Existencia | **No existe** | Parcial: `regulatory.js` v2 + `MATRIZ_REGULATORIA_COMPLETA.md` (generada del código, no de un documento aprobado) | 47 controles activos | La matriz se deriva del código, al revés del marco: riesgo de que el código «apruebe» criterios por existir |
| Criterios en 47 | — | 47, todos «Sin aprobar» | Idéntico | Ninguna divergencia en IDs |
| Reglas fuera de los 47 | — | No inventariadas | SEG-001/002/003, COH-C02, `LEGEND`, `lint.check`, OTC | §6.4: **sin criterio ni matriz** |
| Campo evaluado | — | «Cualquier campo de texto» | No evalúa `select`/`raw`/`sentence` (excepto REG-R, que sí evalúa `sentence`) | Matriz sobreestima la cobertura |
| REG-C/REG-M categorías | — | cos + hig | lint solo cos; FAQ cos + hig | Higiene sin aviso |
| Severidad P/C | — | «advertencia» | `error` en el evaluador | Lectura discrepante |
| REG-E-001 | — | Nombre «enfermedad» | 7 nombres | Nombre ≠ función |
| Contraindicaciones | — | Sin control | Campo publicado; sin evaluación | Brecha (§6.6, P-01) |
| REG-F-beb | — | Nombre «…y advertencias» | No retiene Advertencias | Nombre ≠ función |
| Versión/fecha de la especificación | — | «v48.17, 45+2» | v48.19, 47 | Editorial (Anexo G, 3) |

**Qué no atribuye este expediente a SmartCatalog:** no verifica registros sanitarios; no verifica que «copiado del empaque» sea cierto; no sabe qué leyenda autorizó COFEPRIS para cada producto; no distingue contexto; no valida facultades de quien confirma; el OTC declarado no equivale a clasificación sanitaria.

### 6.6 Propuestas de mejora pendientes de aprobación (separadas de los 47)

Cada fila es una **necesidad de definición**, no un control nuevo. **Ninguna está aprobada, ninguna se implementa, ninguna modifica los 47 ni crea una política de FESA.** Se numera P-xx para distinguirlas de REG-xxx.

| ID | Brecha observada | Propuesta (a validar) | Quién decide | Fundamento disponible (etiqueta) |
|---|---|---|---|---|
| P-01 | Contraindicaciones de medicamentos se publican sin ningún control (y aun con OTC = No) | Definir si se retienen cuando falta confirmar origen (empaque/inserto); ver §6.7 A | Legal + RS | NOM-072 6.2.1.4 [OE para etiqueta/instructivo]; RLGSMP 9 («oculta las contraindicaciones necesarias») [OE]; aplicación a la ficha [IJ] |
| P-02 | `poblacion` y leyendas de venta se publican con independencia del OTC | Decidir si siguen la misma regla que Indicaciones/Posología | Legal + RS | LGS 310, RLGSMP 43 [OE]; alcance [IJ] |
| P-03 | Retener «Advertencias» sin confirmar empaque puede dejar una ficha sin advertencias | Definir si la falta de confirmación debe impedir la publicación del producto o solo del bloque; ver §6.7 B | RS + Legal | RLGSMP 9 (ocultar contraindicaciones) [OE]; efecto [IJ] |
| P-04 | REG-E-001 detecta 7 enfermedades; REG-M-007 solo 4 afecciones de piel (dermatitis, psoriasis, rosácea, eczema) | Definir el conjunto de condiciones y si se trata por contexto | RS + Legal | [IJ] |
| P-05 | REG-C/M no avisan en higiene | Decidir si se unifica el alcance | Legal + RS | [PI] |
| P-06 | Claims en campos de copia literal: la **captura** no se evalúa; el texto **ya publicado** sí lo recorren CLM-001/CLM-002 y el filtro de preguntas frecuentes (matiz Fase 3). El texto retenido no se evalúa | Decidir si un claim dentro de un campo «copiado del empaque» exige revisión | Legal + RS | [IJ]/[PI] |
| P-07 | Reglas existentes fuera de los 47 (§6.4) | Incorporarlas o retirarlas | Legal + RS + Regulatorio | [PI] |
| P-08 | Sin dato de permiso/aviso de publicidad ni de clave de registro verificable | Definir si se registra referencia de permiso/aviso por producto (solo registro de dato, sin validación) | Legal + RS | LGS 300–301 bis; RLGSMP 78–80, 62 Bis, 86–87 [OE]; si aplican a la ficha [IJ] |
| P-09 | LEGEND sin aprobación acreditada | Someter cada leyenda a aprobación o sustituir por texto de empaque | RS + Legal | LGS 310, 312; NOM-072 6.1.4, 6.1.6.1 [OE para etiqueta] |
| P-10 | Mezcla receta/OTC en un solo campo con doble significado | Separar «condición de venta» y «autorización de publicidad al público» | Legal + RS | LGS 226, 310 [OE] |

### 6.7 Análisis especial de riesgo sanitario (solo análisis y propuesta; no se implementa nada)

#### A. Contraindicaciones de medicamentos

- **Qué información es.** Las situaciones concretas en las que no debe administrarse el medicamento. La NOM-072-SSA1-2012, numeral 6.2.1.4, exige que en medicamentos de libre acceso la información incluya «las situaciones concretas en las que no se debe administrar el medicamento» [OE para etiqueta e instructivo; no se verificó vigencia posterior a 2012]. El RLGSMP art. 9 considera no comprobable la publicidad que «oculta las contraindicaciones necesarias» [OE; si la ficha es publicidad, [IJ]]. El Reglamento de Insumos arts. 69–70 incluye contraindicaciones en la información mínima de envases pequeños [OE para etiquetado].
- **Documentación que la respalda.** Inserto o información para prescribir autorizada en el registro; etiqueta/envase; ficha del titular. La fuente debe ser la autorizada por COFEPRIS; **no se verificó** el formato de «información para prescribir» (menciones en el Reglamento de Insumos sin leer a detalle).
- **Diferencias por condición de venta.** Con receta: el instructivo autorizado define el contenido; la ficha no debería inventar ni resumir; **la publicidad a la población general de medicamentos con receta no está permitida** (LGS 310; RLGSMP 40) [OE], por lo que la presencia de contraindicaciones en una ficha Rx es un tema de [IJ] sobre si es información y no publicidad. Sin receta (OTC): contraindicaciones y advertencias deben acompañar la publicidad (RLGSMP 43) [OE].
- **Riesgos de información incompleta o alterada.** Omisión de una contraindicación grave (embarazo, pediatría, interacciones); copia de otra presentación o de otro país; traducción o resumen por IA; mezcla de presentaciones; desactualización tras cambio de información para prescribir.
- **Qué hace SmartCatalog hoy (verificado en código).** `contraindicaciones` es un campo de copia literal; **la IA no lo lee de fotos, pero una importación de archivo lo llena si está vacío (Fase 3: corrige la afirmación «protegido» del borrador 1–2)**; **se publica aunque OTC sea No**; **ningún control de los 47 lo evalúa**; no distingue presentaciones; no valida contra fuente. `gateSource` retiene solo Indicaciones y Posología.
- **Responsabilidad por área (propuesta).** Catálogo captura de la fuente; RS valida que la fuente sea la autorizada y que el contenido sea íntegro; Legal decide si la ficha equivale a publicidad y qué leyendas exige; Tecnología no decide.
- **Comportamiento propuesto (P-01, a validar):** alternativas: (1) mantener como hoy; (2) advertir si el campo está vacío en un medicamento; (3) retener hasta confirmar la fuente (como REG-F); (4) exigir referencia documental. **Consecuencia:** (3) y (4) pueden impedir publicar medicamentos sin contraindicaciones capturadas; (1) deja el riesgo actual. **No se recomienda una sobre otra sin decisión de RS.**

#### B. Advertencias y empaque

- **Información indispensable según lo verificado:** para etiquetas de medicamentos, leyendas precautorias y de advertencia (Reglamento de Insumos art. 24; NOM-072 5.12 y 6.1.6: «No se deje al alcance de los niños» y reporte de reacciones adversas); para medicamentos con receta, la leyenda de receta (NOM-072 6.1.4); para libre acceso, «Si persisten las molestias consulte a su médico» (6.2.1.7). Para publicidad de medicamentos al público: «Consulte a su médico» (RLGSMP 43; LGS 310). Para cosméticos: las advertencias de la NOM-141 sobre uso (p. ej. 5.1.8.3) en etiqueta.
- **Existencia frente a aprobación de publicación.** Validar que el campo «Advertencias» **existe** es distinto de **aprobar que lo publicado es correcto y suficiente**. SmartCatalog hoy solo registra una declaración humana («copiado del empaque»); no puede determinar ninguna de las dos cosas por sí mismo.
- **Cuándo la falta de confirmación debería impedir publicar (propuesta, P-03).** Opciones: (a) retener solo el bloque no confirmado (hoy); (b) retener el producto cuando falte un conjunto mínimo de advertencias exigible para su categoría; (c) publicar con aviso interno. **Riesgo de (a):** la ficha queda sin advertencias y parece completa. **Riesgo de (b):** retiene productos por un dato que quizá no aplique. La decisión corresponde a RS y Legal; **ningún numeral verificado impone (b)**.
- **Fuente documental alterna.** Inserto, ficha del titular del registro, carátula del registro, información para prescribir: **Pendiente de validación** cuál acepta FESA.
- **Excepciones que requieren autorización formal:** publicar indicaciones de medicamento no OTC; texto no copiado del empaque; advertencia reducida respecto del empaque. Quién autoriza: **Por definir en FESA**.

#### C. REG-B-001 (receta obligatoria)

- **Posible fundamento [OE]:** LGS art. 226 (condiciones de venta por fracciones); Reglamento de Insumos arts. 33–35 (medicamentos con leyenda de receta solo se venden con receta; no libre acceso); NOM-072 6.1.4 (leyenda). Lo que esos textos establecen es la **condición de venta**, no que una ficha deba bloquearse.
- **Qué necesita confirmación:** que la fuente de «requiere receta» (empaque/registro) sea la autoritativa; que el bloqueo sea proporcional al riesgo; qué pasa si la declaración humana es errónea (falso positivo bloquea; falso negativo publica); si una ficha informativa de un medicamento con receta es permisible [IJ].
- **Lo que NO está aprobado:** la política de bloquear; el alcance (todos los medicamentos con receta, incluidos psicotrópicos y estupefacientes, que tienen régimen propio en LGS 226 fr. I–III); que bloquear sea la medida suficiente. REG-B-001 permanece como **«medida precautoria provisional pendiente de validación»**.
- **Consecuencia de las alternativas (corregida en Fase 3):** el bloqueo actual **no** actúa cuando la receta es «Sí»: actúa cuando el dato de receta **falta**. Mantenerlo evita publicar una ficha de medicamento sin saber si lleva receta (obliga a declarar el dato); no evita que se publiquen fichas de productos con receta. Si Legal decide que esas fichas no deben publicarse, o que solo se publican con ciertos contenidos, es una regla **distinta** que hoy no existe. Sustituir el bloqueo por retención o advertencia reduce el efecto de protección sobre el dato faltante.

#### D. Clasificación: no aplicar reglas generales a regímenes distintos

Los regímenes verificados son distintos: **medicamentos** (LGS 221, 222, 226, 310; RLGSMP 40–51; NOM-072); **dispositivos médicos** (LGS 262, 376; Reglamento de Insumos 82–83; Acuerdo DOF 07-07-2025 sobre los de bajo riesgo; RLGSMP 52–54); **cosméticos** (LGS 269–270; RLGSMP 60–62 Bis; NOM-141); **suplementos alimenticios** (LGS 215 fr. V; RLGSMP 20–22, 28); **bebidas y alimentos** (LGS 307; RLGSMP 20–22 Bis); **higiene** (RLGSMP 55; puede ser dispositivo [producto higiénico, LGS 262] o cosmético según el caso). **Riesgo:** los claims REG-P/A (todas las categorías) pueden tratar igual un «alivia» en un medicamento con indicación registrada y en un suplemento, donde el RLGSMP art. 22 prohíbe declarar utilidad para prevenir, aliviar, tratar o curar. **Propuesta:** la mesa decide, por categoría y condición, qué familias aplican; esta lectura no se infiere por palabra.

### 6.8 Universo de reglas de SmartCatalog que operan sobre contenido sanitario (Fase 3)

**Qué es este apartado.** La Fase 3 pidió identificar **todas** las reglas, no solo los 47 controles. Se inspeccionó el código (`logic.js`, `content.js`, `seo.js`, `quality.js`, `magento-readiness.js`, `bulk.js`, `ai.js`, `knowledge.js`, `clasif.js`, `rules.js`). **No se leyeron de forma íntegra** todos los módulos; las reglas de calidad sin efecto sanitario directo (CMP, FT, DES, PRE, CLA) se listan por su identificador y **no** se analizaron una por una.

**Cómo leerlo.** Ninguna de estas reglas está en la matriz de 47 ni tiene aprobación institucional demostrable (no existe el nivel 1 del marco único; §6.5). Por eso la columna «Tratamiento» es **propuesta pendiente de aprobación**, nunca una decisión. No se inventaron identificadores: los que no tienen ID propio se nombran por su ubicación en el código.

| Regla o mecanismo | Ubicación | Qué evalúa y cuándo dispara | Campo afectado y comportamiento | Riesgo que previene | Fundamento necesario y quién valida | Tratamiento propuesto (pendiente) |
|---|---|---|---|---|---|---|
| **Los 47 controles** (11 familias) | `regulatory.js` | Patrones de texto por categoría; REG-B-001: receta sin declarar | Aviso (38), revisión humana (7), información (1), bloqueo (1); ver §6.1–6.3 | Claims, atribuciones, publicidad | Ver fichas §6.2; Legal, RS, AR | Revisión por la mesa |
| REG-B-001 (descripción corregida) | `logic.js` `buildMg` | `med` y receta **vacía** | Bloquea descripción Magento y fila CSV; con receta = Sí **no** bloquea | Publicar sin saber si requiere receta | Condición de venta LGS 226 [OE]; que la **falta de captura** bloquee es [PI]; Legal + RS | Mantener como «medida precautoria provisional pendiente de validación» |
| Contradicción OTC = Sí con receta = Sí | **No existe regla** (COH-C02 solo compara textos; SEG-001 solo exige presencia de receta) | Ninguno | Con OTC = Sí prevalece `med-otc`: se publican indicaciones y posología | Publicar usos de un producto con receta | LGS 226 y 310; RLGSMP 43 [OE]; Legal + RS definen qué hacer | **Brecha** F3-01: definir criterio antes de cualquier desarrollo |
| `gateSource` / `FUENTE_KEYS` | `logic.js` | Campo copiado del empaque sin confirmación de fuente (por categoría) | Retiene el texto de lo publicado (el texto queda guardado) | Publicar texto no cotejado | Criterio de procedencia [PI]; RS | Ver Bloques E y F; no hay criterio aprobado |
| Retención de indicaciones/posología en med | `logic.js` `buildMg` + perfil | `otc` distinto de «Sí» | Se retienen en lo publicado | Promover uso de un medicamento no autorizado al público | LGS 310; RLGSMP 43–44 [OE/IJ]; Legal + RS | Mantener bajo revisión (Bloque H) |
| SEG-001 | `content.js` | Med sin receta declarada; protector solar sin modo de uso o precauciones | `error` (peso 5) en la evaluación | Dato de seguridad faltante | Sin fundamento citado; RS | Acreditar fundamento o retirar |
| SEG-002 | `content.js` | Med: falta «consulte a su médico» o «evite automedicarse» en texto | warning | Leyenda de RLGSMP 43 fr. II y LGS 310 | [OE] para publicidad; que aplique a toda ficha es [IJ]; Legal | Ver Bloque H |
| SEG-003 | `content.js` | Informa que conservación es texto de plantilla | info | Conservación genérica | NOM-072 [CO]; RS | Ver F3-05 |
| COH-C01, C02, C03, C04 | `content.js` | Forma/vía; receta vs textos; concentración vs dosis; coherencia de contenido | `error` (C02 peso 4), warning | Contradicciones internas | Calidad [BP]; RS para C02/C03 | C02 mantiene solo contradicciones de **texto** (F3-01) |
| CLM-001 / CLM-002 | `content.js` | `lintText` sobre textos generados (incluye campos de copia ya publicados) | `error` peso 6 / warning peso 4 | Claims en texto publicado | Mismos fundamentos de REG-P/C/M | Alinear lectura con matriz (G#16) |
| CON-002, 004 | `content.js`/`seo.js` | Calidad de contenido | Estilo/estructura | Calidad | [BP] | Sin tratamiento sanitario |
| CON-010, 011, 012, 013, 014, 020 | `seo.js` | 010: claims; 011: 13 palabras «vacías»; 012: alertas de accesorios/dispositivos; 013/014: cosméticos e higiene | CON-010 declara `error` pero **degrada a warning** si la regla es provisional o el contexto no está confirmado | Claims | Ver familias REG | Aclarar a los usuarios que «error» ≠ bloqueo |
| REG-001 / REG-002 (SEO) | `seo.js` | Referencias regulatorias (REG-002 = familia REG-R) | warning, peso 0 | Señalar sin penalizar | Legal + RS | Ver REG-R |
| ALT-004 | `seo.js` | Claims en texto alternativo de imágenes | warning | Claims en imágenes | RED/COS | Ver F3-08 |
| MAG-004 / MR-001…MR-014 | `magento-readiness.js` | Preparación de exportación: SKU, descripción bloqueada (MR-002), título (003), datos de IA sin confirmar (004), lenguaje (005), 104 columnas (006), duplicados (013, 014), meta/alt/imagen (010–012) | Bloquean o advierten la fila de exportación | Exportar contenido incompleto o no confirmado | Operativo; RS para 002/004/005 | Documentar como controles de **bloqueo operativo (tipo A)** |
| `incIA` (por defecto `false`) | `logic.js`, `app.js` | Fila con datos de IA sin confirmar (`sugerido`, `imagen`) | La fila **no se exporta** salvo que alguien active la opción | Publicar datos de IA no confirmados | [PI]; RS | Declarar como control existente (F3-06) |
| `excLenguaje` (por defecto `false`) | `logic.js` | Fila con avisos de lenguaje (claims, vacías, ámbar, med) | Si se activa, la fila **no se exporta** | Exportar lenguaje por revisar | [PI]; Legal + RS | Decidir si debe ser obligatoria (F3-06) |
| `scanRed` (meta y alt) | `logic.js` | RED sobre meta/alt; solo si `k==='alt'` o la estructura meta **no** está confirmada | Aviso | Claims en meta | RED/COS_CLAIM | F3-08 |
| `faqClaim` y `FAQ_RULES` | `logic.js` | Aplica RED a respuestas de preguntas frecuentes sin importar el tipo de campo; en cos/hig añade listas COS | **Descarta** la respuesta | Claims en FAQ | RS | Ver Bloque I |
| `COMERCIAL_RE` | `logic.js` | Lenguaje comercial en medicamentos | Aviso | Publicidad en med | LGS 310 [OE]; Legal | Legal define alcance |
| `RED` / `AMBER` / `COS_CLAIM` / `COS_MED` | `logic.js` | Listas de términos; `vacio` con 14 palabras (entre ellas «seguro», «exacto», «responsable», «máximo») | `language-claim` error; `language-medical`/`review`/`subjective` warning | Claims | Ver REG-P/C/M | F3-11 |
| `ACC_DISP` | `logic.js` | Accesorio cuyo tipo coincide con cubrebocas, mascarilla quirúrgica, muleta, bastón, andadera, silla de ruedas, medias de compresión **sin registro** | Aviso: «suele ser dispositivo médico… COFEPRIS reclasificó… no pude ver el listado» | Clasificación errónea de dispositivo | Reglamento de Insumos arts. 69–70 [OE]; **la lista y el aviso son criterio interno sin fuente** | F3-09 |
| `nivelPorFps` | `logic.js` | FPS declarado vs nivel («Baja 6–14, Media 15–29, Alta 30–49, Muy alta 50+») y mensaje «tabla de la norma» | Aviso | Nivel de protección mal declarado | **Numeral no verificado en esta fase**; RS | F3-10 |
| `ALERGENOS`, `cosAttrs`, `COS_ZONA` | `logic.js` | Consistencia INCI/atributos/zonas | Aviso | Contradicciones cosméticas | NOM-141 [CO]; RS | Ver familias C/M |
| `LEGEND` (plantillas) | `logic.js` | Se añade a toda ficha de la categoría | **Texto publicado** | Información legal/seguridad estándar | **Sin aprobación demostrable**; Legal + RS + AR | F3-05 |
| `complementEligible` | `logic.js`, `catalog.js` | Complementos solo si `receta === 'no'` y `especialidad === 'no'` | Excluye productos del cruce | Recomendar medicamentos con receta | Criterio interno [PI]; depende del dato declarado | Documentar; vincular con F3-01 |
| `PROTECTED` / `CONFIRMACIONES` | `bulk.js`, `app.js` | Importación masiva: nunca sobrescribe campos críticos capturados; **sí completa vacíos**; `otc` y `empaque` no se llenan por archivo | Protección parcial | Alterar datos críticos | [PI] | Corregir afirmaciones de «protegido» (F3-03) |
| Límites de IA | `ai.js`, `knowledge.js` | La IA no lee receta, indicaciones, posología, contraindicaciones, población; **sí** lee de fotos modo de uso, precauciones, advertencias, beneficios, público | Marca `ai = imagen` y exige confirmación para exportar | IA generando contenido sanitario | [PI]; RS | Ver Bloque G |
| Documento generado de reglas | `rules.js` | Genera un HTML «para Asuntos Regulatorios» a partir del código | Documento **no institucional** | Desactualización | [PI] | F3-14 |
| Diccionario ATC | `clasif.js` | Fila verificada (fuente + nombre + fecha) se aplica al formulario; mapea ATC → área interna | Solo clasifica; **el «área» no es clasificación sanitaria** | Clasificación terapéutica | Precedente de «verificación con responsable» | F3-15 |
| CMP, FT, DES, PRE, CLA | `content.js` | Completitud, ficha técnica, descripción, precio, claridad | Calidad, sin efecto sanitario directo | — | — | **No analizadas una por una** (limitación) |

**Qué pide este inventario a la mesa.** Para cada fila, decidir si entra al marco único como criterio de nivel 1 o se retira; hasta entonces permanece **sin aprobar**. Esta tabla no agrega controles ni cambia la matriz.

### 6.8 bis Reglas citadas expresamente por la Fase 4: estado de documentación y de vínculo con criterio aprobado

**Definiciones.** «Documentada» = aparece descrita en este expediente o en la matriz. «Vinculada a criterio aprobado» = existe criterio institucional aprobado que la respalde (hoy el nivel 1 no existe: **No** en todas).

| Regla / elemento | Comportamiento real (verificado en código) | Campos y categorías | Fundamento | Naturaleza | Documentada | Vinculada a criterio aprobado | Riesgo | Tratamiento propuesto |
|---|---|---|---|---|---|---|---|---|
| SEG-001 | `error` si falta receta (med) o, en protector solar, modo de uso o precauciones | receta; modo; precauciones | Sin cita; relacionable con LGS 226 | [PI] | Sí (§6.4) | No | Bloquea/penaliza por dato faltante | Acreditar o retirar |
| SEG-002 | warning si el texto de medicamento no incluye «consulte a su médico» ni «evite automedicarse» | Textos med | RLGSMP 43 fr. II es para publicidad; NOM-072 6.2.1.7 es para etiqueta | [OE]/[IJ] | Sí | No | Leyendas sin aplicabilidad clara | Legal define si aplica a fichas |
| SEG-003 | info: conservación es texto de plantilla | med | NOM-072 (etiqueta) | [CO] | Sí | No | Conservación genérica | Ver F3-05 |
| COH-C02 | `error` (peso 4) si receta declarada contradice **textos** | med | Sin cita | [BP] | Sí | No | No detecta OTC=Sí con receta=Sí | Ampliar criterio tras decisión (F3-01) |
| `LEGEND` | Se añade a toda ficha de la categoría (medAviso, medConservacion, supResp, cosResp, disMedico, medReceta, disMc, cosMc, higMc) | med, sup, cos, dis, hig | El código dice «plantillas aprobadas»; sin evidencia | [PI] | Sí (§6.8) | No | Texto sanitario no aprobado | Rotular «pendiente de aprobación» |
| Mensajes de `lint.check` | Avisos con texto de aspecto oficial: «COFEPRIS reclasificó…», «la tabla de la norma», «NOM-051… modificación de 2020» | dis, cos, bebidas | Variable | [PI] con citas sin verificar | Sí (F3-09/10) | No | Parecer criterio oficial | Reescribir con el vocabulario de §6.13 |
| `complementEligible` | Complementos solo si receta=no y especialidad=no (med) | Relaciones/CSV | Criterio interno | [PI] | Sí | No | Depende de datos declarados | Ver F3-16 |
| Reglas OTC y receta | OTC lo declara una persona; receta puede venir de archivo/texto; `perfilOf` prioriza OTC | med | LGS 226, 310; RLGSMP 43 | [OE]/[IJ] | Sí | No | F3-01 | Decisión de Legal/RS |
| Validaciones de indicaciones/posología/población | Retención por OTC (med) o confirmación de empaque; no hay lint de entrada para copia literal | med; otras | LGS 310–311 | [OE]/[IJ] | Sí | No | Texto sin cotejo | Ver F3-02 |
| Campos de copia literal | `select`, `raw`, `sentence`: omitidos del lint de entrada; salida sí recorrida por CLM-001/002 | Todas | — | [BP] | Sí (F3-07) | No | Claims en copia | Criterio de revisión |
| Generación/enriquecimiento (IA) | IA extrae/sugiere campos de una lista; nunca receta/principio/concentración; fotos: `IMG_FIELDS` | Todas | — | [PI] | Sí | No | IA como fuente | Ver §6.15 |

### 6.9 Auditoría especial de riesgo sanitario (Fase 3)

Solo describe situaciones y a quién corresponde el criterio. **No propone soluciones técnicas antes del criterio institucional.**

#### 6.9.1 Contraindicaciones

**Ciclo hoy.** *Captura:* campo de copia literal en medicamentos (y dispositivos, suplementos por validar); lo puede llenar una persona o, si está vacío, una importación de archivo; la IA no lo lee de fotos. *Modificación:* una importación posterior no sobrescribe un valor ya capturado. *Validación:* ningún control de los 47 ni regla externa lo evalúa (no hay lint de entrada para campos de copia literal). *Retención:* `gateSource` solo retiene indicaciones y posología, **no** contraindicaciones. *Publicación:* sale en la ficha bajo el encabezado «Contraindicaciones y advertencias», que mezcla dos conceptos; también alimenta la pregunta frecuente «¿Quién no debe usar…?».

| Escenario | Qué ocurre hoy en SmartCatalog | Riesgo | Criterio que se necesita | Quién aprueba |
|---|---|---|---|---|
| Sin información | El campo queda vacío; la sección no se publica; no hay aviso | Ficha sin dato esencial que parece completa | Si falta se exige, se advierte o se permite; ¿difiere por clasificación y condición de venta? | RS + AR |
| Información incompleta | Se publica lo capturado | Contraindicación parcial | Qué cuenta como «completa» | RS |
| Fuente no confirmada | Se publica (no hay compuerta) | Texto sin cotejo | Si exige confirmación de fuente | RS + AR |
| Contradice otra fuente | No se detecta | Dos versiones | Prevalencia de fuentes y evidencia | RS + AR |
| Proviene del empaque | Se trata como copia literal | Empaque desactualizado | Vigencia y cotejo con información para prescribir | RS + AR |
| Generada o modificada por IA | La IA no la lee de fotos; un humano o archivo puede pegarla | Contenido de origen desconocido | Procedencia obligatoria | RS |
| Medicamento con receta vs OTC | Se publica igual en ambos casos | Distinto grado de exigencia | NOM-072 6.2.1.4 (libre acceso) [CO]; Legal + RS | Legal + RS |

#### 6.9.2 Advertencias y precauciones

El riesgo de fondo es que una advertencia **desaparezca** de la ficha por una condición de flujo. Hoy: en cos, hig, sup, beb, dis y acc las precauciones y advertencias quedan **retenidas** (REG-F) si falta la confirmación de que vienen del empaque; en medicamentos las advertencias salen con las contraindicaciones. Estados que el expediente distingue (sin implementar): *sin información*; *pendiente de confirmación*; *confirmada*; *requiere revisión sanitaria*; *publicación restringida*. Hoy SmartCatalog distingue solo «texto presente confirmado» y «retenido». **Pregunta de fondo para RS (F3-21):** cuando una advertencia consta en el empaque, ¿es preferible publicarla aunque falte la confirmación, o retenerla hasta cotejarla? Es una decisión sanitaria; no se propone solución técnica.

#### 6.9.3 Medicamentos de receta (REG-B-001)

Sigue siendo **«medida precautoria provisional pendiente de validación»**; no es una obligación legal aprobada. Corrección: bloquea si la receta **no está declarada**, no si es «Sí». Con receta = Sí se publica la ficha con la leyenda de receta; el nombre, presentación, contraindicaciones, población y leyendas salen; indicaciones y posología quedan retenidas **solo si OTC no es Sí**. El riesgo no cubierto es F3-01. **Actualización Borrador 5:** además, el bloqueo solo cubre el valor vacío (F5-02) y no aplica a Merchant Center (F5-07); ver 6.20.3-B.

#### 6.9.4 Clasificación sanitaria

Un solo criterio por categoría de SmartCatalog (`med`, `dis`, `cos`, `sup`, `beb`, `hig`, `acc`), con perfil de medicamento (`med-otc`, `med-receta`, `med-sin-clasificar`). Situaciones de ambigüedad: producto frontera (suplemento con presentación de medicamento), accesorio que es dispositivo (`ACC_DISP`), higiene con claims cosméticos, cosmético con claim de tratamiento. Consecuencia: aplican reglas distintas (p. ej., REG-D solo a dispositivos). **El criterio de clasificación pertenece a Asuntos Regulatorios y RS; hoy ninguna fuente institucional lo respalda** (el código supone la categoría que captura la persona).

#### 6.9.5 Empaque y copia literal

Copiar del empaque **no** autoriza publicar. Preguntas por ficha: procedencia (quién y de qué versión del empaque), correspondencia (¿es el mismo SKU/lote?), integridad (¿se copió completo?), vigencia (¿sigue vigente?), aprobación (¿quién la dio?). SmartCatalog registra solo una casilla de confirmación; no registra quién, cuándo ni sobre qué versión. Pertenece a RS y AR (§7.5).

#### 6.9.6 Publicidad y contenido digital

Se distinguen: **comercial** (título, precio, promoción), **informativo** (descripción objetiva), **sanitario** (indicaciones, contraindicaciones, advertencias) y **publicitario** (lo que promueve uso o consumo). La etiqueta [IJ] persiste: si la ficha de ecommerce es «publicidad» en el sentido de la LGS y el RLGSMP lo decide Legal. Que un texto sea para SEO, AEO (respuestas) o GEO (motores generativos) no elimina las obligaciones; las preguntas frecuentes y los metadatos pueden alterar contenido sanitario (REG-F, `faqClaim`) y deben tratarse con el mismo criterio.

### 6.10 Marco normativo: fichas de análisis por disposición (Fase 4)

**Qué es.** Resultado de la consulta de fuentes oficiales hecha el **2026-12-16** (fecha de consulta; no es la fecha de publicación de ninguna norma). Las referencias «**leída íntegra**» o «**leída parcialmente**» describen lo que se revisó en esta sesión; «**localizada, no leída**» significa que se identificó la fuente y no se estudió su contenido. Cada ficha indica el estado de vigencia **solo hasta donde la fuente oficial lo permite**. Las conclusiones son **criterios documentales propuestos**, no interpretaciones definitivas: lo que depende de interpretación jurídica queda marcado [IJ] y se resuelve en la mesa.

#### N-1. NOM-072-SSA1-2012, Etiquetado de medicamentos y de remedios herbolarios
- **Autoridad y fuente.** Secretaría de Salud / COFEPRIS, publicada en el DOF el 21-11-2012. Estado: https://platiica.economia.gob.mx/normalizacion/nom-072-ssa1-2012/ (Secretaría de Economía); texto original: https://www.gob.mx/cms/uploads/attachment/file/745131/NOM-072-SSA1-2012.pdf (leído en la Fase 2).
- **Estado verificado.** La ficha oficial de PLATIICA la muestra como **«Vigente»**, con entrada en vigor el 01-04-2013; su última revisión sistemática es de febrero de 2022 con resultado **«Modificación»** (es decir, la revisión concluyó que debía modificarse; la ficha no muestra una modificación publicada ni una norma sustituta definitiva). **No existe** en las fuentes consultadas una norma definitiva que la sustituya.
- **Artículos leídos.** Numerales 5.12, 6.1.1–6.1.6 y 6.2.1.1–6.2.1.7 (texto original), incluido 6.2.1.4 (contraindicaciones).
- **Ámbito.** Etiquetas e instructivos de medicamentos y remedios herbolarios; **regula la etiqueta, no la ficha de comercio electrónico**.
- **Relación con Ecommerce y SmartCatalog.** Define qué información debe constar en la etiqueta (contraindicaciones, leyendas «Consulte a su médico»…). SmartCatalog copia texto del empaque para indicaciones, posología y contraindicaciones; la NOM es la referencia para saber qué se espera que diga el empaque, no una obligación directa sobre la ficha. Que sus leyendas se trasladen a la ficha es [IJ].
- **Riesgo.** Presentar como obligación de la ficha lo que es obligación de la etiqueta.
- **Conclusión propuesta.** Vigente; usarla como **criterio [CO] para evaluar el texto copiado del empaque**, no como fundamento de bloqueo por sí sola.

#### N-2. PROY-NOM-072-SSA1-2025, Etiquetado de medicamentos y de remedios herbolarios (**proyecto, no es norma**)
- **Autoridad y fuente.** COFEPRIS / Comité Consultivo Nacional de Normalización de Regulación y Fomento Sanitario. Aviso de consulta pública en el DOF del 05-01-2026 (índice leído: https://www.diputados.gob.mx/LeyesBiblio/dof/2026/ene/DOF_05ene26.pdf, p. 145); texto del proyecto leído de https://platiica.economia.gob.mx/wp-content/uploads/sites/2/historialdocumental/PROY-NOM-072-SSA1-2025.pdf.
- **Estado verificado.** **Proyecto en consulta pública** (60 días naturales para comentarios desde su publicación; ya vencido a la fecha de consulta). **No es obligatorio.** Si se publica como norma definitiva, el proyecto establece que entra en vigor **180 días después** de su publicación (numeral 14.1) y deja sin efectos la NOM-072-SSA1-2012 (transitorio único). **No se encontró** la norma definitiva ni la respuesta a comentarios; no se puede afirmar que no exista una publicación posterior no indexada en las fuentes consultadas.
- **Diferencias relevantes para SmartCatalog (de lo leído).** Define «instructivo» como información «excepto publicidad» (3.20); mantiene el contenido de etiqueta con contraindicaciones expresadas como situaciones concretas en que no debe administrarse (5.33.2.1.4) y leyendas de precaución (5.33.2.1.5); establece que el sitio web específico del producto en la etiqueta **requiere autorización previa del área de Publicidad de COFEPRIS** y una leyenda (5.33.2.1.x, leído parcialmente). No se hizo comparación artículo por artículo con la norma vigente.
- **Conclusión propuesta.** No usar el proyecto como fundamento; **registrar que FESA debe monitorear su publicación definitiva** y prever que los criterios de contraindicaciones y leyendas podrían cambiar.

#### N-3. NOM-141-SSA1/SCFI-2012, Etiquetado para productos cosméticos preenvasados
- **Fuente y estado.** DOF 19-09-2012; modificación DOF 14-02-2014 (https://dof.gob.mx/nota_detalle.php?codigo=5332692&fecha=14%2F02%2F2014). PLATIICA: **«Vigente»**, en vigor desde 18-12-2012; revisión sistemática de 2022 con resultado «Modificación».
- **Qué modificó 2014.** Numerales 5.1.1, 5.1.10.2.2, 5.2.6, 5.3.1 y 5.3.7.18, el segundo transitorio y el Apéndice Normativo A «Protectores solares». El texto obtenido de esa modificación reproduce del apéndice solo el numeral A.4.1.
- **Artículos leídos (texto original).** 5.1.8.3, 5.1.9.1–5.1.9.3; Apéndice A: A.1.1.2.1, A.1.1.2.2, A.1.2, A.2.2.1, **A.3.1–A.3.3 y Tabla 1** (clasificación baja/media/alta/muy alta por FPS).
- **Ámbito.** Etiquetado de cosméticos preenvasados. Regula la etiqueta; el Apéndice A fija reglas de declaración de protección solar.
- **Relación con SmartCatalog.** REG-C-001…004, REG-M (referencia en código), y la tabla de nivel por FPS (`nivelPorFps`), que **coincide** con la Tabla 1 del texto original (6 y 10: baja; 15, 20, 25: media; 30 y 50: alta; 50+: muy alta), con una salvedad: la norma usa valores de FPS discretos y el código usa rangos.
- **Reserva.** El texto consolidado tras 2014 **no** se obtuvo; las citas A.1.1.2.x y A.3.x vienen del texto original. Con la información disponible no hay evidencia de que hayan cambiado, pero tampoco se pudo comprobar.
- **Conclusión propuesta.** Norma vigente [CO]. Lo que dice sobre declaraciones de protección es criterio oficial para la **etiqueta**; su traslado a la ficha en línea es [IJ].

#### N-4. Ley General de Salud (DOF, texto consultado con última reforma 15-01-2026)
- **Fuente.** Cámara de Diputados (texto vigente). Artículos revisados: 194 Bis, 195, 215 fr. V, 221 fr. I, 222, 226, 262, 269, 270, 300, 301, 301 Bis, 306, 307, 310, 311, 312, 376.
- **Estado.** Texto vigente de la fuente; **no se contrastó con el DOF**.
- **Lo que dicen los artículos clave (texto leído íntegro del artículo).** **301:** es objeto de **autorización** la publicidad que se realice «sobre la existencia, calidad y características, así como para promover el uso, venta o consumo en forma directa o indirecta» de insumos para la salud y de los productos y servicios que determine el reglamento de publicidad. **306:** la publicidad debe tener información comprobable sobre calidad, origen, pureza, conservación, propiedades y beneficios (fr. I), contenido orientador y educativo (fr. II), elementos que correspondan a la autorización sanitaria (fr. III) y no inducir a conductas nocivas (fr. IV). **310:** clasifica la publicidad de medicamentos, remedios herbolarios, equipos médicos y demás insumos en dirigida a profesionales y dirigida a la población general; esta última «sólo se efectuará sobre medicamentos de libre venta y remedios herbolarios» e incluirá el texto «Consulte a su médico» y otras leyendas que determine la Secretaría. **311:** la publicidad de medicamentos solo se autoriza con base en los fines con que están registrados. **312:** la Secretaría determina cuándo la publicidad incluye otros textos de advertencia.
- **Relación.** 226 (condición de venta y suministro de medicamentos), 262 (dispositivos), 269–270 (cosméticos), 300–312 (publicidad).
- **Por qué importa para la pregunta «¿la ficha es publicidad?».** El art. 301 define como publicidad la que se realiza sobre «la existencia, calidad y características» de un insumo, o «para promover su uso, venta o consumo en forma directa o indirecta». Una ficha de comercio electrónico describe la existencia y las características de un producto y está dirigida a vender: **hay un argumento textual serio para sostener que lo es**, pero también el contraargumento de que una ficha que reproduce fielmente el etiquetado autorizado es información y no promoción. **Es [IJ] de Legal; este expediente no la resuelve.** Si se concluyera que es publicidad dirigida a la población general, el art. 310 la restringiría a medicamentos de libre venta, lo que respalda la lógica de REG-F-001 (OTC) y plantea una pregunta de fondo para las fichas de medicamentos con receta.
- **Interpretación pendiente.** Alcance de «publicidad» (301) aplicado a la ficha; **[IJ] de Legal**.
- **No leídos:** arts. 79 y 257–260.

#### N-5. Reglamento de la Ley General de Salud en Materia de Publicidad (texto consultado con última reforma DOF 08-09-2022)
- **Fuente.** https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LGS_MP.pdf (Cámara de Diputados).
- **Artículos leídos en esta fase (texto completo del artículo, salvo lo indicado):** 6, 9, 22, 22 Bis, 43, 44, 45, 50, 55, 61, **78, 79 (fracciones I–X), 80 (fracciones I–VIII y plazos), 86 (fr. I y IV vigentes), 87**.
- **Hallazgos de la lectura.** El art. **78** obliga a los **medios de difusión** a asegurarse de que la publicidad tenga permiso o aviso, y al anunciante a presentarles la carátula del registro sanitario y el permiso o aviso. El art. **79** exige **permiso** para publicidad de suplementos alimenticios, medicamentos y remedios herbolarios, equipos médicos, agentes de diagnóstico, materiales de curación y **productos higiénicos**, entre otros; no menciona expresamente a los cosméticos. El art. **80** pide, entre otros requisitos, «la documentación que dé sustento a las afirmaciones» (fr. VI), la autorización sanitaria y el marbete en insumos (fr. VII) y la etiqueta en suplementos (fr. VIII); plazos de cinco y veinte días y silencio positivo (con excepciones). El art. **87** regula el **aviso** (dentro de los cinco días posteriores al inicio de la difusión) con documentos que sustenten las «afirmaciones categóricas».
- **Ámbito.** Publicidad de productos y servicios de salud.
- **Relación con Ecommerce.** Define **qué trámite** (permiso o aviso) corresponde si la ficha es publicidad. El expediente **no resuelve** si lo es: [IJ] de Legal.
- **Riesgo.** Declarar que toda ficha requiere permiso (o que ninguna lo requiere) sin respaldo.
- **Conclusión propuesta.** Con estos artículos, si Legal determina que la ficha o parte de ella es publicidad, la categoría del producto decide el trámite (cosméticos: la base del aviso sigue pendiente, G#24).

#### N-6. Ley Federal de Protección al Consumidor (texto consultado con última reforma DOF 12-12-2025)
- **Fuente.** https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPC.pdf.
- **Artículos leídos.** **32** (información o publicidad por cualquier medio: «veraz, comprobable, clara y exenta de textos, diálogos, sonidos, imágenes, marcas, denominaciones de origen y otras descripciones que induzcan o puedan inducir a error o confusión»), **34** (datos de productos en español, precio en moneda nacional), **76 Bis** (comercio electrónico; fr. IV: evitar prácticas comerciales engañosas; fr. VII: no usar estrategias de venta que no den información clara y suficiente, en especial hacia población vulnerable «como los niños, ancianos y enfermos»).
- **Relación.** Aplica **sin duda** a la información comercial de la ficha de comercio electrónico (a diferencia del RLGSMP, cuya aplicación a la ficha es [IJ]). Fundamenta controles de veracidad (REG-P-004/005/006; REG-R-001/004) como [OE] general, no como prohibición sanitaria de palabras concretas.
- **No leído:** art. 76 Bis 1 (remite a una Norma Mexicana de comercio electrónico) y el capítulo de sanciones.

#### N-7. Reglamento de Control Sanitario de Productos y Servicios
- **Fuente consultada.** https://www.gob.mx/cms/uploads/attachment/file/1036553/Reglamento_Productos_y_Servicios.pdf (copia en gob.mx).
- **Estado: no resuelto.** El documento consultado indica «**Última reforma publicada DOF 12-02-2016**»; una página de COFEPRIS lista la fecha **08-09-2022** como última reforma. **No se pudo reconciliar** la discrepancia; no se declara vigente una versión.
- **Artículos leídos (parcialmente, 3 de 128 páginas por artículo):** 25 (información sanitaria general del etiquetado: denominación, ingredientes, fabricante, instrucciones…), 188 (fabricantes de perfumería y belleza responsables de la calidad sanitaria), 195 (productos de tratamiento cosmético: se ajustan a las normas correspondientes).
- **Relación.** Marco de etiquetado y de calidad sanitaria; no se identificó artículo que regule la ficha en línea.
- **Conclusión propuesta.** Marco general de etiquetado; **no se leyó íntegro** y su aplicación concreta queda pendiente de AR.

#### N-8. Reglamento de Insumos para la Salud (última reforma DOF 24-04-2026)
- **Fuente.** Copia en gob.mx (https://www.gob.mx/cms/uploads/attachment/file/1100953/Reglamento_de_Insumos_para_la_Salud.pdf). Artículos leídos: 24, 33–35, 69–70, 82–83, 97, 206–207. Relación: clasificación de dispositivos (69–70), registro sanitario, información para prescribir. **Aplicación a ficha: [IJ].**

#### N-9. Acuerdo por el que se determina la lista de dispositivos médicos de bajo riesgo (DOF 07-07-2025)
- **Fuente.** DOF (leído en la Fase 2). Anexos Uno, Dos y Tres. **No se verificó** cuáles productos de FESA están incluidos: corresponde a AR con el catálogo real.

#### N-10. COFEPRIS: criterios de publicidad y avisos
- **Fuente.** https://www.gob.mx/cofepris/acciones-y-programas/autorizacion-publicitaria (leída 2026-12-16).
- **Hallazgo central (cierra un pendiente).** La página notifica la **revocación** de siete criterios y lineamientos de publicidad (oficios S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014 «Lineamientos de simplificación administrativa para trámites y autorizaciones de publicidad Digital», CAS/1/OR/4/2014, CAS/1/OR/32/2017). Se **leyó el oficio de revocación** (S00/219/2019, 25-06-2019, escaneado): revoca los siete oficios por no haberse publicado en el DOF (LFPA art. 4) ni sometido a la Comisión Nacional de Mejora Regulatoria (Ley General de Mejora Regulatoria, art. 71). **Consecuencia:** los «criterios de COFEPRIS» sobre publicidad digital que el expediente anterior listaba como pendientes de lectura **ya no están vigentes**; no deben usarse como fundamento. La página también publica guías (bebidas alcohólicas; roles y responsabilidades de publicidad por influencia; guía del Consejo Consultivo de la Publicidad, 2024) **no leídas**.
- **Trámite.** La misma página indica trámite autogestivo en DIGIPRIS para publicidad de insumos para la salud dirigida a público general o a profesionales.
- **Alerta sanitaria 31-10-2025** (leída parcialmente): «Comercialización ilegal de medicamentos en plataformas de comercio electrónico, sitios web y aplicaciones móviles»; cita LGS 226 fr. I–V, 227 Bis y 257 fr. X; indica que solo establecimientos con aviso de funcionamiento o licencia sanitaria pueden comercializar medicamentos y que los medicamentos no deben **publicitarse** en sitios web ni redes sociales. Es **criterio de la autoridad [CO]** y alerta de riesgo, no una norma de carácter general; su alcance sobre las fichas de FESA es [IJ].
- **Alerta del 09-02-2026 y aviso de riesgo de 2024:** la primera se leyó en Fase 2; el aviso de 2024 se localizó y no se leyó.

#### N-11. Farmacopea de los Estados Unidos Mexicanos (FEUM) y NOM-001-SSA1-2020
- **Fuente.** DOF 20-08-2026: «Aviso referente a la venta de la Farmacopea de los Estados Unidos Mexicanos 14.0» (https://dof.gob.mx/nota_detalle.php?codigo=5796713&fecha=20%2F08%2F2026), **título y existencia verificados**; la fecha de entrada en vigor (19-10-2026, según una búsqueda secundaria) **no se confirmó en el texto leído**. NOM-001-SSA1-2020 (estructura de la FEUM y sus suplementos): localizada, no leída.
- **Relación.** Estándares de calidad de medicamentos y suplementos; **no regula el contenido de fichas**. Se incluye por la solicitud de FESA; no hay control de SmartCatalog que dependa de ella.
- **Conclusión propuesta.** Sin impacto directo identificado en los 47 controles. Pendiente de AR si algún criterio de calidad del producto debe referirse a ella.

#### N-12. NOM-051-SCFI/SSA1 y NOM-131-SSA1
- **Estado.** **No consultadas** en esta fase ni en las anteriores: no se afirma su contenido ni vigencia. SmartCatalog cita la NOM-051 (modificación de 2020) y la NOM-131 en mensajes de `lint.check` (F3-09). **Pendiente** para bebidas, nutrición especializada y suplementos.

#### N-13. Pendientes sin fuente consultada
Información para prescribir (requisitos de contenido), requisitos específicos de alimentos para propósitos médicos especiales, lista actual de categorías que FESA comercializa (se infiere de las siete categorías de la herramienta, no del catálogo real) y contraste LGS/RLGSMP con el DOF. **No se declaran cerrados.**

### 6.11 Publicidad y contenido digital: análisis por elemento de la ficha (Fase 4)

**Planteamiento.** No se concluye que un elemento sea «automáticamente publicidad» ni «automáticamente exento». Cada elemento puede ser **informativo** (describe lo autorizado), **comercial** (precio, disponibilidad, compra) o **promocional/publicitario** (promueve el uso, venta o consumo; LGS 301). La misma frase cambia de naturaleza según el producto, su clasificación y el destinatario (LGS 310). **Fundamento común:** LGS 301, 306, 310–312; RLGSMP 6, 9, 43–45 (medicamentos), 22 (alimentos/suplementos), 55 (higiene), 61 (cosméticos); LFPC 32 y 76 Bis (todo el comercio electrónico); ver §6.10. Que estas normas de publicidad sanitaria apliquen a la ficha es [IJ] de Legal.

**Las seis categorías de información** que usa este análisis: **(OB)** obligatoria; **(CP)** permitida bajo condiciones; **(PR)** promocional sujeta a requisitos; **(EV)** que debe evitarse; **(VA)** que requiere validación; **(DP)** cuya aplicabilidad depende del producto o de su clasificación.

| # | Elemento | Finalidad posible y cuándo es descriptivo | Cuándo adquiere carácter promocional | Riesgo regulatorio | Evidencia necesaria | Categorías que cambian el análisis | Criterio propuesto para SmartCatalog | Decide |
|---|---|---|---|---|---|---|---|---|
| 1 | Nombre del producto | Identificar; descriptivo si coincide con la denominación autorizada o del empaque (CP) | Si añade claims («Máximo alivio») (EV) | Denominación engañosa (LFPC 32) | Empaque / registro | med, dis (nombre autorizado) | Construir el nombre solo con datos capturados; no añadir adjetivos | Legal + AR |
| 2 | Marca y fabricante | Identificar al titular (OB/CP) | Marca con connotación terapéutica | Inducir a error | Empaque, registro | cos, sup | Transcripción fiel de la fuente | AR |
| 3 | Descripción general | Informar qué es el producto (CP) | Si promueve uso o resultado | LGS 301, 306 | Empaque / ficha del titular | Todas; med distingue OTC y receta | Texto generado solo con datos confirmados; el tono comercial pasa por REG-P/R | Legal + RS |
| 4 | Composición e ingredientes | Informar contenido (OB en etiqueta) | Destacar ingredientes como beneficio | Atribución de propiedades | Etiqueta | cos (INCI), sup, beb | Copia fiel del empaque; no inferir | AR |
| 5 | Indicaciones y usos | Informar usos autorizados (CP en medicamentos con registro) | En público general, es publicidad de uso (PR) y solo para medicamentos de libre venta (LGS 310) | Promover uso no autorizado | Registro / información para prescribir | med: OTC vs receta; dis; sup (no indicaciones) | Hoy REG-F-001: retener si OTC≠Sí. Criterio pendiente (F3-01) | Legal + RS |
| 6 | Beneficios y claims | Describir beneficio autorizado (CP) | Casi siempre promocional (PR) | RLGSMP 6, 9, 22, 55, 61 | Soporte documental (RLGSMP 80 fr. VI) | cos, hig, sup, beb: prohibiciones expresas; med/dis: según registro | REG-P/C/M/A/R; retención F para beneficios | Legal + RS |
| 7 | Contraindicaciones | Informar riesgos (OB en etiqueta de medicamentos; NOM-072 6.2.1.4) | No es promocional; su omisión oculta riesgos (RLGSMP 9 fr. II) | Ocultar contraindicaciones | Instructivo / información para prescribir | med (OTC y receta); dis, sup | **Sin control hoy** (F3-02) | RS |
| 8 | Advertencias y precauciones | Informar (OB) | No es promocional | Omisión; también publicación de advertencia no cotejada | Empaque / instructivo | Todas | REG-F retiene en 6 categorías; decisión sanitaria pendiente (F3-21) | RS |
| 9 | Posología y modo de uso | Informar uso correcto (CP) | En público general, uso promovido (PR) | Dosis incorrecta | Instructivo / registro | med: OTC; sup; cos | REG-F-001 / REG-F-<cat> | RS |
| 10 | Población objetivo | Informar a quién va dirigido (CP) | Dirigir a población vulnerable (LFPC 76 Bis VII) | Dirigir a menores, embarazadas | Etiqueta / registro | sup, beb, med | Copia fiel; sin ampliar | RS |
| 11 | Registro sanitario | Identificar autorización (OB para publicidad: RLGSMP 78, 80) | No aplica | Número falso o vencido | Carátula del registro | med, dis, sup (según categoría) | Hoy solo campo capturado en dis; no se valida | AR |
| 12 | Leyendas sanitarias | Cumplir leyendas obligatorias en publicidad (LGS 310; RLGSMP 43 fr. II) | — | Leyenda inexacta o ausente | Texto oficial de leyendas | med OTC; remedios herbolarios | `LEGEND` aplicadas a toda ficha; sin aprobación acreditada (F3-05) | Legal + RS |
| 13 | Imágenes del empaque | Informar (CP) | Si destacan claims | Imagen no corresponde a producto vigente | Archivo del empaque con fecha | Todas | Verificar correspondencia; no modificar | AR |
| 14 | Fotografías del producto | Mostrar el producto (CP) | Imagen que sugiere resultado | LFPC 32 (imágenes) | Archivo fuente | cos | Sin criterio hoy | Ecommerce + Legal |
| 15 | Imágenes promocionales | — | Siempre promocional (PR) | LGS 301 | Aprobación publicitaria cuando aplique | Todas | **Fuera del alcance de los 47 controles** | Legal |
| 16 | Preguntas frecuentes | Informar (CP) | Si repiten claims | Replican claims por reformulación | Mismo soporte que la fuente | med (OTC), cos, hig | `faqClaim` descarta respuestas con claims; respuestas de `LEGEND` | RS |
| 17 | Meta title / meta description | Describir para buscadores (CP) | Si incorpora claims para atraer clics (PR) | Claim sanitario sin sustento en un texto breve | Misma fuente que la descripción | Todas | `scanRed` solo si estructura meta no confirmada (F3-08) | Legal + RS |
| 18 | ALT de imágenes | Accesibilidad (CP) | Si añade claims | Claims en imagen | Fuente de la imagen | Todas | ALT-004 y `scanRed` | RS |
| 19 | Contenido generado o sugerido por IA | Borrador de apoyo (CP) | Si pasa sin cotejo | Contenido sanitario inventado | Fuente documental | Todas; med más sensible | Ver §6.15: IA no es fuente de verdad | RS |
| 20 | Contenido de categorías | Orientar compra (CP) | Promocional por naturaleza (PR) | Mensajes sanitarios genéricos | Revisión de Legal | Todas | **Fuera de alcance de SmartCatalog hoy** | Legal |
| 21 | Banners y módulos promocionales | — | Promocional (PR) | LGS 301–312 | Autorización cuando aplique | Todas | Fuera de alcance | Legal |
| 22 | Reseñas y contenido de usuarios | — | Puede convertirse en publicidad si FESA lo destaca | Testimonios con claims | Política de moderación | Todas | Fuera de alcance | Legal |
| 23 | Contenido educativo | Informar sin promover (CP) | Si vincula con productos | Uso educativo como vía de claim | Revisión editorial | Todas | Distinguir de SEO; sin control hoy | Legal + RS |
| 24 | Precio, disponibilidad y llamados a la compra | Información comercial (OB LFPC 76 Bis V) | «Compra ya» en medicamentos | RLGSMP 43–44 | — | med | `COMERCIAL_RE` avisa lenguaje comercial en med | Legal |

**Escenarios por tipo de producto** (qué cambia, no qué se aprueba):
- **Medicamento de venta libre.** (OB) leyenda «Consulte a su médico» si se considera publicidad (LGS 310); (CP) indicaciones y posología conforme al registro (311); (PR) cualquier beneficio añadido; (EV) «cura», «sin efectos secundarios» (RLGSMP 9, 44); (VA) coincidencia con el registro; (DP) si el dato OTC está bien declarado.
- **Medicamento de prescripción.** La LGS 310 limita la publicidad a la población general a medicamentos de libre venta; por eso la pregunta central es si se publican indicaciones, posología o beneficios de un medicamento con receta en una ficha pública. **Decisión de Legal/RS**; hoy se publican si OTC=Sí (F3-01) y se retienen si OTC≠Sí.
- **Suplemento alimenticio.** (EV) declarar que previene, trata o cura enfermedad (RLGSMP 22 fr. VII); (PR) beneficios sujetos a prueba; (VA) etiqueta (RLGSMP 80 fr. VIII); (DP) permiso de publicidad (79 fr. II).
- **Cosmético.** (EV) atribuir cualidades terapéuticas o preventivas (RLGSMP 61 fr. I; LGS 270); (PR) hidratación, FPS con soporte; (DP) base del aviso de publicidad pendiente (G#24).
- **Dispositivo médico.** (CP) uso previsto autorizado; (VA) «diagnóstico», «clínicamente validado» (REG-D); (DP) registro o exención por bajo riesgo (Acuerdo 07-07-2025); (OB) registro sanitario cuando aplique.
- **Producto de higiene.** (EV) cualidades preventivas o terapéuticas sin prueba plena (RLGSMP 55 fr. II); (OB) precauciones de uso en cavidades o piel (55, último párrafo); (DP) si es producto higiénico o cosmético.
- **Nutrición especializada.** Categoría **no distinguida** por SmartCatalog (se agrupa en bebidas e hidratación): sus reglas propias (alimentos para propósitos médicos especiales) **no fueron investigadas** en esta fase (N-12); **pendiente de AR**.

### 6.12 Matriz de campos de una ficha y de las condiciones de su uso (Fase 4)

Clave: **G** = puede generarse; **T** = solo puede transformarse (reformatear sin cambiar el sentido); **C** = solo copia fiel de fuente autorizada. «RH» = requiere revisión humana; «AE» = requiere aprobación especializada (RS/AR). **Todo es propuesta**; el comportamiento «actual» sale del código.

| Campo | Categorías | Fuente documental aceptable | G/T/C | RH | AE | Restricciones de redacción | Riesgo de omisión o alteración | Comportamiento actual de SmartCatalog | Evidencia de aprobación |
|---|---|---|---|---|---|---|---|---|---|
| Nombre | Todas | Empaque; registro | T | Sí | No | Sin claims | Denominación engañosa | Título armado con datos capturados | N/A |
| Marca / Fabricante | Todas | Empaque; registro | C | Sí | No | Sin cambios | Titular erróneo | Campos capturados; IA solo sugiere y se confirma (MAG-004). **Matiz Borrador 5.1 (A-05):** los datos con indicador `extraido` no bloquean y se exportan sin confirmar (F5-05, 6.20.8) | N/A |
| Descripción corta y larga | Todas | Datos confirmados | G | Sí | Sí (med, sup) | Sin claims, sin comparaciones | Claims inventados | `buildMg`/`buildMC` con plantillas (LEGEND) | **No acreditada** (F3-05) |
| Composición / Ingredientes | cos, sup, beb, hig | Etiqueta | C | Sí | No | INCI/lista tal cual | Alérgenos omitidos | Campo capturado; avisos de alérgenos | N/A |
| Indicaciones | med | Registro; instructivo | C | Sí | Sí | Tal cual; sin ampliar | Uso no autorizado | Retenida si OTC≠Sí | **No acreditada** |
| Posología / modo de uso | med, sup, cos | Instructivo; etiqueta | C | Sí | Sí | Tal cual | Dosis errónea | Retenida si OTC≠Sí (med) o sin confirmación de empaque (otras) | No acreditada |
| Contraindicaciones | med, dis, sup | Instructivo / información para prescribir | C | Sí | Sí | Tal cual; no resumir | Omisión peligrosa | **Sin control**; se publican | **Ninguna** |
| Advertencias / Precauciones | Todas | Etiqueta / instructivo | C | Sí | Sí | Tal cual | Omisión por retención | Retenidas hasta confirmar (no med) | No acreditada |
| Población objetivo | med, sup, beb | Etiqueta / registro | C | Sí | Sí | Sin ampliar | Dirigir a población vulnerable | Retenida (REG-F) | No acreditada |
| Presentación / contenido neto | Todas | Empaque | C | Sí | No | Unidad exacta | Información incorrecta | Campo capturado | N/A |
| Registro sanitario | med, dis, sup | Carátula del registro | C | Sí | Sí (AR) | Número exacto | Registro falso o vencido | Campo capturado en dis; no se valida | **No existe validación** |
| Leyendas | med, sup, cos | Texto autorizado | C (texto fijo) | Sí | Sí | Sin modificar | Leyenda inexacta | `LEGEND` publicada | **No acreditada** |
| Imágenes | Todas | Archivo de origen | C | Sí | No | Sin edición | Empaque obsoleto | Controles de imagen MR-011/012 | N/A |
| ALT | Todas | Descripción de la imagen | G/T | Sí | No | Sin claims | Claims en imagen | ALT-004, `scanRed` | N/A |
| Meta title / description | Todas | Datos confirmados | G/T | Sí | Sí (si hay claim) | Sin claims sanitarios | Claim sin sustento | `scanRed` si no confirmado | No acreditada |
| FAQ | med OTC, cos, hig, sup | Datos confirmados | G (plantilla) | Sí | Sí | Sin claims | Replicar claims | `faqClaim`; respuestas de plantilla | No acreditada |
| Claims | cos, hig, sup, beb | Soporte documental | — (no generar) | Sí | Sí | Solo con prueba (RLGSMP 80 fr. VI) | Publicidad engañosa | REG-P/C/M/A/R avisan | N/A |
| Información complementaria | Todas | Fuente validada | T | Sí | Sí | Sin claims | Contenido no sanitario con claims | `complementEligible` (relaciones) | N/A |

**Transcripción fiel vs. redacción editorial.** «C» exige transcripción literal de una fuente identificada; «G» y «T» son redacción de FESA o de SmartCatalog. Una confirmación humana (casilla) **no** equivale a aprobación sanitaria.

### 6.13 Vocabulario documental para distinguir el estatus de una regla o mensaje (F3-09, F3-10)

Mientras no exista el nivel 1 de criterios aprobados, los mensajes y textos de interfaz deberían describirse con **uno** de estos cinco estatus; hoy ninguno está implementado y **este expediente no modifica el código**:

| Estatus | Significa | Ejemplo de redacción documental |
|---|---|---|
| **Regla técnica** | Comprobación mecánica de la herramienta, sin juicio sanitario | «Falta el dato X; la herramienta no puede generar el texto.» |
| **Recomendación** | Buena práctica editorial o comercial [BP] | «Se sugiere completar el rango de medición.» |
| **Criterio pendiente** | Hipótesis de la herramienta no aprobada [PI]/[IJ] | «Término en revisión; FESA aún no define si se permite.» |
| **Criterio aprobado** | Existe aprobación institucional con responsable, fecha y versión | «Aprobado por … (acta … v…).» |
| **Restricción normativa acreditada** | Disposición expresa con cita verificada [OE] | «El art. … del … establece …» |

**Mensajes hoy con apariencia de criterio oficial (inventario).** (1) `ACC_DISP`: «suele ser un dispositivo médico… COFEPRIS reclasificó algunos que ya no lo necesitan… no pude ver el listado» (se localizó el Acuerdo DOF 07-07-2025 en la Fase 2 y **no** se identificó cuáles productos de FESA incluye); (2) `nivelPorFps`: «la tabla de la norma»: **se identificó el respaldo** en la NOM-141 original, Apéndice A, A.3.3 y Tabla 1 (N-3), por lo que la afirmación tiene base, pero el mensaje no cita numeral ni versión; (3) mensajes con «NOM-051… modificación de 2020» y «NOM-131-SSA1-2012»: **no consultadas** (N-12); (4) mensaje de dispositivo sin registro: «COFEPRIS reclasificó algunos que ya no lo necesitan»; (5) las «plantillas aprobadas», «prompts aprobados» y «leyendas aprobadas» (F3-05). **Propuesta documental:** rotular (1), (3) y (4) como «criterio pendiente» hasta que AR aporte fuente, y (2) como «restricción normativa acreditada (NOM-141, texto original) — vigencia del Apéndice tras la modificación de 2014 sin consolidar».

### 6.14 Cierre individual de los hallazgos F3-01 a F3-21 (Fase 4)

> **Nota Borrador 5.** Los estados de esta tabla son los del Borrador 4. El estado actualizado con la evidencia de la Fase 5 está en **§6.20.10**. En particular, la nota de F3-16 («protege incidentalmente») vale **solo para el cross-sell**: `upsell_skus` sí incluye medicamentos con receta (F5-06). «Corregido documentalmente» **no** significa corregido técnicamente.

**Estados posibles:** *Confirmado* · *Corregido documentalmente* · *Requiere prueba técnica* · *Requiere decisión de FESA* · *Requiere validación jurídica* · *No confirmado*. Un hallazgo puede acumular varios; se indica el principal y, entre paréntesis, los adicionales. La descripción original de cada uno está en el Anexo I.

| ID | Evidencia técnica (Fase 4) | Riesgo e impacto en la ficha | Relevancia regulatoria | Estado | Recomendación | Qué falta para cerrarlo |
|---|---|---|---|---|---|---|
| F3-01 | Ejecución de `buildMg` con datos sintéticos: receta=Sí + OTC=Sí → perfil `med-otc`; sin bloqueo ni retención; la ficha publica a la vez «Su venta y suministro requiere receta médica» **y** indicaciones/posología. Con OTC vacío y receta=Sí se retienen indicaciones y posología. `perfilOf` da prioridad a OTC. | Una declaración contradictoria publica usos y dosis de un producto con receta; contradicción visible en el propio texto | LGS 226 y 310; RLGSMP 43–44 | **Confirmado** (requiere decisión de FESA; requiere validación jurídica) | Definir tratamiento ante contradicción **antes** de proponer cualquier solución técnica; la clasificación del producto la determina el registro, no la herramienta | Criterio de Legal/RS; evidencia de registro por producto |
| F3-02 | Sin regla sobre `contraindicaciones`; se publican con cualquier procedencia bajo «Contraindicaciones y advertencias»; la importación puede llenarlas si están vacías; caso sintético sin contraindicaciones (OTC) publica ficha sin esa sección y sin aviso | Omisión silenciosa; texto de origen desconocido | NOM-072 6.2.1.4 [CO]; RLGSMP 9 fr. II [OE] | **Confirmado** (requiere decisión de FESA) | Ver criterio propuesto en §6.16 (T2) | Decisión de RS sobre fuentes aceptables y tratamiento por clasificación |
| F3-03 | `bulk.js`: importación completa vacíos; `otc` y `empaque` no se llenan por archivo; `receta` se llena por archivo y por reglas de texto (`logic.js`) | Subestimar rutas de entrada | — | **Corregido documentalmente** | Mantener las correcciones del §3 y Bloque E | — |
| F3-04 | `buildMg`: `c.id==='med' && !v.receta` | Interpretación inversa del bloqueo | — | **Corregido documentalmente** | — | — |
| F3-05 | El código usa «aprobada(s)» en `logic.js` (comentario de `LEGEND`), `seo.js` (TIT-001/002, MC-002, CON-020, «prompt aprobado» de títulos/Merchant Center/Magento) y `rules.js`. En el repositorio no hay acta, aprobador, fecha, versión ni alcance; el historial muestra commits de carga de archivos, sin registro de aprobación | Textos y reglas presentados como aprobados sin evidencia | — | **Confirmado** (requiere decisión de FESA) | Mientras no exista evidencia, describirlas como «plantillas vigentes en la herramienta, **sin aprobación institucional acreditada**» | Si existió aprobación: acta/correo, aprobador, fecha, versión, producto/categoría, canal |
| F3-06 | `magentoBatch`: con configuración por defecto **se exporta** el registro con advertencias de lenguaje (probado con cosmético con «trata la dermatitis»: 1 fila); con `excLenguaje=true` se excluye (0 filas); datos de IA sin confirmar se excluyen por defecto (`incIA=false`); receta sin declarar bloquea; campos retenidos no impiden exportar la fila. Todos pasan por `magentoBatch`, no hay exportación masiva con flujo distinto | Exportar texto con claims sin revisión si el ajuste no está activo | Sin disposición específica | **Confirmado** (requiere decisión de FESA) | Decidir si `excLenguaje` debe ser obligatorio; documentar los dos ajustes | Decisión institucional; revisión de prueba existente `tests/catalog.test.js` (no se ejecutó la suite en esta fase) |
| F3-07 | Prueba: texto copiado «La mejor opción: cura el cansancio» con empaque confirmado → `lint` de entrada vacío; `content.evaluate` emite CLM-001 `error` y estado «crítico»; se publica en la ficha | Falso sentido de ausencia de control | RLGSMP 22 fr. VII | **Corregido documentalmente** | — | — |
| F3-08 | Meta/ALT: `scanRed` solo si es ALT o la estructura meta no está confirmada; la lectura de `buildMeta` (no exhaustiva) no muestra lógica que añada claims por SEO; los metadatos se arman con datos capturados y la estructura meta | Una optimización posterior (edición manual) puede introducir un claim | LGS 301; LFPC 32 | **Requiere prueba técnica** (requiere decisión de FESA) | Principio: ningún metadato puede contener afirmación sanitaria que no esté en la fuente confirmada | Prueba con meta editado manualmente tras confirmar estructura |
| F3-09 | Mensajes `ACC_DISP`, FPS, NOM-051/131 (§6.13) | Parecer oficial sin respaldo | Acuerdo DOF 07-07-2025 (no vinculado a catálogo) | **Confirmado** (requiere validación jurídica) | Vocabulario de §6.13 | Lista de productos de FESA en el Acuerdo; consulta de NOM-051/131 |
| F3-10 | `nivelPorFps` coincide con NOM-141 original, Apéndice A, Tabla 1 | Nivel sin cita | NOM-141 vigente; apéndice modificado en 2014 sin consolidar | **Confirmado parcialmente** (respaldo localizado; requiere validación jurídica por vigencia del apéndice) | Citar el numeral en la documentación | Texto consolidado del apéndice |
| F3-11 | RED.vacio incluye «seguro», «exacto», «responsable», «máximo» | Falsos positivos de estilo | — | **Confirmado** (Bajo) | Aclarar su carácter [BP] | — |
| F3-12 | 47 fichas individualizadas en esta fase (22 campos cada una; análisis propio por control; ver §6.2). Persisten campos de familia comunes (18 a 20) | Extensión sin profundidad | — | **Corregido documentalmente** | Revisión por RS/Legal de cada ficha | Revisión de los especialistas |
| F3-13 | `REG-D-004` detecta «diagnóstico»; caso sintético de termómetro lo avisa como «amber» | Falsos positivos | — | **Confirmado** | Condicionar al registro | Decisión de AR |
| F3-14 | `rules.js` genera HTML a partir del código y lo presenta «para Asuntos Regulatorios»; es reproducción de reglas técnicas, no documento institucional | Confundir regla técnica con criterio aprobado | — | **Confirmado** | Rotularlo «reproducción de reglas técnicas vigentes en la herramienta; sin aprobación institucional» | Decisión sobre el rótulo |
| F3-15 | `clasif.js`: filas «verificadas» con fuente + nombre + fecha; mapea ATC a «área» interna | Mal uso del «área» como clasificación sanitaria | — | **Confirmado** (Bajo) | Usar como modelo de evidencia | — |
| F3-16 | `complementEligible(cat,v)`: med solo si `receta==='no' && especialidad==='no'`; otras categorías siempre; se usa en el cruce `catalog.js` y en CSV (`crosssell`); afecta **relaciones comerciales**, no texto sanitario; con receta=Sí queda no elegible (protege incidentalmente en el caso OTC=Sí con receta=Sí) | Recomendar medicamentos con receta como complemento | LGS 310 (publicidad dirigida al público) por analogía [IJ] | **Confirmado** (requiere decisión de FESA) | Incorporar al marco único como regla de relaciones | Decisión sobre si recomendar productos es publicidad |
| F3-17 | LGS 301 define publicidad como la que se realiza sobre «existencia, calidad y características… para promover el uso, venta o consumo» | Base de todo el marco | LGS 301, 310; RLGSMP 78–80, 87 | **Requiere validación jurídica** | Resolver antes de la mesa | Dictamen de Legal |
| F3-18 | Nombres, facultades y suplencias no definidos | Sin ruta de aprobación | — | **Requiere decisión de FESA** | Definir responsables | Decisión de Dirección |
| F3-19 | **Cerrado en lo que la fuente permite:** NOM-141 y NOM-072-SSA1-2012 listadas como «Vigente» por PLATIICA (2026-12-16); PROY-NOM-072-SSA1-2025 es proyecto en consulta, no norma; texto consolidado de NOM-141 posterior a 2014 no obtenido | Ya no se declara «vigencia pendiente» | Ver N-1 a N-3 | **Corregido documentalmente** (queda reserva sobre apéndice consolidado) | Monitorear PROY-NOM-072 | Texto consolidado de NOM-141 |
| F3-20 | **Cerrado:** los criterios y oficios de COFEPRIS de 2014 y 2017 fueron **revocados** (oficio S00/219/2019, 25-06-2019, leído) | Ya no son fundamento | N-10 | **Corregido documentalmente** | Quitar «criterios COFEPRIS» como fundamento | Guías vigentes de COFEPRIS (no leídas) |
| F3-21 | Casos sintéticos 7, 8 y 9: las precauciones/advertencias quedan retenidas sin confirmación; en dispositivo, la ficha sale sin «Advertencias» | Ficha sin advertencia del empaque | RLGSMP 55 (precauciones en higiene) | **Confirmado** (requiere decisión de FESA) | §6.16 (T4) | Decisión de RS |

**Anexo C.5 — clasificación de bloqueos y clases normativas.** El expediente usaba dos tipologías con las mismas letras. Para eliminar la ambigüedad: **tipos de bloqueo** = A, B, C (propuesta de gobierno); **clases normativas** = N-A a N-F (Anexo C.5, renombradas en esta fase). **Tipo A — bloqueo operativo por información incompleta** (REG-B-001, MR-001…): falta un dato y la herramienta no puede generar el texto; **no** es obligación normativa confirmada. **Tipo B — restricción regulatoria confirmada**: hoy **ninguna regla** está acreditada como tal (no existe fundamento aprobado). **Tipo C — retención por incertidumbre o revisión pendiente** (REG-F): el texto se conserva y no se publica hasta confirmar. Una medida precautoria provisional (REG-B-001) **no** es una obligación normativa confirmada.

### 6.15 Criterios para el uso de IA y para la procedencia documental (propuesta, sin aprobar)

**Principio.** La IA **nunca** es fuente de verdad sanitaria. Una confirmación humana (casilla) **no equivale** a aprobación sanitaria: confirma que una persona revisó, no que el contenido sea correcto.

**Procedencia de un dato (ocho niveles).** (1) Empaque; (2) fabricante o titular del registro; (3) registro o documentación oficial; (4) información para prescribir; (5) fuente corporativa validada; (6) captura manual; (7) propuesta de IA; (8) fuente desconocida. Hoy SmartCatalog registra solo si la IA marcó un campo como `sugerido` o `imagen` (y el campo «copiado del empaque»); **no** registra los niveles (2) a (5).

**Qué puede hacer la IA, según el estado actual del código (`ai.js`, `knowledge.js`, `logic.js`) y la propuesta documental:**

| Uso | Hoy en SmartCatalog | Propuesta documental |
|---|---|---|
| Sugerencia de títulos | Los títulos los arma el código con datos capturados; la IA no los decide | Proponer; revisión humana |
| Redacción de descripciones | Plantillas de código; IA solo como borrador con confirmación (`AI_SUGGEST`) | Transformar sin alterar significado; no generar contenido sanitario |
| Reformulación de textos | Campos de copia literal no se reformulan | No reformular indicaciones, posología, contraindicaciones, advertencias |
| Generación de FAQ | Plantillas con datos confirmados | Solo plantilla con datos confirmados |
| Claims | No se generan; se avisan | No generar; exigir fuente |
| Contenido complementario | Relaciones por `complementEligible` | Exigir decisión de FESA |
| Metadatos SEO | Plantilla de meta | No incorporar afirmaciones sanitarias fuera de la fuente |
| ALT | Plantilla | Descripción visual sin claims |
| Respuestas a preguntas sanitarias | No existe | No generar |
| Clasificación de productos | **La IA nunca decide receta, OTC, principio activo ni concentración** (`regulatory.js`; frase del comentario de cabecera y del diseño, **no garantizada por una prueba de extremo a extremo**: ver D5-14 y F5-15); `clasif.js` aplica ATC verificado con responsable | Mantener; la clasificación sanitaria la decide AR |
| Lectura de fotos del empaque | Lee modo, precauciones, advertencias, beneficios y público (`IMG_FIELDS`); excluye receta, indicaciones, posología, contraindicaciones | Exigir cotejo humano; marcar procedencia «empaque (IA)» |

**Reglas de procedencia propuestas (hipótesis).** (a) Todo texto sanitario debe tener un nivel de procedencia 1–5; (b) niveles 6–8 no se publican sin revisión especializada; (c) el nivel 7 (IA) nunca basta por sí solo; (d) la ausencia de contraindicaciones **no** significa inexistencia: se trata como «sin información», no como «no hay».

### 6.16 Criterios de contenido propuestos para los temas de mayor riesgo (T1 a T6; **propuestas, no aprobadas**)

Cada criterio parte de la **clasificación regulatoria del producto**, que es previa a cualquier solución técnica.

**T1. Contradicción de clasificación OTC/receta (F3-01).**
- *Situación y evidencia:* ver §6.14 F3-01.
- *Análisis normativo previo:* la condición de venta (receta/libre) la fija el registro (LGS 226); LGS 310 permite publicidad al público solo para medicamentos de libre venta. La herramienta no conoce el registro: usa dos datos declarados.
- *Alternativas:* (a) mantener, (b) advertir, (c) retener indicaciones y posología, (d) bloquear la ficha, (e) exigir evidencia del registro. *Riesgo:* (a) publicar usos de un producto con receta; (d) frenar fichas por error de captura.
- *Recomendación razonada (propuesta):* ante cualquier contradicción, tratar el producto como **no clasificado** (el caso más conservador), retener indicaciones y posología y avisar; que Legal/RS definan si debe bloquearse. *Responsable:* Legal + RS. *Pregunta:* ¿qué evidencia confirma «OTC» y quién la valida? *Decisión esperada:* tratamiento ante contradicción y evidencia mínima de OTC. *Traducción:* criterio nivel 1 → matriz → control nuevo (no antes).

**T2. Contraindicaciones (F3-02).**
- *Fuentes y su jerarquía propuesta:* (1) información para prescribir o instructivo autorizado; (2) etiqueta/empaque autorizado; (3) ficha oficial del titular; (4) texto comercial (no válido); (5) texto generado por IA (no válido); (6) información no disponible.
- *Criterio propuesto:* SmartCatalog **no inventa, no suprime y no altera**: transcripción literal con procedencia; si no hay fuente 1–3, la ficha debe indicar internamente «contraindicaciones sin información» y no publicar «no hay contraindicaciones»; la ausencia nunca se interpreta como inexistencia. *Responsable:* RS + AR. *Decisión esperada:* fuentes aceptables y tratamiento por clasificación y condición de venta. *Traducción:* control sobre `contraindicaciones` con estado de procedencia.

**T3. Plantillas y leyendas denominadas «aprobadas» (F3-05).** Descripción documental propuesta: «plantilla vigente en la herramienta; **sin aprobación institucional acreditada**». Para aprobarlas: acta con quién aprobó, qué texto, para qué producto/categoría, fecha, versión, fundamento y canal. *Responsable:* Legal + RS + AR.

**T4. Advertencias retenidas por falta de confirmación (F3-21).** Dos posturas excluyentes que **solo RS** puede decidir: (a) retener hasta cotejar (riesgo: la ficha sale sin advertencia del empaque), (b) publicar con marca «pendiente de confirmación» (riesgo: publicar texto no cotejado). Alternativa (c): **permitir la publicación de advertencias** siempre que provengan de empaque y retener **solo beneficios y usos**. Hoy rige (a) en seis categorías.

**T5. Exportación de registros con advertencias (F3-06).** Decidir si `excLenguaje` y `incIA` son obligatorios, opcionales o parametrizables por perfil; documentar el estado actual como «control opcional».

**T6. Metadatos y ALT (F3-08).** Criterio propuesto: ningún metadato puede contener una afirmación sanitaria que no esté en una fuente confirmada; la optimización SEO no es fundamento para añadir claims.

### 6.17 Casos representativos de fichas (sintéticos, ejecutados en modo lectura)

**Todos los casos son sintéticos**: no son productos reales de FESA; los datos de entrada (marca, laboratorio, principio) son ficticios. Se ejecutaron con el código actual (`buildMg`, `lint`, `content.evaluate`, `magentoBatch`) el 2026-12-16; ningún archivo fue modificado. **No son aprobaciones ni validan criterios institucionales.**

| # | Caso | Datos de entrada relevantes | Problema o riesgo | Resultado actual de SmartCatalog | Resultado esperado bajo el criterio propuesto | Evidencia requerida | Quién resuelve | Decisión que debe documentarse |
|---|---|---|---|---|---|---|---|---|
| 1 | Medicamento OTC completo | receta=No, OTC=Sí, indicaciones, posología, contraindicaciones | Ninguno aparente | Perfil `med-otc`; se publica todo, con `LEGEND` de aviso y conservación (plantilla) | Igual, con leyendas aprobadas y procedencia registrada | Registro, instructivo | RS + AR | Qué plantillas se aprueban |
| 2 | Medicamento de prescripción | receta=Sí, OTC vacío | Publicar usos de producto con receta | Perfil `med-receta`; se publica la ficha con «requiere receta médica»; **retiene** indicaciones y posología; publica contraindicaciones | Definir si se publican contraindicaciones y qué se muestra | Registro | Legal + RS | Alcance de la ficha de medicamento con receta |
| 3 | Clasificación contradictoria | receta=Sí **y** OTC=Sí | Contradicción no detectada | Perfil `med-otc`; no retiene; la ficha dice a la vez que requiere receta y publica indicaciones y posología | Tratar como no clasificado, retener y avisar (T1) | Registro | Legal + RS | Tratamiento ante contradicción |
| 4 | Sin receta declarada | receta vacía | Dato faltante | **Bloqueada**: «Indica si el producto requiere receta médica…»; sin HTML | Mantener (tipo A, provisional) | Registro | Legal + RS | Validar REG-B-001 |
| 5 | Contraindicaciones no documentadas (OTC) | OTC=Sí sin contraindicaciones | Omisión silenciosa | Ficha publicada **sin** sección de contraindicaciones y sin aviso | Aviso «contraindicaciones sin información» (T2) | Instructivo | RS | Fuentes aceptables |
| 6 | Suplemento con claims | «previene resfriados y refuerza tus defensas» en características | Atribución preventiva | `lint`: claim «previene»; `regulatory.scan`: REG-R-003; retiene modo, advertencias y público (sin confirmación de empaque); **se publica** el resto con `LEGEND` de responsabilidad | Revisión especializada; la frase no se publica sin soporte | Etiqueta, estudios | Legal + RS | Alegaciones de función aceptables |
| 7 | Cosmético con claims de tratamiento | «Trata la dermatitis y cicatriza heridas» | Atribución terapéutica | `lint.med`: «trata», «cicatrizante», «enfermedad de la piel»; el beneficio queda **retenido** (sin confirmación); **no se probó** qué ocurre tras confirmar el empaque; con `excLenguaje` activo la fila no se exporta (probado) | Revisión especializada; no publicar | Autorización del producto | Legal + RS | Tratamiento de claims M-xxx |
| 8 | Dispositivo médico | «Clínicamente validado, 100% exacto, para diagnóstico»; sin registro | Claims no sustentados; falta registro | `lint.amber`: clínicamente validado, 100% exacto, diagnóstico; `check`: sin registro sanitario; **se publica** la ficha; advertencias retenidas | Exigir registro o exención; retener claims | Registro / Acuerdo 07-07-2025 | AR + RS | Condicionar al registro |
| 9 | Higiene con términos de enfermedad | «Elimina bacterias y ayuda a prevenir infecciones» | Cualidad preventiva (RLGSMP 55 fr. II) | `lint.claim`: elimina, previene; beneficio retenido (exportación no probada en este caso) | Revisión; evidencia de comprobación plena | Soporte documental | RS + Legal | Distinguir desinfección de salud |
| 10 | Texto promocional copiado del empaque | modo = «La mejor opción: cura el cansancio…»; empaque confirmado | Copiar ≠ autorizar | **Se publica**; `lint` de entrada **sin aviso**; `content.evaluate` emite CLM-001 `error` (estado «crítico»); se exporta | Revisión especializada aunque venga del empaque | Autorización del texto | Legal + RS | Copia literal con claim |
| 11 | Información incompleta | solo marca | Datos insuficientes | **Bloqueada** por componente faltante («No se infiere ni se inventa») | Mantener | — | Calidad | — |
| 12 | Contenido de IA sin fuente | campo marcado `sugerido` | IA como fuente | **No se exporta** (excluida; `incIA` desactivado por defecto); con `incIA` activo se exporta | Exigir procedencia y revisión | Fuente documental | RS | Si `incIA` puede activarse |

### 6.18 Correspondencia bidireccional entre expediente, matriz y SmartCatalog

**Arquitectura (tres niveles).** (1) **Expediente institucional** de criterios y aprobaciones (hoy: no existe como documento aprobado; este expediente es su borrador de trabajo); (2) **matriz maestra** de gobierno regulatorio (`regulatory.js` y `MATRIZ_REGULATORIA_COMPLETA.md`, 47 controles); (3) **SmartCatalog** como herramienta que aplica criterios aprobados y vigentes.

**Reglas bidireccionales (propuestas, sin aprobar).** (R1) Toda regla activa en SmartCatalog debe estar vinculada a un criterio documentado y a su estado de aprobación. (R2) Todo criterio aprobado que aplique a SmartCatalog debe estar implementado o tener justificación documentada. (R3) Ningún criterio pendiente se presenta como política oficial. (R4) Ninguna regla técnica es fundamento jurídico por sí misma. (R5) Ninguna aprobación se extiende automáticamente a reglas nuevas o modificadas. **Cambio sustantivo** = altera el sentido sanitario, el alcance (categorías, campos), el tratamiento (aviso/retención/bloqueo) o la fuente exigida; requiere nueva aprobación. **Cambio formal** = redacción, formato u orden sin alterar sentido; se registra, no requiere aprobación. Una redacción que cambie el sentido sanitario es sustantiva.

| Criterio | Regla técnica | Campo | Categorías | Fuente | Estado de validación | Comportamiento actual | Comportamiento propuesto | Brecha | Acción pendiente |
|---|---|---|---|---|---|---|---|---|---|
| C-01 Claims prohibidos genéricos | REG-P-001…008 | Texto libre | Todas | RLGSMP 6, 9; LFPC 32 | Sin aprobar | Aviso/descarte FAQ | Dividir por categoría | Falta criterio por categoría | Decisión Legal/RS |
| C-02 Promesas de protección solar | REG-C-001…004 | Texto libre | cos, hig | NOM-141 (Apéndice A, texto original) | Sin aprobar | Aviso cos; descarte FAQ | Acotar a protectores solares | Vigencia del apéndice sin consolidar | AR |
| C-03 Acción de medicamento en cosméticos/higiene | REG-M-001…007 | Texto libre | cos, hig | RLGSMP 55, 61; LGS 270 | Sin aprobar | Aviso cos; FAQ | Aviso en ambas | Matriz vs. lint | RS |
| C-04 Afirmaciones con respaldo | REG-A, X, D, E | Texto libre | Varias | — | Sin aprobar | Aviso | Condicionar a clasificación y registro | Sin fundamento directo | AR |
| C-05 Receta declarada | REG-B-001, SEG-001, COH-C02 | receta | med | LGS 226 | Medida precautoria provisional | Bloquea si vacío | Definir (T1) | OTC=Sí+receta=Sí | Legal+RS |
| C-06 Indicaciones/posología solo con OTC | REG-F-001 | indicaciones, posología | med | LGS 310–311 | Sin aprobar | Retiene si OTC≠Sí | Vincular con receta | F3-01 | Legal+RS |
| C-07 Confirmación de fuente | REG-F-<cat> | modo, precauciones, beneficio | 6 categorías | RLGSMP 55, 60–62 | Sin aprobar | Retiene | Separar advertencias (T4) | F3-21 | RS |
| C-08 Contraindicaciones | **Ningún control** | contraindicaciones | med | NOM-072 6.2.1.4; RLGSMP 9 fr. II | **No existe** | Se publica | Criterio T2 | F3-02 | RS+AR |
| C-09 Plantillas y leyendas | `LEGEND` | Texto fijo | med, sup, cos, dis, hig | — | **Sin aprobación acreditada** | Se publican | T3 | F3-05 | Legal+RS+AR |
| C-10 Exportación con advertencias | `excLenguaje`, `incIA`, MR-001…014 | Fila CSV | Todas | — | Sin aprobar | Opcional / por defecto | T5 | F3-06 | Dirección |
| C-11 Propuestas de revisión humana | REG-R-001…004 | Texto libre | Varias | LFPC 32; RLGSMP 80 fr. VI | Propuesta | Aviso peso 0 | Mantener | Sin aprobación | Legal |
| C-12 Datos identificativos | REG-I-001, MAG-004 | Varios | Todas | — | Sin aprobar | Informativo | Definir «dato verificable» | Definición | Ecommerce+AR |

**Elementos fuera de alcance de SmartCatalog hoy** (se identifican, no se resuelven): imágenes promocionales, banners, contenido de categorías, reseñas, aviso o permiso de publicidad, validación del registro sanitario, nutrición especializada como categoría.

### 6.19 Criterios de aprobación, trazabilidad y plan de validación institucional

**Criterio de aprobación (propuesto).** Un criterio se considera aprobado solo si consta: identificador único; texto exacto; fundamento con cita verificada y fecha de consulta; clasificación [OE]/[CO]/[IJ]/[PI]/[BP]; alcance (categorías, campos, canal); responsable y facultad (por definir); fecha, versión y evidencia (acta firmada o equivalente); y la regla técnica vinculada. **Ninguno de estos elementos existe hoy para ninguno de los 47 controles ni para las reglas del §6.8.**

**Trazabilidad.** IDs únicos (REG-… para controles; SEG, COH, CLM, CON, MR para reglas externas; F3-xx para hallazgos; D-xx para decisiones); cada cambio sustantivo conserva versión anterior y motivo; nada se modifica sin registro.

**Plan de validación institucional (propuesta de secuencia).**
1. **Antes de la mesa:** dictamen de Legal sobre D-01; nombramientos (D-07); responsable del monitoreo normativo (D-11).
2. **Sesión 1 (Legal + RS + AR):** D-02, D-03, D-04 (riesgo sanitario).
3. **Sesión 2:** D-05, D-09; revisión por familia de las 47 fichas (§6.2), empezando por F, B, P, M.
4. **Sesión 3 (con Tecnología):** D-06, D-08, D-10; traducir criterios aprobados en comportamientos verificables.
5. **Cierre:** actas firmadas; actualización de matriz y código **solo después** (no en este expediente).

**Qué se entrega a Tecnología después:** criterios aprobados con ID, versión y evidencia; la regla técnica no se desarrolla antes.

### 6.20 Integración de la Fase 5 (Borrador 5): auditoría de consistencia entre este expediente y SmartCatalog

> **Qué es esta sección.** Integra los resultados de `docs/AUDITORIA_CONSISTENCIA_EXPEDIENTE_SMARTCATALOG_FASE5.md` (informe de la Fase 5, elaborado el 2026-12-16 sobre el commit `e72d72e1daf10ab68f580a6c22c62615e9c8df79`, Borrador 4). Todo lo que aquí se describe como «comportamiento actual» se verificó en lectura de código y con ejecuciones sintéticas en memoria, sin persistir datos. **Nada de lo que aquí aparece como «recomendación», «propuesta» o «criterio» es política aprobada de FESA ni obligación normativa.** Describir un comportamiento del software **no** lo aprueba. La Fase 6 es exclusivamente documental: no corrige el software.

#### 6.20.1 Auditoría de integridad del informe de la Fase 5

Antes de integrar, se contrastaron las cifras del informe de la Fase 5 entre su resumen y su desarrollo, y se re-ejecutaron en la Fase 6 (modo lectura, en memoria) los escenarios de mayor riesgo (meta con texto retenido, `receta` no normalizada, normalización de textos, `extractRaw`).

| Cifra | Resumen del informe | Desarrollo del informe | Verificación en la Fase 6 | Resultado |
|---|---|---|---|---|
| Controles revisados | 47 | 47 filas en la tabla de §6 del informe | `matrix()` devuelve 47 entradas | Coincide |
| Coincidentes / parciales / contradicción | 37 / 7 / 3 | 37 C, 7 P, 3 X | Recontadas en la tabla | Coincide |
| Reglas adicionales | 44 (16 D, 15 P, 13 N) | R-01 a R-44 | Recontadas por columna «Doc.» | Coincide |
| Discrepancias D5 | 14 | D5-01 a D5-14 | Recontadas | Coincide |
| Hallazgos F5 | 17 (2 críticos, 6 altos, 6 medios, 3 bajos) | F5-01 a F5-17 | Recontados | Coincide |
| Escenarios | 25 (12 + 13) | C1–C12 y N-1 a N-14 (con N-3b) | Ver nota 1 | **Coincide con reserva** |
| Pruebas automatizadas | 760 de 760 | 760 de 760 | `npm test` de la Fase 5 (no se re-ejecutó la suite completa en la Fase 6) | Reportado; no re-ejecutado |

**Inconsistencias del informe de la Fase 5 que esta fase registra y resuelve documentalmente** (el informe de la Fase 5 **no se modifica**; las correcciones viven aquí y en `docs/CONTROL_CAMBIOS_BORRADOR_5.md`):

1. **Escenarios.** El informe identifica N-1 a N-14 y una variante N-3b: son 15 identificadores. N-14 es un **análisis estático no ejecutado**; N-3b es una variante de N-3; N-6 repite la matriz de banderas de IA de C12. Cuenta consistente: **25 escenarios ejecutados = 12 (C1–C12) + 13 nuevos (N-1 a N-13)**; N-14 queda como *pendiente de prueba* y no se cuenta.
2. **N-3b (dispositivos y accesorios, meta con `uso`).** El informe dice «Texto retenido no sale». En la re-ejecución de la Fase 6 los campos retenidos en `dis` y `acc` fueron `[]`: **no hay texto retenido que se fugue**; lo observado es que `uso` entra a la meta sin pasar por el filtro de retención (campo sin gate). Queda como observación de F5-13, no como caso de F5-01.
3. **F5-14.** El informe afirma que la prueba `tests/gobierno-regulatorio.test.js:101` es solo un chequeo estático. Re-lectura: **es mixta**: la parte sobre `ai.js`, `knowledge.js` y `connector.js` es una expresión regular sobre el texto fuente (estática); pero también ejecuta `Bulk.sinConfirmaciones` y `Bulk.mergeUpdate` y comprueba que un archivo no puede poner `otc` ni `empaque` (comportamiento). F5-14 se reformula: la protección **sí** tiene una prueba de comportamiento para la importación por archivo; **no** la tiene para el conector (solo regex) ni para el diálogo de cambios masivos.
4. **F5-04.** El informe dice que las confirmaciones «se ponen por lote con una casilla» y que `mergeUpdate` puede llenar protegidos. Re-lectura: un **archivo** no puede poner ni cambiar `otc`/`empaque` (`bulk.js`: `CONFIRMACIONES`, `sinConfirmaciones`); `mergeUpdate` solo completa campos protegidos que estaban **vacíos** y **conserva** una confirmación previa. El camino que sí pone confirmaciones en bloque es el **diálogo «Cambios masivos»** (`app.js:3785`), con una sola casilla «Confirma que revisaste los productos contra su ficha» para todos los productos marcados. F5-04 se reformula con ese alcance.
5. **C9 (higiene).** El informe lo marca como diferencia nueva; la diferencia de alcance entre cosméticos e higiene ya estaba documentada en el expediente (D-3). Se reclasifica como **diferencia ya documentada**.
6. **Reglas R-23 y R-31** figuran como «Crítico» en la tabla de reglas del informe y como F5-02/F5-01 en hallazgos; son el mismo riesgo visto desde dos ángulos. En este expediente se enlazan, no se cuentan dos veces.

**Integridad confirmada:** ninguna cifra del informe se modifica; las reservas anteriores son de **alcance o redacción**, no de recuento.

#### 6.20.2 Estados utilizados desde el Borrador 5

| Estado | Significado | Qué **no** significa |
|---|---|---|
| Confirmado técnicamente | Reproducido por ejecución sintética en memoria | Que sea una infracción legal ni que ocurra en datos reales de FESA |
| Confirmado documentalmente | Está en el código o en un documento y se leyó; no se ejecutó | Que se haya reproducido |
| Confirmado parcialmente | Parte reproducida o leída; parte pendiente | — |
| No reproducido | Se intentó y no se reprodujo | Que no exista |
| Pendiente de verificación | Falta una prueba o lectura | — |
| Pendiente de decisión institucional | Depende de una decisión de FESA | — |
| Pendiente de validación jurídica | Depende de interpretación de Legal | — |
| Corregido documentalmente | El **texto del expediente** ya no afirma lo erróneo | Que el software se haya corregido ni que el riesgo haya desaparecido |
| Corregido técnicamente | Cambio real en el software con evidencia | **No se aplica a ningún elemento en la Fase 6** |

«Cerrado» solo se usa en el sentido de «corregido documentalmente» y siempre con esa palabra.

#### 6.20.3 Hallazgos F5-01 a F5-17 (integración)

**Criterio de lectura.** Cada hallazgo repite el identificador original de la Fase 5 y conserva sus 17 elementos. «Impacto regulatorio potencial» solo cita fundamentos ya leídos en este expediente (§6.10); donde no hay fundamento suficiente se dice así. Las «correcciones técnicas posteriores» son **posibilidades a evaluar tras decisión institucional**, no instrucciones.

##### F5-01: Texto retenido por REG-F que sale por `meta_description` y `short_description`

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-01 |
| 2. Nombre | Texto retenido por REG-F que sale por `meta_description` y `short_description` |
| 3. Descripción del comportamiento observado | `computeFor` entrega a `buildMeta` los valores **sin** el filtro de retención, mientras que la descripción de Magento y la de Merchant Center sí lo aplican (`gateSource`). Cuando la estructura de meta de la categoría está **confirmada**, el texto de campos retenidos (p. ej. `beneficio`, `piel`, `publico`) puede copiarse a esas dos columnas del CSV. |
| 4. Evidencia técnica disponible | Escenarios N-1, N-2, N-3 (Fase 5) y re-ejecución en la Fase 6: cosmético con `empaque` vacío y estructura confirmada → `short_description` y `meta_description` contienen «Trata la dermatitis y cura el acné para piel seca» aunque `retenidos = [beneficio, piel]`; higiene → «Controla la dermatitis para niños»; bebida → «Cura la deshidratación para bebés». |
| 5. Archivo y función | `js/logic.js`, `computeFor` (≈1357-1363) → `buildMeta`; `gateSource` (≈1013) usado por `buildMc`/`buildMg`; `magentoBatch` (≈1998). |
| 6. Condición o escenario que lo produce | Categoría con plantilla de meta que incluye un campo retenido **y** estructura de meta confirmada. Por defecto solo `med` tiene la estructura confirmada, por lo que para cos/hig/beb la ruta está **latente** hasta que alguien confirme la estructura o edite la plantilla. |
| 7. Campo o dato afectado | `beneficio`, `piel`, `publico`, `advertencias` y cualquier clave de campo, porque todas son tokens disponibles en plantillas editables. |
| 8. Categoría de producto afectada | Observada en cos, hig y beb (plantillas por defecto). En sup, dis y acc la plantilla por defecto no usa campos retenidos y no se reprodujo fuga; en dis/acc los campos retenidos fueron `[]` (ver nota 2 de §6.20.1). |
| 9. Canal afectado | CSV Magento (columnas `meta_description` y `short_description`). La descripción larga, Merchant Center y FAQ **sí** respetan la retención. |
| 10. Riesgo operativo | La retención «revisión humana» no impide que el texto salga por otra ruta; quien confirma la estructura de meta puede publicar sin saberlo texto no confirmado. Riesgo de integridad y de publicación. |
| 11. Posible impacto regulatorio | Si FESA o Legal consideran que el texto de la ficha es publicidad (LGS art. 301; **[IJ] de Legal**), un texto retenido por falta de confirmación de fuente que se publica por meta no habría pasado por el control que el expediente describe. No se atribuye infracción: depende de la interpretación jurídica y del contenido concreto. |
| 12. Criterio institucional por resolver | (a) Si «retener» debe significar que el texto no sale por **ninguna** ruta o solo por las que hoy lo respetan. (b) Si la meta y la short description se consideran texto publicado sujeto a REG-F. (c) Quién confirma la estructura de meta. |
| 13. Área responsable de revisar | Responsable Sanitario y Asuntos Regulatorios (criterio de retención); Ecommerce/Operación (quién confirma la estructura de meta); Tecnología solo para la correspondencia posterior. |
| 14. Recomendación documental | **Definir «retención» con precisión** (ver 6.20.3-A). Mientras no exista decisión, no afirmar que REG-F protege el contenido en todas las rutas; documentar que el CSV puede llevar texto retenido en meta cuando la estructura está confirmada. |
| 15. Corrección técnica que podría requerirse después | Aplicar el mismo criterio de retención a las rutas de meta y short description, o impedir que las plantillas usen campos retenidos; prueba de regresión que compare las cinco rutas. **No se implementa en la Fase 6.** |
| 16. Evidencia necesaria para considerar resuelto | Decisión escrita sobre el alcance de «retener»; prueba que demuestre que ningún campo retenido aparece en ninguna columna exportada acordada; revisión por RS. |
| 17. Estado actual | **Confirmado técnicamente** (reproducido en Fase 5 y re-ejecutado en Fase 6). **Pendiente de decisión institucional.** |

**6.20.3-A. Qué significa «retener» (aclaración solicitada para F5-01).**

| Concepto | Qué es hoy | Qué **no** es |
|---|---|---|
| **Campo de origen** | El valor que la persona captura (p. ej. `advertencias`); se guarda siempre | No se borra al retenerlo |
| **Retención** (`gateSource`) | Una función que, según las confirmaciones `otc`/`empaque`, **omite** el campo al armar la descripción de Magento, la de Merchant Center y la FAQ | No es un bloqueo de la fila ni impide exportarla; no es una prohibición general de que el texto aparezca en otro lado |
| **Campo normalizado** | El texto pasado por `sentenceCase` y `normUnits` (mayúsculas de oración, unidades); es el que se publica | No es copia literal del texto capturado (F5-10) |
| **Meta description / short description** | Textos armados por `buildMeta` con una plantilla por categoría; reciben los valores **antes** del filtro | No son el campo de origen ni pasan por `gateSource` |
| **Réplica de un dato retenido** | Si una plantilla usa un campo retenido, el texto se copia a otro campo exportado | La retención del campo de origen no se propaga a la copia |

Consecuencia documental: **este expediente no afirma que la retención proteja el contenido**; afirma que la retención omite el campo en las rutas que hoy aplican el filtro (descripción de Magento, Merchant Center, FAQ) y que existe al menos una ruta que no (meta y short description).

**Rutas de exportación que deben revisarse en la mesa:** columnas `meta_description`, `short_description`, `description`, `meta_title`/ALT si existen, feed de Merchant Center, JSON-LD, FAQ y contenido de categoría (matriz de canales en 6.20.7).

##### F5-02: Valor de `receta` no normalizado evade el bloqueo REG-B-001

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-02 |
| 2. Nombre | Valor de `receta` no normalizado evade el bloqueo REG-B-001 |
| 3. Descripción del comportamiento observado | REG-B-001 bloquea cuando `receta` está **vacía**. Un valor no vacío distinto de `si`/`no` (p. ej. «Sí», «SI», «true», «Requiere», «No») no bloquea, **no genera la frase de receta**, clasifica el producto como `med-sin-clasificar` y la fila se exporta. Calidad lo marca como error crítico (`invalid-option`) y Magento Readiness queda en «con avisos», pero la fila sale. |
| 4. Evidencia técnica disponible | N-4 y N-12 (Fase 5), re-ejecutados en la Fase 6: seis variantes con `bloqueado: false`, 1 fila de CSV, sin la frase «requiere receta» en el HTML, `recetaMeta` vacío, `quality: crítico [invalid-option:receta]`, `MR: READY_WITH_WARNINGS`. |
| 5. Archivo y función | `js/logic.js`, `buildMg` (≈1344: `c.id==="med" && !v.receta`); ruta de conector `app.js` (≈1825-1850); restauración de respaldo `app.js` (≈3351-3365) y `backup.js`. |
| 6. Condición o escenario que lo produce | Entrada de `receta` por una vía que no la reduzca a `si`/`no`: conector (copia el valor tal cual) o restauración de respaldo (valida solo categoría y objeto de valores). La captura manual y el CSV masivo la normalizan. |
| 7. Campo o dato afectado | `receta` (y, por derivación, la frase de receta, `perfilOf`, `complementEligible`). |
| 8. Categoría de producto afectada | Medicamentos (`med`). |
| 9. Canal afectado | CSV Magento (sale con fila); Merchant Center (no bloquea en ningún caso, ver F5-07); PDP generado (sin la frase de receta). |
| 10. Riesgo operativo | Un medicamento cuya condición de receta es desconocida o mal escrita sale como si estuviera clasificado; riesgo de integridad de datos y de publicación. |
| 11. Posible impacto regulatorio | La condición de venta y suministro de los medicamentos se regula en la LGS (art. 226, leído en §6.10, N-4). Aquí no se concluye infracción alguna: lo que se documenta es que el sistema puede publicar sin dejar constancia visible de la condición. |
| 12. Criterio institucional por resolver | Valores admitidos para `receta`; qué ocurre con un valor desconocido (bloqueo, revisión humana o descarte); fuente válida de la clasificación (registro sanitario o empaque, ver REG-B-001, campo 19). |
| 13. Área responsable de revisar | Asuntos Regulatorios y Responsable Sanitario (clasificación y fuente); Legal (consecuencias de publicar sin condición de venta); Ecommerce/Operación (conector y respaldos). |
| 14. Recomendación documental | Documentar que REG-B-001 es un control de **dato vacío**, no de dato válido (ya corregido en el REG-B-001 de §6.2). **No** proponer que el sistema infiera la condición legal de un medicamento: la clasificación debe quedar sujeta a una fuente válida y a decisión institucional. |
| 15. Corrección técnica que podría requerirse después | Validar que `receta` sea exactamente uno de los valores aceptados antes de generar o exportar; registrar el origen (manual, conector, respaldo). Sujeto a la decisión anterior. |
| 16. Evidencia necesaria para considerar resuelto | Decisión sobre valores y tratamiento de valores inválidos; prueba que reproduzca N-4 con las seis variantes y demuestre el comportamiento acordado; evidencia de la fuente de clasificación. |
| 17. Estado actual | **Confirmado técnicamente** para el comportamiento de salida (N-4). La entrada por conector y respaldo está **confirmada por lectura de código; no se ejecutó con datos reales**. **Pendiente de decisión institucional.** |

**6.20.3-B. Cómo se obtiene el valor `receta` hoy (solicitado para F5-02).**

| Vía | Valores admitidos | Qué ocurre con valores contradictorios o desconocidos | ¿Se pasa por REG-B-001? | Evidencia |
|---|---|---|---|---|
| Captura manual (formulario) | Selector `si`/`no` | No aplica: el selector restringe | Sí | Definición del campo (`F('receta', …)`) |
| CSV/Excel masivo | `parseReceta` lo reduce a `si`/`no` | Un valor no reconocido se **descarta** (queda vacío → bloquea) | Sí | `logic.js` ≈1564-1570 |
| Texto crudo (`extractRaw`) | Expresión regular: «sin receta/venta libre/otc» → `no`; «con receta/requiere receta/c/receta/c/rx/rx» → `si` | La negación «NO requiere receta» da `si`; si aparecen ambos tipos de frase, gana `no` (ver F5-03) | Sí, pero ya con valor | `logic.js` ≈2285-2287; N-5 |
| Cambios masivos (diálogo) | Opciones `si`/`no` | Restringido por el selector; una casilla de confirmación para todos los productos marcados | Sí | `bulk.js` (definición); `app.js` ≈3785 |
| Conector (Sheets/REST) | **Ninguna restricción**: copia el valor | Pasa cualquier texto | **Sí, solo vacío** | `app.js` ≈1825-1850 |
| Restauración de respaldo | **Ninguna restricción** sobre el valor | Se restaura lo que traiga el respaldo | **Sí, solo vacío** | `app.js` ≈3351-3365; `backup.js` |
| Conocimiento (sugerencias) | Propuestas | No verificado en esta fase | No verificado | Pendiente |

**Condición que activa REG-B-001:** `receta` vacía en categoría medicamentos. **Qué puede llegar a exportación:** cualquier valor no vacío, incluso inválido (CSV Magento). **Escenarios que requieren confirmación o bloqueo según el criterio que se proponga a la mesa:** valor inválido; valor contradictorio con OTC (F3-01); valor fijado por texto crudo sin confirmación (F5-03); valor llegado por conector o respaldo.

##### F5-03: La extracción de `receta` desde texto crudo confunde negaciones y contradicciones

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-03 |
| 2. Nombre | La extracción de `receta` desde texto crudo confunde negaciones y contradicciones |
| 3. Descripción del comportamiento observado | `extractRaw` fija `receta` con expresiones regulares sobre el texto pegado. «NO requiere receta» produce `si`; un texto con ambas frases («requiere receta médica… venta libre») produce `no` porque la regla de venta libre tiene prioridad. El valor se aplica sin marca de «extraído» y sin confirmación individual. |
| 4. Evidencia técnica disponible | N-5 (Fase 5) y re-ejecución en la Fase 6 (`extractRaw` con «requiere receta médica / venta libre» → `receta: "no"`; «sin receta» → `no`). |
| 5. Archivo y función | `js/logic.js`, `extractRaw` (≈2259; receta ≈2285-2287); aplicada por `applyBulkText` (`app.js` ≈1322). |
| 6. Condición o escenario que lo produce | Texto crudo con negaciones o frases contradictorias, pegado en la carga masiva de medicamentos. |
| 7. Campo o dato afectado | `receta`. |
| 8. Categoría de producto afectada | Medicamentos. |
| 9. Canal afectado | CSV Magento (fila exportada con `receta` equivocada); PDP (frase de receta equivocada u omitida). |
| 10. Riesgo operativo | Una inferencia de lenguaje natural queda tratada como dato del producto. |
| 11. Posible impacto regulatorio | Mismo fundamento que F5-02. No se concluye infracción: se documenta que el sistema convierte una inferencia en dato. |
| 12. Criterio institucional por resolver | (a) Si se admite fijar `receta` a partir de texto libre. (b) Si se admite, qué confirmación humana y qué fuente se exigen. |
| 13. Área responsable de revisar | Asuntos Regulatorios; Responsable Sanitario; Ecommerce/Operación. |
| 14. Recomendación documental | Distinguir en el expediente cuatro niveles que hoy no se distinguen: **extracción literal** (la frase aparece), **interpretación semántica** (qué significa la frase), **confirmación humana** (una persona la verificó contra la fuente) y **clasificación regulatoria** (decisión de AR/RS con fuente). Una extracción literal no es evidencia suficiente para declarar si un producto requiere receta. |
| 15. Corrección técnica que podría requerirse después | Tratar el valor extraído como propuesta que requiere confirmación; o no extraerlo. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba negativa con las frases de N-5; evidencia de la fuente de clasificación. |
| 17. Estado actual | **Confirmado técnicamente.** **Pendiente de decisión institucional.** |

##### F5-04: Confirmaciones `otc` y `empaque` anónimas, no ligadas al texto y modificables en bloque

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-04 |
| 2. Nombre | Confirmaciones `otc` y `empaque` anónimas, no ligadas al texto y modificables en bloque |
| 3. Descripción del comportamiento observado | Las confirmaciones son banderas sin actor, sin fecha ni versión del texto confirmado. Un archivo no puede ponerlas; sí pueden ponerse por captura individual y, **en bloque, por el diálogo «Cambios masivos»** con una casilla única. Una confirmación previa se conserva aunque cambie después el texto que confirmaba (la importación solo completa campos protegidos vacíos). |
| 4. Evidencia técnica disponible | Lectura de `bulk.js` (`CONFIRMACIONES`, `sinConfirmaciones`, `mergeUpdate`) y `app.js` ≈3785; prueba existente `gobierno-regulatorio.test.js:101` (archivo no puede fijar confirmaciones). El flujo N-14 (actualización masiva que rellena un protegido vacío) **no se ejecutó**. |
| 5. Archivo y función | `js/bulk.js` (`PROTECTED`, `mergeUpdate`); `js/app.js` (diálogo de cambios masivos; eventos `Anomalies.event`). |
| 6. Condición o escenario que lo produce | Un producto con `otc` o `empaque` confirmado cuyo texto se modifica o se completa después; o un cambio masivo sobre varios productos. |
| 7. Campo o dato afectado | `otc`, `empaque`; por derivación, indicaciones, posología, contraindicaciones, población y los textos de REG-F. |
| 8. Categoría de producto afectada | Medicamentos (`otc`) y las seis categorías con REG-F (`empaque`). |
| 9. Canal afectado | Descripción de Magento, Merchant Center, FAQ y CSV (los textos se publican porque la bandera está en «Sí»). |
| 10. Riesgo operativo | Sin trazabilidad no puede demostrarse quién confirmó qué, ni que la confirmación corresponda al texto vigente. |
| 11. Posible impacto regulatorio | No se identifica fundamento normativo directo; es una cuestión de control interno y de la trazabilidad exigida por el modelo de gobierno propuesto (§5, Bloque J). |
| 12. Criterio institucional por resolver | Quién puede confirmar; con qué evidencia; si una confirmación caduca al cambiar el texto; si el lote puede confirmarse en bloque. |
| 13. Área responsable de revisar | Responsable Sanitario y Asuntos Regulatorios (quién y con qué evidencia); Ecommerce/Operación (flujo); Tecnología (registro posterior). |
| 14. Recomendación documental | Ya cubierto por F3-18 y la propuesta de registro de confirmaciones; añadir la salvedad del diálogo de cambios masivos. |
| 15. Corrección técnica que podría requerirse después | Registrar actor, fecha y versión del texto confirmado; invalidar al cambiar el texto. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; registro de evidencia; prueba que cubra el diálogo masivo y la caducidad. |
| 17. Estado actual | **Confirmado parcialmente** (lectura de código; flujo masivo no ejecutado). **Pendiente de decisión institucional** y **pendiente de verificación** (N-14). |

##### F5-05: Datos extraídos por IA del texto crudo se exportan sin confirmación

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-05 |
| 2. Nombre | Datos extraídos por IA del texto crudo se exportan sin confirmación |
| 3. Descripción del comportamiento observado | Los valores que la IA extrae del texto pegado (`principio`, `laboratorio`, `marca`, etc.) quedan marcados `extraido`; la marca **no** bloquea la exportación. Las sugerencias (`sugerido`) y la lectura de imágenes (`imagen`) sí bloquean salvo que se active «incluir IA». |
| 4. Evidencia técnica disponible | C12/N-6: `sugerido` → 0 filas; `imagen` → 0 filas; **`extraido` → 1 fila**; `confirmado` → 1 fila. |
| 5. Archivo y función | `js/app.js` ≈1932 (`r.ai[e.campo] = "extraido"`); `js/logic.js`, `magentoBatch` (≈1998-2010); `js/ai.js`. |
| 6. Condición o escenario que lo produce | Extracción con IA de un texto crudo; la persona no revisa el campo. |
| 7. Campo o dato afectado | `principio`, `laboratorio`, `marca` y los demás campos de `AI_EXTRACT`; la lectura de imágenes puede además proponer `concentracion`, `via`, `advertencias`, `modo`, `precauciones`, `inci`, `registro` (esa vía sí bloquea). |
| 8. Categoría de producto afectada | Todas. |
| 9. Canal afectado | CSV Magento; PDP; Merchant Center. |
| 10. Riesgo operativo | Texto proveniente de IA se publica sin revisión humana; contradice el principio documental «la IA solo sugiere». |
| 11. Posible impacto regulatorio | No se identifica fundamento normativo directo. Interés institucional: veracidad de la información (LFPC art. 32, leído en N-6). |
| 12. Criterio institucional por resolver | Si `extraido` debe equivaler a `sugerido` (bloquear hasta confirmar); qué campos nunca debe extraer la IA. |
| 13. Área responsable de revisar | Responsable Sanitario y Asuntos Regulatorios (campos sanitarios); Legal (veracidad); Ecommerce/Operación. |
| 14. Recomendación documental | Distinguir con claridad en el expediente: **texto original**, **texto extraído**, **texto reformulado**, **texto confirmado por una persona**, **texto revisado regulatoriamente** y **texto aprobado para publicación**; la confirmación de una persona **no** equivale a revisión regulatoria ni a aprobación (ver 6.20.8). |
| 15. Corrección técnica que podría requerirse después | Tratar `extraido` como pendiente de confirmación. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba que reproduzca C12 con el comportamiento acordado. |
| 17. Estado actual | **Confirmado técnicamente.** **Pendiente de decisión institucional.** |

##### F5-06: Relaciones `upsell_skus` entre medicamentos con receta

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-06 |
| 2. Nombre | Relaciones `upsell_skus` entre medicamentos con receta |
| 3. Descripción del comportamiento observado | `relations()` genera `upsell_skus` para cualquier medicamento, incluidos los de receta. `complementEligible` solo filtra el **cross-sell**. La nota anterior de F3-16 («protege incidentalmente») es válida solo para cross-sell. |
| 4. Evidencia técnica disponible | N-9: dos Amoxicilina con receta quedan relacionados entre sí como `upsell_skus` (relaciones upsell: 2). |
| 5. Archivo y función | `js/logic.js`, `relations` (≈1971) y `complementEligible` (≈1959); `js/catalog.js` (≈37). |
| 6. Condición o escenario que lo produce | Dos o más medicamentos de la misma sustancia con `receta = si` en el mismo lote, con relaciones activadas (opción por defecto). |
| 7. Campo o dato afectado | `upsell_skus` (relaciones comerciales), no texto sanitario. |
| 8. Categoría de producto afectada | Medicamentos. |
| 9. Canal afectado | CSV Magento (columnas de relaciones) y, por consecuencia, la ficha del producto en la tienda. |
| 10. Riesgo operativo | La ficha de un producto con receta puede recomendar alternativas, con efectos comerciales sobre un producto de condición de venta restringida. |
| 11. Posible impacto regulatorio | LGS art. 310 y RLGSMP arts. 43-44 (leídos en §6.10): limitan la publicidad de medicamentos de receta dirigida al público general. **Que una relación de ficha sea publicidad es [IJ] de Legal.** No se concluye que toda relación esté prohibida. |
| 12. Criterio institucional por resolver | Si se permiten relaciones entre medicamentos con receta, con qué tipo de relación y bajo qué texto; si deben excluirse del CSV. |
| 13. Área responsable de revisar | Legal (qué es publicidad en la ficha); Asuntos Regulatorios; Ecommerce/Operación (política comercial). |
| 14. Recomendación documental | Documentar que las relaciones comerciales son una ruta distinta del texto sanitario y requieren su propio criterio. No concluir que todos los medicamentos deban excluirse sin decisión documentada. |
| 15. Corrección técnica que podría requerirse después | Aplicar el criterio de `complementEligible` también a `upsell_skus`, o la exclusión acordada. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba que reproduzca N-9 con el comportamiento acordado. |
| 17. Estado actual | **Confirmado técnicamente.** **Pendiente de decisión institucional** y **de validación jurídica**. |

##### F5-07: Merchant Center y JSON-LD no aplican los mismos controles que el CSV de Magento

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-07 |
| 2. Nombre | Merchant Center y JSON-LD no aplican los mismos controles que el CSV de Magento |
| 3. Descripción del comportamiento observado | El feed de Merchant Center **no bloquea** medicamentos sin `receta` y no filtra lenguaje; JSON-LD bloquea por `mg.blocked` pero no filtra lenguaje. El filtro de lenguaje del CSV (`excLenguaje`) está apagado por defecto. |
| 4. Evidencia técnica disponible | C4 y N-11: medicamento sin `receta` → CSV 0 filas, **feed 1 fila**. Feed con texto de claims: 1 fila sin filtro. JSON-LD: lectura de código (no ejecutado por separado). |
| 5. Archivo y función | `js/logic.js`, `merchantFeed` (≈2068) frente a `magentoBatch` (≈1998); `js/structured.js`. |
| 6. Condición o escenario que lo produce | Medicamento sin `receta`, o contenido con claims, exportado a Merchant Center o JSON-LD. |
| 7. Campo o dato afectado | `receta`; textos con advertencias de lenguaje. |
| 8. Categoría de producto afectada | Medicamentos (receta); todas (lenguaje). |
| 9. Canal afectado | Merchant Center y JSON-LD. |
| 10. Riesgo operativo | La aprobación o el bloqueo del contenido en un canal se interpreta como si valiera para los demás; no existe autorización por canal. |
| 11. Posible impacto regulatorio | Publicidad en canales distintos al sitio propio: Merchant Center es un canal de terceros; si es publicidad y qué trámite aplica es [IJ] de Legal (RLGSMP arts. 78-80, 87). |
| 12. Criterio institucional por resolver | Qué controles deben aplicar a cada canal; si se requiere autorización específica por canal. |
| 13. Área responsable de revisar | Legal; Asuntos Regulatorios; Ecommerce/Operación. |
| 14. Recomendación documental | Incorporar al expediente la **separación entre aprobación del contenido y autorización de canal** (6.20.7). No concluir que ciertos medicamentos deban excluirse de un canal sin fundamento o decisión. |
| 15. Corrección técnica que podría requerirse después | Aplicar a cada canal el bloqueo y filtro que se decida. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión por canal; prueba por canal. |
| 17. Estado actual | **Confirmado técnicamente** para Merchant Center; **confirmado parcialmente** para JSON-LD (lectura de código). **Pendiente de decisión institucional.** |

##### F5-08: Estado «Aprobado» del producto y rótulos «aprobado» sin respaldo institucional

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-08 |
| 2. Nombre | Estado «Aprobado» del producto y rótulos «aprobado» sin respaldo institucional |
| 3. Descripción del comportamiento observado | La interfaz permite marcar productos como «Aprobado» (también en lote) y el documento de reglas muestra rótulos como «Prompt aprobado…», aunque su propia cabecera indica que no está aprobado. El estado «Aprobado» es de flujo editorial: no registra actor y **no condiciona la exportación**. |
| 4. Evidencia técnica disponible | Lectura: `app.js` ≈1011, 3595-3605; `rules.js` 26-28 y 87; `ai.js` 285/290; `coverage.js` 126; `ci.js` 401-402. |
| 5. Archivo y función | `js/app.js`; `js/rules.js`; `js/ai.js`; `js/coverage.js`; `js/ci.js`; `js/ux.js`. |
| 6. Condición o escenario que lo produce | Uso normal de la interfaz. |
| 7. Campo o dato afectado | Estado del producto; textos de ayuda. |
| 8. Categoría de producto afectada | Todas. |
| 9. Canal afectado | Interfaz y documento de reglas (no el CSV). |
| 10. Riesgo operativo | Una persona puede leer «aprobado» como aval regulatorio. Riesgo de confusión sobre quién aprobó qué (F3-05, F3-14). |
| 11. Posible impacto regulatorio | No hay fundamento normativo directo; es un tema de gobierno documental. |
| 12. Criterio institucional por resolver | Terminología: qué significa «aprobado» y quién puede aprobar. |
| 13. Área responsable de revisar | Responsable Sanitario/Asuntos Regulatorios (qué se aprueba); Dirección (quién aprueba). |
| 14. Recomendación documental | Aplicar el vocabulario de §6.13: distinguir revisión editorial, confirmación de fuente, revisión regulatoria y aprobación institucional. |
| 15. Corrección técnica que podría requerirse después | Renombrar estados y rótulos; registrar actor. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión de terminología. |
| 17. Estado actual | **Confirmado documentalmente.** **Pendiente de decisión institucional.** |

**F5-09 a F5-17 (hallazgos medios y bajos).** Conservan los 17 elementos; los campos sin dato se marcan «—» para no inventar contenido.

##### F5-09: `guessTipo` propone tipo OTC por el nombre de la categoría de tienda

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-09 |
| 2. Nombre | `guessTipo` propone tipo OTC por el nombre de la categoría de tienda |
| 3. Descripción del comportamiento observado | Para nombres de categoría que coinciden con «medicament|analges|gastro|antigripal|antibiot|antiacid|alergia|digestiv», sugiere el tipo `otc` y un texto «Medicamentos de venta libre y generales»; solo `receta` en el nombre produce `rx`. |
| 4. Evidencia técnica disponible | Lectura de `categorias.js` 33-40 (no ejecutado en la Fase 6). |
| 5. Archivo y función | `js/categorias.js`, `guessTipo`. |
| 6. Condición o escenario que lo produce | Categoría de tienda cuyo nombre contenga esos términos (p. ej. «antibióticos»). |
| 7. Campo o dato afectado | Texto de categoría y tipo sugerido. |
| 8. Categoría de producto afectada | Medicamentos (categorías de tienda). |
| 9. Canal afectado | Contenido de categoría. |
| 10. Riesgo operativo | Una sugerencia sobre la categoría puede leerse como clasificación sanitaria. |
| 11. Posible impacto regulatorio | Sin fundamento normativo directo; es un tema de clasificación (Bloque A). |
| 12. Criterio institucional por resolver | Si se admite inferir un tipo por nombre. |
| 13. Área responsable de revisar | Asuntos Regulatorios. |
| 14. Recomendación documental | Documentar que es una sugerencia por nombre y no una clasificación. |
| 15. Corrección técnica que podría requerirse después | No inferir `otc`; solicitar fuente. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba con nombres «antibiótico», «analgésico». |
| 17. Estado actual | **Confirmado documentalmente** (lectura). **Pendiente de verificación** por ejecución. |

##### F5-10: Normalización de textos sanitarios no es copia literal

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-10 |
| 2. Nombre | Normalización de textos sanitarios no es copia literal |
| 3. Descripción del comportamiento observado | `sentenceCase` (solo si todo está en mayúsculas) y `normUnits` (espacios y mayúsculas de unidades; escapa `<` y `>`) transforman los textos `sentence`. |
| 4. Evidencia técnica disponible | N-10 re-ejecutado: «NO USAR EN EMBARAZO… 500MG/DIA» → «No usar en embarazo… 500 mg/dia»; «Fiebre >38C. Tomar 10ML» → «&gt;38C … 10 ml»; «< 12 años» → «&lt; 12 años». |
| 5. Archivo y función | `js/logic.js`, `values()`. |
| 6. Condición o escenario que lo produce | Cualquier texto `sentence` (indicaciones, posología, contraindicaciones, etc.). |
| 7. Campo o dato afectado | Indicaciones, posología, contraindicaciones, población, advertencias. |
| 8. Categoría de producto afectada | Todas. |
| 9. Canal afectado | Todos los canales. |
| 10. Riesgo operativo | El texto publicado no es idéntico al capturado (mayúsculas, unidades, símbolos). |
| 11. Posible impacto regulatorio | Etiquetado de medicamentos (NOM-072, leída en §6.10, N-1) dispone el contenido del etiquetado; si la ficha debe reproducirlo literalmente es [IJ]. |
| 12. Criterio institucional por resolver | Si los campos sanitarios deben copiarse literalmente. |
| 13. Área responsable de revisar | Responsable Sanitario; Legal. |
| 14. Recomendación documental | Documentar la transformación en la matriz de campos (6.12). |
| 15. Corrección técnica que podría requerirse después | Copia literal de campos sanitarios. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba N-10. |
| 17. Estado actual | **Confirmado técnicamente.** **Pendiente de decisión institucional.** |

##### F5-11: Texto fijo de plantillas de meta no se analiza

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-11 |
| 2. Nombre | Texto fijo de plantillas de meta no se analiza |
| 3. Descripción del comportamiento observado | Un texto fijo con claim dentro de una plantilla de meta confirmada se exporta sin advertencia. |
| 4. Evidencia técnica disponible | N-8: «Cura las arrugas y elimina manchas» exportado en `meta_description`; `warns: []` (Fase 5). |
| 5. Archivo y función | `js/logic.js`, `buildMeta`. |
| 6. Condición o escenario que lo produce | Plantilla de meta editable con texto fijo. |
| 7. Campo o dato afectado | Plantilla de meta. |
| 8. Categoría de producto afectada | Todas. |
| 9. Canal afectado | CSV Magento (meta). |
| 10. Riesgo operativo | Quien edita la plantilla puede introducir un claim sin aviso. |
| 11. Posible impacto regulatorio | LGS art. 270 para cosméticos, RLGSMP art. 22 (leídos): la existencia del claim concreto es [IJ]. |
| 12. Criterio institucional por resolver | Quién puede editar plantillas y qué revisión requieren. |
| 13. Área responsable de revisar | Asuntos Regulatorios; Ecommerce/Operación. |
| 14. Recomendación documental | Tratar las plantillas como contenido sujeto a revisión. |
| 15. Corrección técnica que podría requerirse después | Escanear el texto fijo. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba N-8. |
| 17. Estado actual | **Confirmado técnicamente** (Fase 5; no re-ejecutado en Fase 6). **Pendiente de decisión institucional.** |

##### F5-12: Claims en campos `sentence`: `lint` no los ve; CLM-001 informa pero no bloquea

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-12 |
| 2. Nombre | Claims en campos `sentence`: `lint` no los ve; CLM-001 informa pero no bloquea |
| 3. Descripción del comportamiento observado | `lint` omite los campos `sentence`; CLM-001 sí evalúa el texto generado y emite error de Contenido, pero la fila se exporta aun con «excluir filas con lenguaje». |
| 4. Evidencia técnica disponible | N-7: claims en indicaciones y contraindicaciones de un OTC: `lint` [], CLM-001 error, Contenido «crítico», HTML con el claim, fila exportada con `excLenguaje`. |
| 5. Archivo y función | `js/logic.js` (`lint`, `magentoBatch`); `js/content.js` (CLM-001, ≈276). |
| 6. Condición o escenario que lo produce | Campos `sentence`. |
| 7. Campo o dato afectado | Indicaciones, posología, contraindicaciones, población y otros textos libres. |
| 8. Categoría de producto afectada | Todas. |
| 9. Canal afectado | CSV Magento; PDP. |
| 10. Riesgo operativo | El control de lenguaje no cubre el texto libre; la señal existe pero no detiene la fila. |
| 11. Posible impacto regulatorio | LGS art. 306 y RLGSMP arts. 22 y 43-44 (leídos); la aplicación a la ficha es [IJ]. |
| 12. Criterio institucional por resolver | Si las advertencias de lenguaje en texto libre deben bloquear o retener. |
| 13. Área responsable de revisar | Legal; Asuntos Regulatorios. |
| 14. Recomendación documental | Documentar el alcance real de `lint`, CLM-001 y REG-R (6.20.5). |
| 15. Corrección técnica que podría requerirse después | Unificar el alcance. Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión; prueba N-7. |
| 17. Estado actual | **Confirmado técnicamente.** **Pendiente de decisión institucional.** |

##### F5-13: `leyenda`, `registro` y `publico` se publican sin retención

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-13 |
| 2. Nombre | `leyenda`, `registro` y `publico` se publican sin retención |
| 3. Descripción del comportamiento observado | Estos campos no pasan por REG-F ni por confirmación; `registro` solo recibe un aviso en dispositivos. |
| 4. Evidencia técnica disponible | Lectura de `gateSource` y prueba C8; no se ejecutaron variantes adicionales. |
| 5. Archivo y función | `js/logic.js`, `gateSource`. |
| 6. Condición o escenario que lo produce | Captura de esos campos. |
| 7. Campo o dato afectado | `leyenda`, `registro`, `publico`. |
| 8. Categoría de producto afectada | Según campo. |
| 9. Canal afectado | Todos los canales. |
| 10. Riesgo operativo | Un dato de registro sanitario o una leyenda sin fuente se publica. |
| 11. Posible impacto regulatorio | Registro sanitario: Reglamento de Insumos (leído en C.4). No se concluye infracción. |
| 12. Criterio institucional por resolver | Si requieren fuente o retención. |
| 13. Área responsable de revisar | Asuntos Regulatorios. |
| 14. Recomendación documental | Incluirlos en la matriz de campos con su fuente requerida. |
| 15. Corrección técnica que podría requerirse después | Sujeto a decisión. |
| 16. Evidencia necesaria para considerar resuelto | Decisión. |
| 17. Estado actual | **Confirmado parcialmente.** **Pendiente de decisión institucional.** |

##### F5-14: Alcance de las pruebas de «protección» (reformulado)

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-14 |
| 2. Nombre | Alcance de las pruebas de «protección» (reformulado) |
| 3. Descripción del comportamiento observado | La prueba `gobierno-regulatorio.test.js:101` combina una verificación estática sobre `ai.js`, `knowledge.js` y `connector.js` con pruebas de comportamiento sobre `Bulk`. No existe prueba de comportamiento para el conector ni para el diálogo de cambios masivos. |
| 4. Evidencia técnica disponible | Lectura del test (re-hecha en la Fase 6). |
| 5. Archivo y función | `tests/gobierno-regulatorio.test.js`. |
| 6. Condición o escenario que lo produce | — |
| 7. Campo o dato afectado | — |
| 8. Categoría de producto afectada | — |
| 9. Canal afectado | — |
| 10. Riesgo operativo | Que 760 pruebas pasen no demuestra la protección de las rutas no cubiertas. |
| 11. Posible impacto regulatorio | — |
| 12. Criterio institucional por resolver | — |
| 13. Área responsable de revisar | Tecnología (pruebas) tras decisión. |
| 14. Recomendación documental | No usar el número de pruebas como evidencia de cumplimiento institucional. |
| 15. Corrección técnica que podría requerirse después | Añadir pruebas de comportamiento. No se hace en la Fase 6. |
| 16. Evidencia necesaria para considerar resuelto | Pruebas aprobadas por criterio. |
| 17. Estado actual | **Confirmado documentalmente.** Reformulado respecto al informe de la Fase 5. |

##### F5-15: Encabezado de `regulatory.js` desactualizado

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-15 |
| 2. Nombre | Encabezado de `regulatory.js` desactualizado |
| 3. Descripción del comportamiento observado | El comentario de cabecera dice «v48.17» frente a `VERSION = "2"` y afirma que la IA «nunca decide principio activo, concentración…»; la IA puede extraerlos o leerlos (con marca `extraido` o `imagen`). |
| 4. Evidencia técnica disponible | Lectura de `regulatory.js` 1-16 y 18. |
| 5. Archivo y función | `js/regulatory.js` (comentario). |
| 6. Condición o escenario que lo produce | — |
| 7. Campo o dato afectado | — |
| 8. Categoría de producto afectada | — |
| 9. Canal afectado | — |
| 10. Riesgo operativo | Documentación interna inexacta. |
| 11. Posible impacto regulatorio | — |
| 12. Criterio institucional por resolver | — |
| 13. Área responsable de revisar | Tecnología (tras decisión). |
| 14. Recomendación documental | No citar el comentario como evidencia de comportamiento. |
| 15. Corrección técnica que podría requerirse después | Actualizar el comentario. No se hace en la Fase 6. |
| 16. Evidencia necesaria para considerar resuelto | Comentario alineado. |
| 17. Estado actual | **Confirmado documentalmente.** |

##### F5-16: Término duplicado REG-M-003 / REG-X-003 («terapéutico»)

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-16 |
| 2. Nombre | Término duplicado REG-M-003 / REG-X-003 («terapéutico») |
| 3. Descripción del comportamiento observado | Dos controles de familias distintas usan el mismo término; en pruebas por categoría producen cruces que no son errores de un control. |
| 4. Evidencia técnica disponible | Prueba por control (Fase 5). |
| 5. Archivo y función | `js/regulatory.js` (matriz). |
| 6. Condición o escenario que lo produce | Término idéntico en dos familias. |
| 7. Campo o dato afectado | Campos evaluados por `lint`. |
| 8. Categoría de producto afectada | cos, hig (REG-M-003); acc (REG-X-003). |
| 9. Canal afectado | Avisos de lenguaje. |
| 10. Riesgo operativo | Confusión al interpretar avisos. |
| 11. Posible impacto regulatorio | — |
| 12. Criterio institucional por resolver | — |
| 13. Área responsable de revisar | Asuntos Regulatorios. |
| 14. Recomendación documental | Aclarar en la matriz. |
| 15. Corrección técnica que podría requerirse después | — |
| 16. Evidencia necesaria para considerar resuelto | — |
| 17. Estado actual | **Confirmado técnicamente.** |

##### F5-17: REG-D-004 con falsos positivos («diagnóstico», «Diagnostica»)

| Elemento | Contenido |
|---|---|
| 1. Identificador original | F5-17 |
| 2. Nombre | REG-D-004 con falsos positivos («diagnóstico», «Diagnostica») |
| 3. Descripción del comportamiento observado | El patrón `diagn[oó]stic\w*` coincide con «diagnóstico» y «Diagnostica» sin distinguir el sentido. |
| 4. Evidencia técnica disponible | Prueba por patrón (Fase 5); ya reportado como F3-13. |
| 5. Archivo y función | `js/regulatory.js`; `js/logic.js` (`DIS_AMBER`). |
| 6. Condición o escenario que lo produce | Texto de dispositivos con esas palabras. |
| 7. Campo o dato afectado | `uso` y textos de dispositivos. |
| 8. Categoría de producto afectada | dis. |
| 9. Canal afectado | Avisos de lenguaje. |
| 10. Riesgo operativo | Falso positivo. |
| 11. Posible impacto regulatorio | — |
| 12. Criterio institucional por resolver | Si se condiciona a registro sanitario. |
| 13. Área responsable de revisar | Asuntos Regulatorios. |
| 14. Recomendación documental | Ver F3-13. |
| 15. Corrección técnica que podría requerirse después | — |
| 16. Evidencia necesaria para considerar resuelto | — |
| 17. Estado actual | **Confirmado técnicamente.** |

#### 6.20.4 Discrepancias D5-01 a D5-14: tabla maestra de cierre documental

«Resuelta documentalmente» significa **que el texto del expediente ya no afirma lo erróneo y apunta a la evidencia**; no significa que el comportamiento del software haya cambiado. Una discrepancia que corresponde a un hallazgo técnico abierto mantiene abierto ese hallazgo.

| ID | Qué afirmaba el Borrador 4 | Evidencia en el código | Tipo | Dónde se corrigió en el Borrador 5 | ¿Decisión institucional? | ¿Validación jurídica? | Estado documental |
|---|---|---|---|---|---|---|---|
| D5-01 | REG-F: «El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV» | `computeFor` pasa valores sin filtro a `buildMeta`; N-1…N-3 | Técnico y de alcance | Fichas REG-F-cos/hig/beb/sup/dis/acc/001 (filas 6 y 8); 6.20.3-A | Sí (F5-01) | Sí (si es publicidad) | **Corregido documentalmente**; F5-01 sigue abierto |
| D5-02 | REG-I y principio «la IA solo sugiere» | Flag `extraido` no bloquea (C12) | Conceptual | REG-I-001 (fila 6); 6.20.8 | Sí (F5-05) | No | **Corregido documentalmente**; F5-05 abierto |
| D5-03 | REG-B-001 como bloqueo de receta | Solo vacío; MC no bloquea (N-4, N-11) | Técnico | REG-B-001 (fila 6); 6.20.3-B | Sí (F5-02, F5-07) | Sí | **Corregido documentalmente**; F5-02/F5-07 abiertos |
| D5-04 | Rutas de llenado de `receta` sin sus defectos | `extractRaw`, conector, respaldo | Documental | 6.20.3-B; F5-03 | Sí | No | **Corregido documentalmente** |
| D5-05 | `campoAfectado` «cualquier campo de texto…» en MATRIZ_REGULATORIA_COMPLETA | `lint` omite `select`, `raw` y `sentence` | Documental | 6.20.5 (campo efectivo); el documento externo no se modifica | No | No | **Corregido documentalmente** en el expediente; documento externo pendiente |
| D5-06 | Severidad «advertencia» sin explicar su efecto real | Calidad, SEO y Contenido la evalúan como error; la exportación no se detiene por defecto | Conceptual | 6.20.5 (severidad efectiva) | Sí (decidir si alguna debe bloquear) | No | **Corregido documentalmente** |
| D5-07 | Relaciones comerciales no documentadas | `relations()`, `complementEligible` | Alcance | F5-06; 6.20.6 (R-14, R-15) | Sí | Sí | **Corregido documentalmente**; F5-06 abierto |
| D5-08 | Salidas Merchant Center/JSON-LD no diferenciadas | `merchantFeed`, `structured.js` | Alcance | F5-07; 6.20.7 | Sí | Sí | **Corregido documentalmente**; F5-07 abierto |
| D5-09 | Estado «Aprobado» no descrito | `app.js` y `ux.js` | Conceptual | F5-08; 6.20.6 (R-37) | Sí | No | **Corregido documentalmente**; F5-08 abierto |
| D5-10 | Normalización no documentada | `values()`, `normUnits` | Alcance | F5-10; 6.20.6 (R-33) | Sí | Sí | **Corregido documentalmente**; F5-10 abierto |
| D5-11 | Confirmaciones anónimas y en bloque no descritas | `bulk.js`, `app.js` 3785 | Documental | F5-04; 6.20.6 (R-19, R-21) | Sí | No | **Corregido documentalmente**; F5-04 abierto |
| D5-12 | `guessTipo` OTC no descrito | `categorias.js` | Alcance | F5-09; 6.20.6 (R-40) | Sí | No | **Corregido documentalmente**; F5-09 abierto |
| D5-13 | Alcance distinto de lint, CLM-001 y REG-R no descrito | `lint`, `content.js`, `scan` | Técnico | F5-12; 6.20.5 | Sí | No | **Corregido documentalmente**; F5-12 abierto |
| D5-14 | Comentario de cabecera «IA nunca decide…» y versión | `regulatory.js` 1-18 | Documental | F5-15; 6.20.8 | No | No | **Corregido documentalmente** |

Ninguna discrepancia se declara cerrada técnicamente. Los identificadores D5 se conservan.


#### 6.20.5 Matriz de correspondencia de los 47 controles (documento ↔ comportamiento ↔ código)

**Cómo leerla.** «Existe en `regulatory.js`» **no** significa que se ejecute en todas las rutas ni con el efecto descrito. Las columnas *Efecto en PDP/CSV/MC/FAQ* resumen lo observado; el detalle por familia está en la Fase 5, §6. Los 47 identificadores se conservan; **47 de 47 siguen «Sin aprobar»**; «Decisión FESA» es **«Pendiente»** para todos. El *Campo afectado* declarado en la matriz es amplio («cualquier campo de texto…»); el **efectivo** de `lint` excluye campos `select`, `raw` y de texto libre `sentence` (D5-05, D5-13). La *Familia de producto* y la *Categoría* se presentan juntas en «Cats.».

**Leyenda de estados de control:** *Existente* = figura en la matriz · *Ejecutado* = se observó su efecto en ejecución sintética · *Advertencia* = avisa sin impedir exportar · *Bloquea* = impide la descripción/fila · *Retiene* = omite el campo de lo publicado · *Requiere confirmación* = depende de `otc`/`empaque` · *Solo documentado* y *Sin correspondencia técnica* = **ninguno** de los 47 se encuentra en esa condición.

Resumen de la correspondencia: **37 coinciden** (19 con diferencias ya documentadas D-1/D-2/D-3), **7 coinciden parcialmente** (REG-E-001, REG-B-001, REG-F-001, REG-F-sup, REG-F-dis, REG-F-acc, REG-I-001) y **3 se contradicen** (REG-F-cos, REG-F-hig, REG-F-beb). Se conservan las contradicciones hasta que el software o la decisión institucional las resuelvan.

| ID | Nombre | Cats. (declaradas → efectivas) | Campo afectado (efectivo) | Criterio documental | Comportamiento real | Archivo / función | Sev. declarada → efectiva | Efecto PDP | Efecto CSV | Efecto MC | Efecto FAQ | Evidencia | Estado | Decisión FESA |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| REG-P-001 | Claim prohibido: «cura» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «cura» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-002 | Claim prohibido: «elimina» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «elimina» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-003 | Claim prohibido: «previene» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «previene» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-004 | Claim prohibido: «garantiza» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «garantiza» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-005 | Claim prohibido: «100% efectivo» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «100% efectivo» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-006 | Claim prohibido: «el mejor» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «el mejor» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-007 | Claim prohibido: «sin efectos secundarios» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «sin efectos secundarios» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-P-008 | Claim prohibido: «sustituye» | Todas → lint: med, dis, cos, sup, beb, hig, acc; FAQ: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Claim prohibido: «sustituye» | Coincidente. Diferencia de campos ya documentada (D-1): `lint` omite `select`/`raw`/`sentence`; en esos campos solo actúa CLM-001 sobre el texto generado (§15, caso 20). | `regulatory.js` (matriz); `logic.js` `lint`/`faqClaim`, lista RED | advertencia (alta) → **error** (Calidad, CON-010, CLM-001) | Aviso al capturar (`lint`); el texto no cambia | La fila sale. `excLenguaje` (apagado por defecto) la excluye solo si `lint` detecta el término; en campos `sentence`/`select`/`raw` `lint` no actúa y la fila sale aun con `excLenguaje` activo (N-7, F3-06; corrección Borrador 5.1, A-07) | Sale; sin filtro de lenguaje (F5-07) | Descarta preguntas con el término en: med, dis, cos, sup, beb, hig, acc | Fase 5 §6 (E-P) | Existe; ejecutado; genera advertencia (error en Calidad/Contenido); Coincide | Pendiente (sin aprobar) |
| REG-C-001 | Cosmético, promesa absoluta: «bloqueador solar» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético, promesa absoluta: «bloqueador solar» | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. | `regulatory.js`; `logic.js` `lint`/`faqClaim`, lista COS_CLAIM | advertencia (alta) → **error** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-C) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-C-002 | Cosmético, promesa absoluta: «protección total o al 100%» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético, promesa absoluta: «protección total o al 100%» | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. | `regulatory.js`; `logic.js` `lint`/`faqClaim`, lista COS_CLAIM | advertencia (alta) → **error** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-C) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-C-003 | Cosmético, promesa absoluta: «todo el día» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético, promesa absoluta: «todo el día» | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. | `regulatory.js`; `logic.js` `lint`/`faqClaim`, lista COS_CLAIM | advertencia (alta) → **error** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-C) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-C-004 | Cosmético, promesa absoluta: «sin reaplicar» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético, promesa absoluta: «sin reaplicar» | Coincidente. Diferencia cos/hig ya documentada (D-3). En `hig` el término no genera aviso: solo se descarta la pregunta. | `regulatory.js`; `logic.js` `lint`/`faqClaim`, lista COS_CLAIM | advertencia (alta) → **error** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-C) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-001 | Cosmético o higiene, acción de medicamento: «trata» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «trata» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-002 | Cosmético o higiene, acción de medicamento: «medicinal» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «medicinal» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-003 | Cosmético o higiene, acción de medicamento: «terapéutico» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «terapéutico» | Coincidente. Término duplicado con REG-X-003 (acc). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-004 | Cosmético o higiene, acción de medicamento: «antiinflamatorio» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «antiinflamatorio» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-005 | Cosmético o higiene, acción de medicamento: «cicatrizante» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «cicatrizante» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-006 | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-M-007 | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» | cos, hig → lint: cos; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» | Coincidente. Misma diferencia cos/hig (D-3). | `regulatory.js`; `logic.js` `lint`, lista COS_MED | advertencia (alta) → **warning** en cos; sin aviso en hig | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-M) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-A-001 | Afirmación que requiere respaldo: «para piel sensible» | Todas → lint: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «para piel sensible» | Coincidente. No filtra preguntas frecuentes. | `regulatory.js`; `logic.js` `lint`, lista AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-A) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-A-002 | Afirmación que requiere respaldo: «hidratación intensa» | Todas → lint: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «hidratación intensa» | Coincidente. No filtra preguntas frecuentes. | `regulatory.js`; `logic.js` `lint`, lista AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-A) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-A-003 | Afirmación que requiere respaldo: «no comedogénico» | Todas → lint: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «no comedogénico» | Coincidente. No filtra preguntas frecuentes. | `regulatory.js`; `logic.js` `lint`, lista AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-A) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-A-004 | Afirmación que requiere respaldo: «alta precisión» | Todas → lint: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «alta precisión» | Coincidente. No filtra preguntas frecuentes. | `regulatory.js`; `logic.js` `lint`, lista AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-A) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-A-005 | Afirmación que requiere respaldo: «absorción rápida» | Todas → lint: med, dis, cos, sup, beb, hig, acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «absorción rápida» | Coincidente. No filtra preguntas frecuentes. | `regulatory.js`; `logic.js` `lint`, lista AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-A) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-X-001 | Afirmación que requiere respaldo: «alivia» | acc → lint: acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «alivia» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista ACC_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-X) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-X-002 | Afirmación que requiere respaldo: «corrige» | acc → lint: acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «corrige» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista ACC_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-X) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-X-003 | Afirmación que requiere respaldo: «terapéutico» | acc → lint: acc; FAQ: cos, hig | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «terapéutico» | Coincidente. El mismo término («terapéutico») está también en REG-M-003: dos controles, dos listas, mismo efecto en categorías distintas. | `regulatory.js`; `logic.js` `lint`, lista ACC_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Descarta preguntas con el término en: cos, hig | Fase 5 §6 (E-X) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-X-004 | Afirmación que requiere respaldo: «ortopédico profesional» | acc → lint: acc | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «ortopédico profesional» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista ACC_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-X) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-D-001 | Afirmación que requiere respaldo: «clínicamente validado» | dis → lint: dis | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «clínicamente validado» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista DIS_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-D) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-D-002 | Afirmación que requiere respaldo: «precisión clínica» | dis → lint: dis | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «precisión clínica» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista DIS_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-D) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-D-003 | Afirmación que requiere respaldo: «100% exacto» | dis → lint: dis | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «100% exacto» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista DIS_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-D) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-D-004 | Afirmación que requiere respaldo: «diagnóstico» | dis → lint: dis | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «diagnóstico» | Coincidente. Falso positivo comprobado: el patrón `diagn[oó]stic\w*` coincide con «diagnóstico» y «diagnostica» (F3-13). | `regulatory.js`; `logic.js` `lint`, lista DIS_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-D) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-D-005 | Afirmación que requiere respaldo: «grado médico» | dis → lint: dis | Campos de texto no `sentence`/`select`/`raw` | Afirmación que requiere respaldo: «grado médico» | Coincidente. | `regulatory.js`; `logic.js` `lint`, lista DIS_AMBER | advertencia (media) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-D) | Existe; ejecutado; genera advertencia; Coincide | Pendiente (sin aprobar) |
| REG-E-001 | Accesorio, mención de enfermedad: «enfermedad» | acc → lint: — | Campos de texto no `sentence`/`select`/`raw` | Accesorio, mención de enfermedad: «enfermedad» | Coincidencia parcial. El nombre genérico «enfermedad» corresponde a una lista fija de 7 términos (várices, flebitis, trombosis, artritis, artrosis, hernia, lumbalgia); no detecta otras enfermedades. Prueba: «varices» → aviso en `acc`. | `regulatory.js`; `logic.js` `lint`, lista ACC_AMBER | advertencia (alta) → **warning** | Aviso al capturar (`lint`) | Igual | Igual | Sin efecto observado | Fase 5 §6 (E-E) | Existe; ejecutado; genera advertencia (lista fija de 7 enfermedades); Coincide parcialmente | Pendiente (sin aprobar) |
| REG-B-001 | Receta obligatoria en medicamentos | med → med | `receta` | Receta obligatoria en medicamentos | Coincidencia parcial. (1) Solo evalúa vacío (`!v.receta`): «Sí», «true», «Requiere» pasan y el HTML sale sin la frase de receta (F5-02). (2) No aplica a Merchant Center (F5-07). (3) `extractRaw` puede fijar `receta` por expresión regular (F5-03). | `logic.js` `buildMg`, `magentoBatch`; `magento-readiness.js` | bloqueo → bloqueo efectivo, solo para Magento CSV/JSON-LD/copia de HTML | Bloquea la descripción (solo si `receta` vacía) | Fila **no** exportada (solo vacío) | **No bloquea** (F5-07) | Sin efecto observado | Fase 5 §6 (E-B) | Existe; ejecutado; **bloquea** (solo valor vacío); Coincide parcialmente | Pendiente (sin aprobar) |
| REG-F-001 | Indicaciones y posología de medicamentos solo con OTC confirmado | med → med | Textos de uso, beneficios y advertencias (según categoría) | Indicaciones y posología de medicamentos solo con OTC confirmado | Coincidencia parcial. Contradicción OTC/receta ya documentada (F3-01; prueba §15, casos 3 y 4). La confirmación `otc` no queda ligada al texto confirmado ni a quien confirmó (F5-04). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; Coincide parcialmente | Pendiente (sin aprobar) |
| REG-F-cos | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) | cos → cos | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; **Contradice** el Borrador 4 | Pendiente (sin aprobar) |
| REG-F-hig | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) | hig → hig | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; **Contradice** el Borrador 4 | Pendiente (sin aprobar) |
| REG-F-sup | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) | sup → sup | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; Coincide parcialmente | Pendiente (sin aprobar) |
| REG-F-beb | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) | beb → beb | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) | **Contradicción** con el expediente («se aplica en buildMg, buildMC, buildFaq, CSV Magento»; «no sale en … CSV»). `computeFor` pasa a `buildMeta` los datos sin filtrar; las plantillas por defecto de `cos` (`{beneficio_piel}`) e `hig`/`beb` (`{beneficio_pub}`) usan `beneficio`, `piel` y `publico`, campos retenidos (F5-01). Latente mientras la estructura de meta de la categoría no esté confirmada (valor por defecto). REG-F-beb no retiene `advertencias` (ya documentado). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; **Contradice** el Borrador 4 | Pendiente (sin aprobar) |
| REG-F-dis | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) | dis → dis | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; Coincide parcialmente | Pendiente (sin aprobar) |
| REG-F-acc | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) | acc → acc | Textos de uso, beneficios y advertencias (según categoría) | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) | Coincidencia parcial. La plantilla de meta por defecto no usa campos retenidos, pero toda clave de campo es un token disponible en plantillas editables (F5-01). | `logic.js` `gateSource`, `buildMg`, `buildMc`, `buildFaq` | revisión humana → retención de texto; REG-001 warning | Retiene el campo (no se publica en la descripción) | Fila sale sin el campo; **meta/short_description pueden llevarlo** (F5-01) en cos/hig/beb con meta confirmada | Retiene el campo | Retiene el campo | Fase 5 §6 (E-F) | Existe; ejecutado; **retiene**; requiere confirmación humana; Coincide parcialmente | Pendiente (sin aprobar) |
| REG-I-001 | Datos identificativos del producto | Todas → todas | Datos identificativos | Datos identificativos del producto | Coincidencia parcial. El expediente dice que la IA «solo sugiere»; la extracción del texto crudo (`app.js:1932`) escribe `principio`, `laboratorio`, etc. con marca `extraido` y se exporta sin confirmar (F5-05). | `logic.js` `magentoBatch`; `magento-readiness.js` (MR-004); `seo.js` (MAG-004) | informativo → informativo | Informativo | Bloquea `sugerido` e `imagen`; **no** `extraido` | No verificado por separado | Sin efecto observado | Fase 5 §6 (E-I) | Existe; ejecutado; informativo; bloquea solo IA `sugerido`/`imagen`; Coincide parcialmente | Pendiente (sin aprobar) |
| REG-R-001 | Propuesta de revisión: comparación con otros productos | Todas → las declaradas (`scan`) | Cualquier campo, incl. `sentence` (`scan`) | Propuesta de revisión: comparación con otros productos | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). | `regulatory.js` `scan`; `seo.js` REG-002 | advertencia (alta) → aviso REG-002, peso 0 | Aviso REG-002, peso 0 | Sin efecto | Sin efecto | Sin efecto observado | Fase 5 §6 (E-R) | Existe; ejecutado; solo aviso (propuesta); Coincide | Pendiente (sin aprobar) |
| REG-R-002 | Propuesta de revisión: recomendación personalizada | Todas → las declaradas (`scan`) | Cualquier campo, incl. `sentence` (`scan`) | Propuesta de revisión: recomendación personalizada | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). | `regulatory.js` `scan`; `seo.js` REG-002 | advertencia (alta) → aviso REG-002, peso 0 | Aviso REG-002, peso 0 | Sin efecto | Sin efecto | Sin efecto observado | Fase 5 §6 (E-R) | Existe; ejecutado; solo aviso (propuesta); Coincide | Pendiente (sin aprobar) |
| REG-R-003 | Propuesta de revisión: efecto sobre la salud de un suplemento | sup, beb → las declaradas (`scan`) | Cualquier campo, incl. `sentence` (`scan`) | Propuesta de revisión: efecto sobre la salud de un suplemento | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). REG-R-003 solo `sup` y `beb`. | `regulatory.js` `scan`; `seo.js` REG-002 | advertencia (alta) → aviso REG-002, peso 0 | Aviso REG-002, peso 0 | Sin efecto | Sin efecto | Sin efecto observado | Fase 5 §6 (E-R) | Existe; ejecutado; solo aviso (propuesta); Coincide | Pendiente (sin aprobar) |
| REG-R-004 | Propuesta de revisión: afirmación con cifra o estudio | Todas → las declaradas (`scan`) | Cualquier campo, incl. `sentence` (`scan`) | Propuesta de revisión: afirmación con cifra o estudio | Coincidente. Solo avisa; `scan` recorre también campos `sentence` (a diferencia de `lint`). | `regulatory.js` `scan`; `seo.js` REG-002 | advertencia (alta) → aviso REG-002, peso 0 | Aviso REG-002, peso 0 | Sin efecto | Sin efecto | Sin efecto observado | Fase 5 §6 (E-R) | Existe; ejecutado; solo aviso (propuesta); Coincide | Pendiente (sin aprobar) |

#### 6.20.6 Las 44 reglas adicionales (fuera de los 47 controles)

**Criterio.** No se atribuye carácter regulatorio a una regla de calidad, estilo o flujo por el simple hecho de operar sobre contenido farmacéutico. «Naturaleza» usa las 11 categorías pedidas (a la numeración 1–9 de la Fase 5 se añadió «Automatización o IA» para R-20, R-22, R-35 y R-36). «Fundamento normativo identificado»: **ninguna de las 44 reglas tiene un fundamento normativo acreditado en el repositorio** salvo lo que se indica expresamente (R-10: NOM-141, original leída; R-39 y R-43: contrato técnico de Magento, no norma sanitaria). «¿Requiere aprobación institucional?» es un **criterio de trabajo de esta fase** (reglas que cambian qué se publica, qué se clasifica, qué se relaciona o qué sale por un canal) y debe ser confirmado por FESA. «¿Afecta publicación/exportación?» se lee de la columna de efecto de la Fase 5.

| ID | Nombre | Naturaleza | Comportamiento actual | Evidencia técnica | Documentación | Fundamento normativo | ¿Requiere aprobación institucional? | ¿Afecta publicación o exportación? | Estado |
|---|---|---|---|---|---|---|---|---|---|
| R-01 | SEG-001 dato de seguridad exigido | Regulación, Calidad de datos | med: `receta` vacía; cos con FPS: sin `modo` o `precauciones` → error | content.js `R('SEG-001')`:217 | Documentada | No identificado | Sí | No | Sin aprobar; existente; riesgo Medio |
| R-02 | SEG-002 aviso de seguridad en el texto final | Regulación, Calidad de datos | med: busca «consulte a su médico» y «automedic» en el HTML; cos con FPS: precauciones capturadas aparecen en el HTML | content.js:223 | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-03 | SEG-003 sección de conservación | Regulación, Calidad de datos | med: el HTML contiene «condiciones de conservación» (texto fijo `LEGEND.medConservacion`) | content.js:239 | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-04 | COH-C02 receta ≠ textos | Regulación, Calidad de datos | med: `receta=si` y el texto dice «venta libre/sin receta»; `receta=no` y dice «requiere receta/con receta» | content.js:187 | Documentada | No identificado | Sí | No | Sin aprobar; existente; riesgo Alto |
| R-05 | COH-C01 forma ↔ vía | Integridad de información | med: forma farmacéutica incompatible con la vía | content.js (≈180) | Parcialmente documentada | No identificado | No necesariamente; informar a FESA | No | Sin aprobar; existente; riesgo Bajo |
| R-06 | COH-C03 concentración ↔ leyenda/presentación | Integridad de información | med: otra cifra con la misma unidad en `leyenda` o `contenido` | content.js:200 | **No documentada** | No identificado | No necesariamente; informar a FESA | No | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-07 | COH-C04 volumen en forma sólida | Integridad de información | med: `volumen` con forma oral sólida | content.js:211 | **No documentada** | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Bajo |
| R-08 | LEGEND: 11 frases fijas | Contenido editorial, Regulación | Siempre que la categoría las usa. `medMc` («Uso y dosis conforme a la prescripción médica…») se publica también en medicamentos con `receta=no`; `medReceta` solo con `receta=si` | logic.js `LEGEND`:267-280; usadas en `mg`/`mc` de cada categoría | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-09 | `lint.check`: registro sanitario de accesorios y dispositivos | Regulación, Calidad de datos | acc: tipo coincide con `ACC_DISP` sin `registro`; dis: sin `registro`; dis de medición sin rango | logic.js:1466-1483 | Documentada | Parcial / por verificar: Texto del código: «COFEPRIS reclasificó algunos»; sin cita | Sí | No | Sin aprobar; existente; riesgo Medio |
| R-10 | `lint.check`: cosméticos solares (FPS, nivel, modo, precauciones) | Regulación, Calidad de datos | cos: FPS<6, nivel ≠ tabla, sin modo/precauciones | logic.js:1495-1503; `nivelPorFps`:1419 | Documentada | Parcial / por verificar: NOM-141 (original; apéndice modificado en 2014 sin consolidar) | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-11 | `lint.check`: atributos vs INCI/ingredientes, duración, pañales | Calidad de datos, Integridad de información | hig/cos/beb: «sin parabenos», «sin fragancia», etc. contradichos por la lista; hig: `duracion` | logic.js:1484-1494 | Parcialmente documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-12 | `lint.check`: beb — edulcorantes, cafeína, fórmula infantil, sueros | Regulación, Calidad de datos | beb: ingredientes con edulcorante/cafeína sin leyenda; fórmula; suero oral | logic.js:1504-1510 | Documentada | Parcial / por verificar: Cita sin verificar | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-13 | `lint.check`: alérgenos, porción, tabla nutrimental, ATC, tipo vs contenido | Calidad de datos, Integridad de información | sup/beb con ingredientes; ATC mal formado | logic.js:1511-1522 | Parcialmente documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-14 | complementEligible | Regulación, Comercial | med: elegible solo con `receta==="no"` y `especialidad==="no"`; resto de categorías siempre | logic.js:1959; catalog.js:37 | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-15 | relations: alternativas (`upsell_skus`), relacionados, compatibles | Comercial, Exportación | med con principio, concentración, forma, contenido y `receta` (cualquier valor) iguales y marca distinta → `upsell_skus`; **incluye medicamentos con receta** | logic.js:1971-1996; `magentoBatch` opción `relations` (por defecto activa: `incRel !== false`) | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Alto |
| R-16 | perfilOf (perfil regulatorio) | Regulación | med: `otc==="si"` → `med-otc`; si no, `receta==="si"` → `med-receta`; si no, `med-sin-clasificar` | regulatory.js:44 | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-17 | parseReceta + parseBulk (CSV masivo) | Integridad de información, Flujo de trabajo / interfaz | CSV: `receta` y `especialidad` se normalizan a `si`/`no`; un valor no reconocido se **descarta** (no se conserva); `otc`/`empaque` pueden venir en el archivo pero `bulkAdd` los elimina (`sinConfirmaciones`) | logic.js:1564-1570, 1597-1642 | Documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-18 | extractRaw: receta por expresión regular | Integridad de información, Flujo de trabajo / interfaz | Texto crudo con «sin receta», «venta libre» u «otc» → `receta=no` (tiene prioridad); si no, «con receta», «requiere receta», «c/receta», «rx» → `si`. **No maneja negación** («NO requiere receta» → `si`) **ni contradicción** («requiere receta… venta libre» → `no`) | logic.js:2285-2287 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-19 | Bulk.mergeUpdate / PROTECTED / CONFIRMACIONES | Integridad de información, Flujo de trabajo / interfaz | SKU existente: `receta`, `especialidad`, `leyenda`, `indicaciones`, `posologia`, `poblacion`, `contraindicaciones` no se pisan **si ya tienen valor**; **sí se completan si están vacíos**; `otc`/`empaque` nunca vienen de archivo | bulk.js:122-140; app.js:1422-1437 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-20 | Bulk.inferFromLote: vía y receta por consenso del lote | Integridad de información, Seguridad, Automatización o IA | Propone a productos sin `receta` el valor que comparten los demás con mismo principio/concentración/forma; exige casilla «confirmo que revisé contra su ficha» | bulk.js:167-185; app.js:3659-3785 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-21 | Cambios masivos de `receta`, `otc`, `empaque` | Seguridad, Flujo de trabajo / interfaz | Aplica el valor elegido a todos los productos marcados tras una casilla de confirmación | bulk.js:20-23; app.js:3785 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-22 | Knowledge: sugerencias de `receta` y correcciones seguras | Integridad de información, Automatización o IA | Sugiere `receta` si la sustancia se vio ≥2 veces con el mismo valor; nivel «revisión»; `safeCorrections` solo `AUTO_TYPES` no críticos | knowledge.js:556-565 y 572-601; `CRITICAL_FIELDS` línea 45 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-23 | Conector Google Sheets / REST | Integridad de información, Seguridad, Flujo de trabajo / interfaz | Registros nuevos en Productos; descarta `otc`, `empaque`, `sku`, `cat`; **copia el resto como texto sin normalizar**, incluida `receta` («Sí», «true»…) | app.js:1825-1850; connector.js `mapRow`/`prepareRecords` | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Crítico |
| R-24 | Restauración de respaldo | Integridad de información, Seguridad | Acepta cualquier producto con `cat` y `v`; conserva `otc`, `empaque`, `receta`, `ai` tal como vienen | app.js:3351-3365; backup.js `mergeLote` | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-25 | RED «vacío» (14 términos subjetivos) | Contenido editorial, Calidad de datos | Todas las categorías: «seguro», «exacto», «responsable», «máximo», «ideal»… | logic.js:1394-1399; `lint` | Documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-26 | SEO CON-010/011/012/013 | SEO, Calidad de datos | Resumen de `lint` por tipo: claims (error), vacío, amber, med (cos) | seo.js:219-225 | Documentada | No identificado | No necesariamente; informar a FESA | No | Sin aprobar; existente; riesgo Medio |
| R-27 | SEO REG-001 y REG-002 | Calidad de datos | REG-001: hay texto guardado retenido (warning); REG-002: `scan` de la matriz (peso 0) | seo.js:233-235 | Documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-28 | SEO COH-006 meta ↔ receta | SEO, Integridad de información | med: la meta description coherente con `receta` | seo.js:262 | **No documentada** | No identificado | No necesariamente; informar a FESA | No | Sin aprobar; implementada sin respaldo documental; riesgo Bajo |
| R-29 | MAG-004 / MR-004 datos de IA sin confirmar | Integridad de información, Exportación | Excluye la fila si algún campo tiene marca `sugerido` o `imagen` (opción `incIA` la incluye) | seo.js:270; magento-readiness.js:36,105; logic.js:2004 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-30 | MR-002/MR-005 y opciones `incF`, `excL`, `incIA` | Exportación | MR ejecuta el exportador real, de modo que su estado coincide con la exportación | magento-readiness.js:100-110; logic.js:2000-2010 | Documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-31 | buildMeta: claims y lenguaje comercial en meta | SEO, Exportación | `scanRed` solo para alt o estructura **sin confirmar**; `COMERCIAL_RE` solo med sin confirmar; **tokens sin retención de REG-F**; plantilla confirmada con texto fijo no se revisa (prueba N-8) | logic.js:1817-1905 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Crítico |
| R-32 | FAQ: condiciones y filtros | Contenido editorial, Regulación | med: indicaciones/posología solo con `otc="si"`; población y contraindicaciones sin condición; descarta respuestas con claim (`faqClaim`), > 250 caracteres (`FAQ_ANSWER_MAX`); mínimo 1 pregunta (`FAQ_MIN`) | logic.js:1171-1200 (`FAQ_RULES`), 1332-1342 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-33 | values(): normalización de textos `sentence` | Contenido editorial, Integridad de información | Los campos `sentence` (indicaciones, posología, población, contraindicaciones, modo, advertencias, precauciones…) pasan por `sentenceCase` (solo si todo está en MAYÚSCULAS) y `normUnits` (espacio y mayúsculas de unidad); `<` y `>` se escapan en HTML (prueba N-10) | logic.js:1072-1098; `sentenceCase`:34; `normUnits`:39 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-34 | placeFields / autoFix | Contenido editorial, Integridad de información | Reubica presentación/contenido y corrige formato de concentración, volumen, forma, contenido, envase, vía | logic.js:1037-1068, 1374-1388 | **No documentada** | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Medio |
| R-35 | IA: extracción de texto crudo | Integridad de información, Flujo de trabajo / interfaz, Automatización o IA | `AI_EXTRACT` incluye `principio`, `laboratorio`, `marca`…; el valor debe aparecer literal en el texto; el campo queda con marca `extraido` | ai.js:24-26, 85-160; app.js:1932 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |
| R-36 | IA: lectura de fotos del empaque | Integridad de información, Flujo de trabajo / interfaz, Automatización o IA | `IMG_FIELDS` incluye `principio`, `concentracion`, `via`, `advertencias`, `modo`, `precauciones`, `inci`, `registro`; textos `VERBATIM` deben igualar la transcripción; marca `imagen` (bloquea hasta confirmar) | ai.js:167-236; app.js:2050 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-37 | Aprobación de producto («Aprobado») | Flujo de trabajo / interfaz | Cualquier persona puede aprobar un producto «Listo para aprobar» (sin errores); evento sin actor; la aprobación se retira si cambian los datos (`itemSig`) | ux.js:59-80, 278-290; app.js:1011, 3595-3605 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Alto |
| R-38 | merchantFeed | Exportación | Excluye sin SKU, IA `sugerido`/`imagen`, datos faltantes del título; **no** aplica bloqueo de receta ni filtro de lenguaje | logic.js:2068-2088; app.js:1732-1762 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Alto |
| R-39 | JSON-LD / contrato de datos | SEO, Exportación | Bloquea si `mg.blocked`; usa la descripción de Merchant Center filtrada por REG-F; sin filtro de lenguaje | structured.js:22-37, 137 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-40 | Categorías de tienda: texto OTC/receta y `guessTipo` | Contenido editorial, Comercial | Al escribir el nombre de la categoría se **propone** el tipo: «antibiot», «analges», «medicament»… → `otc`; el texto dice «Medicamentos de venta libre y generales… Consulte a su médico y evite automedicarse»; solo `rx` avisa «pide revisión de Regulatorio» | categorias.js:33-40, 62-102; app.js:3486 | **No documentada** | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Alto |
| R-41 | rules.js: documento «para Asuntos Regulatorios» | Contenido editorial, Flujo de trabajo / interfaz | Genera HTML con las reglas leídas del código; rótulos «Prompt aprobado de títulos/Merchant Center/Magento»; nota de alcance «no está aprobado hasta que lo firme Regulatorio» | rules.js:29-36, 210-262 | Documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Medio |
| R-42 | coverage.js: preguntas respondidas/retenidas | SEO, Flujo de trabajo / interfaz | Marca «retenida» el dato guardado no publicado y «respondida» con «plantilla aprobada» | coverage.js:30-40, 115-137 | Parcialmente documentada | No identificado | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Bajo |
| R-43 | sanitizeMagentoCell | Exportación | Reemplaza comas por `;`, saltos de línea por espacio y compacta espacios en cada celda del CSV | logic.js:1934-1942 | **No documentada** | Parcial / por verificar: Contrato Magento | No necesariamente; informar a FESA | Sí o en parte (ver efecto) | Sin aprobar; implementada sin respaldo documental; riesgo Bajo |
| R-44 | Campos sanitarios que se publican sin retención | Regulación, Integridad de información, Exportación | `leyenda` (med, raw), `poblacion` y `contraindicaciones` (med), `registro` y `publico` (dis), `composicion`, `ingredientes`, `alergenos`, `nutrimental`, `inci` | logic.js:539, 567, 826, 968 | Parcialmente documentada | No identificado | Sí | Sí o en parte (ver efecto) | Sin aprobar; existente; riesgo Alto |

**Reglas que merecen atención especial (resumen).**

- **SEG-001, SEG-002, SEG-003 (R-01 a R-03):** nombre de «seguridad» pero son comprobaciones de **contenido** (presencia de dato o de frase de plantilla); SEG-002 en medicamentos siempre se cumple porque el texto lo pone la plantilla (`LEGEND`), no el producto. No son criterios sanitarios aprobados.
- **COH-C02 (R-04):** detecta contradicción entre `receta` y el texto, pero **no** la combinación `receta = si` + `otc = si` (F3-01).
- **LEGEND (R-08):** once frases fijas publicadas en las fichas; existen sin criterio aprobado sobre su redacción.
- **`lint.check` (R-09 a R-13):** avisos de contenido; sus mensajes citan normas (NOM-051/131) que no se verificaron (F3-09).
- **`complementEligible` (R-14):** filtra solo el cross-sell; **no** el upsell (R-15, F5-06).
- **Importadores y IA (R-17 a R-24, R-35, R-36):** ver 6.20.3-B y 6.20.8.
- **Plantillas y leyendas (R-08, R-31, R-41):** F5-11 y F5-08.

#### 6.20.7 Matriz de canales de publicación y exportación

**Principio documental:** el comportamiento de un canal **no** se supone igual al de otro. Lo que sigue es lo que se observó; donde no se ejecutó, se dice.

| Canal | Campos que recibe | Transformaciones | Validaciones | Retenciones | Advertencias | Bloqueos | Confirmaciones | Exclusiones | Riesgos | Evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| PDP Magento (`description`) | Datos del producto y secciones de ficha | `sentenceCase`, `normUnits`; leyendas fijas (`LEGEND`) | `lint`, REG-P/C/M/A/X/D/E al capturar | `gateSource` (REG-F) | Calidad, SEO y Contenido (errores) | `receta` vacía (med) | `otc`, `empaque` | Ninguna por lenguaje | Texto de campos `sentence` sin `lint` (F5-12) | C1–C12 |
| `meta_description` | Plantilla de meta por categoría + valores **sin gate** | Plantilla editable | `scanRed` solo si la estructura no está confirmada o es ALT | **Ninguna** | — | — | Estructura de meta confirmada | `sinMeta` si no confirmada | F5-01, F5-11 | N-1 a N-3, N-8 |
| `short_description` | Igual que meta | Igual | Igual | **Ninguna** | — | — | Igual | — | F5-01 | N-1 a N-3 |
| CSV Magento (104 columnas) | Todas las anteriores y relaciones | `magentoBatch`; `sanitizeMagentoCell` (R-43) | Sin SKU, título incompleto, `sugerido`/`imagen` | Hereda | Avisos de lenguaje (informa) | Bloqueadas; IA `sugerido`/`imagen` (salvo `incIA`) | — | `excLenguaje` (apagado) | `extraido` exporta; `receta` inválida exporta | C4, C12, N-4 |
| Merchant Center (feed) | Descripción MC | `merchantFeed` | Sin filtro de lenguaje | `gateSource` aplicado | — | **No bloquea sin `receta`** | — | — | F5-07 | C4, N-11 |
| FAQ | Preguntas por categoría | `faqClaim` descarta preguntas con claim (cos, hig) | Filtros de contenido | `otc`/`empaque` | — | — | `otc`, `empaque` | Preguntas con término | Cobertura distinta por categoría | ctrl.json |
| Contenido de categoría | Textos de categoría de tienda | `guessTipo`, plantillas CI | No verificado | No aplica | No verificado | No | Aprobación CI por entregable (estado `aprobada`) | — | F5-09 | `categorias.js`, `ci.js` (lectura) |
| Descripciones/contenido SEO | Salida de `seo.js`/`content.js` | — | CON-010…013, CLM-001 | — | Errores de Contenido | No bloquea | — | — | F5-12 | N-7 |
| Relaciones | `crosssell_skus`, `upsell_skus` | `relations` | `complementEligible` solo cross-sell | — | — | — | — | Opción `incRel` | F5-06 | N-9 |
| JSON-LD / contrato | Descripción MC filtrada | — | Bloquea por `mg.blocked` | `gateSource` | — | Sí, por `mg.blocked` | — | — | Sin filtro de lenguaje (F5-07) | Lectura de `structured.js` |
| Exportación de revisión (`app.js` ≈736) | No verificado | No verificado | No verificado | — | — | — | — | — | **No verificado en la Fase 6** | Pendiente |

**Autorización por canal (principio obligatorio).** La aprobación de un contenido **no** debe interpretarse como autorización para todos los canales. El expediente distingue seis niveles; en el sistema actual solo existe, y de forma limitada, el primero:

| Nivel | ¿Existe en SmartCatalog hoy? | Brecha |
|---|---|---|
| 1. Aprobación del contenido | Parcial: estado «Aprobado» de flujo, anónimo, no regulatorio (F5-08) | No hay aprobación institucional con actor y evidencia |
| 2. Autorización de publicación en PDP | **No** como estado | Se publica lo que el generador produce |
| 3. Autorización de exportación | **No**: hay exclusiones técnicas (bloqueo, IA, SKU), no autorización | `Aprobado` no condiciona la exportación |
| 4. Autorización para Merchant Center | **No** | MC tiene menos controles que el CSV (F5-07) |
| 5. Autorización para FAQ | **No** | Solo filtros de contenido y retenciones |
| 6. Autorización para contenido promocional | **No** | No hay distinción promocional/informativo |

Este expediente **documenta la brecha**; no diseña ni implementa una funcionalidad.

#### 6.20.8 Gobierno de información sanitaria e inteligencia artificial

**Cinco condiciones que no se sustituyen entre sí.**

| Condición | Pregunta | Qué existe hoy en SmartCatalog |
|---|---|---|
| **A. Procedencia** | ¿De dónde viene el dato? | Cada campo guarda `source` (manual, archivo, conector, IA…) y `updatedAt`; el evento de auditoría no registra actor |
| **B. Confirmación de fuente** | ¿Una persona verificó que corresponde a la fuente? | Solo las banderas anónimas `otc` y `empaque`; no ligadas al texto, sin actor ni fecha (F5-04) |
| **C. Revisión regulatoria** | ¿Lo revisó el área competente? | **No existe** como registro |
| **D. Aprobación institucional** | ¿Hay decisión formal, atribuible y verificable? | **No existe**; 47/47 controles «Sin aprobar»; estado «Aprobado» de producto no es institucional |
| **E. Autorización de canal** | ¿Puede usarse en un destino concreto? | **No existe** (6.20.7) |

Ninguna condición sustituye automáticamente a otra: **la confirmación de una persona (B) no es revisión regulatoria (C) ni aprobación (D)**; la aprobación de contenido no autoriza un canal (E).

**Campos sanitarios y estado de A–E (hoy).**

| Campo | Procedencia (A) | Confirmación de fuente (B) | C | D | E |
|---|---|---|---|---|---|
| Indicaciones, posología, contraindicaciones, población (med) | Sí (`source`) | Solo por `otc` (bandera general) | No | No | No |
| Advertencias, precauciones, modo de uso, beneficio (cos/hig/sup/beb/dis/acc) | Sí | Solo por `empaque` | No | No | No |
| Composición, ingredientes (INCI) | Sí; la IA puede leer de imagen | Ninguna propia | No | No | No |
| Claims | Texto capturado o generado | No aplica; control por `lint`/CLM-001 (avisos) | No | No | No |
| Registro sanitario | Sí; la IA puede leer de imagen | Ninguna | No | No | No |
| Leyendas (`LEGEND`, `leyenda`) | Código (fijas) o captura | Ninguna | No | No | No |
| Información complementaria | Sí | Ninguna | No | No | No |
| `receta` | Manual, masivo, texto crudo, conector, respaldo | Ninguna | No | No | No |
| `otc` | Manual y cambios masivos | Es la propia confirmación (anónima) | No | No | No |
| `empaque` | Manual y cambios masivos | Es la propia confirmación (anónima) | No | No | No |

**Inteligencia artificial.**

| Aspecto | Qué ocurre hoy | Evidencia |
|---|---|---|
| Qué información recibe | Texto pegado (extracción) e imágenes del empaque (visión); preguntas del usuario (asistente) | `ai.js`; `app.js` ≈1932, ≈2050 |
| Qué extrae | Campos de `AI_EXTRACT` (principio, laboratorio, marca…): el valor debe aparecer literal en el texto; marca `extraido` | R-35 |
| Qué lee de imágenes | `IMG_FIELDS`: principio, concentración, vía, advertencias, modo, precauciones, INCI, registro; marca `imagen` | R-36 |
| Qué sugiere | Sugerencias editoriales con marca `sugerido` | R-29 |
| Qué transforma | La IA no reformula los textos sanitarios; la normalización (`sentenceCase`, `normUnits`) es **determinista**, no de IA (F5-10) | N-10 |
| Qué campos **no** puede escribir | `receta`, `otc`, indicaciones, posología, contraindicaciones, población; y no puede poner confirmaciones | `IMG_FIELDS`; `gobierno-regulatorio.test.js:101` (parcialmente de comportamiento, F5-14) |
| Qué validaciones existen | `sugerido` e `imagen` bloquean la fila; `extraido` **no** | C12 |
| Qué contenido de IA puede llegar a exportación | Lo marcado `extraido` o `confirmado`; lo `imagen`/`sugerido` solo con «incluir IA» | C12 |
| Riesgos que persisten | F5-05; la confirmación de una persona no es revisión regulatoria | — |

**Principio de gobierno propuesto (no aprobado):** *la IA puede asistir en la preparación del contenido, pero no sustituye la fuente documental, la revisión regulatoria ni la aprobación institucional.* **SmartCatalog hoy no cumple plenamente este principio**: la ruta `extraido` publica datos de IA sin confirmación (F5-05) y el comentario de cabecera de `regulatory.js` afirma una protección más amplia que la real (F5-15, D5-14).

**6.20.8-B. Distinción de textos.** Texto original (capturado) → texto extraído (IA o `extractRaw`) → texto reformulado (la IA no lo hace hoy; sí la normalización determinista) → texto confirmado por persona (bandera) → texto revisado regulatoriamente (no existe) → texto aprobado para publicación (no existe). **Cada paso se documenta como distinto.**

#### 6.20.8-C Complemento propuesto: clasificación OTC y tratamiento del contenido sanitario

> **Estado: criterio operativo propuesto para formalización por FESA. No está aprobado ni implementado.** Este criterio fue aportado como complemento a esta fase; aquí se registra tal cual, se contrasta con el software y se deja como decisión pendiente.

**Texto propuesto.** Para los medicamentos con clasificación OTC (venta sin receta) **debidamente confirmada mediante una fuente institucional o documental válida**, SmartCatalog debería reconocer esa condición como atributo relevante para aplicar las reglas de contenido. La clasificación OTC evitaría restricciones editoriales automáticas basadas **exclusivamente** en la presencia de términos como «prevención», «alivio», «indicado para» o equivalentes, **siempre que** el contenido: (1) corresponda a información declarada en el etiquetado, empaque o fuente autorizada aplicable; (2) mantenga fidelidad al significado original; (3) no amplíe las indicaciones ni atribuya beneficios adicionales; (4) no incorpore recomendaciones terapéuticas propias de FESA; (5) no transforme la información declarada en promesas de curación o eficacia distintas de las autorizadas; (6) sea aplicable a la categoría y presentación específica del producto. La condición OTC **no** es autorización general para afirmaciones promocionales ni sustituye la revisión regulatoria ni los requisitos de publicidad y de publicación por canal. La clasificación debe provenir de una fuente verificable y tener confirmación institucional; la herramienta **no** debe inferir que un producto es OTC por categoría comercial, ingredientes, presentación o palabras de la descripción. **Principio operativo:** con un OTC confirmado, evaluar el contenido sanitario con reglas adecuadas a esa clasificación, sin bloqueos automáticos por palabras aisladas, manteniendo la fidelidad al etiquetado y los límites de elaboración.

**Contraste con el comportamiento actual (verificado).**

| Aspecto del criterio | Comportamiento actual | Relación |
|---|---|---|
| OTC como atributo relevante | `otc = si` ya determina el perfil (`perfilOf`), publica indicaciones/posología/contraindicaciones/población (REG-F-001) y habilita las FAQ de indicación y posología | **Coincide en parte** |
| Fuente verificable y confirmación institucional | `otc` es una bandera anónima: sin fuente, actor, fecha ni versión; puede ponerse a mano y en bloque (F5-04) | **No cumple**; sin correspondencia técnica |
| No inferir OTC por categoría, ingredientes o palabras | `guessTipo` sugiere tipo `otc` por el nombre de categoría (F5-09); `extractRaw` fija `receta = no` ante «venta libre/otc» (F5-03) | **Contradice** el criterio en dos rutas |
| Evitar bloqueos automáticos por palabras aisladas | Los términos de claims **no bloquean** la fila por defecto: generan avisos, y solo la opción `excLenguaje` (apagada) excluye filas; no existe regla que cambie por OTC | El «bloqueo automático» no existe hoy; **existe un aviso que no distingue OTC** |
| Evaluar el contenido con reglas propias del OTC | **No existe** ninguna regla de claims que dependa de `otc` | Sin correspondencia técnica |
| Fidelidad al etiquetado, no ampliar indicaciones, no recomendaciones propias, aplicabilidad por producto | Son juicios semánticos: el software **no puede verificarlos**; solo detecta términos | Requieren revisión humana (Responsable Sanitario / Asuntos Regulatorios) |
| OTC no autoriza lo promocional ni sustituye revisión por canal | No hay autorización por canal (6.20.7) | Brecha documentada |

**Ejecución sintética (N-15, solo discusión; no valida productos reales).** OTC confirmado (`otc = si`, `receta = no`) con «Indicado para el alivio temporal del dolor de cabeza leve.» → sin hallazgos, Contenido 100 «listo». Con «…Ayuda a prevenir la migraña ocasional.» → **CLM-001 error**, Contenido «crítico» (94), la fila **se exporta** igual; `lint` no avisa (campo de texto libre). La confirmación OTC **no** cambia la evaluación. Con `otc` vacío, el mismo texto queda **retenido** (no se publica) y Contenido da 100 «listo»: una ficha con texto retenido luce más sana que una con texto publicado.

**Observaciones para la formalización.**
1. «Alivio», «indicado para» no activan hoy ningún control en medicamentos; solo la familia «previene/prevención» activa REG-P-003 y CLM-001. El criterio, tal como está redactado, afectaría sobre todo esa familia.
2. Modificar el tratamiento por OTC significaría cambiar el comportamiento de controles de la matriz (REG-P-003, CLM-001); sería **un cambio sujeto a aprobación formal**, con fundamento (p. ej. LGS art. 226 sobre condición de venta, RLGSMP arts. 43-44 sobre publicidad de medicamentos dirigida al público, ambos leídos en §6.10) e **[IJ] de Legal**. Este expediente no resuelve esa interpretación.
3. Depende de F3-01 y F5-02: sin un OTC verificable y sin excluir la combinación `receta = si` + `otc = si`, relajar reglas por OTC ampliaría el riesgo.
4. La relajación, si se aprueba, debería ser **por regla explícita y aprobada** (qué términos, en qué campos, con qué fuente), no una heurística; «ninguna regla sin respaldo».

**Decisión asociada:** DF5-08 (6.20.9). **Estado:** pendiente de formalización por FESA; **pendiente de validación jurídica** respecto de su fundamento.


#### 6.20.9 Decisiones institucionales: consolidación y nuevas decisiones de la Fase 5

**Qué se conserva.** Las 12 aprobaciones formales y las cinco adicionales A1–A5 (§7.1, §7.2), las preguntas por competencia (§7.4, §7.5, §7.6) y la correspondencia del Anexo B **se mantienen sin cambio y sin resolver**: ninguna fue tomada. Las decisiones nuevas de la Fase 5 se identifican como **DF5-xx** y no sustituyen a las anteriores; donde se relacionan, se indica.

**Regla de reparto.** Tecnología **no** resuelve cuestiones jurídicas ni sanitarias: su papel es la correspondencia técnica posterior. No se asignan nombres de personas: las facultades, nombres y suplencias siguen **por definir en FESA** (F3-18). En todas las decisiones: *Resultado formal*: **ninguno**; *Fecha de resolución*: **—**; *Responsable de aprobación*: **por definir por FESA**; *Referencia documental de la decisión*: **—** (sin decisión).

| ID | Pregunta concreta | Contexto y riesgo de no resolver | Opciones posibles | Recomendación técnica o documental (no vinculante) | Resuelve | Consulta | Evidencia a revisar | Hallazgo / relación | Estado |
|---|---|---|---|---|---|---|---|---|---|
| **Legal** | | | | | | | | | |
| DF5-01 | ¿La ficha (PDP, meta, short description), el CSV y el feed de Merchant Center constituyen «publicidad» (LGS art. 301) y qué trámite corresponde por canal? | Define qué controles son exigibles por canal. Sin resolver, cada canal se trata con criterios distintos y no justificados | (a) todo es publicidad; (b) la ficha fiel al etiquetado es información; (c) depende del canal y del contenido | Resolver junto con F3-17; mientras tanto, no declarar que un canal está autorizado | Legal | Asuntos Regulatorios; Ecommerce | N-4, N-5 (§6.10); 6.20.7 | F3-17, F5-07 | **Pendiente de decisión institucional; pendiente de validación jurídica** |
| DF5-02 | ¿Pueden generarse relaciones comerciales (`upsell_skus`/`crosssell`) entre medicamentos con receta? | LGS art. 310 y RLGSMP arts. 43-44 limitan la publicidad de medicamentos de receta dirigida al público general; si una relación es publicidad es [IJ] | (a) excluir; (b) permitir solo información; (c) permitir todas | Documentar la ruta; no excluir sin decisión | Legal | AR; Ecommerce | N-9 (escenario) | F5-06, F3-16 | **Pendiente de decisión institucional; pendiente de validación jurídica** |
| DF5-03 | Los avisos de lenguaje en texto libre y en plantillas de meta, ¿deben solo avisar, retener o bloquear? | `lint` no ve texto libre; CLM-001 informa pero no detiene la fila; plantilla con claim fijo se exporta | Avisar / retener / bloquear, por categoría | Aclarar el alcance real antes de decidir | Legal y AR | RS; Ecommerce | N-7, N-8 | F5-11, F5-12, F3-07, F3-08 | **Pendiente de decisión institucional** |
| **Asuntos Regulatorios** | | | | | | | | | |
| DF5-04 | ¿Qué valores de `receta` se admiten, qué se hace con un valor desconocido y qué fuente valida la clasificación? | El bloqueo solo cubre «vacío»; entradas por conector y respaldo no se normalizan | Bloquear / revisión humana / descartar | Documentar; no inferir la condición legal | AR | RS; Legal | N-4; 6.20.3-B | F5-02, F3-04 | **Pendiente de decisión institucional** |
| DF5-05 | ¿Se admite fijar `receta` u `otc` por texto libre, nombre de categoría, ingredientes o presentación? | `extractRaw` y `guessTipo` lo hacen hoy; el criterio propuesto en 6.20.8-C dice que **no** debe inferirse | No / solo como propuesta con confirmación | Tratar toda inferencia como propuesta, nunca como dato | AR | RS; Legal | N-5; `categorias.js` | F5-03, F5-09 | **Pendiente de decisión institucional** |
| DF5-06 | ¿Cómo se trata la combinación `receta = si` + `otc = si`? | Hoy publica la frase de receta y los textos de uso y dosis (F3-01) | Bloquear / revisión humana / permitir con aviso | Considerar la combinación como contradicción que requiere revisión | AR | RS; Legal | C3 | F3-01 | **Pendiente de decisión institucional** |
| DF5-07 | Los datos extraídos por IA (`extraido`), ¿equivalen a `sugerido` (no salen sin confirmar)? ¿Qué campos nunca debe extraer la IA? | Hoy salen sin confirmar | Equiparar / mantener | Aplicar el principio «la IA asiste, no sustituye» | AR y RS | Legal | C12 | F5-05, D5-02 | **Pendiente de decisión institucional** |
| DF5-08 | **Formalización del criterio OTC propuesto (6.20.8-C):** ¿se adopta, con qué fuente de clasificación, qué lista de términos y qué campos? | Hoy `otc` es una bandera anónima y no cambia la evaluación de claims; el criterio exige fuente verificable y confirmación institucional | Adoptar / adoptar con lista cerrada / rechazar | Formalizar solo con fuente verificable y regla explícita por término y campo; «ninguna regla sin respaldo» | AR, RS y Legal | Ecommerce | N-15; 6.20.8-C | F5-04, F5-03, F3-01 | **Criterio propuesto; pendiente de formalización por FESA y de validación jurídica** |
| **Responsable Sanitario** | | | | | | | | | |
| DF5-09 | ¿Qué significa «retener»? ¿Los campos retenidos pueden salir por meta, short description o plantillas? | F5-01: la retención no impide la salida por meta | Retención en todas las rutas / solo en las actuales | Definir «retención» por escrito (6.20.3-A) | RS y AR | Legal | N-1 a N-3 | F5-01, D5-01 | **Pendiente de decisión institucional** |
| DF5-10 | ¿Los campos sanitarios deben publicarse como copia literal o admiten normalización de mayúsculas y unidades? | La normalización cambia el texto | Literal / normalizada | Registrar la transformación | RS | Legal | N-10 | F5-10 | **Pendiente de decisión institucional** |
| DF5-11 | `leyenda`, `registro` y `publico`, ¿requieren fuente o retención? | Se publican sin gate | Gate / sin gate | Incluir en la matriz de campos | RS y AR | — | C8 | F5-13 | **Pendiente de decisión institucional** |
| **Ecommerce / Operación** | | | | | | | | | |
| DF5-12 | ¿Quién confirma `otc` y `empaque`, con qué evidencia, caduca la confirmación al cambiar el texto y puede hacerse en lote? | Banderas anónimas; diálogo de cambios masivos con una casilla | — | Registrar actor, fecha, versión del texto | Ecommerce (flujo); RS/AR (quién y evidencia) | Legal | 6.20.3, F5-04 | F5-04, F3-18 | **Pendiente de decisión institucional** |
| DF5-13 | ¿Se adopta la separación entre aprobación de contenido y autorización por canal, y qué significa «aprobado» en la interfaz? | Estado «Aprobado» anónimo, no regulatorio; sin autorización por canal | — | Adoptar el vocabulario de §6.13 | Ecommerce y Dirección | Legal; RS | 6.20.7 | F5-08, F5-07, F3-05 | **Pendiente de decisión institucional** |
| DF5-14 | ¿Quién puede editar plantillas de meta y qué revisión requieren? | Texto fijo en plantilla no se escanea | — | Tratar plantillas como contenido | Ecommerce | AR | N-8 | F5-11 | **Pendiente de decisión institucional** |
| **Tecnología** | | | | | | | | | |
| DF5-15 | Una vez resueltas las decisiones anteriores, ¿en qué orden y con qué pruebas de regresión se corrige el software? | Evitar cambios sin criterio aprobado | — | Seguir 6.20.14 (condiciones previas); **Tecnología no decide asuntos jurídicos ni sanitarios** | Tecnología (correspondencia) | Todas las áreas | 6.20.14 | F5-14 | **Condicionada a DF5-01 a DF5-14** |

Las decisiones del Borrador 4 que siguen vigentes (por área) están en §7.4, §7.5 y §7.6: **no se eliminó ninguna**.

#### 6.20.10 F3-01 a F3-21: estado actualizado con la evidencia de la Fase 5

«Estado anterior» es el del §6.14 (Borrador 4). «Estado actualizado» **no** conserva estados por inercia. *Una corrección documental no cierra una vulnerabilidad técnica; una prueba sintética no sustituye la validación con datos reales.*

| ID | Descripción | Estado anterior (Borrador 4) | Evidencia de la Fase 5 | Estado actualizado | Razón del cambio o de la permanencia | Responsable de resolver | Evidencia de cierre necesaria |
|---|---|---|---|---|---|---|---|
| F3-01 | Contradicción OTC/receta no detectada | **Confirmado** (requiere decisión de FESA; requiere validación jurídica) | C3 (receta=si + otc=si publica ambas cosas), N-4, N-5, N-9: la contradicción se agrava por F5-02/03/06 | Confirmado técnicamente; **pendiente de decisión FESA** | Sin cambio de fondo; más rutas | AR, RS | Decisión DF5-06 y DF5-04; prueba que reproduzca C3 |
| F3-02 | Contraindicaciones sin regla de fuente | **Confirmado** (requiere decisión de FESA) | C5, N-7: contraindicaciones se publican sin fuente y sin lint | Confirmado técnicamente; **pendiente de decisión FESA** | Se confirma | RS | Decisión sobre fuente y copia literal; prueba N-7 |
| F3-03 | Rutas de entrada subestimadas | **Corregido documentalmente** | `extractRaw`, conector y respaldo no normalizan; el CSV masivo sí | **Corregido documentalmente**; técnicamente, ampliado por F5-02 y F5-03 | El documento ya no subestima las rutas, pero las rutas tienen defectos propios | AR; Ecommerce | Resolver F5-02 y F5-03 |
| F3-04 | Lectura inversa de REG-B-001 | **Corregido documentalmente** | `buildMg`: `!v.receta` | **Corregido documentalmente**; verificado en código | Corrección verificada | — | — |
| F3-05 | Textos y estados «aprobados» sin evidencia institucional | **Confirmado** (requiere decisión de FESA) | Rótulos «Prompt aprobado», estado «Aprobado» anónimo | Confirmado documentalmente; **pendiente de decisión FESA** | Persisten (F5-08) | Dirección; AR | Decisión DF5-13 |
| F3-06 | Advertencias no impiden exportar por defecto | **Confirmado** (requiere decisión de FESA) | Merchant Center sin filtro (C4, N-11); `extraido` exporta | Confirmado técnicamente; **pendiente de decisión FESA** | Se agrava por canal (F5-07) | Legal; Ecommerce | Decisión DF5-01/DF5-13 |
| F3-07 | Claims en texto copiado del empaque | **Corregido documentalmente** | CLM-001 señala; la fila se exporta aun con `excLenguaje` | **Corregido documentalmente**; técnicamente confirmado (N-7) | El Borrador 4 lo describía bien; el efecto en exportación sigue abierto (F5-12) | Legal; AR | Decisión DF5-03 |
| F3-08 | Claims en meta/ALT y plantillas | **Requiere prueba técnica** (requiere decisión de FESA) | N-1 a N-3 y N-8: texto retenido y texto fijo salen por meta | **Confirmado técnicamente** (antes «requiere prueba»); pendiente de decisión FESA | La prueba se ejecutó; se confirma una ruta de salida | RS; AR | Decisión DF5-09 y DF5-14; prueba por ruta |
| F3-09 | Mensajes que citan normas sin verificar | **Confirmado** (requiere validación jurídica) | Los mensajes de `lint.check` no se verificaron | Confirmado documentalmente; **pendiente de validación externa** | Sin cambio | Legal; AR | Consulta de NOM-051/131 |
| F3-10 | `nivelPorFps` sin cita | **Confirmado parcialmente** (respaldo localizado; requiere validación jurídica por vigencia del apéndice) | Tabla coincide con NOM-141 original; apéndice posterior a 2014 sin texto consolidado | Confirmado parcialmente; **pendiente de validación externa** | Sin cambio | AR | Texto consolidado del apéndice |
| F3-11 | RED.vacio de estilo con falsos positivos | **Confirmado** (Bajo) | Lista RED.vacio leída | Confirmado documentalmente | Sin cambio | AR | — |
| F3-12 | Fichas individuales extensas sin profundidad | **Corregido documentalmente** | Las 47 fichas existen | **Corregido documentalmente**; pendiente de revisión de especialistas | Sin cambio | AR; RS; Legal | Revisión de cada ficha |
| F3-13 | Falsos positivos en REG-D-004 | **Confirmado** | Mismo patrón que F5-17 | Confirmado técnicamente | Sin cambio | AR | Decisión sobre registro sanitario |
| F3-14 | `rules.js` presentado «para Asuntos Regulatorios» | **Confirmado** | Nota de alcance en el HTML; los rótulos «aprobado» persisten | Confirmado documentalmente (parcialmente mitigado) | Persisten rótulos (F5-08) | AR; Ecommerce | Decisión DF5-13 |
| F3-15 | `clasif.js` y «área» | **Confirmado** (Bajo) | `clasif.js` exige fuente, nombre y fecha | Confirmado documentalmente (bajo) | Sin cambio | AR | — |
| F3-16 | `complementEligible` y relaciones comerciales | **Confirmado** (requiere decisión de FESA) | `complementEligible` solo filtra cross-sell; `upsell_skus` incluye medicamentos con receta (N-9) | Confirmado técnicamente; **pendiente de decisión FESA** | **Se corrige la nota del Borrador 4** («protege incidentalmente») para que valga solo para cross-sell | Legal; AR | Decisión DF5-02 |
| F3-17 | ¿La ficha es publicidad? (LGS 301) | **Requiere validación jurídica** | Sin evidencia nueva | **Pendiente de validación jurídica** | Sin cambio | Legal | Dictamen |
| F3-18 | Responsables y facultades no definidos | **Requiere decisión de FESA** | Eventos de auditoría sin actor; confirmaciones anónimas (F5-04) | Confirmado técnicamente; **pendiente de decisión FESA** | Se confirma y precisa | Dirección; RS | Decisión DF5-12 |
| F3-19 | Vigencia de NOM-141/NOM-072 | **Corregido documentalmente** (queda reserva sobre apéndice consolidado) | La Fase 5 **no** verificó la vigencia normativa | **Corregido documentalmente**; **pendiente de validación externa** | No se declara cerrada la vigencia: solo la ficha de PLATIICA leída en la Fase 4 | AR | Texto consolidado y vigencia |
| F3-20 | Criterios COFEPRIS revocados | **Corregido documentalmente** | La Fase 5 no leyó guías vigentes | **Corregido documentalmente**; pendiente de validación externa | Sin cambio | AR; Legal | Guías vigentes de COFEPRIS |
| F3-21 | Advertencias retenidas dejan la ficha sin ellas | **Confirmado** (requiere decisión de FESA) | C6b y C7: retenciones sin confirmación dejan la ficha sin esas advertencias | Confirmado técnicamente; **pendiente de decisión FESA** | Se confirma | RS | Decisión sobre T4 |

#### 6.20.11 Casos de validación institucional

**Tipos de caso:** **T** = demuestra comportamiento técnico (observado) · **C** = demuestra cumplimiento de un criterio aprobado (**ninguno hasta hoy: no hay criterios aprobados**) · **D** = sirve para discutir una decisión institucional. Todos los datos son **sintéticos**; ninguno valida productos reales. «Resultado esperado» es **una propuesta pendiente de aprobación**, no un requisito.

Se integran los 12 casos originales (C1–C12) y los 13 de la Fase 5 (N-1 a N-13) = **25 ejecutados**; N-14 (pendiente de prueba) y N-15 (ejecutado en la Fase 6, para discusión del criterio OTC) se añaden aparte.

| ID | Familia / categoría | Datos de entrada (sintéticos) | Fuente documental | Receta | Campos sanitarios | Comportamiento observado | Esperado (pendiente de aprobación) | Canal | Riesgo | Área | Evidencia necesaria | Tipo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | Medicamento | OTC completo | Ninguna | no (otc=si) | indicaciones, posología, población, contraindicaciones | Se publican; Contenido 100 | Igual si la clasificación tiene fuente válida | PDP, CSV, MC | Bajo | RS | Fuente de clasificación | T |
| C2 | Medicamento | receta=si, otc vacío | Ninguna | si | indicaciones, posología | Retenidas; el resto se publica | Retención | PDP, CSV | Medio | AR | Decisión sobre retención | T |
| C3 | Medicamento | receta=si y otc=si | Ninguna | si + otc | indicaciones, posología | Publica frase de receta **y** los textos; sin aviso | Revisión humana | PDP, CSV, MC | **Alto** | AR | DF5-06 | T/D |
| C4 | Medicamento | Sin receta declarada | Ninguna | vacía | — | Magento 0 filas; **Merchant Center 1 fila** | Bloqueo en todos los canales (propuesta) | CSV, MC | **Alto** | Legal/AR | DF5-01 | T/D |
| C5 | Medicamento | Contraindicaciones, otc vacío, receta=no | Ninguna | no | contraindicaciones | Se publica (fuente `sin_texto`) | Exigir fuente | PDP | Medio | RS | DF5-10 | T/D |
| C6 | Suplemento | Claims «cura», «previene»; empaque=si | Ninguna | — | advertencias, publico | Aviso; 1 fila (0 con `excLenguaje`) | Aviso o retención | CSV | Medio | Legal/AR | DF5-03 | T |
| C7 | Cosmético | «Trata la dermatitis y cura el acné» | Ninguna | — | beneficio, piel | Aviso; retenido sin empaque; fila sale | Aviso o retención | CSV | Medio | AR | DF5-09 | T |
| C8 | Dispositivo | Sin registro sanitario | Ninguna | — | registro | Fila sale; aviso `check` | Exigir fuente | CSV | Medio | AR | DF5-11 | T |
| C9 | Higiene | «Controla la dermatitis y la psoriasis» | Ninguna | — | beneficio | Sin aviso (diferencia cos/hig ya documentada, D-3) | Decisión sobre hig | CSV | Medio | AR | D-3 | T/D |
| C10 | Cosmético | Claims «cura», «el mejor»; empaque=si | Ninguna | — | beneficio | CLM-001 error; Contenido «crítico»; fila sale | Aviso o retención | CSV | Medio | Legal | DF5-03 | T |
| C11 | Cosmético | Incompleto | Ninguna | — | — | Bloqueado; 0 filas | Bloqueo | CSV | Bajo | — | — | T |
| C12 | Todas | Banderas de IA | Ninguna | — | principio, laboratorio | `sugerido`/`imagen` → 0 filas; **`extraido` → 1 fila** | `extraido` como `sugerido` | CSV | **Alto** | AR/RS | DF5-07 | T/D |
| N-1 | Cosmético | Meta confirmada; beneficio y piel retenidos | Ninguna | — | beneficio, piel | Texto retenido en `short_description` y `meta_description` | Ninguna ruta publica texto retenido | CSV | **Crítico** | RS | DF5-09 | T/D |
| N-2 | Higiene | Igual | Ninguna | — | beneficio, publico | Igual | Igual | CSV | **Crítico** | RS | DF5-09 | T/D |
| N-3 | Bebida | Igual | Ninguna | — | beneficio, publico | Igual | Igual | CSV | **Crítico** | RS | DF5-09 | T/D |
| N-4 | Medicamento | `receta` = «Sí», «SI», «true», «Requiere», «No», «sí» | Ninguna | inválida | receta | No bloquea; sin frase de receta; 1 fila | Bloqueo o revisión humana | CSV | **Crítico** | AR | DF5-04 | T/D |
| N-5 | Medicamento | Texto crudo con negaciones | Ninguna | extraída | receta | «NO requiere receta» → `si`; contradictorio → `no` | Propuesta con confirmación | CSV | **Alto** | AR | DF5-05 | T/D |
| N-6 | Todas | Matriz de banderas IA | Ninguna | — | — | Igual que C12 | Igual | CSV | **Alto** | AR/RS | DF5-07 | T |
| N-7 | Medicamento OTC | Claims en indicaciones y contraindicaciones | Ninguna | no | indicaciones, contraindicaciones | `lint` vacío; CLM-001 error; fila sale con `excLenguaje` | Aviso o retención | CSV, PDP | Medio | Legal/AR | DF5-03 | T/D |
| N-8 | Cosmético | Plantilla de meta con claim fijo | Ninguna | — | meta | Se exporta sin aviso | Escaneo del texto fijo | CSV | Medio | AR | DF5-14 | T/D |
| N-9 | Medicamento | Dos Rx de la misma sustancia | Ninguna | si | relaciones | `upsell_skus` cruzados | Decisión sobre relaciones | CSV | **Alto** | Legal | DF5-02 | T/D |
| N-10 | Medicamento | Texto en mayúsculas y unidades | Ninguna | — | posología, advertencias | Se normaliza (no es copia literal) | Decisión literal/normalizada | PDP, CSV | Medio | RS | DF5-10 | T/D |
| N-11 | Medicamento | Feed con medicamento sin receta y con claims | Ninguna | vacía | — | Se exporta sin filtro | Mismos controles que Magento (propuesta) | MC | **Alto** | Legal | DF5-01 | T/D |
| N-12 | Medicamento | Calidad/MR con `receta`=«Sí» | Ninguna | inválida | receta | Calidad crítico; MR con avisos; fila sale | Detener | CSV | **Crítico** | AR | DF5-04 | T |
| N-13 | Dispositivo | Umbrales `nivelPorFps`; REG-D-004 | Ninguna | — | FPS, uso | Coincide con la tabla; D-004 con falsos positivos | Decisión AR | PDP | Bajo | AR | F3-13 | T |
| N-14 | Medicamento | Actualización masiva que rellena un protegido | Ninguna | — | protegidos | **No ejecutado** (requiere flujo de interfaz) | — | — | Por determinar | Tecnología (prueba) | Prueba aprobada | Pendiente |
| N-15 | Medicamento OTC | Texto fiel con «alivio… ayuda a prevenir» | Ninguna | no (otc=si) | indicaciones | «Alivio…» sin hallazgos; «prevenir» → CLM-001 error, Contenido «crítico»; fila sale; `otc` no cambia la evaluación | Según DF5-08 | CSV | Medio | AR/Legal | DF5-08 | D |

**Casos derivados propuestos (no ejecutados; para la validación institucional).** Cada uno requeriría datos sintéticos y debería ejecutarse **solo después** de una decisión: **DV-01** (F5-01) campos retenidos ausentes de las cinco rutas de exportación; **DV-02** (F5-02) las seis variantes de `receta` se detienen según lo decidido; **DV-03** (F5-03) frases con negación no fijan `receta`; **DV-04** (F5-05) `extraido` según la decisión; **DV-05** (F5-06) relaciones entre medicamentos con receta según la decisión; **DV-06** (F5-07) mismo producto en CSV, Merchant Center y JSON-LD con resultados coherentes con el criterio por canal; **DV-07** (OTC) texto OTC con y sin fuente de clasificación confirmada.

#### 6.20.12 Matriz de riesgo consolidada

**Criterios de clasificación (de esta auditoría; no son criterios de FESA).** **Crítico:** contenido sanitario o un dato de clasificación puede llegar a exportación eludiendo un control que el expediente presenta como activo, con reproducción comprobada. **Alto:** ruta que contradice un principio documental, o falta de trazabilidad con efecto sobre publicación o relaciones. **Medio:** transformación o falta de cobertura sobre texto, sin elusión directa de un control descrito. **Bajo:** documental o falso positivo. No se rebajó ninguna severidad para reducir el número de riesgos. **Tipos de riesgo:** técnico · operativo · integridad de datos · publicación · regulatorio **potencial** · jurídico **confirmado** (ninguno: no hay análisis jurídico que lo confirme).

| Riesgo | Severidad | Tipo | Campo | Familia | Canal | Comportamiento | Control(es) | Hallazgo | Decisión pendiente | Evidencia de cierre |
|---|---|---|---|---|---|---|---|---|---|---|
| Texto retenido sale por meta/short description | Crítico | Publicación; integridad | beneficio, piel, publico, advertencias | cos, hig, beb (y plantillas editables) | CSV | Elusión de retención | REG-F-cos/hig/beb | F5-01 | DF5-09 | DV-01 |
| `receta` inválida exportada | Crítico | Integridad; publicación | receta | med | CSV | Elusión de bloqueo | REG-B-001 | F5-02 | DF5-04 | DV-02 |
| `receta` fijada por texto con negación | Alto | Integridad | receta | med | CSV | Inferencia tratada como dato | REG-B-001 | F5-03 | DF5-05 | DV-03 |
| Confirmaciones anónimas y en bloque | Alto | Operativo; integridad | otc, empaque | med; seis categorías | Todos | Sin trazabilidad | REG-F | F5-04, F3-18 | DF5-12 | Registro de evidencia |
| Datos de IA exportados sin confirmación | Alto | Integridad; publicación | principio, laboratorio… | Todas | CSV | `extraido` exporta | REG-I-001 | F5-05 | DF5-07 | DV-04 |
| Upsell entre medicamentos con receta | Alto | Publicación; regulatorio potencial | upsell_skus | med | CSV | Relación comercial | — (sin control) | F5-06 | DF5-02 | DV-05 |
| Merchant Center / JSON-LD con menos controles | Alto | Publicación | receta; lenguaje | med; todas | MC, JSON-LD | Control desigual por canal | REG-B-001 | F5-07 | DF5-01 | DV-06 |
| Estado «Aprobado» sin respaldo | Alto | Operativo | estado | Todas | Interfaz | Apariencia de aprobación | — | F5-08 | DF5-13 | Terminología |
| Combinación receta+OTC sin detectar | Alto | Integridad | receta, otc | med | PDP, CSV | Sin control | COH-C02 | F3-01 | DF5-06 | C3 |
| Claims en texto libre y plantillas | Medio | Publicación | indicaciones…, meta | med; todas | CSV, PDP | `lint` no cubre | REG-P | F5-11, F5-12 | DF5-03 | N-7, N-8 |
| Normalización de textos sanitarios | Medio | Integridad | sentence | Todas | Todos | No literal | — | F5-10 | DF5-10 | N-10 |
| Inferencia de OTC por categoría | Medio | Integridad | tipo de categoría | med | Categorías | Sugerencia por nombre | — | F5-09 | DF5-05 | Prueba |
| Campos sin gate | Medio | Publicación | leyenda, registro, publico | Varias | Todos | Sin retención | — | F5-13 | DF5-11 | Decisión |
| Alcance de pruebas | Medio | Técnico | — | — | — | Cobertura limitada | — | F5-14 | DF5-15 | Pruebas aprobadas |
| Cabecera y duplicados | Bajo | Técnico | — | — | — | Documental | REG-M-003/X-003, REG-D-004 | F5-15 a F5-17 | — | — |

Los riesgos de F3-17 (ficha como publicidad) y F3-18 (responsables) del Borrador 4 **se conservan** como críticos para la mesa. Ningún riesgo se declara «infracción legal confirmada».

#### 6.20.13 Marco normativo: estado de las referencias tras la Fase 5

La Fase 5 **no leyó ni verificó** ninguna fuente normativa nueva: todas las verificaciones citadas provienen de las Fases 2 a 4 (consultadas el 2026-12-16). No se eliminó ninguna referencia. Para cada una se distinguen los ocho atributos solicitados.

| Referencia | Naturaleza | Texto oficial localizado | Texto leído | Vigencia comprobada | Aplicabilidad al producto / contenido / canal | Interpretación jurídica pendiente | Validación institucional pendiente |
|---|---|---|---|---|---|---|---|
| NOM-072-SSA1-2012 | Norma | Sí | Sí (numerales 5.12, 6.1, 6.2.1.4) | Ficha de PLATIICA «Vigente»; revisión 2022 «Modificación» | Etiquetado de medicamentos: [CO] para el texto copiado; ficha en línea [IJ] | Sí | Sí |
| PROY-NOM-072-SSA1-2025 | **Proyecto** (no es norma) | Sí | Parcial | No aplica | No obligatorio | — | Monitorear |
| NOM-141-SSA1/SCFI-2012 | Norma | Sí (original; modificación 2014) | Original | PLATIICA «Vigente»; **apéndice consolidado no obtenido** | Cosméticos: [CO]; traslado a ficha [IJ] | Sí | Sí |
| Ley General de Salud | Ley | Sí (Cámara de Diputados, reforma 15-01-2026) | Artículos 194 Bis a 376 listados en N-4 | Texto vigente de la fuente; **no contrastado con el DOF** | Alcance de «publicidad» (art. 301) a la ficha: [IJ] | **Sí (F3-17)** | Sí |
| RLGSMP | Reglamento | Sí (reforma 08-09-2022) | Artículos citados en N-5 | No contrastado con el DOF | Depende de que la ficha sea publicidad: [IJ] | Sí | Sí |
| LFPC | Ley | Sí (reforma 12-12-2025) | Arts. 32, 34, 76 Bis | Texto de la fuente | Aplica a la información comercial de la ficha | Parcial | — |
| Reglamento de Control Sanitario de Productos y Servicios | Reglamento | Sí | **No íntegro** | **No resuelta** (12-02-2016 frente a 08-09-2022) | Pendiente | Sí | Sí |
| Reglamento de Insumos para la Salud | Reglamento | Sí (24-04-2026) | Arts. 24, 33-35, 69-70, 82-83, 97, 206-207 | Texto de la fuente | Aplicación a la ficha: [IJ] | Sí | Sí |
| Acuerdo de dispositivos de bajo riesgo (DOF 07-07-2025) | Acuerdo | Sí | Sí | — | **Sin verificar qué productos de FESA incluye** | — | AR con el catálogo |
| COFEPRIS «Autorización Publicitaria» | Criterio administrativo | Sí | Sí | Criterios de 2014 y 2017 **revocados** (oficio S00/219/2019); guías vigentes **no leídas** | Pendiente | Sí | Sí |
| FEUM / NOM-001-SSA1-2020 | Norma/obra | Parcial (título y existencia) | No | Entrada en vigor no confirmada | Sin impacto identificado | — | AR |
| NOM-051-SCFI/SSA1 y NOM-131-SSA1 | Normas | **No consultadas** | No | No | Citadas en mensajes `lint.check` (F3-09) | — | Pendiente |

**Quedan pendientes (no se declaran cerradas):** vigencia consolidada del Apéndice A de NOM-141; discrepancia de fechas del Reglamento de Control Sanitario; guías vigentes de COFEPRIS; NOM-051/NOM-131; contraste de LGS y RLGSMP con el DOF; interpretación jurídica del alcance de «publicidad» (F3-17). **Este expediente no presenta como obligación jurídica ninguna recomendación técnica.** No se añadió ningún fundamento nuevo.

#### 6.20.14 Correspondencia de tres niveles, plan de resolución y criterios de aceptación

Frase rectora: **«Ninguna regla sin respaldo; ninguna aprobación sin evidencia; ninguna implementación sin correspondencia documental».**

**Estado de los tres niveles (hoy).** *Nivel 1* (documento institucional con criterios, responsables y autorizaciones): **no existe**; este expediente prepara su construcción. *Nivel 2* (matriz maestra versionada): existe `regulatory.js` v2 con 47 controles, todos «Sin aprobar»; sin campos de excepción, vigencia ni canales autorizados. *Nivel 3* (SmartCatalog): aplica además 44 reglas adicionales sin respaldo institucional. **Regla bidireccional hoy:** toda regla activa **debería** tener un criterio que la respalde (no lo tiene); todo criterio aprobado aplicable **debe** tener correspondencia (no hay criterios aprobados); ningún control se considera aprobado solo por estar implementado.

**Plan de resolución (propuesto, no vinculante).**
1. Revisión de la mesa por área sobre las DF5-01 a DF5-15 y las decisiones del §7.
2. Resolución de las cuestiones jurídicas (F3-17, DF5-01, DF5-02) antes de cualquier decisión de canal.
3. Para cada decisión aprobada: criterio escrito con responsable y evidencia; después, correspondencia en la matriz (nivel 2).
4. Solo entonces, cambios en SmartCatalog (nivel 3), uno por hallazgo, con pruebas de regresión que reproduzcan primero el comportamiento actual (C3, C4, N-1 a N-5, N-9, N-11).
5. Verificar que el CSV de 104 columnas y las integraciones no cambien salvo lo acordado.

**Criterios de aceptación institucional (propuestos).** Cada decisión con área responsable, fecha y evidencia; cada control activo con criterio aprobado; cada hallazgo crítico o alto con decisión; pruebas de regresión por canal; revisión de Legal de los textos visibles; sin rótulos «aprobado» sin firma.

**Condiciones previas a cambios técnicos.** Decisión escrita de FESA por hallazgo; ninguna corrección se programa solo porque este documento exista.

**Limitaciones de la Fase 6.** No se re-ejecutó la suite completa de 760 pruebas (se tomó el resultado reportado); el diálogo de cambios masivos, `inferFromLote`, la exportación de revisión y el JSON-LD se verificaron solo por lectura; no se usó información real de FESA; no se consultaron fuentes normativas nuevas.


---

## 7. Decisiones: las 12 aprobaciones formales y las cinco adicionales (A1–A5), en lenguaje de negocio

**Origen.** Las 12 aprobaciones formales y A1–A5 provienen de la sección 9 de `docs/PROPUESTA_GOBIERNO_REGULATORIO_FESA.md` (versión 2); las diez decisiones de análisis provienen de `docs/GOBIERNO_REGULATORIO_AUDITORIA.md`, sección 7. Las aprobaciones 2 a 11 corresponden a las decisiones 1 a 10 de la auditoría (indicado en cada una). **Ninguna está tomada.** Quién decide es una **propuesta**, no una asignación.

### 7.1 Las 12 aprobaciones formales

**F1. Quién aprueba qué (roles con nombre y cargo).** *Qué se decide:* quién, con nombre y cargo, aprueba criterios, quién confirma fuentes y quién autoriza excepciones. *Alternativas:* (a) Legal y RS aprueban; Catálogo confirma; (b) un comité con quórum; (c) un solo responsable. *Consecuencias:* (a) claridad y velocidad; (b) más trazabilidad, más lento; (c) concentra riesgo. *Evidencia:* organigrama y poder o facultad de cada persona. *Decide:* Dirección / quien FESA designe (por definir). *Cómo se documenta:* tabla de roles firmada y versionada (Anexo F). Bloque J.

**F2. Aprobar o corregir los controles, por familias** (auditoría, decisión 1). *Qué se decide:* para cada una de las 11 familias, qué controles se aprueban tal cual, se corrigen o se retiran. *Alternativas:* aprobar por familia; aprobar control por control; aprobar solo las familias con base verificada primero (REG-M, REG-B, REG-F). *Consecuencias:* por familia es más rápido; control por control es más preciso; una aprobación parcial deja controles «Sin aprobar» visibles. *Evidencia:* este expediente, 6.2 y Anexo A. *Decide:* Legal y RS. *Se documenta:* registro de aprobación por familia con versión de la matriz, controles incluidos, excluidos, modificados y pendientes, responsable, fecha, evidencia y vigencia.

**F3. Fundamento o declaración de criterio interno** (decisión 2). *Qué se decide:* para cada familia, si el fundamento es normativa expresa, criterio de autoridad, interpretación de Legal, o política interna declarada. *Alternativas:* acreditar fundamento verificable; declarar «política interna» sin norma; retirar el control. *Consecuencias:* acreditar da defensa jurídica; «política interna» es válida pero no se debe presentar como mandato; retirar baja protección. *Evidencia:* Anexo C. *Decide:* Legal. *Se documenta:* columna «fundamento» y su etiqueta [OE]/[CO]/[IJ]/[PI]/[BP] en la matriz maestra. **Hallazgo:** los arts. 270 LGS y 55/61 del Reglamento verificados son una base más directa que la NOM-141 citada en el código; Legal debe decidir cuál se acredita.

**F4. Qué controles deben bloquear y cómo se autoriza una excepción** (decisión 3). *Qué se decide:* cuáles controles pasan de advertencia a bloqueo y bajo qué procedimiento se concede una excepción. *Alternativas:* ningún bloqueo nuevo; bloquear solo con base [OE] aprobada; bloquear amplio. *Consecuencias:* ver bloque C y H; falsos positivos vs. riesgo de publicar. *Evidencia:* ejemplos del catálogo; base aprobada. *Decide:* Legal y RS. *Se documenta:* tipo de bloqueo (A/B/C), base, excepción permitida, autoridad.

**F5. Política de medicamentos de receta e indicaciones** (decisión 4). *Qué se decide:* qué se publica de medicamentos que no son de venta libre: ¿nada?, ¿leyenda?, ¿otra vía? Bloque D. *Alternativas:* 1 retención (hoy), 2 información con leyendas, 3 zona de profesionales. *Consecuencias:* ver bloque D. *Evidencia:* criterio de Legal sobre «publicidad»; lista de OTC/Rx. *Decide:* Legal y RS.

**F6. Exigencia por categoría** (decisión 5). *Qué se decide:* si la confirmación del empaque aplica igual en las seis categorías. Bloque F. *Alternativas:* uniforme; diferenciada; muestreo. *Evidencia:* volumen y riesgo por categoría. *Decide:* RS con Legal; Catálogo aporta carga.

**F7. Receta obligatoria (REG-B-001)** (decisión 6). *Qué se decide:* si el bloqueo se mantiene, se convierte en advertencia o se refuerza con evidencia. Bloque H. *Consecuencia de quitar el bloqueo:* una ficha de medicamento puede salir sin definir si requiere receta. *Evidencia:* base y razón. *Decide:* Legal y RS. Se mantiene descrito como **medida precautoria provisional pendiente de validación**.

**F8. Higiene** (decisión 7). *Qué se decide:* si en higiene el descarte de una pregunta frecuente por términos de cosméticos debe avisarse, y si REG-C/REG-M aplican igual que a cosméticos. *Alternativas:* aviso siempre; descarte silencioso; excluir higiene. *Consecuencias:* silencio oculta información; aviso aumenta ruido. *Decide:* RS y Legal.

**F9. Estilo frente a regulatorio** (decisión 8). *Qué se decide:* si las 13 palabras «vacías» (regla CON-011) y el «lenguaje comercial en medicamentos» son regulatorios o de estilo editorial. *Consecuencia:* mezclar estilo con regulación diluye la severidad de lo que sí es regulatorio. *Se documenta:* clasificación [PI]/[BP] explícita.

**F10. Propuestas REG-R** (decisión 9). *Qué se decide:* conservar, modificar o retirar las cuatro propuestas. *Consecuencia de conservarlas sin base:* parecer políticas de FESA. Bloque C.

**F11. Nivel de trazabilidad exigido** (decisión 10). *Qué se decide:* quién, cuándo, qué y sobre qué documento debe quedar registrado de cada confirmación. *Alternativas:* identidad declarada; autenticada; aprobación formal verificable. *Consecuencias:* ver bloque J.

**F12. Separar «aprobación de contenido» de «confirmación de fuente».** *Qué se decide:* si lo que Catálogo confirma (que el texto viene del empaque) se distingue de lo que Legal/RS aprueban (que el texto es publicable) y para qué productos. *Consecuencia de no separarlas:* una confirmación de Catálogo puede interpretarse como aprobación regulatoria.

### 7.2 Las cinco aprobaciones adicionales

| ID | Decisión de FESA (en lenguaje de negocio) | Alternativas y consecuencias | Evidencia | Quién decide (propuesta) | Cómo se documenta |
|---|---|---|---|---|---|
| A1 | A qué tipo pertenece cada control que retiene o bloquea: A (operativo por información incompleta), B (restricción regulatoria confirmada, sin excepción ordinaria) o C (retención por incertidumbre) | Clasificar todos; clasificar solo bloqueos; no clasificar. Sin tipo, una excepción puede aplicarse a un bloqueo que no la admite | Este expediente (bloque H) | Legal y RS | Campo «tipo de bloqueo» en la matriz maestra |
| A2 | Qué tipo de bloqueo admite excepción, quién la concede y con qué evidencia | Ninguna excepción; excepción solo A; excepción A y C. Sin definirlo, un bloqueo se evade con un clic | Facultades; casos | Dirección / Legal | Procedimiento de excepción y registro |
| A3 | Nivel de identidad y evidencia (declarada, autenticada, verificable) exigido por tipo de decisión | Barato/débil vs caro/fuerte; mezcla por decisión | Evaluación técnica | Legal con Tecnología (apoyo) | Tabla decisión→nivel |
| A4 | Si se activan los ejes 3 (aprobación regulatoria) y 4 (autorización por canal) y para qué productos/canales | Activar parcial; activar total; mantener fuera | Inventario de autorizaciones | Legal y RS | Decisión por producto/canal |
| A5 | Cómo se versiona y vence una aprobación por familia | Vigencia fija; vigencia por evento normativo; sin vigencia | Calendario de revisión | Legal y RS | Fecha de vigencia y de revisión |

### 7.3 Cierre de la sección

Hasta que estas 17 decisiones se tomen, SmartCatalog conserva el comportamiento actual y todo control sigue «Sin aprobar». El valor de la mesa es que cada decisión se documente con el formato del Anexo F.

---

### 7.4 Preguntas de resolución por competencia (Fase 2)

Cada pregunta se responde con un criterio y un fundamento, y se registra en el formato del Anexo F. **Ninguna presupone que la persona tenga la facultad de aprobar:** quién decide es **Por definir en FESA**. El análisis de este expediente ya está hecho; las preguntas piden decisión, no investigación.

**Legal**
1. ¿Una ficha de producto en el ecommerce de FESA es «publicidad» en sentido del RLGSMP art. 2 fr. IX, de modo que apliquen los arts. 78–80, 86–87 y los controles de LGS 300–310? ¿Para todas las categorías o solo algunas?
2. Si lo es, ¿qué permisos o avisos tiene FESA y cuál es la base vigente del aviso de cosméticos (C.4, nota)?
3. ¿Una norma de etiqueta (NOM-141, NOM-072) se aplica a los textos de la ficha en línea? ¿Con qué efecto sobre REG-C, REG-M y las leyendas de `LEGEND`?
4. ¿El texto de una ficha de medicamento con receta (REG-B-001) puede publicarse informativamente? ¿Se mantiene el bloqueo?
5. ¿Las referencias a la NOM-051 y la NOM-131 del código pueden mantenerse?

**Asuntos Regulatorios**
1. ¿Siguen vigentes la NOM-141 (Apéndice A consolidado) y la NOM-072 en las versiones leídas? ¿Hay modificaciones posteriores?
2. Los oficios de COFEPRIS S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014, CAS/1/OR/4/2014 y CAS/1/OR/32/2017 fueron **revocados** (oficio S00/219/2019, leído): ¿usa FESA hoy algún otro criterio o guía de COFEPRIS sobre publicidad y cuál es su contenido?
3. ¿Qué accesorios y productos de higiene están en los Anexos Uno, Dos y Tres del Acuerdo DOF 07-07-2025?
4. ¿Qué fuente documental acepta FESA para confirmar texto (inserto, información para prescribir, carátula del registro)?
5. ¿Qué permiso o aviso de publicidad respalda cada familia de productos?

**Responsable Sanitario**
1. ¿Las contraindicaciones deben retenerse hasta confirmar su fuente (P-01)? ¿También con OTC = No (P-02)?
2. ¿La falta de confirmación de Advertencias debe impedir la publicación del producto (P-03)?
3. ¿Qué condiciones debe cubrir REG-E-001 (P-04) y qué debe hacerse con «cicatriz» (hallazgo 25)?
4. ¿«OTC» se acredita con qué evidencia y quién la confirma?
5. ¿Qué leyendas de `LEGEND` son aceptables como texto fijo?

**Validación conjunta (Legal + Regulatorio + Responsable Sanitario)**
1. Alcance de REG-C y REG-M en higiene (P-05).
2. ¿Claims dentro de campos de copia literal exigen revisión (P-06)?
3. ¿Se incorporan al nivel 1 las reglas de §6.4 o se retiran (P-07)?
4. Etiqueta de severidad para P y C («advertencia» frente a `error`; hallazgo 16).

**Lo que FESA debe determinar antes de la mesa:** responsables y facultades; evidencia de aprobación; si hay permisos o avisos vigentes; qué categorías vende realmente; y qué fuente documental acepta.

---

### 7.5 Revisión crítica por especialista y temas nuevos de la Fase 3

**Aviso.** Es una **simulación documental** de lo que cada especialista objetaría; **no** es su opinión ni aprobación. Una respuesta individual no es aprobación institucional. Las discrepancias entre especialistas se registran como pendientes.

| Especialista | Qué objetaría con razón | Qué le toca decidir (y solo a esa persona) | Información que debe aportar |
|---|---|---|---|
| **Legal** | Que se citen artículos sin texto oficial contrastado con el DOF; que «ficha = publicidad» se dé por sentado; que las plantillas se llamen «aprobadas»; que haya conclusiones sobre facultades de FESA | Si la ficha en línea es publicidad; qué etiqueta [OE]/[IJ]/[PI] corresponde; alcance de LGS 310 y RLGSMP 43–44 sobre fichas | Texto vigente consolidado, criterios internos de FESA sobre publicidad digital |
| **Asuntos Regulatorios** | Que COFEPRIS sea citada por nombre sin leer el criterio; que la clasificación sea la que captura el usuario; que el flujo de aviso/permiso de publicidad esté ausente | Clasificación sanitaria por producto; qué productos están en los anexos del Acuerdo DOF 07-07-2025; criterio de aviso/permiso | Registro sanitario, dictámenes, oficios de COFEPRIS aplicables |
| **Responsable Sanitario** | Que se retenga una advertencia presente en el empaque; que contraindicaciones no tengan control; que las plantillas de dosis/conservación se publiquen sin cotejo | Contenido sanitario aceptable por categoría; qué hacer ante información faltante o contradictoria | Información para prescribir, etiquetas, criterio clínico |
| **Validación conjunta** | Que se intente resolver un tema con la respuesta de uno solo | Fijar el criterio institucional (nivel 1) con responsable, autoridad y evidencia | Acta firmada y versionada |

**Temas nuevos con la estructura de diez elementos** (1 situación; 2 evidencia en SmartCatalog; 3 análisis normativo; 4 riesgo; 5 alternativas; 6 recomendación; 7 especialista; 8 pregunta; 9 decisión esperada; 10 traducción posterior).

| | **T1. Contradicción OTC = Sí / receta = Sí (F3-01)** | **T2. Contraindicaciones sin control (F3-02)** | **T3. Plantillas y leyendas publicadas (F3-05)** |
|---|---|---|---|
| 1. Situación | Dos datos declarados pueden contradecirse sin aviso | Se publica el campo tal como se captura | Textos fijos se añaden a toda ficha de la categoría |
| 2. Evidencia | Ejecución de solo lectura: `buildMg` con receta = Sí + OTC = Sí → sin bloqueo ni retención; se publican indicaciones y contraindicaciones; COH-C02 compara textos; SEG-001 solo presencia | Código: sin regla; `gateSource` no la incluye; importación puede llenarla si vacía; encabezado combinado | `LEGEND.medAviso`, `medConservacion`, `supResp`, `cosResp`, `disMedico` en `logic.js`; comentario del código las llama «plantillas aprobadas» sin evidencia |
| 3. Normativo | LGS 226 (condiciones de venta) y 310; RLGSMP 43–44 [OE]; que sea contradicción y qué hacer es [IJ] | NOM-072 6.2.1.4 (libre acceso) [CO] verificada en texto original; vigente según PLATIICA | RLGSMP 43 fr. II (leyenda «Consulte a su médico») aplica a **publicidad** [OE]; que deba estar en toda ficha es [IJ] |
| 4. Riesgo | Sanitario y legal: indicaciones/posología de un producto con receta, públicas | Sanitario: omisión silenciosa | Legal: leyenda inexacta (p. ej., «dosis que el médico señale» en OTC); sanitario: conservación genérica en cadena de frío |
| 5. Alternativas | (a) Mantener; (b) advertir; (c) retener; (d) bloquear; (e) exigir aprobación | (a) Advertir si vacío; (b) retener hasta confirmar fuente; (c) exigir por clasificación; (d) mantener | (a) Aprobar cada plantilla; (b) limitar por perfil; (c) retirar las no aprobadas; (d) mantener con revisión |
| 6. Recomendación | Que la mesa defina primero el criterio; **no** se recomienda desarrollo antes | Que RS defina qué se espera por clasificación | Que Legal y RS revisen cada plantilla antes de llamarlas aprobadas |
| 7. Especialista | Legal + RS | RS + AR | Legal + RS + AR |
| 8. Pregunta | ¿Qué debe ocurrir si un medicamento figura como OTC y con receta? | ¿Qué se exige de contraindicaciones y a partir de qué fuente? | ¿Qué plantillas se aprueban, con qué texto y para qué perfil? |
| 9. Decisión esperada | Tratamiento (permitir/advertir/retener/bloquear) con fundamento | Criterio por clasificación y condición de venta | Lista de plantillas con estado y responsable |
| 10. Traducción | Regla nueva en el nivel 1; luego matriz; luego código (no antes) | Criterio y, después, control con ID | Plantilla versionada en el nivel 1 |

**Si falta información**, la mesa debe pedir: texto vigente consolidado de LGS y RLGSMP contrastado con el DOF (Legal); guías vigentes de COFEPRIS sobre publicidad digital, distintas de los oficios revocados (AR); información para prescribir de productos de muestra (RS); nombres y facultades de quien aprueba (Dirección).

### 7.6 Decisiones por competencia, con análisis previo (Fase 4)

**Cómo leerlas.** Cada decisión trae contexto, evidencia, análisis, alternativas con su riesgo, recomendación razonada, consecuencias y evidencia para cerrarla. La columna «**Resolución institucional**» queda **vacía a propósito**: ☐ Aprobado ☐ Aprobado con modificaciones ☐ Rechazado ☐ Pendiente de evidencia ☐ Pendiente de interpretación ☐ Fuera de alcance. **No se atribuyen facultades de aprobación a cargos no confirmados por FESA.**

| ID | Competencia | Contexto y evidencia | Análisis previo | Alternativas (riesgo) | Recomendación razonada | Consecuencia en la ficha / en SmartCatalog | Evidencia para cerrar | Resolución institucional |
|---|---|---|---|---|---|---|---|---|
| **D-01** | Legal | ¿La ficha de producto es «publicidad»? LGS 301 (§6.10 N-4); F3-17 | Argumento textual a favor (301: «existencia, calidad y características… promover venta»); contra: transcripción fiel de lo autorizado es información | (a) Sí: toda la ficha; (b) Sí solo ciertos elementos (beneficios, claims, imágenes promocionales); (c) No: es información comercial (LFPC); riesgo de (c): exposición a sanción; de (a): inviabilizar fichas | (b), con criterio por elemento (§6.11), **hasta dictamen de Legal** | (a) exige permiso/aviso por categoría (RLGSMP 79, 80, 87); (c) deja LFPC 32/76 Bis como marco | Dictamen escrito de Legal | ☐ |
| **D-02** | Legal + RS | Fichas de medicamentos con receta (F3-01, §6.17 caso 2/3) | LGS 310: publicidad al público solo de libre venta | (a) No publicar ficha de receta; (b) ficha mínima (identificación) sin usos ni posología; (c) ficha completa; riesgo (c) | (b) hasta decidir | Retención de usos y posología; contradicciones OTC/receta tratadas como no clasificadas | Criterio de Legal/RS | ☐ |
| **D-03** | RS | Contraindicaciones sin control (F3-02) | NOM-072 6.2.1.4; RLGSMP 9 fr. II | (a) Mantener; (b) advertir si falta; (c) retener hasta confirmar fuente; riesgo (a) omisión | (b) + procedencia obligatoria | Aviso «sin información» | Fuentes aceptables y tratamiento por clasificación | ☐ |
| **D-04** | RS | Advertencias retenidas (F3-21; T4) | RLGSMP 55 (precauciones) | (a) Retener; (b) publicar con marca; (c) publicar advertencias y retener beneficios | (c) | Advertencias siempre visibles si vienen del empaque | Decisión de RS | ☐ |
| **D-05** | Legal + RS + AR | Plantillas y leyendas (F3-05; T3) | Sin evidencia de aprobación | (a) Aprobarlas; (b) aprobar por perfil; (c) retirar las no aprobadas | (b) | Leyendas por perfil | Acta con texto, categoría, fecha, versión | ☐ |
| **D-06** | AR | Clasificación y Acuerdo 07-07-2025 (N-9) | Ambigüedad accesorio/dispositivo; `ACC_DISP` | (a) Mantener lista interna; (b) sustituir por lista de AR | (b) | Regla de dispositivos condicionada al registro | Lista de productos de FESA en el Acuerdo | ☐ |
| **D-07** | Dirección + Legal | Quién aprueba, con qué facultad y evidencia (F3-18) | Sin nombres ni suplencias | — | Definir roles antes de la mesa | Campo «aprobador» en la matriz | Nombramiento por escrito | ☐ |
| **D-08** | Dirección + Calidad | Exportación con advertencias (T5; F3-06) | `excLenguaje` y `incIA` opcionales | (a) Obligatorios; (b) opcionales; (c) por perfil | (c) | Exportación condicionada | Decisión institucional | ☐ |
| **D-09** | Legal + RS | Copia literal con claims (caso 10) | Copiar ≠ autorizar | (a) Aceptar si viene del empaque; (b) revisión obligatoria | (b) | Revisión especializada | Criterio | ☐ |
| **D-10** | Ecommerce + Tecnología | Metadatos y ALT (T6) | Sin claims fuera de fuente | (a) Principio; (b) control técnico posterior | (a) y luego (b) | Sin cambio inmediato | Aprobación del principio | ☐ |
| **D-11** | AR + Legal | PROY-NOM-072 y NOM-141 (N-2, N-3) | Proyecto no vigente; NOM-141 sin consolidar | (a) Monitorear; (b) adelantar el proyecto (no recomendado) | (a) | Ninguno inmediato | Responsable del monitoreo | ☐ |
| **D-12** | Calidad + RS | Nutrición especializada como categoría (§6.11) | SmartCatalog la agrupa en bebidas | (a) Mantener; (b) separar categoría | (b) tras revisión de AR | Reglas propias | Marco normativo de alimentos para propósitos médicos especiales (no investigado) | ☐ |

## 8. Metodología de sesiones

**Principio.** Se trabaja con criterios y casos, no con fichas completas. Cada sesión recibe material previo, resuelve decisiones cerradas y deja evidencia. Duraciones y fechas: **por definir en FESA**.

| Sesión | Objetivo | Participantes | Temas | Casos a llevar | Decisiones esperadas | Evidencias |
|---|---|---|---|---|---|---|
| 0. Envío previo | Que todos lleguen con el expediente leído | Todos | Secciones 1–7 y Anexos | Dudas por escrito de cada especialista | Ninguna | Registro de recepción |
| 1. Contexto | Alinear qué es SmartCatalog y la ficha | Todos | Secciones 2–4 | 2 fichas ejemplo por categoría | Alcance de la mesa; participantes | Acta |
| 2. Clasificación y fuentes | Bloques A y B | Regulatorio, Legal, Catálogo | Lista frontera, jerarquía de fuentes | SKU frontera | A.1–A.3, B.1–B.3 | Inventario de SKU, fuentes |
| 3. Claims e indicaciones | Bloques C y D | Legal, RS, Ecommerce | Términos por categoría, medicamentos | Términos con ejemplos y falsos positivos | C.1–C.5, D.1–D.3, F3, F4, F5 | Ejemplos, criterios |
| 4. Advertencias, empaque, FAQ e IA | Bloques E, F, G | RS, Catálogo, Ecommerce, Legal | Leyendas mínimas, confirmación, FAQ | Fichas sin advertencia retenida | E.1–E.3, F.1–F.3, G.1–G.2 | Insertos, volúmenes |
| 5. Bloqueos, excepciones y responsabilidades | Bloques H, I, J | Legal, RS, Dirección | REG-B-001, canal, identidad | Un caso de bloqueo y una excepción | H.1–H.3, I.1–I.2, J.1–J.3, A1–A5 | Facultades |
| 6. Consolidación | Resolver pendientes y conflictos | Todos | Hojas de acuerdos | Pendientes de sesiones 2–5 | Cierre de pendientes o escalamiento | Registro de acuerdos |
| 7. Validación final | Aprobar el documento institucional | Autoridades facultadas | Documento nivel 1 | Versión final | Aprobación o devolución | Firmas y versión |

## 9. Método de revisión por criterio (10 pasos)

1. **Identificar el criterio** (ID, tema, categorías, campos).
2. **Leer el comportamiento actual** (qué hace SmartCatalog hoy; ver 6.2).
3. **Verificar el fundamento**: [OE], [CO], [IJ], [PI] o [BP]; qué artículo, solo si está verificado (Anexo C).
4. **Probar con casos reales**: un caso conforme, uno claramente infractor y uno ambiguo.
5. **Identificar falsos positivos y negativos.**
6. **Elegir el tratamiento** (vocabulario de la sección «Cómo leer»).
7. **Definir excepciones y quién las concede.**
8. **Definir evidencia y vigencia.**
9. **Registrar el resultado** con el formato del Anexo F.
10. **Verificar que Tecnología no necesita decidir nada**: si necesita, queda una «necesidad de definición».

## 10. Modelo de resultados

| Resultado | Cuándo se usa | Efecto sobre SmartCatalog |
|---|---|---|
| **Aprobado** | La autoridad facultada acepta el criterio tal cual | Puede implementarse con trazabilidad al ID |
| **Aprobado con condiciones** | Acepta con condiciones medibles | Se implementa solo con las condiciones registradas |
| **Modificar y volver a revisar** | Se pide un cambio y nueva revisión | No se implementa |
| **Rechazado** | No se acepta | Sigue «Sin aprobar» o se retira |
| **Pendiente de evidencia** | Falta documento | No se implementa |
| **Pendiente de interpretación** | Requiere interpretación jurídica | No se implementa |
| **Fuera de alcance** | No es materia de esta mesa | Se deriva |

**Cada acuerdo se clasifica además como:** *decisión* (resuelve y obliga), *recomendación* (orienta sin obligar), *hipótesis* (se supone cierto para avanzar, a validar) o *pregunta pendiente* (queda abierta con responsable y fecha). **Ninguna recomendación o hipótesis puede presentarse como decisión.**

## 11. Qué se entrega a Tecnología tras la validación

Solo **insumos de negocio**; no se entregan bases de datos, pantallas ni historias de usuario desde este expediente.

1. Documento institucional de criterios (nivel 1) aprobado y versionado.
2. Matriz maestra (nivel 2) con IDs únicos, versión, estado, condición, tratamiento, excepciones, autoridad, evidencia y vigencia.
3. Lista de controles de SmartCatalog a **mantener, modificar, dividir, retirar o sustituir** (con el ID del criterio).
4. Lista de «necesidades de definición» que Tecnología no debe resolver.
5. Tabla de correspondencia criterio ↔ regla de SmartCatalog (y justificación cuando un criterio no se implemente).
6. Condiciones de aceptación redactadas en lenguaje de negocio (qué debe pasar con cada caso de prueba).
7. Régimen de cambios: quién autoriza un cambio y cómo se actualiza la versión.

Tecnología no debe empezar desarrollo regulatorio sin los puntos 1–5 (propuesta, ver sección 12 de la propuesta de gobierno: «Condiciones obligatorias antes de iniciar desarrollo»).

## 12. Riesgos

| Tipo | Riesgo | Mitigación propuesta |
|---|---|---|
| Legal | Publicar frases con acciones propias de medicamentos en cosméticos (LGS art. 270) | Decisión F4 y C.1 |
| Legal | Presentar controles sin base como política de FESA | Estado «Sin aprobar» visible; F3 |
| Legal | Bloquear sin base y generar reclamación comercial | Tipo A declarado; excepciones con autoridad |
| Sanitario | Ocultar contraindicaciones o advertencias por retención | Bloque E |
| Sanitario | Publicar indicaciones de medicamentos no aprobados para público general | Bloque D; REG-F-001 |
| Reputacional | Promesas de eficacia no respaldadas; texto de IA no revisado | Bloques C y G |
| Reputacional | Descartes silenciosos que dejan fichas incompletas | G.1 |
| Operativo | Falsos positivos que provocan que los avisos se ignoren | Revisión de términos con casos |
| Operativo | Carga de confirmaciones sin identidad ni evidencia | Bloques F y J |
| Operativo | Cambios técnicos que alteran un criterio sin validación | Marco único; control de cambios |
| Operativo | Normas no verificadas aplicadas como si lo estuvieran | «Pendiente de validación normativa» |

## 13. Criterios de cierre

La mesa puede darse por cerrada cuando:
1. Cada control de los 47 tiene resultado según la sección 10 (aunque sea «Pendiente»).
2. Las 12 aprobaciones y A1–A5 están resueltas o escaladas con responsable y fecha.
3. Cada criterio aprobado tiene fundamento con etiqueta, responsable facultado, evidencia y vigencia.
4. El documento institucional (nivel 1) está firmado por quien tiene facultad.
5. Los pendientes de norma tienen responsable y fecha, y ninguno se presenta como resuelto.
6. Existe la tabla de correspondencia con Tecnología.
7. Los acuerdos están en el formato del Anexo F.
**La mesa no declara cumplimiento legal global.**

---

## 14. Anexos

### Anexo A. Inventario de los 47 controles (identificadores y descripciones exactos del código)

Fuente: `js/regulatory.js` versión 2, revisada 2026-12-16; coincide con `docs/MATRIZ_REGULATORIA_COMPLETA.md`. «Sin aprobar» significa que no existe aprobador ni fecha de aprobación. La columna «Clasificación del código» es la etiqueta existente en la matriz y **no es una aprobación**: «prohibido (propuesto)» no equivale a «bloquea» (todas las filas «prohibido» son advertencias salvo que indique otra cosa).

| N.º | ID | Nombre exacto | Categorías | Clasificación del código | Tipo de control | Severidad | Estado | Fundamento registrado |
|---|---|---|---|---|---|---|---|---|
| 1 | REG-P-001 | Claim prohibido: «cura» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 2 | REG-P-002 | Claim prohibido: «elimina» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 3 | REG-P-003 | Claim prohibido: «previene» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 4 | REG-P-004 | Claim prohibido: «garantiza» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 5 | REG-P-005 | Claim prohibido: «100% efectivo» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 6 | REG-P-006 | Claim prohibido: «el mejor» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 7 | REG-P-007 | Claim prohibido: «sin efectos secundarios» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 8 | REG-P-008 | Claim prohibido: «sustituye» | Todas | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 9 | REG-C-001 | Cosmético, promesa absoluta: «bloqueador solar» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 10 | REG-C-002 | Cosmético, promesa absoluta: «protección total o al 100%» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 11 | REG-C-003 | Cosmético, promesa absoluta: «todo el día» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 12 | REG-C-004 | Cosmético, promesa absoluta: «sin reaplicar» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 13 | REG-M-001 | Cosmético o higiene, acción de medicamento: «trata» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 14 | REG-M-002 | Cosmético o higiene, acción de medicamento: «medicinal» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 15 | REG-M-003 | Cosmético o higiene, acción de medicamento: «terapéutico» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 16 | REG-M-004 | Cosmético o higiene, acción de medicamento: «antiinflamatorio» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 17 | REG-M-005 | Cosmético o higiene, acción de medicamento: «cicatrizante» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 18 | REG-M-006 | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 19 | REG-M-007 | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» | cos, hig | prohibido | advertencia | alta | Sin aprobar | referencia_sin_verificar |
| 20 | REG-A-001 | Afirmación que requiere respaldo: «para piel sensible» | Todas | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 21 | REG-A-002 | Afirmación que requiere respaldo: «hidratación intensa» | Todas | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 22 | REG-A-003 | Afirmación que requiere respaldo: «no comedogénico» | Todas | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 23 | REG-A-004 | Afirmación que requiere respaldo: «alta precisión» | Todas | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 24 | REG-A-005 | Afirmación que requiere respaldo: «absorción rápida» | Todas | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 25 | REG-X-001 | Afirmación que requiere respaldo: «alivia» | acc | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 26 | REG-X-002 | Afirmación que requiere respaldo: «corrige» | acc | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 27 | REG-X-003 | Afirmación que requiere respaldo: «terapéutico» | acc | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 28 | REG-X-004 | Afirmación que requiere respaldo: «ortopédico profesional» | acc | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 29 | REG-D-001 | Afirmación que requiere respaldo: «clínicamente validado» | dis | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 30 | REG-D-002 | Afirmación que requiere respaldo: «precisión clínica» | dis | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 31 | REG-D-003 | Afirmación que requiere respaldo: «100% exacto» | dis | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 32 | REG-D-004 | Afirmación que requiere respaldo: «diagnóstico» | dis | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 33 | REG-D-005 | Afirmación que requiere respaldo: «grado médico» | dis | condicionado | advertencia | media | Sin aprobar | pendiente_validacion |
| 34 | REG-E-001 | Accesorio, mención de enfermedad: «enfermedad» | acc | prohibido | advertencia | alta | Sin aprobar | pendiente_validacion |
| 35 | REG-B-001 | Receta obligatoria en medicamentos | med | condicionado | bloqueo | alta | Sin aprobar | pendiente_validacion |
| 36 | REG-F-001 | Indicaciones y posología de medicamentos solo con OTC confirmado | med | condicionado | revision_humana | alta | Sin aprobar | pendiente_validacion |
| 37 | REG-F-cos | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) | cos | condicionado | revision_humana | media | Sin aprobar | pendiente_validacion |
| 38 | REG-F-hig | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) | hig | condicionado | revision_humana | media | Sin aprobar | pendiente_validacion |
| 39 | REG-F-sup | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) | sup | condicionado | revision_humana | alta | Sin aprobar | pendiente_validacion |
| 40 | REG-F-beb | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) | beb | condicionado | revision_humana | media | Sin aprobar | pendiente_validacion |
| 41 | REG-F-dis | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) | dis | condicionado | revision_humana | media | Sin aprobar | pendiente_validacion |
| 42 | REG-F-acc | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) | acc | condicionado | revision_humana | media | Sin aprobar | pendiente_validacion |
| 43 | REG-I-001 | Datos identificativos del producto | Todas | permitido | informativo | baja | Sin aprobar | pendiente_validacion |
| 44 | REG-R-001 | Propuesta de revisión: comparación con otros productos | Todas | pendiente | advertencia | alta | Sin aprobar | pendiente_validacion |
| 45 | REG-R-002 | Propuesta de revisión: recomendación personalizada | Todas | pendiente | advertencia | alta | Sin aprobar | pendiente_validacion |
| 46 | REG-R-003 | Propuesta de revisión: efecto sobre la salud de un suplemento | sup, beb | pendiente | advertencia | alta | Sin aprobar | pendiente_validacion |
| 47 | REG-R-004 | Propuesta de revisión: afirmación con cifra o estudio | Todas | pendiente | advertencia | alta | Sin aprobar | pendiente_validacion |

**Conteos calculados al generar este anexo:** 47 controles; por tipo: advertencia 38, bloqueo 1, revision_humana 7, informativo 1; sin aprobar: 47; con aprobador: 0.

**Campos retenidos por REG-F** (de la matriz):

| ID | Campos |
|---|---|
| REG-F-001 | Indicaciones, Posología o cómo se usa |
| REG-F-cos | Modo de uso, Precauciones, Beneficio principal, Tipo de piel o necesidad declarada |
| REG-F-hig | Modo de uso, Precauciones, Beneficio principal, Dirigido a |
| REG-F-sup | Modo de consumo, Advertencias, Dirigido a |
| REG-F-beb | Modo de consumo, Beneficio principal, Beneficios, Dirigido a |
| REG-F-dis | Instrucciones de uso, Advertencias |
| REG-F-acc | Modo de uso, Cuidado y limpieza, Advertencias, Beneficios |

### Anexo B. Las 10 decisiones de análisis, las 12 aprobaciones formales y A1–A5 (correspondencia)

| Decisión de la auditoría (§7) | Aprobación formal de la propuesta (§9) | Bloque del expediente |
|---|---|---|
| (roles; no es decisión de auditoría) | F1 Quién aprueba qué | J |
| 1. Aprobar, corregir o retirar los 47 controles y asignar responsable | F2 | Todos; 6 |
| 2. Fundamento normativo; numerales de la NOM-141-SSA1/SCFI-2012 | F3 | C; Anexo C |
| 3. Si alguna advertencia debe pasar a bloqueo, con qué base | F4 | C, H |
| 4. Retención de indicaciones y posología de medicamentos no OTC; otra vía | F5 | D |
| 5. Confirmación del empaque en seis categorías | F6 | F |
| 6. Receta obligatoria (REG-B-001) | F7 | H |
| 7. Higiene descarta preguntas sin aviso | F8 | G |
| 8. Palabras vacías y lenguaje comercial en medicamentos | F9 | C |
| 9. Propuestas REG-R | F10 | C |
| 10. Registrar quién confirma | F11 | J |
| (separación aprobación de contenido / confirmación de fuente; no es decisión de auditoría) | F12 | F, J |
| — | A1–A5 | H, J |

El texto de cada decisión está en la sección 7.

### Anexo C. Referencias normativas verificadas (consultadas 2026-12-16)

**Cómo leer.** Solo se cita un artículo cuando se leyó su texto en la fuente oficial indicada. «Criterio que FESA debe confirmar» es la pregunta para Legal o RS: **no** es una conclusión. Todas las fuentes son del sitio oficial de la Cámara de Diputados del H. Congreso de la Unión (texto vigente); estas dos (C.1 y C.2) **no se contrastaron con la versión publicada en el Diario Oficial de la Federación (DOF)**, por lo que **antes de la aprobación deben contrastarse con el DOF**. C.4 usa fuentes del DOF y de COFEPRIS y se amplió en la Fase 2.

#### C.1 Ley General de Salud (LGS)

Nombre oficial: Ley General de Salud. Versión: texto vigente, «Últimas reformas publicadas DOF 15-01-2026». Fuente: https://www.diputados.gob.mx/LeyesBiblio/pdf/LGS.pdf. Consulta: 2026-12-16.

| Art. | Contenido verificado (síntesis fiel) | Producto | Aspecto de la ficha | Naturaleza | Criterio que FESA debe confirmar |
|---|---|---|---|---|---|
| 194 Bis | Son insumos para la salud: medicamentos, psicotrópicos, estupefacientes, materias primas y aditivos, y dispositivos médicos | med, dis | Clasificación | [OE] | Qué productos de FESA son insumos para la salud |
| 215 fr. V | Suplementos alimenticios: productos a base de hierbas, extractos vegetales, alimentos tradicionales, deshidratados o concentrados de frutas, adicionados o no de vitaminas o minerales, que puedan presentarse en forma farmacéutica y cuya finalidad sea incrementar la ingesta dietética total, complementarla o suplir alguno de sus componentes | sup | Clasificación | [OE] | Qué productos son suplementos y cuáles medicamentos |
| 221 fr. I | Definición de medicamento; incluye preparados con nutrimentos en concentraciones superiores a los alimentos naturales, en forma farmacéutica definida e indicación terapéutica, preventiva o rehabilitatoria | med, sup | Clasificación | [OE] | Casos frontera suplemento/medicamento |
| 222 | La Secretaría concede la autorización de medicamentos cuando se demuestra seguridad, eficacia y calidad | med | Registro | [OE] | Evidencia de registro |
| 226 | Condiciones de venta y suministro de medicamentos según receta o sin ella (fracciones I–VI) | med | Receta; canal | [OE] | Cómo se refleja en la ficha; REG-B-001 |
| 262 | Definición de dispositivos médicos (equipo médico; prótesis, órtesis y ayudas funcionales; agentes de diagnóstico; insumos odontológicos; materiales quirúrgicos y de curación; productos higiénicos) | dis, acc, hig | Clasificación | [OE] | Qué accesorios son dispositivos |
| 269 | Definición de producto cosmético; no es cosmético lo destinado a ser ingerido, inhalado, inyectado o implantado | cos, hig | Clasificación | [OE] | Alcance de «cosmético» |
| 270 | No podrán atribuirse a los cosméticos acciones propias de los medicamentos, tales como curar o ser una solución definitiva de enfermedades, regular el peso o combatir la obesidad, en el nombre, indicaciones, instrucciones o publicidad | cos | Claims | [OE] | Qué términos (trata, cicatrizante, etc.) caen bajo este artículo; REG-M |
| 300 | La Secretaría autoriza la publicidad referida a la salud, al tratamiento de enfermedades y a los productos y servicios de la Ley | Todas | Autorización por canal | [OE] | Si la ficha es publicidad (IJ) |
| 301 | Autorización de la publicidad sobre existencia, calidad y características, y para promover uso, venta o consumo de insumos para la salud y otros productos que determine el reglamento | med, dis, otros | Autorización | [OE] | Productos y modalidades que la requieren |
| 301 bis | Aviso en lugar de autorización, según reglamento | Según reglamento | Aviso | [OE] | A cuáles productos aplica |
| 306 | Requisitos de la publicidad: información comprobable (calidad, origen, pureza, conservación, propiedades nutritivas, beneficios); contenido orientador y educativo; elementos acordes con la autorización sanitaria; no inducir conductas nocivas; conformidad con disposiciones | Todas | Fuentes; claims | [OE] | Aplicación a la ficha |
| 307 | Alimentos y bebidas no alcohólicas: no asociarse con alcohol, no inducir hábitos nocivos ni atribuir valor superior | beb, sup | Claims | [OE] | Alcance en bebidas e hidratación |
| 310 | Publicidad de medicamentos y otros insumos: dirigida a profesionales y a población general; a la población general solo de medicamentos de libre venta y remedios herbolarios, con «Consulte a su médico» y otras leyendas; ambas limitadas a características generales, propiedades terapéuticas y modalidades de empleo, con conveniencia de consulta médica | med, dis | Indicaciones; advertencias | [OE] | Si la ficha es publicidad; qué leyendas |
| 311 | Solo se autoriza publicidad de medicamentos con base en los fines con que están registrados | med | Indicaciones | [OE] | Alcance del registro |
| 312 | La Secretaría determina textos de advertencia de riesgos adicionales | med y otros | Advertencias | [OE] | Qué textos aplican por producto |
| 376 | Requieren registro sanitario medicamentos y dispositivos médicos (excepto los de bajo riesgo determinados por la autoridad); vigencia y prórroga | med, dis | Registro | [OE] | Listado de bajo riesgo: **Pendiente de validación normativa** |

#### C.2 Reglamento de la Ley General de Salud en Materia de Publicidad (RLGSMP)

Nombre oficial: Reglamento de la Ley General de Salud en Materia de Publicidad. Versión: texto vigente; última reforma DOF 08-09-2022 (publicación original DOF 04-05-2000). Fuente: https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LGS_MP.pdf. Consulta: 2026-12-16.

| Art. | Contenido verificado (síntesis fiel) | Producto | Aspecto | Naturaleza | Criterio que FESA debe confirmar |
|---|---|---|---|---|---|
| 2 fr. IX | «Publicidad»: actividad de creación, planificación, ejecución y difusión de anuncios publicitarios en los medios de comunicación con el fin de promover la venta o consumo de productos y servicios | Todas | Alcance | [OE] (definición) | Si la ficha de un ecommerce es «anuncio publicitario» (IJ) |
| 4 | La publicidad difundida en territorio nacional, cualquiera sea su procedencia, se ajusta a la Ley, el Reglamento y demás disposiciones | Todas | Alcance | [OE] | — |
| 5 | Las ofertas relacionadas exclusivamente con el precio no están sujetas al Reglamento; si se refieren a productos o marcas, incluyen la leyenda que corresponda | Todas | Precios | [OE] | Cómo se presentan promociones |
| 6 | La publicidad debe ser congruente con las características del producto: no atribuir cualidades preventivas, terapéuticas, rehabilitatorias, nutritivas, estimulantes u otras que no correspondan; no sugerir que es factor determinante para modificar la conducta; no inducir a creer que tiene ingredientes o propiedades de que carece | Todas | Claims | [OE] | Términos concretos |
| 7 fr. I | La publicidad es orientadora y educativa: se refiere a características, propiedades y empleos reales o reconocidos por la Secretaría, en español y en términos claros | Todas | Fuentes | [OE] | Alcance a la ficha |
| 9 | La publicidad no es comprobable cuando: induce al error; oculta las contraindicaciones necesarias; exagera características o propiedades; sugiere que el producto es factor determinante de características físicas, intelectuales o sexuales sin pruebas fehacientes; compara productos de ingredientes diferentes con riesgos para la salud | Todas | Claims; advertencias | [OE] | Qué frases exageran |
| 11 | El anunciante debe comprobar, cuando la Secretaría lo requiera, sus aseveraciones sobre calidad, origen, pureza, conservación, propiedades nutritivas y beneficio de empleo, y señalar el grupo objetivo | Todas | Evidencia | [OE] | Qué evidencia conserva FESA |
| 20, 21, 22 | Alimentos, suplementos y bebidas no alcohólicas: no contravenir educación nutricional; no presentarlos como estimulantes ni modificadores del estado físico o mental, salvo reconocimiento; no inducir hábitos nocivos, no afirmar que llenan por sí solos los requerimientos nutricionales, no declarar propiedades que no puedan comprobarse ni utilidad para prevenir, aliviar, tratar o curar | sup, beb | Claims | [OE] | REG-R-003 y REG-P en estas categorías |
| 27 | Productos para disminuir el consumo de nutrimentos: no llamarlos dietéticos; mensajes precautorios | beb, sup | Claims | [OE] | Aplicabilidad |
| 28 | La publicidad de suplementos alimenticios incluye la leyenda que determine la Secretaría en la autorización de la publicidad | sup | Advertencias | [OE] | Qué leyenda aplica |
| 40 | En medicamentos y remedios herbolarios, publicidad a profesionales y a población general (esta, sobre los que no requieren receta y los remedios herbolarios) | med | Público | [OE] | OTC / Rx |
| 41 | Publicidad a población general puede describir enfermedades, diagnóstico, tratamiento… en términos de su registro sanitario y lenguaje adecuado, identificando al emisor | med | Indicaciones | [OE] | Alcance |
| 42 | Publicidad a profesionales solo en medios de ese sector y con clave del registro sanitario | med | Canal | [OE] | Zona de profesionales (bloque D) |
| 43 | Publicidad a población general: ajustarse a las indicaciones aprobadas e incluir «Consulte a su médico» y la precaución correspondiente | med | Indicaciones; advertencias | [OE] | Texto exacto en la ficha |
| 44 | No se autoriza publicidad a población general que presente al medicamento como solución definitiva, sugiera otras sintomatologías, altere la posología, promueva consumo mediante sorteos o canje, use testimoniales que confundan o sin sustento, use caricaturización para menores, u omita las leyendas | med | Claims; posología | [OE] | Aplicación a testimonios y promociones |
| 45 | Remedios herbolarios: efecto sintomático según etiqueta, no curativos, leyenda precautoria | med (remedios) | Claims | [OE] | Si FESA vende remedios herbolarios |
| 50 | Solo los genéricos intercambiables pueden usar GI, «genérico intercambiable» o expresiones que induzcan la idea de sustitutivo del original | med | Claims | [OE] | Uso de «sustituye», «genérico» |
| 51 | En medicamentos solo se menciona calidad si fue reconocida en la autorización | med | Claims | [OE] | Términos de calidad |
| 52, 53, 54 | Equipos médicos, prótesis, órtesis, ayudas funcionales, agentes de diagnóstico, insumos odontológicos, material quirúrgico y de curación y productos higiénicos: publicidad según características y fines del registro; la autoridad especifica en las bases de publicidad si va a población general o a profesionales; mensajes que eviten el autotratamiento cuando se requiera | dis, hig, acc (si aplica) | Claims; advertencias | [OE] | Qué productos de FESA entran |
| 55 | Higiénicos: no promover prácticas nocivas; no atribuir cualidades preventivas, terapéuticas o rehabilitatorias en el tratamiento de enfermedad salvo comprobación plena; precauciones en cavidades corporales o piel | hig | Claims; advertencias | [OE] | REG-M/REG-C en higiene |
| 60, 61, 62 | Perfumería y belleza: leyendas promotoras de higiene y salud; no atribuir cualidades terapéuticas, preventivas o rehabilitatorias, no insinuar modificaciones de proporciones corporales, no presentarlos como indispensables; tratamiento cosmético: apegarse a la finalidad de uso | cos | Claims | [OE] | Alcance de cada término |
| 62 Bis | Aviso (art. 270 de la Ley, según texto del Reglamento) por marca, en formato oficial publicado en el DOF | cos | Autorización | [OE] | Si FESA presenta avisos por marca |
| 76 | Los anunciantes deben obtener, en su caso, la autorización o el aviso sellado por la Secretaría | Todas | Autorización | [OE] | Evidencia de autorizaciones |

#### C.3 Fuentes no verificadas o parcialmente verificadas (Pendiente de validación normativa)

| Referencia | Por qué se menciona | Estado tras la Fase 2 |
|---|---|---|
| Vigencia consolidada de la NOM-141-SSA1/SCFI-2012 | La citan REG-C y REG-M | **Fase 4:** PLATIICA (Secretaría de Economía) la lista como **vigente**; modificación DOF 14-02-2014 leída (afecta el Apéndice A); texto consolidado posterior a 2014 **no obtenido** (§6.10 N-3) |
| Modificaciones posteriores de la NOM-072-SSA1-2012 | Medicamentos y remedios herbolarios | **Fase 4:** PLATIICA la lista como **vigente** (en vigor desde 01-04-2013); no se encontró modificación publicada; **PROY-NOM-072-SSA1-2025** en consulta pública, no vigente (§6.10 N-1, N-2) |
| Criterios y oficios de COFEPRIS (S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014, CAS/1/OR/4/2014, CAS/1/OR/32/2017) | Posible fuente [CO] | **Fase 4: revocados** por el oficio S00/219/2019 (25-06-2019), leído; ya no son fuente [CO] (§6.10 N-10) |
| Guía de preguntas y respuestas del Acuerdo de dispositivos de bajo riesgo; guía de COFEPRIS sobre influencers; comunicado 13/2026 (nuevos lineamientos de publicidad en internet) | Se mencionan en resultados de búsqueda | **Indicios sin verificar**: no se abrieron en la fuente oficial; no se citan como norma |
| NOM-051 y su modificación de 2020 (citada en mensajes de `lint.check`), NOM-131-SSA1-2012 (citada por el código) | Bebidas y fórmulas infantiles | **Pendiente de validación normativa**; las citas del código no se verificaron |
| Farmacopea de los Estados Unidos Mexicanos (FEUM) y suplementos | LGS art. 195 la menciona para medicamentos, dispositivos y demás insumos; **no se asume** que aplica a todas las categorías | **Pendiente de validación normativa** |
| Reglamento de Control Sanitario de Productos y Servicios | La alerta de COFEPRIS lo cita (arts. 25, 169, 173, 174) | **Parcial (Fase 4):** arts. 25, 188 y 195 leídos; discrepancia de fecha de última reforma sin resolver (§6.10 N-7) |
| Información para prescribir (versiones amplia y reducida) | Aparece en requisitos de registro del Reglamento de Insumos | Mencionada; **no se leyó el detalle**; Pendiente de validación normativa |
| LGS art. 79 y arts. 257–260 | Relación con REG-R-002 y con J | Art. 79 de la LGS: **no leído**; arts. 257–260: **no leídos**; Pendiente de validación normativa |
| Ley Federal de Protección al Consumidor | Veracidad de información comercial | **Fase 4:** arts. 32, 34 y 76 Bis leídos (texto con reforma DOF 12-12-2025) (§6.10 N-6) |
| Contraste de las fuentes de C.1 y C.2 con el DOF | Las dos provienen de la Cámara de Diputados | **No se contrastaron con el DOF** (C.4 sí usa DOF y COFEPRIS) |
| Políticas de plataformas de terceros (Google Merchant Center, marketplaces) | Requisitos de canal | No son normas; Pendiente de decisión de FESA [PI/BP] |

#### C.4 Fuentes adicionales verificadas en la Fase 2 (consultadas 2026-12-16)

**Cómo leer.** Cada fila indica qué se leyó y en qué fuente oficial. «Naturaleza» usa las etiquetas del documento. Una norma sobre **etiqueta** o **instructivo** no se vuelve obligación de la **ficha en línea** por existir: esa extensión es **[IJ] de Legal**. Las URL son las consultadas.

| Fuente (nombre oficial; versión; URL) | Numeral | Contenido verificado (síntesis fiel) | Naturaleza | Qué debe interpretar Legal / RS |
|---|---|---|---|---|
| RLGSMP (texto vigente; reforma DOF 08-09-2022; diputados.gob.mx/LeyesBiblio/regley/Reg_LGS_MP.pdf) | 22 Bis | Requiere permiso de la Secretaría (vía COFEPRIS) la publicidad en televisión, cine, **internet y demás plataformas digitales** de alimentos y bebidas no alcohólicas cuando su etiqueta incluya el sistema de etiquetado frontal; los lineamientos de COFEPRIS en el DOF fijan requisitos (no leídos) | [OE] beb | Si FESA vende alimentos o bebidas con sistema frontal |
| Ídem | 78 | Los medios de difusión deben exigir el permiso o aviso y copia certificada de la carátula del registro sanitario vigente (síntesis; texto completo por leer en la fuente) | [OE] | Si FESA actúa como medio de difusión de terceros |
| Ídem | 79 | Requiere permiso la publicidad de suplementos alimenticios, medicamentos y remedios herbolarios, equipos médicos, prótesis, órtesis, ayudas funcionales, agentes de diagnóstico, insumos odontológicos, material quirúrgico y de curación y productos higiénicos (estos dos últimos grupos solo cuando se dirige a la población en general), servicios de embellecimiento y alimentos y bebidas no alcohólicas en internet cuando no se ajusten a los lineamientos del art. 22 Bis (síntesis; fracciones exactas por confirmar en la fuente) | [OE] | Si una ficha de ecommerce es «publicidad» que requiere permiso [IJ] |
| Ídem | 80 | Contenido de la solicitud de permiso: nombre y registro del producto, características de la difusión, proyecto, documentación que sustente las afirmaciones, autorización sanitaria y etiqueta (síntesis) | [OE] | Evidencia que FESA debería conservar |
| Ídem | 86 | Requieren aviso: la publicidad de actividades profesionales y de insumos para la salud cuando se dirija a profesionales. Las fracciones II, III, V y VI están **derogadas** en el texto leído. **El texto leído no menciona cosméticos** | [OE] | Ver C.4, nota de base del aviso de cosméticos |
| Ídem | 87 | El aviso se presenta en formato oficial dentro de los cinco días posteriores al inicio de la difusión, con nombre del producto, registro sanitario, licencia o aviso de funcionamiento, características de la difusión, entre otros | [OE] | A qué casos se aplica |
| Reglamento de Insumos para la Salud (última reforma DOF 24-04-2026; copia COFEPRIS gob.mx/cms/uploads/attachment/file/1100953/Reglamento_de_Insumos_para_la_Salud.pdf; original DOF 04-02-1998, dof.gob.mx nota 4864792) | 24 | Contenido mínimo de etiquetas de medicamentos (denominaciones, ingredientes, fabricante, conservación, caducidad, lote, dosis y vía) y leyendas precautorias y de advertencia, incluidas las de embarazo | [OE] etiqueta | Alcance a la ficha [IJ] |
| Ídem | 33, 34, 35 | Los medicamentos con leyenda de receta solo se venden con receta; no están en libre acceso | [OE] | Base posible de REG-B-001 (condición de venta); no ordena bloquear una ficha |
| Ídem | 69, 70 | Información mínima en envases pequeños, incluidas contraindicaciones | [OE] etiqueta | |
| Ídem | 82, 83 | Equipos médicos, prótesis, órtesis, ayudas funcionales, agentes de diagnóstico, insumos odontológicos, material quirúrgico y de curación, productos higiénicos y otros dispositivos requieren registro; clases I–III por riesgo | [OE] | Qué accesorios son dispositivos |
| Ídem | 97 | Remedios herbolarios: la información publicitaria se limita al efecto sintomático conforme a la etiqueta; nunca curativos | [OE] | Si FESA vende remedios herbolarios |
| Ídem | 206, 207 | Publicidad a profesionales de la salud: aviso con 15 días de anticipación, bajo protesta de decir verdad | [OE] | Zona de profesionales (bloque D) |
| NOM-141-SSA1/SCFI-2012, Etiquetado para productos cosméticos preenvasados (DOF 19-09-2012; modificación DOF 14-02-2014; dof.gob.mx nota 5269348 y 5332692) | 5.1.8.3, 5.1.8.3.2 | Protectores solares: aplicar antes de la exposición y **repetir con frecuencia la aplicación** para mantener la protección | [OE] etiqueta | Aplicación a la ficha [IJ] |
| Ídem | 5.1.9.1, 5.1.9.2, 5.1.9.3 | No incluir declaraciones que no puedan comprobarse; **«No podrán atribuirse a los productos cosméticos, acciones propias de los medicamentos»**; no atribuir propiedades de las que carecen | [OE] etiqueta | Base para REG-M |
| Ídem | Apéndice A: A.1.1.2.1, A.1.1.2.2, A.1.2, A.2.2.1 (texto original) | No declarar protección al 100 % («bloqueador o bloqueante solar», «protección total»); no declarar que no es necesario repetir la aplicación («prevención durante todo el día»); advertir que no constituyen protección al 100 %; FPS mínimo 6 | [OE] etiqueta | Base para REG-C. **Reserva:** la modificación de 2014 reemplazó texto del Apéndice A; no se verificó la redacción consolidada vigente |
| NOM-072-SSA1-2012, Etiquetado de medicamentos y de remedios herbolarios (DOF 21-11-2012; dof.gob.mx nota 5278341; texto original) | 5.12, 6.1.4, 6.1.6.1, 6.1.6.2 | Leyendas de advertencia y precautorias; leyenda de receta («Su venta o dispensación requiere receta médica»); «No se deje al alcance de los niños»; reporte de sospechas de reacción adversa | [OE] etiqueta | Base posible de `LEGEND`; aplicación a la ficha [IJ]. **Pendiente de validación normativa:** modificaciones posteriores a 2012 |
| Ídem | 6.2.1.1 a 6.2.1.7 | Para medicamentos de libre acceso, el instructivo incluye: indicación terapéutica **apegada a la autorizada en el registro**; dosis y modo de empleo; embarazo y lactancia; **contraindicaciones** («situaciones concretas en las que no se debe administrar el medicamento»); precauciones y advertencias; «Si persisten las molestias consulte a su médico» | [OE] etiqueta e instructivo | Base de §6.7 A; alcance a la ficha [IJ] |
| Acuerdo por el que se dan a conocer los Listados de dispositivos médicos de bajo riesgo que requieren registro sanitario, los que no lo requieren y los productos que no son insumos para la salud (DOF 07-07-2025; dof.gob.mx nota 5762237) | Acuerdos Primero y Segundo; Anexos Uno, Dos y Tres | Anexo Uno: listado de dispositivos de bajo riesgo **que sí** requieren registro; Anexo Dos: de bajo riesgo **que no** requieren registro; Anexo Tres: productos que por su naturaleza y uso **no** son insumos para la salud (Anexo Uno: resolución en máximo 20 días hábiles). **No se contó ni se contrastó producto por producto** con el catálogo de FESA | [OE] / [CO] | Si un accesorio de FESA aparece en algún anexo (tarea de RS) |
| COFEPRIS, «Autorización Publicitaria» (gob.mx/cofepris/acciones-y-programas/autorizacion-publicitaria) | — | Describe permiso de publicidad (homoclave COFEPRIS-02-001; para suplementos, insumos para la población general, alimentos y bebidas) y aviso de publicidad (COFEPRIS-02-002; actividades profesionales, insumos a profesionales y **cosméticos por marca**), citando RLGSMP 79–80 y 86–87 y LGS 270. Enumera oficios y lineamientos de criterios (S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014 sobre publicidad digital, CAS/1/OR/4/2014, CAS/1/OR/32/2017) **solo por nombre: su contenido no se leyó** | [CO] | Contenido de los oficios: **Pendiente de validación normativa** |
| COFEPRIS, Alerta sanitaria del 09-02-2026 (productos GAT SPORT; gob.mx/cms/uploads/attachment/file/1055653/Alerta_Sanitaria_GAT_SPORT_09022026.pdf) | — | COFEPRIS afirma que productos ofrecidos en plataformas de comercio electrónico, sitios y aplicaciones con propiedades terapéuticas infringen, entre otros, LGS 212, 215 fr. V, 221 fr. I, 222 y 376, RLGSMP art. 6 fr. I y la falta de permiso de publicidad | [CO] (acto sobre productos específicos) | Indicio de que la autoridad trata los anuncios en línea como publicidad; **no es un criterio general** ni resuelve si la ficha de FESA lo es |

**Nota sobre la base del aviso de cosméticos [IJ pendiente].** La página de COFEPRIS atribuye el aviso de publicidad de cosméticos por marca a los arts. 86–87 del RLGSMP y al art. 270 de la LGS. El texto del art. 86 leído **no enumera cosméticos** (las fracciones que podrían contenerlos aparecen derogadas), y el art. 62 Bis (verificado en C.2) remite al aviso por marca conforme al art. 270 de la Ley. La mesa debe pedir a Legal que determine la base vigente exacta; **este expediente no la resuelve**.

### C.5 Auditoría normativa de la Fase 3 (clasificación A–F)

Clasificación normativa (renombrada en la Fase 4 para no confundirla con los tipos de bloqueo A/B/C): **N-A** obligación expresa; **N-B** depende del producto o contexto; **N-C** criterio o guía de autoridad; **N-D** pendiente de interpretación jurídica; **N-E** política interna; **N-F** práctica editorial o comercial. «Texto verificado» significa que se leyó el texto oficial **descargado** (Cámara de Diputados o DOF) en esta sesión. **La vigencia solo se afirma donde consta la fecha de última reforma del texto leído.**

| Disposición | Clase normativa | Texto verificado en esta sesión | Vigencia demostrada | Aplicación a Ecommerce |
|---|---|---|---|---|
| LGS 194 Bis, 195, 215 fr. V, 221 fr. I, 222, 226, 262, 269, 270, 300, 301, 301 Bis, 306, 307, 310, 311, 312, 376 | N-A/N-B | Sí | Texto consolidado DOF 15-01-2026 | **[IJ] Legal**: si la ficha es publicidad |
| RLGSMP arts. 6, 9 (fr. I, II, III, V), 22 (fr. I–VII), 43 (fr. I–II), 44 (fr. I–IV y VIII), 45 (fr. I–III), 50 (fr. III), 55 (fr. II), 61 (fr. I) | N-A/N-B | Sí (releídos en Fase 3: sus números y fracciones coinciden con las citas del expediente) | Texto consolidado, última reforma DOF 08-09-2022 | [IJ] Legal |
| RLGSMP arts. 2 fr. IX, 4, 5, 7, 11, 20–22 Bis, 27, 28, 40–42, 51–54, 60–62 Bis, 76, 78–80, 86, 87 | N-A/N-B | Sí; 78–79 resumidos; 80 y 87 parcialmente | Ídem | Art. 86: solo fr. I y IV vigentes; no menciona cosméticos |
| Reglamento de Insumos arts. 24, 33–35, 69–70, 82–83, 97, 206–207 | N-A/N-B | Sí | Última reforma DOF 24-04-2026 | Clasificación de dispositivos: AR |
| NOM-141-SSA1/SCFI-2012 (original DOF 19-09-2012): 5.1.8.3, 5.1.9.1–.3, Apéndice A | N-C | Texto original y modificación DOF 14-02-2014 | **Vigente** (PLATIICA, 2026-12-16); apéndice consolidado sin verificar | Etiquetado; su traslado a ficha en línea es [IJ] |
| NOM-072-SSA1-2012 (original DOF 21-11-2012): 5.12, 6.1, 6.2.1.1–6.2.1.7 | N-C | Texto original | **Vigente** (PLATIICA); PROY-NOM-072-SSA1-2025 = proyecto, no vigente | Etiquetado de medicamentos |
| Acuerdo DOF 07-07-2025 (dispositivos de bajo riesgo) | N-C | Sí (anexos; conteo no verificado) | Vigencia por fecha | AR determina productos de FESA |
| Página COFEPRIS «Autorización Publicitaria»; alertas 09-02-2026 y 31-10-2025; oficio S00/219/2019 | N-C | Leídas | Fecha de consulta 2026-12-16 | Oficios de 2014 y 2017 **revocados**; guías vigentes no leídas |
| LFPC 32, 34, 76 Bis; Reglamento de Control Sanitario (25, 188, 195) | N-A/N-B | Sí | LFPC texto con reforma 12-12-2025; Reglamento: fecha de reforma sin resolver | LFPC aplica al comercio electrónico |
| LGS 79 y 257–260; FEUM; NOM-051; NOM-131; información para prescribir | — | **No leídos** (FEUM 14.0: solo el título del aviso DOF 20-08-2026) | — | Pendiente |

Los **numerales de las tablas de FPS** y la lista de ACC_DISP del código **no tienen fuente documental asociada**; se tratan como [PI] hasta que RS aporte fundamento.

### Anexo K. Trazabilidad de fuentes (Fase 4; fecha de consulta 2026-12-16)

**Tipos:** **OC** = fuente oficial consultada directamente; **OL** = fuente oficial localizada, no consultada íntegramente; **S** = fuente secundaria (contexto, no fundamento); **PA** = pendiente de acceso; **IV** = interpretación que requiere validación. «Fecha» es la de publicación o última reforma indicada en la fuente, **no** la de consulta.

| Fuente | Autoridad | URL | Fecha (publicación / última reforma) | Artículos o numerales consultados | Estado de vigencia verificado | Tipo | Dónde se usa |
|---|---|---|---|---|---|---|---|
| Ley General de Salud | Cámara de Diputados | https://www.diputados.gob.mx/LeyesBiblio/pdf/LGS.pdf | Reforma 15-01-2026 | 194 Bis, 195, 215, 221, 222, 226, 262, 269–270, 300–301, 301 Bis, 306–307, 310–312, 376 | Texto vigente de la fuente; sin contraste con el DOF | OC (parcial) | §6.10 N-4 |
| RLGSMP | Cámara de Diputados | https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LGS_MP.pdf | Reforma 08-09-2022 | 6, 9, 22, 22 Bis, 43–45, 50, 55, 61, 78–80, 86–87 | Idem | OC (parcial) | §6.10 N-5 |
| LFPC | Cámara de Diputados | https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPC.pdf | Reforma 12-12-2025 | 32, 34, 76 Bis | Texto vigente de la fuente | OC (parcial) | N-6 |
| Reglamento de Control Sanitario de Productos y Servicios | Secretaría de Salud (copia en gob.mx) | https://www.gob.mx/cms/uploads/attachment/file/1036553/Reglamento_Productos_y_Servicios.pdf | 09-08-1999; la copia dice reforma 12-02-2016; COFEPRIS lista 08-09-2022 | 25, 188, 195 (y 168 localizado) | **No resuelto** (discrepancia de fechas) | OC (parcial) | N-7 |
| Reglamento de Insumos para la Salud | Secretaría de Salud (copia en gob.mx) | https://www.gob.mx/cms/uploads/attachment/file/1100953/Reglamento_de_Insumos_para_la_Salud.pdf | Reforma 24-04-2026 (según la copia consultada) | 24, 33–35, 69–70, 82–83, 97, 206–207 | Texto vigente de la fuente | OC (parcial) | N-8 |
| NOM-141-SSA1/SCFI-2012 | Salud/Economía | https://dof.gob.mx/nota_detalle.php?codigo=5269348&fecha=19%2F09%2F2012 | DOF 19-09-2012 | 5.1.8.3, 5.1.9.1–.3, Apéndice A (A.1, A.2, A.3.1–.3.3, Tabla 1) | **Vigente** (PLATIICA); apéndice consolidado sin verificar | OC | N-3 |
| Modificación NOM-141 | Salud/Economía | https://dof.gob.mx/nota_detalle.php?codigo=5332692&fecha=14%2F02%2F2014 | DOF 14-02-2014 | 5.1.1, 5.1.10.2.2, 5.2.6, 5.3.1, 5.3.7.18, Apéndice A.4 | Modificación publicada | OC | N-3 |
| Ficha NOM-141 | Secretaría de Economía (PLATIICA) | https://platiica.economia.gob.mx/normalizacion/nom-141-ssa1-scfi-2012/ | Entrada en vigor 18-12-2012; revisión sistemática 2022 | — | **Vigente** | OC | N-3 |
| NOM-072-SSA1-2012 | Salud/COFEPRIS | https://www.gob.mx/cms/uploads/attachment/file/745131/NOM-072-SSA1-2012.pdf (copia en gob.mx leída en la Fase 2) | DOF 21-11-2012 | 5.12, 6.1, 6.2.1.1–6.2.1.7 | **Vigente** (PLATIICA, en vigor 01-04-2013) | OC | N-1 |
| Ficha NOM-072 | Secretaría de Economía (PLATIICA) | https://platiica.economia.gob.mx/normalizacion/nom-072-ssa1-2012/ | Revisión sistemática febrero 2022 («Modificación») | — | **Vigente** | OC | N-1 |
| PROY-NOM-072-SSA1-2025 | COFEPRIS | https://platiica.economia.gob.mx/wp-content/uploads/sites/2/historialdocumental/PROY-NOM-072-SSA1-2025.pdf; índice DOF 05-01-2026 | Aviso 05-01-2026 | 3.20, 5.33.2.1.4–5, 14.1, transitorio | **Proyecto en consulta; no vigente** | OC (parcial) | N-2 |
| Acuerdo dispositivos de bajo riesgo | Secretaría de Salud | https://dof.gob.mx/nota_detalle.php?codigo=5762237&fecha=07%2F07%2F2025 (leído en la Fase 2) | 07-07-2025 | Anexos Uno–Tres | Vigente por fecha; conteo no verificado | OC (Fase 2) | N-9 |
| COFEPRIS Autorización Publicitaria | COFEPRIS | https://www.gob.mx/cofepris/acciones-y-programas/autorizacion-publicitaria | — | — | Página consultada 2026-12-16 | OC | N-10 |
| Oficio S00/219/2019 (revocación de criterios) | COFEPRIS | https://www.gob.mx/cms/uploads/attachment/file/489013/REVOCACI_N_DE_LINEAMIENTOS_CRITERIOS_DE_PUBLICIDAD.PDF | 25-06-2019 | Resolución primera | Revoca 7 oficios | OC | N-10 |
| Alerta sanitaria 31-10-2025 | COFEPRIS | https://www.gob.mx/cms/uploads/attachment/file/1034684/Alerta_Sanitaria_Com._Ilegal_Med._31102025.pdf | 31-10-2025 | Texto principal | Vigente como alerta (no es norma) | OC (parcial) | N-10 |
| Alerta COFEPRIS 09-02-2026 | COFEPRIS | https://www.gob.mx/cms/uploads/attachment/file/1055653/Alerta_Sanitaria_GAT_SPORT_09022026.pdf (Fase 2) | 09-02-2026 | — | — | OC (Fase 2) | N-10 |
| Aviso de riesgo 03-05-2024 | COFEPRIS | https://www.gob.mx/cms/uploads/attachment/file/913763/Aviso_de_Riesgo_venta_de_medicamentos_en_sitios_web_03052024.pdf | 03-05-2024 | — | — | OL | N-10 |
| FEUM 14.0 (aviso de venta) | Secretaría de Salud | https://dof.gob.mx/nota_detalle.php?codigo=5796713&fecha=20%2F08%2F2026 | DOF 20-08-2026 | Título del aviso | Entrada en vigor no confirmada en texto leído | OL | N-11 |
| NOM-001-SSA1-2020 | Salud | (DOF) | — | — | — | OL | N-11 |
| NOM-051 y NOM-131 | Salud/Economía | — | — | — | — | PA | N-12 |
| Lista de categorías reales de FESA | FESA | — | — | — | — | PA | N-13 |
| Medios secundarios (prensa, agregadores) usados solo para ubicar fuentes | Varias | — | — | — | No son fundamento | S | — |

**Interpretaciones que requieren validación (IV):** aplicabilidad de LGS 301/310 y RLGSMP 78–80, 87 a la ficha de comercio electrónico (D-01); aplicabilidad de NOM-141 y NOM-072 (regulan etiquetas) a las fichas; alcance de la alerta COFEPRIS 31-10-2025 sobre «no publicitar» medicamentos en sitios web.

### Anexo D. Glosario

| Término | Significado en este expediente |
|---|---|
| Aprobación | Decisión registrada de una autoridad facultada de FESA. Hoy, ningún control tiene |
| Advertencia | Aviso que no impide exportar |
| Aviso (publicidad) | Trámite ante la Secretaría de Salud en lugar de autorización, según el reglamento (LGS art. 301 bis) |
| Bloqueo | No se genera la descripción ni se exporta la fila |
| Catálogo / PDP | Ficha de producto en la tienda en línea |
| Claim | Afirmación de beneficio o propiedad |
| Confirmación de fuente | Declaración humana de que el texto viene del empaque, o de que un medicamento es OTC |
| Control | Regla de SmartCatalog (47) |
| Criterio | Decisión institucional aprobada que respalda uno o más controles |
| Evidencia | Documento que respalda una afirmación o una aprobación |
| Familia | Grupo de controles por prefijo (REG-P, C, M, A, X, D, E, B, F, I, R) |
| FAQ | Preguntas frecuentes |
| Matriz maestra | Índice operativo de criterios aprobados (nivel 2) |
| OTC | En este expediente: medicamento de venta libre, según declaración humana; su equivalencia legal está pendiente |
| Pendiente de validación normativa | No verificado en fuente oficial |
| Retención | El texto queda guardado y no se publica |
| Responsable Sanitario | Figura regulada de establecimientos; su alcance sobre fichas en línea es **Por definir en FESA / Pendiente de validación normativa** |

### Anexo E. Evidencias que conviene reunir antes de la mesa

1. Inventario de SKU por categoría y subcategoría.
2. Muestras de ficha por categoría (2 conformes, 1 problemática, 1 ambigua).
3. Registros sanitarios de medicamentos y dispositivos; autorizaciones o avisos de publicidad existentes.
4. Insertos y etiquetas por categoría.
5. Listado de términos y ejemplos reales (verdaderos y falsos positivos) por familia.
6. Documentos de FESA sobre políticas, facultades y organigrama.
7. Criterios o comunicados de COFEPRIS que Regulatorio ya utilice (**ninguno verificado aquí**).
8. Volumen mensual de altas y cambios de ficha.
9. Casos previos de observación de autoridad o de quejas, si existen.

### Anexo F. Formato de registro de acuerdos (propuesto)

| Campo | Contenido |
|---|---|
| ID del acuerdo | Secuencial |
| Fecha y sesión | |
| Criterio o control (ID) | Ej. REG-M-005 |
| Tema y bloque | A–J |
| Clasificación del acuerdo | Decisión / recomendación / hipótesis / pregunta pendiente |
| Resultado | Aprobado / Aprobado con condiciones / Modificar y volver a revisar / Rechazado / Pendiente de evidencia / Pendiente de interpretación / Fuera de alcance |
| Fundamento y etiqueta | [OE]/[CO]/[IJ]/[PI]/[BP] y referencia (Anexo C) |
| Categorías y campos | |
| Tratamiento en SmartCatalog | Vocabulario de la sección «Cómo leer» |
| Excepciones y quién las concede | |
| Evidencia | Documento y ubicación |
| Responsable que decide | Nombre, cargo y facultad (**Por definir en FESA**) |
| Vigencia y fecha de revisión | |
| Versión del documento y de la matriz | |
| Pendientes | Responsable y fecha |

### Anexo G. Auditoría de discrepancias e inconsistencias (Fase 2)

**Qué es.** Registro de las 13 discrepancias del borrador 1, auditadas una por una contra los documentos y el código, más los hallazgos nuevos de la Fase 2 (14–26). **No se eliminó ningún hallazgo** para aparentar consistencia; cuando una descripción previa resultó imprecisa, se corrige y se explica (hallazgo 3). Esta fase **solo modifica este expediente**: las correcciones a otros documentos o al código se **recomiendan**, no se aplican.

**Estados:** **Corregido** (la discrepancia estaba en este expediente y se corrigió con evidencia) · **Confirmado** (existe y está verificada; no es un error de este documento) · **Pendiente de fuente** (falta un texto oficial) · **Pendiente de interpretación jurídica** (decide Legal) · **Pendiente de decisión sanitaria** (decide RS / Regulatorio) · **Pendiente de decisión institucional** (decide FESA).

**Afecta a:** I = interpretación regulatoria · S = comportamiento de SmartCatalog · D = solo documentación.

| N.º | Discrepancia | Archivos / secciones | Información correcta y evidencia | Afecta | Corrección recomendada y quién | Estado |
|---|---|---|---|---|---|---|
| 1 | La propuesta v2 dice «en cinco ideas» y enumera seis | `PROPUESTA_GOBIERNO_REGULATORIO_FESA.md`, sección 1, línea 40 | El archivo dice «La propuesta, en cinco ideas:» y numera 1 a 6 (leído) | D | Cambiar «cinco» por «seis» en la propuesta; edición directa y editorial, fuera del alcance de esta fase | **Confirmado** |
| 2 | v1 y v2 con la misma fecha; encabezado cita `89c608c`, el documento se confirmó después (`c6e2544`) | Propuesta: encabezado y tabla de versiones | Ambas versiones 2026-12-16; `89c608c` es la base de código, no del documento | D | Aclarar al aprobar la versión; edición directa; la versión «aprobada» la fija FESA | **Confirmado** |
| 3 | «La especificación habla de 45 controles y v48.17» | `MATRIZ_REGULATORIA_ESPECIFICACION.md`, líneas 3 y 6 | **Descripción previa imprecisa (corregida).** La especificación sí dice **47** controles («45 originales y 2 ya existentes: REG-E-001 y REG-B-001») y trae una sección «Actualización v48.19». Lo desactualizado es solo la etiqueta «Implementación: `js/regulatory.js` (v48.17)» | D | Actualizar la etiqueta de versión; directa y editorial | **Corregido** (descripción) / **Confirmado** (etiqueta) |
| 4 | 45 frente a 47: dos controles sin inventariar | Auditoría y especificación | Conteo 47 verificado en `regulatory.js`; ya documentado en ambos | D | Ninguna | **Confirmado** |
| 5 | REG-C: matriz cos+hig; el aviso opera solo en cos | `regulatory.js`; `logic.js` (lint solo si `id==='cos'`); matriz | Higiene: descarte de FAQ sin aviso | S, I | La mesa decide el alcance en higiene (P-05) | **Pendiente de decisión institucional** |
| 6 | REG-M: misma asimetría | Ídem (CON-013 `categorias:['cos']`) | Ídem | S, I | Ídem | **Pendiente de decisión institucional** |
| 7 | Los seis REG-F dicen «…y advertencias»; REG-F-beb no retiene «Advertencias» | `regulatory.js`; Anexo A | REG-F-beb retiene Modo de consumo, Beneficio principal, Beneficios y Dirigido a. Las otras categorías retienen Precauciones o Advertencias | S, D | Alinear nombre y campos, o documentar la diferencia | **Pendiente de decisión sanitaria** (¿debe retenerse Advertencias en bebidas?) |
| 8 | «Prohibido (propuesto)» convive con tipo «advertencia» | Matriz; `clasificacion` | Etiqueta de clasificación ≠ tipo de control (no bloquea) | D, I | Renombrar la etiqueta para evitar lectura de bloqueo | **Pendiente de decisión institucional** |
| 9 | El código cita NOM-141 sin numerales | `regulatory.js`; REG-C y REG-M | Se leyó el texto original de la NOM (5.1.8.3, 5.1.9.2, A.1.1.2.1, A.1.1.2.2); la NOM regula la **etiqueta**; el Apéndice A fue modificado en 2014 y no se verificó el consolidado | I | Acreditar numerales tras confirmar vigencia (RS); decidir aplicación a la ficha (Legal) | **Pendiente de fuente** (vigencia) / **Pendiente de interpretación jurídica** (aplicación) |
| 10 | REG-P aplica a todas las categorías | Matriz; `lint` | Un mismo término se trata igual en medicamentos con indicación registrada y en suplementos (RLGSMP 22) | I, S | La mesa decide por categoría (§6.7 D) | **Pendiente de interpretación jurídica** |
| 11 | Retener «Advertencias» sin confirmar empaque puede dejar una ficha sin advertencias | REG-F | Ver §6.7 B y P-03 | S, I | Decidir si la falta de confirmación impide publicar el producto | **Pendiente de decisión sanitaria** |
| 12 | No hay control de contraindicaciones | Los 47; `content.js` | Confirmado; el campo se publica incluso con OTC = No | S, I | Ver §6.7 A y P-01/P-02 | **Pendiente de decisión sanitaria** |
| 13 | El Reglamento de Insumos no se obtuvo; DOF no accesible | Anexo C.3 | **Corregido:** se leyó el Reglamento de Insumos (copia COFEPRIS, última reforma DOF 24-04-2026) y varias notas del DOF (C.4). Persiste: contraste con el DOF de C.1 y C.2 | I | Contrastar C.1 y C.2 con el DOF | **Corregido** (RIS) / **Pendiente de fuente** (contraste DOF) |
| 14 | Encabezado del plan de pruebas desactualizado | `PLAN_PRUEBAS_REGRESION.md`, línea 4 | Dice «v48.17: 760 pruebas… (v48.19; antes 739 en v48.17)»: mezcla de versiones | D | Reescribir el encabezado | **Confirmado** |
| 15 | Registro de cambios titulado «v48.17, sin commit» | `REGISTRO_CAMBIOS_EVOLUCION.md`, línea 1 | El contenido se confirmó después | D | Actualizar el título | **Confirmado** |
| 16 | Severidad: «advertencia» en matriz y `error` en el evaluador | `regulatory.js`; `seo.js` CON-010; `content.js` CLM-001; `quality.js` | CON-010 y CLM-001 declaran `error`; `language-claim` se emite como error; la matriz dice «advertencia… no impide exportar». No se verificó en ejecución qué flujos tratan la fila con error | S | Alinear lectura y etiquetas; no cambiar comportamiento sin aprobación | **Pendiente de decisión institucional** |
| 17 | La matriz dice «cualquier campo»; `lint()` omite campos de copia literal | `MATRIZ_REGULATORIA_COMPLETA.md`; `logic.js` | `lint` omite `select`, `raw`, `sentence`; REG-R omite solo `select` y `raw` | S, I | P-06: decidir si un claim en un campo «copiado del empaque» exige revisión | **Corregido** (expediente) / **Pendiente de decisión institucional** |
| 18 | REG-E-001: el nombre dice «enfermedad»; el patrón detecta siete nombres | Matriz; `logic.js` ACC_MED | Patrón: várices, flebitis, trombosis, artritis, artrosis, hernia, lumbalgia. **El borrador 1 describía mal el control**; ya corregido | S, I | P-04: definir conjunto o criterio por contexto | **Corregido** (expediente) / **Pendiente de decisión sanitaria** |
| 19 | La auditoría ubica REG-E-001 en «lint, quality.js» y el texto en «quality.js y content.js» | `GOBIERNO_REGULATORIO_AUDITORIA.md` | La matriz: «lint (quality.js language-medical; content.js lista de términos)» | D | Unificar redacción | **Confirmado** |
| 20 | Contraindicaciones, población y leyendas se publican sin importar el OTC (solo Indicaciones y Posología se retienen) | `logic.js` `gateSource`; `LEGEND` | Leído en el código | S, I | P-02 | **Pendiente de decisión sanitaria** |
| 21 | Reglas regulatorias fuera de los 47 y leyendas «aprobadas» sin evidencia | SEG-001/002/003, COH-C02, `LEGEND`, `lint.check` | Ver §6.4 | S, I | P-07, P-09 | **Pendiente de decisión institucional** |
| 22 | Citas normativas del código (NOM-051 modificación 2020, NOM-131-SSA1-2012, tabla de FPS) no verificadas | `logic.js` mensajes | Solo el FPS mínimo 6 coincide con la NOM-141 original (A.2.2.1) y con reserva de vigencia | I | Verificar fuentes | **Pendiente de fuente** |
| 23 | El campo OTC mezcla «venta libre» con «se puede anunciar al público» | Etiqueta del campo; `gateSource` | Dos conceptos legales distintos (LGS 226 y 310) | S, I | P-10 | **Pendiente de interpretación jurídica** |
| 24 | La base del aviso de publicidad de cosméticos: COFEPRIS cita RLGSMP 86–87; el texto del art. 86 leído no menciona cosméticos | C.4; C.2 art. 62 Bis | Ver nota de C.4 | I | Legal determina la base vigente | **Pendiente de interpretación jurídica** |
| 25 | El patrón de REG-C-001 es más amplio que su nombre; REG-M-005 detecta «cicatriz/cicatrices» | `regulatory.js`; tabla de patrones | `\bbloqueador(?:es)?\b\|\bbloqueante(?:s)?\b`; `\bcicatriz\w*` | S, I | La mesa decide si «cicatriz» (apariencia) es claim | **Pendiente de decisión sanitaria** |
| 26 | Errores del propio expediente (borrador 1): art. 3 fr. IX (era 2 fr. IX), REG-E-001, «cualquier campo», NOM-141/Reglamento de Insumos «sin obtener», omisión de RLGSMP 78–80 y 86–87 | Este documento | Corregidos en esta fase con las fuentes de C.4 | D, I | Ninguna adicional | **Corregido** |

**Cuál es la referencia.** Para la lista de controles: `js/regulatory.js` versión 2 y `docs/MATRIZ_REGULATORIA_COMPLETA.md` (generada del código). Ninguna se considera aprobada.

### Anexo I. Hallazgos de la auditoría independiente (Fase 3)

Escala: **Crítico** (impide declarar el expediente listo para mesa institucional o expone riesgo sanitario/legal sin control), **Alto**, **Medio**, **Bajo**. «Decisión» = requiere decisión institucional de FESA. «Cambio técnico» = podría requerir cambio de SmartCatalog **solo después** de esa decisión; ninguno se ejecuta aquí.

| ID | Sev. | Hallazgo | Evidencia y ubicación | Impacto | Especialista | Recomendación | Decisión | Cambio técnico |
|---|---|---|---|---|---|---|---|---|
| F3-01 | **Alto** | OTC = Sí con receta = Sí **no se detecta**; con OTC = Sí prevalece el perfil `med-otc` y se publican indicaciones y posología | Ejecución de solo lectura de `buildMg` con datos sintéticos; `logic.js` `perfilOf`, `buildMg`; `content.js` COH-C02, SEG-001 | Posible publicación de usos de un producto con receta | Legal, RS | Mesa define el tratamiento (T1, §7.5); **no desarrollar antes** | Sí | Posible |
| F3-02 | **Alto** | Contraindicaciones sin control: se publican con cualquier fuente, bajo un encabezado combinado «Contraindicaciones y advertencias»; una importación puede llenarlas si están vacías | `logic.js` (med, `FUENTE_KEYS`); `bulk.js` `PROTECTED` | Omisión o texto no cotejado | RS, AR | Criterio por clasificación (§6.9.1) | Sí | Posible |
| F3-03 | Medio | El expediente decía «protegido contra importaciones» y «la receta la declara una persona»; era impreciso (la importación llena vacíos; la receta también se infiere de texto por reglas) | `bulk.js`, `logic.js` (parseReceta, lectura de texto) | Subestimar rutas de entrada del dato | Catálogo | **Corregido** en §3, Bloque E, §6.7 y principio 3 | No | No |
| F3-04 | Medio | El expediente describía REG-B-001 como bloqueo con receta = Sí; el código bloquea con receta **sin declarar** | `logic.js` `buildMg` línea 1345 | Interpretación inversa del control | Legal, RS | **Corregido** en §6.3 y §6.7 C | No | No |
| F3-05 | **Alto** | Plantillas y leyendas publicadas en toda ficha (dosis, conservación, responsabilidad, «no es un medicamento»); el código las llama «aprobadas» sin evidencia | `LEGEND` en `logic.js`; SEG-003 | Texto legal/sanitario inexacto en ciertos perfiles (OTC, cadena de frío) | Legal, RS, AR | Aprobar o retirar cada plantilla (T3) | Sí | Posible |
| F3-06 | Medio | «No impide exportar» solo es cierto con ajustes por defecto: `excLenguaje` y `incIA` condicionan la exportación; no figuran en el expediente ni en la matriz | `logic.js` `magentoBatch`; `magento-readiness.js` MR-004/005 | Estado real de bloqueo desconocido para Legal | Legal, RS | **Corregido** parcialmente («Cómo leer», §6.8); decidir si deben ser obligatorios | Sí | Posible |
| F3-07 | Medio | «Los claims en campos de copia literal no se evalúan» era demasiado absoluto: CLM-001/002 y `faqClaim` recorren el texto ya publicado; el texto retenido no se recorre | `content.js`, `logic.js` | Falso sentido de ausencia o de cobertura | RS | **Corregido** (P-06, §6.3) | No | No |
| F3-08 | Medio | `scanRed` de meta/alt no corre si la estructura meta está confirmada | `logic.js` | Claims posteriores a la confirmación sin revisión | RS | Que la mesa decida si la confirmación de estructura cubre el contenido | Sí | Posible |
| F3-09 | Medio | `ACC_DISP` y su aviso («COFEPRIS reclasificó… no pude ver el listado») sin fuente verificable | `logic.js` línea 462 y 1460 | Mensaje de apariencia oficial sin respaldo | AR | Aportar fuente o reformular | Sí | Posible |
| F3-10 | Medio | Tabla de nivel por FPS y mensaje «tabla de la norma» sin numeral; no verificado en esta fase | `logic.js` `nivelPorFps` | Cita implícita sin respaldo | RS | Identificar norma y numeral | Sí | Posible |
| F3-11 | Bajo | Palabras «vacías» como «seguro», «exacto», «responsable» o «máximo» pueden tocar sentido sanitario | `logic.js` `RED.vacio` | Falsos positivos o lectura de criterio sanitario | Calidad, RS | Aclarar su carácter de estilo | No | No |
| F3-12 | Medio | Fichas por control: celdas «¿Está bien planteado?», «Tratamiento» y «Comportamiento propuesto» son plantillas por familia | §6.2 | Extensión confundida con profundidad | Legal, RS | **Divulgado** en §6.2; análisis individual pendiente | No | No |
| F3-13 | Medio | REG-D-004 («diagnóstico») puede coincidir con «agentes de diagnóstico» legítimos; REG-A aplica a todas las categorías aunque algunos términos sean de categoría | `regulatory.js` | Falsos positivos | RS | Mesa revisa patrón | Sí | Posible |
| F3-14 | Medio | `rules.js` genera un «documento de reglas para Asuntos Regulatorios» a partir del código; puede leerse como criterio aprobado | `rules.js` | Confusión nivel 1/nivel 3 | AR | Rotularlo como informativo y no aprobado | Sí | Posible |
| F3-15 | Bajo | El diccionario ATC tiene «fuente, nombre y fecha» de verificación: precedente útil, pero el «área» no es clasificación sanitaria | `clasif.js` | Mal uso del campo | AR | Tomar como modelo de evidencia, no como criterio | No | No |
| F3-16 | Medio | `complementEligible` protege recomendaciones de medicamentos con receta pero depende de F3-01 y no está en la matriz | `logic.js`, `catalog.js` | Regla protectora sin respaldo | RS | Incorporarla al marco único | Sí | No |
| F3-17 | **Crítico** | Pendiente de interpretación jurídica si la ficha de ecommerce es «publicidad» (LGS 310 y RLGSMP 43–45) | C.1–C.5; G#2 | Determina la base de la mayoría de controles | Legal | Decisión de Legal antes de la mesa | Sí | No |
| F3-18 | **Crítico** | Responsables, facultades y suplencias de FESA sin definir; 47/47 controles «Sin aprobar» | `regulatory.js`; Anexo H | No existe ruta de aprobación | Dirección, Legal | Definir antes de la mesa | Sí | No |
| F3-19 | **Alto** | ~~Vigencia consolidada de NOM-141 y NOM-072 no demostrada~~ **Fase 4: corregido documentalmente.** PLATIICA las lista como vigentes; falta el texto consolidado del Apéndice A de NOM-141 | C.4, C.5, §6.10 | Vigencia ahora acreditada en fuente oficial secundaria a la ley (Economía) | AR | Obtener Apéndice A consolidado | Sí | No |
| F3-20 | Medio | ~~Criterios y oficios de COFEPRIS no leídos~~ **Fase 4: cerrado.** Revocados por el oficio S00/219/2019 (leído) | C.4, §6.10 N-10 | Dejan de ser fundamento | AR | Identificar guías vigentes de COFEPRIS | Sí | No |
| F3-21 | **Alto** | Advertencias de empaque retenidas por falta de confirmación pueden **no publicarse** (REG-F); decisión sanitaria sobre qué es preferible | `logic.js` `gateSource`; REG-F | Omisión de una advertencia presente en el empaque | RS | §6.9.2: decisión sanitaria, sin solución técnica previa | Sí | Posible |

**Resumen:** Críticos 2 (F3-17, F3-18); Altos 5 (F3-01, F3-02, F3-05, F3-19, F3-21); Medios 12; Bajos 2. Siguen vigentes los 26 hallazgos del Anexo G. Esta escala es del auditor; no la fijó FESA.

### Anexo H. Registro de limitaciones y de cambios de la Fase 2

**Limitaciones (qué no se hizo o no se pudo hacer).**
1. No se ejecutó SmartCatalog con datos reales; la lectura de comportamiento se hizo sobre el código y la matriz. Las 760 pruebas automáticas usan datos sintéticos y **no** validan criterios institucionales.
2. C.1 y C.2 provienen de la Cámara de Diputados y no se contrastaron con el DOF.
3. *(Superada en la Fase 4: ver Anexo H ter.)* La vigencia de NOM-141 y NOM-072 se consultó en PLATIICA el 2026-12-16.
4. *(Superada en la Fase 4.)* Criterios COFEPRIS revocados; LFPC y parte del Reglamento de Control Sanitario leídos; FEUM y NOM-051/131 siguen sin leerse.
5. Los arts. 78 y 79 del RLGSMP se resumen; el art. 80 y el 87 parcialmente; antes de usarlos como fundamento se debe leer el texto completo.
6. No se verificó cuántos y cuáles productos de FESA están en los anexos del Acuerdo DOF 07-07-2025.
7. No se determinó si una ficha de ecommerce es «publicidad»: es [IJ] de Legal.
8. Los nombres, facultades y suplencias de responsables siguen **Por definir en FESA**.

**Cambios de la Fase 2 en este expediente** (único archivo modificado): encabezado y alcance; §1; fichas REG-C-001 a 004, REG-M-005, REG-M-007, REG-E-001 y REG-I-001; «campo evaluado» de 38 fichas; nuevas §6.3 a §6.7 y §7.4; C.3 reescrito, C.4 nuevo; Anexo G reescrito (26 hallazgos con seis estados); este Anexo H. **No se modificó** código, matriz, los 47 controles ni ningún otro archivo; no hubo operación Git de escritura.

### Anexo H bis. Limitaciones y cambios de la Fase 3

**Limitaciones de la Fase 3 (adicionales a las de la Fase 2).**
1. **Lectura íntegra:** propuesta v2, auditoría, matriz completa, especificación, plan de pruebas, registro de cambios y `regulatory.js`; bloques A–J del expediente. **No íntegra:** las 47 fichas del §6.2 se verificaron por script contra `regulatory.js` y se revisaron por muestreo y vista filtrada; `logic.js`, `content.js`, `seo.js`, `quality.js`, `magento-readiness.js`, `bulk.js`, `ai.js`, `knowledge.js`, `clasif.js` y `rules.js` se inspeccionaron **por búsqueda dirigida**, no línea por línea; `anomalies.js`, `familias.js`, `health.js`, `score360.js`, `structured.js`, `canonical.js` y `normalization.js` no se inspeccionaron.
2. El comportamiento OTC/receta se verificó con una ejecución de solo lectura y datos sintéticos; no se ejecutó con datos reales ni se modificó ningún archivo.
3. Se contrastaron con el texto oficial las citas del RLGSMP (6, 9, 22, 43, 44, 45, 50, 55, 61); las demás conservan el estado de la Fase 2.
4. No se leyeron las plantillas CMP, FT, DES, PRE, CLA una por una.
5. La clasificación Crítico/Alto/Medio/Bajo es del auditor.

**Cambios hechos en el expediente (único archivo modificado):** encabezado a borrador 3; «Cómo leer» (advertencias y ajustes de exportación); principio 3 (procedencia de receta); §3 (contraindicaciones); §6.2 (advertencia de plantillas por familia); §6.3 (REG-B-001 y P-06); §6.7 (contraindicaciones, REG-B-001); §7.5 nuevo; §6.8 y §6.9 nuevos; Anexo C.5 nuevo; Anexo I nuevo; este Anexo H bis; línea de preparación en §1; Bloque H §5. **No se modificó** código, matriz, pruebas, los 47 controles, CSV de 104 columnas, JSON-LD, Magento ni otro archivo; no hubo commit, push, merge ni cambio de rama.

**Autoevaluación de preparación (no es aprobación):** **B. Listo para revisión técnica preliminar.** No se declara C: persisten los críticos F3-17 y F3-18 y los altos F3-01, F3-02, F3-05, F3-19 y F3-21.

---

### Anexo H ter. Limitaciones y cambios de la Fase 4 (2026-12-16)

**Qué se hizo.** Se investigaron fuentes oficiales (DOF, Cámara de Diputados, gob.mx, PLATIICA de la Secretaría de Economía, COFEPRIS); se regeneró el §6.2 con 47 fichas individuales de 22 campos; se añadieron §6.8 bis, §6.10 a §6.19, §7.6 y el Anexo K; se reordenaron las secciones 6.x; se renombraron las clases normativas del Anexo C.5 a N-A…N-F; se actualizaron F3-19 y F3-20 y los pendientes obsoletos.

**Qué quedó verificado (consultado el 2026-12-16).** Vigencia de NOM-141 y NOM-072-SSA1-2012 según PLATIICA; PROY-NOM-072-SSA1-2025 como proyecto en consulta (DOF 05-01-2026), no vinculante; modificación de NOM-141 (DOF 14-02-2014); LGS 301, 306, 310–312; RLGSMP 6, 9, 22, 22 Bis, 43–45, 50, 55, 61, 78–80, 86, 87; LFPC 32, 34, 76 Bis; Reglamento de Control Sanitario 25, 188, 195; revocación de los criterios COFEPRIS por el oficio S00/219/2019; alerta sanitaria del 31-10-2025.

**Qué sigue pendiente.** Texto consolidado del Apéndice A de NOM-141 posterior a 2014; discrepancia de fecha de última reforma del Reglamento de Control Sanitario (gob.mx 12-02-2016 frente a COFEPRIS 08-09-2022); NOM-051 y NOM-131 (no consultadas); FEUM 14.0 y NOM-001-SSA1-2020 (solo localizadas); aviso de riesgo COFEPRIS 2024 y guías vigentes de COFEPRIS (no leídas); información para prescribir; nutrición especializada; contraste de LGS, RLGSMP y Reglamento de Insumos con el DOF (los textos vienen de copias de la Cámara de Diputados y de gob.mx).

**Limitaciones.** (1) En el §6.2 los campos 18 a 20 de cada ficha son texto de la familia, no análisis propio del control. (2) Los 12 casos del §6.17 son sintéticos y se ejecutaron en modo lectura; no sustituyen pruebas con datos reales. (3) No se ejecutó la suite `npm test` en esta fase, porque no se tocó código. (4) Ninguna recomendación del expediente está aprobada por FESA; los 47 controles siguen «Sin aprobar». (5) La interpretación de si una ficha de ecommerce es «publicidad» (F3-17) sigue siendo decisión de Legal.

**Autoevaluación de preparación (no es aprobación):** **B. Listo solo para revisión técnica preliminar.** No se declara listo para mesa institucional: persisten los críticos F3-17 y F3-18, los altos F3-01, F3-02, F3-05 y F3-21, y las fuentes pendientes arriba.

---

**Fin del expediente. Estado: borrador 4 para revisión técnica preliminar; sin aprobar; cambios sin commit.**

### Anexo H quater. Limitaciones y cambios de la Fase 6 (Borrador 5, 2026-12-16)

**Cambios.** (1) Portada y control documental; (2) §1: actualización del Borrador 5 y mapa de la Fase 6; (3) correcciones señaladas «Borrador 5» en REG-B-001, REG-F-001, REG-F-cos/hig/sup/beb/dis/acc y REG-I-001; (4) §6.9.3 y nota en §6.14; (5) §6.20 completa (6.20.1 a 6.20.14), incluida la integración de F5-01 a F5-17, D5-01 a D5-14, la matriz de 47 controles, las 44 reglas adicionales, los canales, el gobierno de información sanitaria e IA, el complemento OTC propuesto, DF5-01 a DF5-15, F3-01 a F3-21, 25+2 casos, la matriz de riesgos y el estado normativo; (6) este anexo. **No se eliminó ningún contenido sustantivo, identificador, referencia ni decisión del Borrador 4.**

**Limitaciones.** No se modificó código ni pruebas; no se ejecutó la suite completa de pruebas (resultado de la Fase 5: 760 de 760, no re-ejecutado); se re-ejecutaron en memoria N-1 a N-3, N-4, N-5, N-10 y los escenarios C1–C8 y se ejecutó N-15; no se ejecutaron el diálogo de cambios masivos (N-14), `inferFromLote`, la exportación de revisión ni el JSON-LD por separado; no se consultaron fuentes normativas nuevas; no se usó información real de FESA. Las correcciones al informe de la Fase 5 (6.20.1) están en este expediente; el informe **no** se modificó.

**Qué falta para considerar el expediente listo para la mesa.** Decisión de Legal sobre F3-17; decisiones DF5-01 a DF5-15; validación de las fuentes pendientes (6.20.13); revisión de los especialistas de cada ficha de control; registro de responsables (F3-18).
