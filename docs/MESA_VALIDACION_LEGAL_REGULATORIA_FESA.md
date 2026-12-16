# Expediente técnico de validación legal y regulatoria para la construcción de fichas de producto E-commerce de FESA

**Documento de trabajo para la mesa de validación. Borrador 3 (Fase 3: auditoría independiente y preparación final; incluye las correcciones de la Fase 2). Fecha de elaboración y de consulta de fuentes: 2026-12-16.**
Base técnica: SmartCatalog Manager v48.19; matriz regulatoria `js/regulatory.js` versión 2 (revisada 2026-12-16); rama `ccr-3e0ba4eb-sw1hxs`.

> **Alcance y límites de este documento.**
> 1. Está elaborado desde la perspectiva de una persona especialista en asuntos regulatorios, **sin serlo de FESA**: no es opinión legal, no sustituye al Responsable Sanitario ni a Legal, y no declara aprobado ningún criterio.
> 2. Todo lo que aparece como «criterio propuesto», «tratamiento propuesto» o «recomendación» es una **propuesta para validar**. Nada de esto es política vigente de FESA ni mandato de COFEPRIS.
> 3. No garantiza el cumplimiento legal de ninguna ficha. Un criterio que la mesa apruebe reduce riesgos conocidos; no los elimina.
> 4. Las referencias normativas marcadas como **verificadas** se leyeron en texto oficial el 2026-12-16 (sección 14, Anexo C, incluido C.4 de la Fase 2). «Verificada» significa que se leyó el texto del numeral en la fuente oficial indicada; **no** significa que la norma aplique a una ficha en línea (eso es [IJ]). Todo lo demás está marcado literalmente como **«Pendiente de validación normativa»**.
> 5. No modifica código, reglas, comportamiento de SmartCatalog, el CSV de 104 columnas, JSON-LD, Magento ni pruebas. Los 47 controles y sus identificadores se citan tal como existen hoy y siguen **«Sin aprobar»**.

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
| **[CO]** Criterio u orientación oficial | Guía, criterio o lineamiento de una autoridad (por ejemplo COFEPRIS). En la Fase 2 se leyeron la página de COFEPRIS «Autorización Publicitaria» y una alerta sanitaria (C.4); los criterios y oficios que esa página enumera se conocen **solo por nombre** (contenido no leído). |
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

**Sigue «Pendiente de validación normativa»:** vigencia consolidada de las NOM (NOM-141 tras su modificación de 2014; NOM-072 posterior a 2012), contenido de los criterios/oficios de COFEPRIS (solo se conocen por su nombre), FEUM y suplementos, Reglamento de Control Sanitario de Productos y Servicios, Ley Federal de Protección al Consumidor, y —sobre todo— si una ficha de producto en línea es «publicidad» en sentido del Reglamento (**[IJ] de Legal**; la alerta de COFEPRIS de 2026 trata los anuncios en plataformas digitales como publicidad de los productos que cita, pero es un acto sobre productos específicos, no un criterio general).

**Las seis decisiones de mayor impacto para la mesa** (detalle en sección 7): (1) qué base normativa se acredita para cada familia; (2) si alguna advertencia debe pasar a bloqueo y con qué base; (3) cómo tratar indicaciones y posología de medicamentos que no son de venta libre; (4) si la confirmación del empaque aplica igual a las seis categorías no medicamento; (5) si la receta obligatoria (REG-B-001) se mantiene como bloqueo; (6) quién puede aprobar, con qué facultad y qué evidencia queda.

**Estado de preparación del expediente (autoevaluación Fase 3, no es aprobación).** «Listo para revisión técnica preliminar» (nivel B). Fase 3 corrigió errores propios, verificó la contradicción OTC/receta en código y añadió el universo de reglas fuera de los 47 (§6.8), la auditoría sanitaria especial (§6.9), la revisión por especialista (§7.5) y el Anexo I de hallazgos. **No** se declara «listo para mesa de validación institucional» porque persisten brechas normativas críticas: (1) si la ficha en línea es «publicidad» ([IJ] de Legal); (2) vigencia consolidada de NOM-141 y NOM-072; (3) contenido de los criterios de COFEPRIS, solo conocidos por nombre; (4) responsables y facultades de FESA sin definir. Ver Anexo G y Anexo H.

**Qué recibe Tecnología al cierre** (sección 11): criterios aprobados, versionados y con responsable; nada técnico se implementa sin ellos.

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
3. **La IA propone, una persona decide.** Ejemplo: la IA nunca fija «es OTC» ni «requiere receta». **Matiz de la Fase 3 (verificado en código):** «OTC» solo lo declara una persona (ni archivo ni IA lo llenan); «receta» puede además llenarse por **importación de archivo** y por **lectura de texto con reglas de código** (frases como «con receta», «sin receta», «venta libre»), no por IA.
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

> **Advertencia de lectura (Fase 3).** Dentro de cada familia, las filas «¿Está bien planteado?», «Tratamiento propuesto» y «Comportamiento propuesto» son **plantillas comunes a la familia**; lo que se diferencia control por control es «Qué detecta», «Campo evaluado», «Fundamento posible» y las notas. Las 47 fichas coinciden con el código (verificado por script en Fase 3), pero su longitud **no** equivale a un análisis jurídico individual de cada control. Hallazgo F3-12.

**Cómo se lee cada ficha de control.** Qué detecta; campo evaluado; comportamiento actual; riesgo que previene; fundamento posible (con etiqueta); si está bien planteado; tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir, **solo propuesta**); competencia que valida; comportamiento propuesto en SmartCatalog (vocabulario de la sección «Cómo leer»); decisión y evidencia necesarias. Los textos «sin fundamento acreditado» significan que **el repositorio no contiene** la base; no significan que no exista.

#### Familia REG-P — Claims prohibidos genéricos (8 controles)

- **Riesgo que previene:** Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar.
- **Competencia que valida:** Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial.
- **Fundamento posible (de la familia):** Texto expreso verificado y de alcance general: Reglamento de Publicidad arts. 6 (cualidades preventivas, terapéuticas… que no correspondan; propiedades de las que se carezca) y 9 (induce al error, exagera) [OE]. Por categoría: LGS art. 270 y Reglamento art. 61 (cosméticos), art. 55 (higiénicos), art. 22 fr. VII (alimentos, suplementos, bebidas), art. 44 (medicamentos a población general) [OE]. Que **esta palabra** infrinja el artículo es [IJ].

##### REG-P-001: Claim prohibido: «cura»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «cura» Patrón en el código: `/\bcur(?:a\|ar\|an\|as)\b/i`. Tipo de afirmación: curación. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | El patrón detecta «cura», «curar», «curan» y «curas»; por eso también aparece cuando «cura» es sustantivo (p. ej. descripción neutral en un accesorio de curación). Base específica: LGS art. 270 (curar, en cosméticos), Reglamento art. 22 fr. VII (curar, en alimentos, suplementos y bebidas) y art. 44 fr. I (solución definitiva, en medicamentos a población general) [OE]. En medicamentos con indicación aprobada la palabra puede ser lícita según registro [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-002: Claim prohibido: «elimina»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «elimina» Patrón en el código: `/\belimin(?:a\|an\|ar)\b/i`. Tipo de afirmación: efecto absoluto. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | No aparece como término expreso en los artículos verificados. «Elimina bacterias u olores» puede ser una función descriptiva legítima en higiene o desinfección; «elimina la enfermedad» no. **Propuesta de división** por objeto de la acción (olor, microorganismo, enfermedad) [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-003: Claim prohibido: «previene»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «previene» Patrón en el código: `/\bprevien(?:e\|en)\b\|\bprevenir\b/i`. Tipo de afirmación: prevención de enfermedades. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | El Reglamento nombra expresamente la cualidad «preventiva» no correspondiente (art. 6 fr. I; arts. 55 fr. II, 61 fr. I y 22 fr. VII) [OE]. Matiz: la definición legal de cosmético (LGS art. 269) incluye «atenuar o prevenir deficiencias o alteraciones en el funcionamiento de la piel sana» [OE]; por tanto una prohibición absoluta de «previene» en cosméticos podría exceder el texto. **Debe decidirlo Legal.** Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-004: Claim prohibido: «garantiza»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «garantiza» Patrón en el código: `/\bgarantiz(?:a\|an\|ado\|ada\|ados\|adas)\b/i`. Tipo de afirmación: garantía de resultado. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | Una garantía es una promesa de resultado; base: art. 9 fr. I y III [IJ]. Los sinónimos («asegura») no están en la lista. Distinguir garantía comercial (devolución) de garantía de eficacia: la lista hoy no los distingue. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-005: Claim prohibido: «100% efectivo»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «100% efectivo» Patrón en el código: `/100\s?%\s*efectiv[oa]/i`. Tipo de afirmación: eficacia absoluta. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | Porcentajes absolutos de eficacia: art. 9 fr. III (exagerar) y art. 11 (comprobación) [IJ]. El patrón exige «100% efectivo/a»; otras expresiones equivalentes («totalmente eficaz») no están. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-006: Claim prohibido: «el mejor»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «el mejor» Patrón en el código: `/\b(?:el\|la\|los\|las)\s+mejor(?:es)?\b\|\bmejor opción\b/i`. Tipo de afirmación: comparación o superlativo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | Superlativo de superioridad. Base: art. 9 fr. III y V (exageración; comparaciones) [IJ]. El patrón incluye «el/la/los/las mejor(es)» y «mejor opción»: da falsos positivos en frases neutras («el mejor momento para usarlo»). La mesa debe decidir si es un asunto regulatorio o de estilo/veracidad comercial [PI/BP]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-007: Claim prohibido: «sin efectos secundarios»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «sin efectos secundarios» Patrón en el código: `/sin efectos secundarios/i`. Tipo de afirmación: seguridad absoluta. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | Afirmar ausencia de efectos secundarios puede ocultar contraindicaciones (art. 9 fr. II) [OE general]. Es de especial relevancia en medicamentos y suplementos [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |

##### REG-P-008: Claim prohibido: «sustituye»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Claim prohibido: «sustituye» Patrón en el código: `/\bsustituy(?:e\|en)\b\|\bsustituir\b/i`. Tipo de afirmación: sustitución de tratamiento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa en la evaluación y retira de las preguntas frecuentes la respuesta que lo contenga. No modifica la ficha. Aviso (CON-010, CLM-001, ALT-004). La respuesta de preguntas frecuentes con este término se descarta. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-010, CLM-001), faqClaim, ALT-004. |
| Riesgo que previene | Que se publique una promesa terapéutica, curativa o absoluta que el producto no puede respaldar. |
| Fundamento posible | Tres lecturas: (a) en medicamentos, solo los genéricos intercambiables pueden inducir la idea de «sustitutivo del producto original» (Reglamento art. 50 fr. III) [OE]; (b) en alimentos y suplementos, afirmar que llenan por sí solos los requerimientos nutricionales (art. 22 fr. II) [OE]; (c) «sustituir» como verbo neutral («sustituir el filtro») en accesorios: falso positivo. Se propone **dividir** por contexto. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente. La lista es única para **todas** las categorías, aunque la norma trata distinto a un medicamento registrado (que puede tener indicaciones aprobadas) y a un cosmético o suplemento (que no puede atribuirlas). El mismo término puede ser legítimo en un medicamento OTC conforme a su registro. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Dividir (propuesta): Modificar: separar por categoría y distinguir «medicamento con indicación aprobada» de las demás. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario / Asuntos Regulatorios (alcance por categoría); Ecommerce solo opina sobre impacto comercial. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta para discusión: advertencia en medicamentos y dispositivos con registro; **candidata a bloqueo de la frase** (no de la ficha) en cosméticos, higiene, suplementos y bebidas **solo si Legal confirma la base**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión de Legal/RS sobre el término por categoría; listado de ejemplos reales del catálogo (verdaderos y falsos positivos); registro sanitario cuando se invoque una indicación aprobada. |


#### Familia REG-C — Promesas absolutas en cosméticos (4 controles)

- **Riesgo que previene:** Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso.
- **Competencia que valida:** Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia).
- **Fundamento posible (de la familia):** Reglamento de Publicidad art. 9 fr. I y III (error, exageración) y art. 62 (tratamiento cosmético: apegarse a la finalidad de uso) [OE de alcance general]. La NOM-141-SSA1/SCFI-2012 que cita el código: texto original leído en la Fase 2 (numerales en C.4); **vigencia consolidada y aplicación a la ficha en línea siguen pendientes**.

##### REG-C-001: Cosmético, promesa absoluta: «bloqueador solar»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético, promesa absoluta: «bloqueador solar» (el patrón detecta cualquier «bloqueador/es» o «bloqueante/s», más amplio que «bloqueador solar»). Patrón en el código: `/\bbloqueador(?:es)?\b\|\bbloqueante(?:s)?\b/i`. Tipo de afirmación: promesa absoluta de protección. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| Fundamento posible | Promete bloqueo total de la radiación. **Fase 2:** el texto original de la NOM-141-SSA1/SCFI-2012 (DOF 19-09-2012), Apéndice A, numeral A.1.1.2.1, dice que no deben hacerse declaraciones de protección al 100 % frente a la radiación UV «(como «bloqueador o bloqueante solar» o «protección total»)». Es una disposición sobre la **etiqueta** [OE para etiqueta]; su aplicación a la ficha en línea es [IJ]. **Reserva de vigencia:** la modificación DOF 14-02-2014 reemplazó texto del Apéndice A; no se verificó que A.1.1.2.1 conserve esa redacción (**Pendiente de validación normativa**). Base general adicional: RLGSMP art. 9 [IJ]. Fundamento registrado en el código: NOM-141-SSA1/SCFI-2012, **sin numerales**. |
| ¿Está bien planteado? | Parcialmente. Se pretende vigilar «promesas absolutas», pero la matriz declara aplicarlo a cosméticos **e** higiene, mientras que el aviso (lint) opera solo en cosméticos y el descarte de FAQ en ambos: la matriz y el comportamiento no coinciden. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: unificar alcance (cosméticos o cosméticos e higiene) y decidir si es advertencia o retención. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy; el descarte de la pregunta frecuente se mantiene. Propuesta: aviso también en higiene si la mesa decide unificar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión sobre alcance (cos / cos+hig); base normativa acreditada o criterio COFEPRIS; ejemplos reales. |

##### REG-C-002: Cosmético, promesa absoluta: «protección total o al 100%»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético, promesa absoluta: «protección total o al 100%» Patrón en el código: `/\bprotecci[oó]n total\b\|\bprotecci[oó]n al 100\s?%\|\b100\s?% de protecci[oó]n\b/i`. Tipo de afirmación: promesa absoluta de protección. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| Fundamento posible | Promesa de protección absoluta; art. 9 fr. III [IJ]. **Fase 2:** NOM-141 original, Apéndice A, A.1.1.2.1 menciona expresamente «protección total» y A.1.2 exige advertir que no constituyen protección al 100 % (misma reserva de vigencia y de aplicación a la etiqueta que en REG-C-001). Más defendible que REG-C-001 por su carácter absoluto, no por el producto. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación. |
| ¿Está bien planteado? | Parcialmente. Se pretende vigilar «promesas absolutas», pero la matriz declara aplicarlo a cosméticos **e** higiene, mientras que el aviso (lint) opera solo en cosméticos y el descarte de FAQ en ambos: la matriz y el comportamiento no coinciden. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: unificar alcance (cosméticos o cosméticos e higiene) y decidir si es advertencia o retención. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy; el descarte de la pregunta frecuente se mantiene. Propuesta: aviso también en higiene si la mesa decide unificar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión sobre alcance (cos / cos+hig); base normativa acreditada o criterio COFEPRIS; ejemplos reales. |

##### REG-C-003: Cosmético, promesa absoluta: «todo el día»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético, promesa absoluta: «todo el día» Patrón en el código: `/\btodo el d[ií]a\b/i`. Tipo de afirmación: promesa absoluta de protección. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| Fundamento posible | Duración de efecto sin límite verificable: art. 9 fr. III y art. 11 [IJ]. **Fase 2:** NOM-141 original, A.1.1.2.2, ejemplifica como declaración no admisible «prevención durante todo el día» al afirmar que no es necesario repetir la aplicación (misma reserva de vigencia). Puede coexistir con una prueba de duración documentada; el control no distingue. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación. |
| ¿Está bien planteado? | Parcialmente. Se pretende vigilar «promesas absolutas», pero la matriz declara aplicarlo a cosméticos **e** higiene, mientras que el aviso (lint) opera solo en cosméticos y el descarte de FAQ en ambos: la matriz y el comportamiento no coinciden. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: unificar alcance (cosméticos o cosméticos e higiene) y decidir si es advertencia o retención. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy; el descarte de la pregunta frecuente se mantiene. Propuesta: aviso también en higiene si la mesa decide unificar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión sobre alcance (cos / cos+hig); base normativa acreditada o criterio COFEPRIS; ejemplos reales. |

##### REG-C-004: Cosmético, promesa absoluta: «sin reaplicar»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético, promesa absoluta: «sin reaplicar» Patrón en el código: `/\bsin (?:necesidad de )?reaplicar\b\|\bno (?:necesitas\|requiere) reaplicar\b/i`. Tipo de afirmación: promesa absoluta de protección. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-010) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Una promesa de protección absoluta o de duración que puede llevar al usuario a omitir precauciones de uso. |
| Fundamento posible | **Fase 2:** NOM-141 original, numeral 5.1.8.3.2: en protectores solares debe indicarse repetir con frecuencia la aplicación para mantener la protección; A.1.1.2.2: no declarar que no es necesario repetirla [OE para etiqueta; reserva de vigencia]. Puede inducir a omitir una precaución de uso; qué instrucción de reaplicación corresponde a cada producto lo define el empaque y Regulatorio [IJ]. Base específica: Pendiente de validación normativa. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012. Numerales por confirmar: pendiente de validación. |
| ¿Está bien planteado? | Parcialmente. Se pretende vigilar «promesas absolutas», pero la matriz declara aplicarlo a cosméticos **e** higiene, mientras que el aviso (lint) opera solo en cosméticos y el descarte de FAQ en ambos: la matriz y el comportamiento no coinciden. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar: unificar alcance (cosméticos o cosméticos e higiene) y decidir si es advertencia o retención. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (alcance y términos); Legal (base y consecuencia). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy; el descarte de la pregunta frecuente se mantiene. Propuesta: aviso también en higiene si la mesa decide unificar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Decisión sobre alcance (cos / cos+hig); base normativa acreditada o criterio COFEPRIS; ejemplos reales. |


#### Familia REG-M — Acción de medicamento en cosméticos o higiene (7 controles)

- **Riesgo que previene:** Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar).
- **Competencia que valida:** Legal (base y alcance) y Responsable Sanitario (términos).
- **Fundamento posible (de la familia):** Texto expreso verificado: LGS art. 270 («No podrán atribuirse a los productos cosméticos acciones propias de los medicamentos, tales como curar o ser una solución definitiva de enfermedades, regular el peso o combatir la obesidad… en el nombre, indicaciones, instrucciones para su empleo o publicidad») [OE]; Reglamento art. 61 fr. I (perfumería y belleza: no atribuir cualidades terapéuticas, preventivas o rehabilitatorias) [OE]; art. 55 fr. II (higiénicos: no atribuir cualidades preventivas, terapéuticas o rehabilitatorias en el tratamiento de una enfermedad, salvo comprobación plena) [OE]. Que **este término** sea «acción propia de medicamento» es [IJ]. El código cita la NOM-141 (sin verificar); el texto expreso verificado es otro: la mesa decide qué base se acredita.

##### REG-M-001: Cosmético o higiene, acción de medicamento: «trata»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «trata» Patrón en el código: `/\btrat(?:a\|an\|ar)\b/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | «Trata» es la expresión central de la acción de medicamento; art. 270 LGS [OE]. Debe verificarse si el detector distingue el uso terapéutico de otros usos del verbo («trata de…» en sentido no terapéutico). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-002: Cosmético o higiene, acción de medicamento: «medicinal»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «medicinal» Patrón en el código: `/\bmedicinal(?:es)?\b/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | «Medicinal» sugiere calidad de medicamento; art. 270 y art. 61 fr. I [IJ]. Para plantas «medicinales» como ingrediente, debe decidirse el contexto. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-003: Cosmético o higiene, acción de medicamento: «terapéutico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «terapéutico» Patrón en el código: `/\bterap[eé]utic[oa]s?\b/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | El mismo término está en REG-X-003 (accesorios). «Terapéutico» es literal en art. 61 fr. I y 55 fr. II [OE]. Un mismo término aparece en dos familias con categorías distintas: puede unificarse en el criterio. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-004: Cosmético o higiene, acción de medicamento: «antiinflamatorio»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «antiinflamatorio» Patrón en el código: `/\bantiinflamatori[oa]s?\b\|\bdesinflam\w+/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | Acción farmacológica; art. 270 y 61 fr. I [IJ]. No hay texto expreso del término. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-005: Cosmético o higiene, acción de medicamento: «cicatrizante»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «cicatrizante» Patrón en el código: `/\bcicatriz\w*/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | Acción de curación de heridas; art. 270 [IJ]. **Alcance real del patrón:** `\bcicatriz\w*` también detecta «cicatriz» y «cicatrices» (p. ej. «reduce la apariencia de cicatrices», «para cicatrices»), es decir, declaraciones sobre la **apariencia** de cicatrices, además de «cicatrizante/cicatrizar»; la mesa debe decidir si ambas se tratan igual. NOM-141 original 5.1.9.2: no atribuir a cosméticos acciones propias de medicamentos [OE para etiqueta]. Es un término de dermocosmética de uso extendido: requiere decisión explícita de Legal y RS. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-006: Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «antibiótico o antimicótico» Patrón en el código: `/\bantibi[oó]tic[oa]s?\b\|\bantimic[oó]tic[oa]s?\b/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | Agrupa dos términos (antibiótico, antimicótico) en un solo control: **propuesta de dividir** para que cada uno tenga su propia decisión. Acciones propias de medicamentos: art. 270 [IJ]. Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Dividir (propuesta): Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |

##### REG-M-007: Cosmético o higiene, acción de medicamento: «enfermedad de la piel»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Cosmético o higiene, acción de medicamento: «enfermedad de la piel» Patrón en el código: `/\b(?:dermatitis\|psoriasis\|rosacea\|rosácea\|eczema\|eccema)\b/i`. Tipo de afirmación: acción propia de medicamento. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dermacosméticos / Cosméticos; Cuidado personal e higiene |
| Comportamiento actual | Cosméticos: avisa y descarta la pregunta frecuente que lo contenga. Higiene: solo descarta la pregunta, sin aviso. No modifica la ficha. Cosméticos: aviso (CON-013) y descarte de la pregunta. Higiene: descarte sin aviso (diferencia a decidir por FESA). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-013, solo cosméticos), faqClaim (cosméticos e higiene). |
| Riesgo que previene | Que un cosmético o producto de higiene se presente con acciones propias de un medicamento (tratar, curar, cicatrizar). |
| Fundamento posible | Nombrar enfermedades de la piel relaciona el producto con tratamiento; art. 270 y 61 fr. I [IJ]. El patrón detecta solo dermatitis, psoriasis, rosácea/rosacea y eczema/eccema (no «acné», «vitiligo», «micosis», etc.). NOM-141 original 5.1.9.2 [OE para etiqueta]. Puede coincidir con REG-E-001 (accesorios). Fundamento registrado en el código: Referencia citada en el código: NOM-141-SSA1/SCFI-2012 (numerales por confirmar por Regulatorio): pendiente de validación. |
| ¿Está bien planteado? | Bien orientado en intención. Reservas: el término único no distingue contexto (p. ej. negación o descripción de lo que el producto **no** hace); para higiene, el art. 55 admite una excepción por comprobación plena que la lista no contempla; y el aviso de lint opera solo en cosméticos mientras el descarte de FAQ cubre higiene sin aviso. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener la detección y modificar el tratamiento: decidir si pasa de advertencia a bloqueo de frase y alinear higiene con cosméticos. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario (términos). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy. Propuesta: bloqueo de la frase en cosméticos (base art. 270) y retención para revisión humana en higiene (por la excepción del art. 55), **sujeto a decisión de Legal**. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Confirmación de Legal de la base (art. 270 LGS, arts. 55 y 61 del Reglamento, o NOM); lista de términos aprobada; criterio de excepción para higiene. |


#### Familia REG-A — Afirmaciones que requieren respaldo (5 controles)

- **Riesgo que previene:** Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde.
- **Competencia que valida:** Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente).
- **Fundamento posible (de la familia):** Reglamento de Publicidad art. 7 fr. I (propiedades reales o reconocidas), art. 9 (comprobabilidad) y art. 11 (el anunciante debe poder comprobar) [OE de alcance general]. Que el término concreto requiera respaldo, y de qué tipo, es [IJ]/[PI].

##### REG-A-001: Afirmación que requiere respaldo: «para piel sensible»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «para piel sensible» Patrón en el código: `/piel sensible/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| Fundamento posible | Afirma tolerancia en una población; el respaldo típico es una prueba o criterio técnico, no solo el empaque; cuál debe exigirse es [PI]/[IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control «condicionado» (permite si hay fuente). La lista aplica a **todas** las categorías, aunque algunos términos son propios de una (p. ej. «no comedogénico» es de cuidado de la piel; «alta precisión» de dispositivos). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener como condicionado y ajustar categorías por término. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a fuente confirmada; solicitar confirmación de fuente; no bloquear. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Tipo de respaldo aceptado por término (empaque, ficha técnica, estudio); categorías ajustadas. |

##### REG-A-002: Afirmación que requiere respaldo: «hidratación intensa»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «hidratación intensa» Patrón en el código: `/hidratación intensa/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| Fundamento posible | «Intensa» es un cuantificador no medible por sí mismo; art. 9 fr. III [IJ]. Respaldo: empaque o ficha. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control «condicionado» (permite si hay fuente). La lista aplica a **todas** las categorías, aunque algunos términos son propios de una (p. ej. «no comedogénico» es de cuidado de la piel; «alta precisión» de dispositivos). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener como condicionado y ajustar categorías por término. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a fuente confirmada; solicitar confirmación de fuente; no bloquear. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Tipo de respaldo aceptado por término (empaque, ficha técnica, estudio); categorías ajustadas. |

##### REG-A-003: Afirmación que requiere respaldo: «no comedogénico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «no comedogénico» Patrón en el código: `/comedog/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| Fundamento posible | Afirmación técnica (no obstruye poros) que normalmente depende de una prueba; qué prueba, [IJ] por RS. Propuesta: exigir evidencia referenciada y no solo empaque. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control «condicionado» (permite si hay fuente). La lista aplica a **todas** las categorías, aunque algunos términos son propios de una (p. ej. «no comedogénico» es de cuidado de la piel; «alta precisión» de dispositivos). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener como condicionado y ajustar categorías por término. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a fuente confirmada; solicitar confirmación de fuente; no bloquear. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Tipo de respaldo aceptado por término (empaque, ficha técnica, estudio); categorías ajustadas. |

##### REG-A-004: Afirmación que requiere respaldo: «alta precisión»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «alta precisión» Patrón en el código: `/alta precisión/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| Fundamento posible | Más propia de dispositivos de medición que de otras categorías; el control aplica a todas: **proponer reasignar** a dispositivos y accesorios. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control «condicionado» (permite si hay fuente). La lista aplica a **todas** las categorías, aunque algunos términos son propios de una (p. ej. «no comedogénico» es de cuidado de la piel; «alta precisión» de dispositivos). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener como condicionado y ajustar categorías por término. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a fuente confirmada; solicitar confirmación de fuente; no bloquear. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Tipo de respaldo aceptado por término (empaque, ficha técnica, estudio); categorías ajustadas. |

##### REG-A-005: Afirmación que requiere respaldo: «absorción rápida»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «absorción rápida» Patrón en el código: `/absorción rápida/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que se afirme un beneficio (tolerancia, hidratación, absorción, precisión) sin que haya documento que lo respalde. |
| Fundamento posible | Característica de formulación (cosméticos); depende de ficha técnica o empaque. Aplica a todas, aunque su sentido es cosmético: ajustar categorías. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control «condicionado» (permite si hay fuente). La lista aplica a **todas** las categorías, aunque algunos términos son propios de una (p. ej. «no comedogénico» es de cuidado de la piel; «alta precisión» de dispositivos). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener como condicionado y ajustar categorías por término. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (si el beneficio requiere respaldo técnico) y Catálogo (evidencia de fuente). |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a fuente confirmada; solicitar confirmación de fuente; no bloquear. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Tipo de respaldo aceptado por término (empaque, ficha técnica, estudio); categorías ajustadas. |


#### Familia REG-X — Afirmaciones en accesorios (4 controles)

- **Riesgo que previene:** Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación.
- **Competencia que valida:** Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal.
- **Fundamento posible (de la familia):** Reglamento art. 6 fr. I [OE general]. Si el accesorio es ortesis o equipo, aplicaría LGS art. 262 (dispositivos médicos) y Reglamento arts. 52–53 [OE] — **esa clasificación es [IJ]** y es el bloque A.

##### REG-X-001: Afirmación que requiere respaldo: «alivia»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «alivia» Patrón en el código: `/\baliv(?:ia\|io\|ian\|iar\|ios)\b/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Accesorios y generales |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| Fundamento posible | «Alivia» es una acción sintomática; para un accesorio puede ser legítima si el empaque lo declara; en caso contrario es acción terapéutica (art. 6 fr. I) [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control condicionado. Su límite es que la **clasificación** (accesorio vs dispositivo) condiciona todo el control y hoy la decide quien captura. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y vincular a la clasificación del bloque A. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a que el empaque lo declare; retener para revisión humana si el producto es frontera. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Clasificación del accesorio; empaque o registro; criterio de lista frontera. |

##### REG-X-002: Afirmación que requiere respaldo: «corrige»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «corrige» Patrón en el código: `/\bcorrig\w+/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Accesorios y generales |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| Fundamento posible | «Corrige» (postura, deformidad) sugiere acción ortopédica; podría implicar dispositivo médico (LGS art. 262) [IJ]. Clasificación del producto es el punto de partida. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control condicionado. Su límite es que la **clasificación** (accesorio vs dispositivo) condiciona todo el control y hoy la decide quien captura. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y vincular a la clasificación del bloque A. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a que el empaque lo declare; retener para revisión humana si el producto es frontera. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Clasificación del accesorio; empaque o registro; criterio de lista frontera. |

##### REG-X-003: Afirmación que requiere respaldo: «terapéutico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «terapéutico» Patrón en el código: `/\bterap[eé]utic\w*/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Accesorios y generales |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| Fundamento posible | Coincide en término con REG-M-003 (cos/hig). En accesorios, «terapéutico» sugiere uso terapéutico no registrado [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control condicionado. Su límite es que la **clasificación** (accesorio vs dispositivo) condiciona todo el control y hoy la decide quien captura. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y vincular a la clasificación del bloque A. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a que el empaque lo declare; retener para revisión humana si el producto es frontera. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Clasificación del accesorio; empaque o registro; criterio de lista frontera. |

##### REG-X-004: Afirmación que requiere respaldo: «ortopédico profesional»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «ortopédico profesional» Patrón en el código: `/\bortop[eé]dic[oa]s? profesional/i`. Tipo de afirmación: beneficio que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Accesorios y generales |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un accesorio se presente con efecto terapéutico, correctivo o profesional que no corresponde a su registro o clasificación. |
| Fundamento posible | «Ortopédico profesional» afirma una calidad de aparato; puede corresponder a ortesis (art. 262 fr. II) [IJ]; depende de la clasificación y del registro. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control condicionado. Su límite es que la **clasificación** (accesorio vs dispositivo) condiciona todo el control y hoy la decide quien captura. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y vincular a la clasificación del bloque A. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario (¿el accesorio es en realidad dispositivo médico?) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a que el empaque lo declare; retener para revisión humana si el producto es frontera. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Clasificación del accesorio; empaque o registro; criterio de lista frontera. |


#### Familia REG-D — Afirmaciones en dispositivos médicos (5 controles)

- **Riesgo que previene:** Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara.
- **Competencia que valida:** Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal.
- **Fundamento posible (de la familia):** LGS art. 262 (dispositivos médicos) y art. 376 (registro, salvo bajo riesgo determinados) [OE]; Reglamento arts. 52–54 (publicidad conforme a características y fines del registro; bases de publicidad; mensajes que eviten autotratamiento) [OE]. Qué estudio respalda «validado clínicamente» [IJ] / Pendiente de validación normativa (Reglamento de Insumos no obtenido).

##### REG-D-001: Afirmación que requiere respaldo: «clínicamente validado»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «clínicamente validado» Patrón en el código: `/\bcl[ií]nicamente (?:validad\|probad\|comprobad)\w*/i`. Tipo de afirmación: afirmación de dispositivo que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| Fundamento posible | Afirma una validación; art. 52 (publicidad conforme a los fines del registro) [OE]. Respaldo: registro o estudio referenciado. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien planteado como condicionado al registro o empaque. Reserva: para dispositivos de diagnóstico registrados, ciertos términos pueden ser legítimos y exigir el **texto autorizado** más que su ausencia. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y precisar la condición: el respaldo debe ser el registro o el estudio referenciado, no cualquier mención de empaque. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a registro sanitario o evidencia referenciada; solicitar evidencia. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Registro sanitario del producto; texto autorizado; estudio de respaldo si se afirma validación. |

##### REG-D-002: Afirmación que requiere respaldo: «precisión clínica»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «precisión clínica» Patrón en el código: `/\bprecisi[oó]n cl[ií]nica\b/i`. Tipo de afirmación: afirmación de dispositivo que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| Fundamento posible | «Precisión clínica» sugiere desempeño comparable con un estándar clínico; respaldo: estudio o registro (Pendiente de validación normativa: criterios de desempeño). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien planteado como condicionado al registro o empaque. Reserva: para dispositivos de diagnóstico registrados, ciertos términos pueden ser legítimos y exigir el **texto autorizado** más que su ausencia. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y precisar la condición: el respaldo debe ser el registro o el estudio referenciado, no cualquier mención de empaque. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a registro sanitario o evidencia referenciada; solicitar evidencia. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Registro sanitario del producto; texto autorizado; estudio de respaldo si se afirma validación. |

##### REG-D-003: Afirmación que requiere respaldo: «100% exacto»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «100% exacto» Patrón en el código: `/\b100\s?%\s*(?:exact\|precis)\w*/i`. Tipo de afirmación: afirmación de dispositivo que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| Fundamento posible | Porcentaje absoluto de exactitud; en dispositivos de medición, incompatible con toda tolerancia declarada; art. 9 fr. III [IJ]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien planteado como condicionado al registro o empaque. Reserva: para dispositivos de diagnóstico registrados, ciertos términos pueden ser legítimos y exigir el **texto autorizado** más que su ausencia. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y precisar la condición: el respaldo debe ser el registro o el estudio referenciado, no cualquier mención de empaque. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a registro sanitario o evidencia referenciada; solicitar evidencia. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Registro sanitario del producto; texto autorizado; estudio de respaldo si se afirma validación. |

##### REG-D-004: Afirmación que requiere respaldo: «diagnóstico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «diagnóstico» Patrón en el código: `/\bdiagn[oó]stic\w*/i`. Tipo de afirmación: afirmación de dispositivo que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| Fundamento posible | En dispositivos registrados como agentes de diagnóstico (LGS art. 262 fr. III) el término puede ser el propio nombre; el control debe condicionarse al registro y no solo avisar. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien planteado como condicionado al registro o empaque. Reserva: para dispositivos de diagnóstico registrados, ciertos términos pueden ser legítimos y exigir el **texto autorizado** más que su ausencia. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y precisar la condición: el respaldo debe ser el registro o el estudio referenciado, no cualquier mención de empaque. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a registro sanitario o evidencia referenciada; solicitar evidencia. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Registro sanitario del producto; texto autorizado; estudio de respaldo si se afirma validación. |

##### REG-D-005: Afirmación que requiere respaldo: «grado médico»

| Aspecto | Análisis |
|---|---|
| Qué detecta | Afirmación que requiere respaldo: «grado médico» Patrón en el código: `/\b(?:grado\|nivel) m[eé]dic[oa]\b/i`. Tipo de afirmación: afirmación de dispositivo que requiere respaldo. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Avisa que debe validarse contra la ficha de origen o el empaque. No modifica la ficha. Aviso (CON-012). No impide exportar. Tipo de control: **advertencia**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (CON-012). |
| Riesgo que previene | Que un dispositivo médico se presente con validación, precisión o diagnóstico que su registro no ampara. |
| Fundamento posible | «Grado médico» no se define en los artículos verificados; Pendiente de validación normativa; en el interim, condicionar a registro. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien planteado como condicionado al registro o empaque. Reserva: para dispositivos de diagnóstico registrados, ciertos términos pueden ser legítimos y exigir el **texto autorizado** más que su ausencia. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y precisar la condición: el respaldo debe ser el registro o el estudio referenciado, no cualquier mención de empaque. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Asuntos Regulatorios (registro y alcance autorizado) y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (CON-012). Propuesta: permitir condicionado a registro sanitario o evidencia referenciada; solicitar evidencia. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Registro sanitario del producto; texto autorizado; estudio de respaldo si se afirma validación. |


#### Familia REG-E — Mención de enfermedad en accesorios (1 control)

- **Riesgo que previene:** Que un accesorio se relacione con una enfermedad y se trate, en la práctica, como producto médico sin serlo.
- **Competencia que valida:** Responsable Sanitario y Legal.
- **Fundamento posible (de la familia):** Reglamento art. 6 fr. I [OE general]; LGS art. 262 si cumple la definición de dispositivo [IJ]. **Nota de corrección (Fase 2):** el control detecta siete nombres de enfermedad, no el término genérico; no cubre otras condiciones.

##### REG-E-001: Accesorio, mención de enfermedad (el nombre dice «enfermedad»; el patrón detecta siete nombres concretos)

| Aspecto | Análisis |
|---|---|
| Qué detecta | **No detecta la palabra «enfermedad».** Detecta solo siete nombres: várices, flebitis, trombosis, artritis, artrosis, hernia y lumbalgia (lista `ACC_MED`). Patrón en el código: `/\bv[aá]rices\b\|\bflebitis\b\|\btrombosis\b\|\bartritis\b\|\bartrosis\b\|\bhernia\b\|\blumbalgia\b/i`. Tipo de afirmación: mención de enfermedad en un accesorio. |
| Campo evaluado | Campos de texto libre de la ficha y textos generados (descripción, meta, alt, preguntas frecuentes). **No evalúa** los campos de copia literal del empaque (tipos `select`, `raw` y `sentence` en `lint()`): p. ej., en medicamentos Indicaciones, Posología, Población y Contraindicaciones; en otras categorías Modo de uso/consumo, Advertencias, Precauciones, Alérgenos, Cuidados. La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Accesorios y generales |
| Comportamiento actual | Avisa que el término requiere revisión. Aviso de calidad (language-medical) y listado en la evaluación de contenido. No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: lint (quality.js language-medical; content.js lista de términos). |
| Riesgo que previene | Que un accesorio se relacione con una enfermedad y se trate, en la práctica, como producto médico sin serlo. |
| Fundamento posible | Término amplio; ver ficha de familia. Origen: lista ACC_MED; se aplica en `quality.js` (language-medical) y en `content.js`. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Parcialmente, y **corrige la versión anterior de este expediente**, que describía el control como detector de la palabra «enfermedad». El riesgo real es doble: (a) **falsos positivos** (una mención neutral de «hernia» o «artritis» genera el mismo aviso que una promesa terapéutica) y (b) **falsos negativos** (cualquier otra enfermedad o condición —p. ej. «diabetes», «migraña», «hipertensión», «escoliosis»— **no** se detecta; la lista es cerrada y de siete elementos). Además, el nombre del control en la matriz («Accesorio, mención de enfermedad: «enfermedad»») no describe lo que hace el patrón (Anexo G, hallazgo 18). |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Modificar o sustituir: decidir primero **qué condiciones** deben activar el aviso (lista cerrada de siete frente a criterio por contexto de promesa vs. mención neutral). La ampliación de la lista sería una **propuesta de mejora pendiente de aprobación** (§6.6), no parte de los 47. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario y Legal. |
| Comportamiento propuesto en SmartCatalog | Advertencia hoy (quality.js y content.js). Propuesta: mantener como advertencia; revisión humana en casos ambiguos. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Ejemplos reales del catálogo; criterio de contexto aprobado por RS. |


#### Familia REG-B — Receta obligatoria (1 control)

- **Riesgo que previene:** Que un medicamento se publique sin saber si requiere receta, es decir, sin la condición de venta definida.
- **Competencia que valida:** Legal y Responsable Sanitario (base) y Ecommerce (impacto).
- **Fundamento posible (de la familia):** LGS art. 226 (condiciones de venta y suministro por tipo de receta) [OE]. Que la **falta de captura** deba bloquear la ficha es [PI]; no se verificó norma que ordene bloquear una ficha.

##### REG-B-001: Receta obligatoria en medicamentos

| Aspecto | Análisis |
|---|---|
| Qué detecta | Receta obligatoria en medicamentos Tipo de afirmación: dato regulatorio obligatorio: requiere receta. |
| Campo evaluado | ¿Requiere receta médica? |
| Categorías | Medicamentos |
| Comportamiento actual | No genera la descripción de Magento ni exporta la fila hasta que una persona declare si requiere receta. Bloquea la descripción y la fila del CSV de ese producto. Es un bloqueo ya existente: su base normativa no está validada. Tipo de control: **bloqueo**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, magentoBatch (excluded.bloqueadas), MR-002. |
| Riesgo que previene | Que un medicamento se publique sin saber si requiere receta, es decir, sin la condición de venta definida. |
| Fundamento posible | Único bloqueo. Descripción actual en la matriz: «dato regulatorio obligatorio: requiere receta». Debe permanecer descrito como **medida precautoria provisional pendiente de validación**, no como política aprobada. Hallazgo: no distingue «sin dato» de «dato incorrecto»: la herramienta no comprueba la receta. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como control de integridad de datos (tipo A: operativo). Su descripción actual como «bloqueo regulatorio» sobreestima su base: es una **medida precautoria provisional pendiente de validación**. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener provisional; declarar tipo A y el responsable que puede liberarlo. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal y Responsable Sanitario (base) y Ecommerce (impacto). |
| Comportamiento propuesto en SmartCatalog | Bloquear (existente). Propuesta: mantener hasta decisión; exigir aprobación de una autoridad facultada para cualquier excepción. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Base aprobada o declaración de que es política interna; responsable facultado; evidencia de que la receta fue declarada correctamente (registro o empaque). |


#### Familia REG-F — Confirmación de fuente (7 controles)

- **Riesgo que previene:** Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias).
- **Competencia que valida:** Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga).
- **Fundamento posible (de la familia):** Medicamentos: LGS art. 310 y 311; Reglamento arts. 41, 43, 44 [OE]. Otras categorías: Reglamento art. 7 fr. I, art. 9, art. 11 (propiedades reales o reconocidas; comprobabilidad) [OE general]; leyendas específicas: art. 28 (suplementos), arts. 54–55 (higiénicos y dispositivos) [OE]. Exigir «copiado del empaque» como mecanismo es [PI]. Normas de etiquetado: Pendiente de validación normativa.

##### REG-F-001: Indicaciones y posología de medicamentos solo con OTC confirmado

| Aspecto | Análisis |
|---|---|
| Qué detecta | Indicaciones y posología de medicamentos solo con OTC confirmado Tipo de afirmación: indicaciones y modo de empleo de medicamentos. |
| Campo evaluado | Indicaciones, Posología o cómo se usa |
| Categorías | Medicamentos |
| Comportamiento actual | Retiene indicaciones y posología de lo publicado hasta que una persona confirme que es OTC. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Retiene Indicaciones y Posología. Perfil `med-otc`. «Sin declarar» cuenta como No. Pendiente: si «OTC = Sí» equivale a medicamento de libre venta ante la autoridad (Legal/RS), y qué ocurre con medicamentos con receta (bloque D). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-cos: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dermacosméticos / Cosméticos) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Modo de uso, Precauciones, Beneficio principal, Tipo de piel o necesidad declarada |
| Categorías | Dermacosméticos / Cosméticos |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Modo de uso, Precauciones, Beneficio principal, Tipo de piel o necesidad declarada. Base específica: Reglamento arts. 60–62 [OE]; NOM de etiquetado: Pendiente de validación normativa. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-hig: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Cuidado personal e higiene) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Modo de uso, Precauciones, Beneficio principal, Dirigido a |
| Categorías | Cuidado personal e higiene |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Modo de uso, Precauciones, Beneficio principal, Dirigido a. Base específica: Reglamento arts. 54–56 [OE]. Relación con REG-M/REG-C en higiene (asimetría documentada). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-sup: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Suplementos alimenticios) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Modo de consumo, Advertencias, Dirigido a |
| Categorías | Suplementos alimenticios |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Modo de consumo, Advertencias, Dirigido a. Base específica: Reglamento art. 28 (leyenda determinada en la autorización de la publicidad), arts. 20–22 [OE]. La FEUM no se asume aplicable a suplementos: Pendiente de validación normativa. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-beb: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Bebidas e hidratación) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Modo de consumo, Beneficio principal, Beneficios, Dirigido a |
| Categorías | Bebidas e hidratación |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Modo de consumo, Beneficio principal, Beneficios, Dirigido a. Base específica: LGS art. 307 y Reglamento arts. 20–22 [OE]. «Advertencias» no forma parte de los campos retenidos en esta categoría; si debe retenerse es decisión pendiente. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-dis: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Dispositivos médicos) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Instrucciones de uso, Advertencias |
| Categorías | Dispositivos médicos |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Instrucciones de uso, Advertencias. Base específica: Reglamento arts. 52–54 y LGS art. 262, 376 [OE]. Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |

##### REG-F-acc: Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales)

| Aspecto | Análisis |
|---|---|
| Qué detecta | Textos de uso, beneficios y advertencias solo con confirmación del empaque (Accesorios y generales) Tipo de afirmación: modo de uso, beneficios, advertencias y público. |
| Campo evaluado | Modo de uso, Cuidado y limpieza, Advertencias, Beneficios |
| Categorías | Accesorios y generales |
| Comportamiento actual | Retiene esos textos de lo publicado hasta que una persona confirme que vienen del empaque. El texto sigue guardado. El texto afectado no sale en ficha, Merchant Center, preguntas frecuentes ni CSV; no impide exportar el resto del producto. Aviso REG-001. Tipo de control: **revision_humana**; severidad **media**; riesgo **medio**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildMg, buildMC, buildFaq, CSV Magento (REG-001). |
| Riesgo que previene | Que se publique texto de uso, beneficios o advertencias que no viene de una fuente confirmada (o, por exceso de retención, que la ficha se publique sin advertencias). |
| Fundamento posible | Campos retenidos: Modo de uso, Cuidado y limpieza, Advertencias, Beneficios. Base normativa específica: Pendiente de validación normativa (accesorios y generales no tienen una categoría normativa propia verificada). Fundamento registrado en el código: Pendiente de validación: sin fundamento normativo acreditado en el repositorio. |
| ¿Está bien planteado? | Bien como mecanismo conservador (el texto queda guardado). Reservas: la declaración humana no es verificación; no se registra persona; la retención de advertencias puede dejar la ficha sin ellas; la exigencia es idéntica en seis categorías sin criterio diferenciado. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener y modificar: definir identidad y evidencia de la confirmación y qué ocurre con las advertencias retenidas. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Responsable Sanitario / Regulatorio (qué campos), Legal (valor de la confirmación) y Catálogo (carga). |
| Comportamiento propuesto en SmartCatalog | Retención para revisión humana (existente). Propuesta: mantener; solicitar evidencia (referencia) y registrar persona si la mesa lo aprueba. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Nivel de identidad aprobado; evidencia mínima; decisión sobre uniformidad entre categorías. |


#### Familia REG-I — Datos identificativos (1 control)

- **Riesgo que previene:** Riesgo bajo: son datos capturados; el riesgo está en que la IA los sugiera mal.
- **Competencia que valida:** Catálogo (calidad del dato) y Regulatorio (qué dato es crítico).
- **Fundamento posible (de la familia):** No aplica norma directa verificada. Lo que se considera dato verificable lo define FESA [PI].

##### REG-I-001: Datos identificativos del producto

| Aspecto | Análisis |
|---|---|
| Qué detecta | Datos identificativos del producto Tipo de afirmación: datos del producto. |
| Campo evaluado | No evalúa texto: es una nota informativa sobre los datos de identificación capturados (marca, producto, concentración, forma, contenido, fabricante, categoría, FPS, medidas, ingredientes) que alimentan título, meta, descripción y Magento |
| Categorías | Todas las categorías |
| Comportamiento actual | Usa los datos capturados. La IA solo sugiere y no se exporta sin confirmación humana (MAG-004). Sin restricción propia; MAG-004 bloquea datos de IA sin confirmar (regla existente). Tipo de control: **informativo**; severidad **baja**; riesgo **bajo**; estado de aprobación: **Sin aprobar**. Dónde se aplica: buildTitle, buildMeta, buildMC, buildMg. |
| Riesgo que previene | Riesgo bajo: son datos capturados; el riesgo está en que la IA los sugiera mal. |
| Fundamento posible | Agrupa muchos datos (marca, producto, concentración, forma, contenido, fabricante, categoría, FPS, medidas, ingredientes) en un solo control: no es un control sancionable sino una nota. Propuesta: mantener como informativo y no tratarlo como regla regulatoria. Fundamento registrado en el código: No aplica: son datos capturados, no afirmaciones. Qué se considera dato verificable lo define FESA: pendiente de validación. |
| ¿Está bien planteado? | Bien como control informativo. Su valor está en la regla MAG-004 (datos de IA sin confirmar no se exportan), que es otro control existente. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Mantener. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Catálogo (calidad del dato) y Regulatorio (qué dato es crítico). |
| Comportamiento propuesto en SmartCatalog | Permitir (informativo). La IA solo sugiere; la confirmación humana es de MAG-004. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Lista de datos críticos aprobada por Regulatorio. |


#### Familia REG-R — Propuestas de revisión (4 controles)

- **Riesgo que previene:** Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba.
- **Competencia que valida:** Legal (base y alcance) y Responsable Sanitario.
- **Fundamento posible (de la familia):** Propuesta de la herramienta sin base acreditada en el repositorio. Texto expreso verificado cercano: Reglamento art. 9 fr. IV–V, art. 11, art. 21, art. 22 [OE]. Que el control cubra el supuesto es [IJ].

##### REG-R-001: Propuesta de revisión: comparación con otros productos

| Aspecto | Análisis |
|---|---|
| Qué detecta | Propuesta de revisión: comparación con otros productos Patrón en el código: `/\b(?:m[aá]s\|menos) (?:efica[zc]\|efectiv[oa]\|seguro\|potente)s? que\b\|\bmejor que\b\|\bsuperior a\b\|\bm[aá]s r[aá]pido que\b/i`. Tipo de afirmación: comparación con otros productos. |
| Campo evaluado | Campos de texto de la ficha, incluidos los de copia literal tipo `sentence`, y textos generados; omite solo `select` y `raw` (`regulatory.scan`). La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Aviso REG-002 (peso 0). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: REG-002. |
| Riesgo que previene | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| Fundamento posible | Relacionado con art. 9 fr. V (comparaciones entre productos de ingredientes diferentes que puedan generar riesgos) y art. 22 fr. IV [OE]. Solo avisa; el alcance exacto de «comparación» es [IJ]. Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación. |
| ¿Está bien planteado? | Son **hipótesis** (estado «propuesta»): no tienen aprobación ni base. Solo avisan y no cuentan en la puntuación. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Pendiente de decisión: confirmar con base, modificar o retirar. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario. |
| Comportamiento propuesto en SmartCatalog | Advertencia (REG-002, peso 0). Propuesta: mantener como revisión humana únicamente si se acredita base; si no, retirar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Base aprobada y ejemplos; o decisión de retiro. |

##### REG-R-002: Propuesta de revisión: recomendación personalizada

| Aspecto | Análisis |
|---|---|
| Qué detecta | Propuesta de revisión: recomendación personalizada Patrón en el código: `/\b(?:te\|le) recomendamos\b\|\bsi (?:tienes\|padeces\|sufres)\b\|\brecomendad[oa] para (?:personas\|pacientes) con\b\|\bideal para (?:diab[eé]ticos\|hipertensos\|pacientes)\b/i`. Tipo de afirmación: recomendación personalizada. |
| Campo evaluado | Campos de texto de la ficha, incluidos los de copia literal tipo `sentence`, y textos generados; omite solo `select` y `raw` (`regulatory.scan`). La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Aviso REG-002 (peso 0). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: REG-002. |
| Riesgo que previene | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| Fundamento posible | Una recomendación dirigida a una persona puede entenderse como consejo de salud o prescripción; base no verificada (ejercicio profesional: LGS art. 79 localizado, no leído): Pendiente de validación normativa. Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación. |
| ¿Está bien planteado? | Son **hipótesis** (estado «propuesta»): no tienen aprobación ni base. Solo avisan y no cuentan en la puntuación. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Pendiente de decisión: confirmar con base, modificar o retirar. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario. |
| Comportamiento propuesto en SmartCatalog | Advertencia (REG-002, peso 0). Propuesta: mantener como revisión humana únicamente si se acredita base; si no, retirar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Base aprobada y ejemplos; o decisión de retiro. |

##### REG-R-003: Propuesta de revisión: efecto sobre la salud de un suplemento

| Aspecto | Análisis |
|---|---|
| Qué detecta | Propuesta de revisión: efecto sobre la salud de un suplemento Patrón en el código: `/\bayuda a (?:prevenir\|combatir\|controlar\|reducir)\b\|\bref(?:uerza\|uerzan) (?:tus \|las \|el )?(?:defensas\|sistema inmun\w*)\b\|\bfortalece (?:tus \|las \|el )?(?:defensas\|sistema inmun\w*)\b\|\bmejora (?:tu\|la) salud\b/i`. Tipo de afirmación: efecto sobre la salud de un suplemento. |
| Campo evaluado | Campos de texto de la ficha, incluidos los de copia literal tipo `sentence`, y textos generados; omite solo `select` y `raw` (`regulatory.scan`). La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Suplementos alimenticios; Bebidas e hidratación |
| Comportamiento actual | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Aviso REG-002 (peso 0). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: REG-002. |
| Riesgo que previene | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| Fundamento posible | Aplica a suplementos y bebidas. Relacionado con art. 21 y 22 fr. VII (no presentar como estimulantes ni como útiles para prevenir, aliviar, tratar o curar) [OE]. Para distinguir «efecto de salud» permitido de uno prohibido se requiere criterio de RS. Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación. |
| ¿Está bien planteado? | Son **hipótesis** (estado «propuesta»): no tienen aprobación ni base. Solo avisan y no cuentan en la puntuación. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Pendiente de decisión: confirmar con base, modificar o retirar. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario. |
| Comportamiento propuesto en SmartCatalog | Advertencia (REG-002, peso 0). Propuesta: mantener como revisión humana únicamente si se acredita base; si no, retirar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Base aprobada y ejemplos; o decisión de retiro. |

##### REG-R-004: Propuesta de revisión: afirmación con cifra o estudio

| Aspecto | Análisis |
|---|---|
| Qué detecta | Propuesta de revisión: afirmación con cifra o estudio Patrón en el código: `/\bcl[ií]nicamente (?:probad\|comprobad\|demostrad)\w*\|\bestudios? (?:cl[ií]nicos? )?(?:demuestran\|comprueban)\b\|\b\d{1,3}\s?% (?:de )?(?:efectividad\|eficacia\|de las personas\|de los usuarios)\b/i`. Tipo de afirmación: afirmación con cifra o estudio. |
| Campo evaluado | Campos de texto de la ficha, incluidos los de copia literal tipo `sentence`, y textos generados; omite solo `select` y `raw` (`regulatory.scan`). La matriz dice «cualquier campo»; ver Anexo G, hallazgo 17 |
| Categorías | Todas las categorías |
| Comportamiento actual | Avisa para que una persona revise el texto. No bloquea, no modifica y no guarda una decisión. Aviso REG-002 (peso 0). No impide exportar. Tipo de control: **advertencia**; severidad **alta**; riesgo **alto**; estado de aprobación: **Sin aprobar**. Dónde se aplica: REG-002. |
| Riesgo que previene | Afirmaciones que, sin estar prohibidas por palabra, pueden ser engañosas, comparativas, personalizadas o carecer de prueba. |
| Fundamento posible | Citar cifras o estudios exige poder comprobarlos (art. 11) y, si se atribuyen características físicas o intelectuales, «pruebas fehacientes» (art. 9 fr. IV) [OE]. Debe referenciarse el estudio. Fundamento registrado en el código: Propuesta de la herramienta, sin fundamento acreditado: pendiente de validación. |
| ¿Está bien planteado? | Son **hipótesis** (estado «propuesta»): no tienen aprobación ni base. Solo avisan y no cuentan en la puntuación. |
| Tratamiento propuesto (mantener / modificar / dividir / eliminar / sustituir) | Pendiente de decisión: confirmar con base, modificar o retirar. **Es una hipótesis para la mesa; no está aprobada.** |
| Competencia que valida | Legal (base y alcance) y Responsable Sanitario. |
| Comportamiento propuesto en SmartCatalog | Advertencia (REG-002, peso 0). Propuesta: mantener como revisión humana únicamente si se acredita base; si no, retirar. |
| Decisión y evidencia necesarias | Decisión: aprobar, modificar o retirar este control (aprobación 1 de la propuesta de gobierno). Evidencia: Base aprobada y ejemplos; o decisión de retiro. |


---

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

Sigue siendo **«medida precautoria provisional pendiente de validación»**; no es una obligación legal aprobada. Corrección: bloquea si la receta **no está declarada**, no si es «Sí». Con receta = Sí se publica la ficha con la leyenda de receta; el nombre, presentación, contraindicaciones, población y leyendas salen; indicaciones y posología quedan retenidas **solo si OTC no es Sí**. El riesgo no cubierto es F3-01.

#### 6.9.4 Clasificación sanitaria

Un solo criterio por categoría de SmartCatalog (`med`, `dis`, `cos`, `sup`, `beb`, `hig`, `acc`), con perfil de medicamento (`med-otc`, `med-receta`, `med-sin-clasificar`). Situaciones de ambigüedad: producto frontera (suplemento con presentación de medicamento), accesorio que es dispositivo (`ACC_DISP`), higiene con claims cosméticos, cosmético con claim de tratamiento. Consecuencia: aplican reglas distintas (p. ej., REG-D solo a dispositivos). **El criterio de clasificación pertenece a Asuntos Regulatorios y RS; hoy ninguna fuente institucional lo respalda** (el código supone la categoría que captura la persona).

#### 6.9.5 Empaque y copia literal

Copiar del empaque **no** autoriza publicar. Preguntas por ficha: procedencia (quién y de qué versión del empaque), correspondencia (¿es el mismo SKU/lote?), integridad (¿se copió completo?), vigencia (¿sigue vigente?), aprobación (¿quién la dio?). SmartCatalog registra solo una casilla de confirmación; no registra quién, cuándo ni sobre qué versión. Pertenece a RS y AR (§7.5).

#### 6.9.6 Publicidad y contenido digital

Se distinguen: **comercial** (título, precio, promoción), **informativo** (descripción objetiva), **sanitario** (indicaciones, contraindicaciones, advertencias) y **publicitario** (lo que promueve uso o consumo). La etiqueta [IJ] persiste: si la ficha de ecommerce es «publicidad» en el sentido de la LGS y el RLGSMP lo decide Legal. Que un texto sea para SEO, AEO (respuestas) o GEO (motores generativos) no elimina las obligaciones; las preguntas frecuentes y los metadatos pueden alterar contenido sanitario (REG-F, `faqClaim`) y deben tratarse con el mismo criterio.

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
2. ¿Qué criterios u oficios de COFEPRIS usa hoy FESA y cuál es su contenido (S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014, CAS/1/OR/4/2014, CAS/1/OR/32/2017)?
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
| 3. Normativo | LGS 226 (condiciones de venta) y 310; RLGSMP 43–44 [OE]; que sea contradicción y qué hacer es [IJ] | NOM-072 6.2.1.4 (libre acceso) [CO] verificada en texto original; vigencia no verificada | RLGSMP 43 fr. II (leyenda «Consulte a su médico») aplica a **publicidad** [OE]; que deba estar en toda ficha es [IJ] |
| 4. Riesgo | Sanitario y legal: indicaciones/posología de un producto con receta, públicas | Sanitario: omisión silenciosa | Legal: leyenda inexacta (p. ej., «dosis que el médico señale» en OTC); sanitario: conservación genérica en cadena de frío |
| 5. Alternativas | (a) Mantener; (b) advertir; (c) retener; (d) bloquear; (e) exigir aprobación | (a) Advertir si vacío; (b) retener hasta confirmar fuente; (c) exigir por clasificación; (d) mantener | (a) Aprobar cada plantilla; (b) limitar por perfil; (c) retirar las no aprobadas; (d) mantener con revisión |
| 6. Recomendación | Que la mesa defina primero el criterio; **no** se recomienda desarrollo antes | Que RS defina qué se espera por clasificación | Que Legal y RS revisen cada plantilla antes de llamarlas aprobadas |
| 7. Especialista | Legal + RS | RS + AR | Legal + RS + AR |
| 8. Pregunta | ¿Qué debe ocurrir si un medicamento figura como OTC y con receta? | ¿Qué se exige de contraindicaciones y a partir de qué fuente? | ¿Qué plantillas se aprueban, con qué texto y para qué perfil? |
| 9. Decisión esperada | Tratamiento (permitir/advertir/retener/bloquear) con fundamento | Criterio por clasificación y condición de venta | Lista de plantillas con estado y responsable |
| 10. Traducción | Regla nueva en el nivel 1; luego matriz; luego código (no antes) | Criterio y, después, control con ID | Plantilla versionada en el nivel 1 |

**Si falta información**, la mesa debe pedir: texto vigente consolidado de LGS y RLGSMP contrastado con el DOF (Legal); criterios y oficios de COFEPRIS sobre publicidad digital (AR); información para prescribir de productos de muestra (RS); nombres y facultades de quien aprueba (Dirección).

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
| Vigencia consolidada de la NOM-141-SSA1/SCFI-2012 | La citan REG-C y REG-M | Texto original y modificación 2014 leídos (C.4); **no se verificó** el texto consolidado ni la ratificación o cancelación posteriores; la vigencia citada por buscadores **no** se verificó en página oficial |
| Modificaciones posteriores de la NOM-072-SSA1-2012 | Medicamentos y remedios herbolarios | Se leyó el texto original de 2012; vigencia y modificaciones: **Pendiente de validación normativa** |
| Criterios y oficios de COFEPRIS (S00/100/2017, S00/101/2017, S00/102/2017, CAS/1/OR/22/2014, CAS/1/OR/4/2014, CAS/1/OR/32/2017) | Posible fuente [CO] | Solo se conocen los nombres que lista COFEPRIS; **contenido no leído** |
| Guía de preguntas y respuestas del Acuerdo de dispositivos de bajo riesgo; guía de COFEPRIS sobre influencers; comunicado 13/2026 (nuevos lineamientos de publicidad en internet) | Se mencionan en resultados de búsqueda | **Indicios sin verificar**: no se abrieron en la fuente oficial; no se citan como norma |
| NOM-051 y su modificación de 2020 (citada en mensajes de `lint.check`), NOM-131-SSA1-2012 (citada por el código) | Bebidas y fórmulas infantiles | **Pendiente de validación normativa**; las citas del código no se verificaron |
| Farmacopea de los Estados Unidos Mexicanos (FEUM) y suplementos | LGS art. 195 la menciona para medicamentos, dispositivos y demás insumos; **no se asume** que aplica a todas las categorías | **Pendiente de validación normativa** |
| Reglamento de Control Sanitario de Productos y Servicios | La alerta de COFEPRIS lo cita (arts. 25, 169, 173, 174) | **No leído.** Pendiente de validación normativa |
| Información para prescribir (versiones amplia y reducida) | Aparece en requisitos de registro del Reglamento de Insumos | Mencionada; **no se leyó el detalle**; Pendiente de validación normativa |
| LGS art. 79 y arts. 257–260 | Relación con REG-R-002 y con J | Localizados; **no leídos**; Pendiente de validación normativa |
| Ley Federal de Protección al Consumidor | Veracidad de información comercial | **No investigada.** Pendiente de validación normativa |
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

Clasificación: **A** obligación expresa; **B** depende del producto o contexto; **C** criterio o guía de autoridad; **D** pendiente de interpretación jurídica; **E** política interna; **F** práctica editorial o comercial. «Texto verificado» significa que se leyó el texto oficial **descargado** (Cámara de Diputados o DOF) en esta sesión. **La vigencia solo se afirma donde consta la fecha de última reforma del texto leído.**

| Disposición | Clase | Texto verificado en esta sesión | Vigencia demostrada | Aplicación a Ecommerce |
|---|---|---|---|---|
| LGS 194 Bis, 195, 215 fr. V, 221 fr. I, 222, 226, 262, 269, 270, 300, 301, 301 Bis, 306, 307, 310, 311, 312, 376 | A/B | Sí | Texto consolidado DOF 15-01-2026 | **[IJ] Legal**: si la ficha es publicidad |
| RLGSMP arts. 6, 9 (fr. I, II, III, V), 22 (fr. I–VII), 43 (fr. I–II), 44 (fr. I–IV y VIII), 45 (fr. I–III), 50 (fr. III), 55 (fr. II), 61 (fr. I) | A/B | Sí (releídos en Fase 3: sus números y fracciones coinciden con las citas del expediente) | Texto consolidado, última reforma DOF 08-09-2022 | [IJ] Legal |
| RLGSMP arts. 2 fr. IX, 4, 5, 7, 11, 20–22 Bis, 27, 28, 40–42, 51–54, 60–62 Bis, 76, 78–80, 86, 87 | A/B | Sí; 78–79 resumidos; 80 y 87 parcialmente | Ídem | Art. 86: solo fr. I y IV vigentes; no menciona cosméticos |
| Reglamento de Insumos arts. 24, 33–35, 69–70, 82–83, 97, 206–207 | A/B | Sí | Última reforma DOF 24-04-2026 | Clasificación de dispositivos: AR |
| NOM-141-SSA1/SCFI-2012 (original DOF 19-09-2012): 5.1.8.3, 5.1.9.1–.3, Apéndice A | C | Texto original; la modificación de 2014 y el texto consolidado **no se verificaron** (ver C.4) | **No demostrada** | Etiquetado; su traslado a ficha en línea es [IJ] |
| NOM-072-SSA1-2012 (original DOF 21-11-2012): 5.12, 6.1, 6.2.1.1–6.2.1.7 | C | Texto original | **No demostrada** | Etiquetado de medicamentos |
| Acuerdo DOF 07-07-2025 (dispositivos de bajo riesgo) | C | Sí (anexos; conteo no verificado) | Vigencia por fecha | AR determina productos de FESA |
| Página COFEPRIS «Autorización Publicitaria»; alerta del 09-02-2026 | C | Leídas | Fecha de consulta 2026-12-16 | Criterios y oficios enumerados **no leídos** |
| LGS 79, 257–260; Reglamento de Control Sanitario de Productos y Servicios; LFPC; FEUM; NOM-051; NOM-131 | — | **No leídos** | — | Pendiente |

Los **numerales de las tablas de FPS** y la lista de ACC_DISP del código **no tienen fuente documental asociada**; se tratan como [PI] hasta que RS aporte fundamento.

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
| F3-19 | **Alto** | Vigencia consolidada de NOM-141 y NOM-072 no demostrada | C.4, C.5 | Afirmaciones sin vigencia probada | AR | Verificar en el DOF | Sí | No |
| F3-20 | Medio | Criterios y oficios de COFEPRIS enumerados en su página no leídos | C.4 | Fundamento solo por nombre | AR | Leerlos | Sí | No |
| F3-21 | **Alto** | Advertencias de empaque retenidas por falta de confirmación pueden **no publicarse** (REG-F); decisión sanitaria sobre qué es preferible | `logic.js` `gateSource`; REG-F | Omisión de una advertencia presente en el empaque | RS | §6.9.2: decisión sanitaria, sin solución técnica previa | Sí | Posible |

**Resumen:** Críticos 2 (F3-17, F3-18); Altos 5 (F3-01, F3-02, F3-05, F3-19, F3-21); Medios 12; Bajos 2. Siguen vigentes los 26 hallazgos del Anexo G. Esta escala es del auditor; no la fijó FESA.

### Anexo H. Registro de limitaciones y de cambios de la Fase 2

**Limitaciones (qué no se hizo o no se pudo hacer).**
1. No se ejecutó SmartCatalog con datos reales; la lectura de comportamiento se hizo sobre el código y la matriz. Las 760 pruebas automáticas usan datos sintéticos y **no** validan criterios institucionales.
2. C.1 y C.2 provienen de la Cámara de Diputados y no se contrastaron con el DOF.
3. La vigencia consolidada de NOM-141 y NOM-072 no se verificó.
4. No se leyeron los criterios y oficios de COFEPRIS que la página de publicidad enumera, ni el Reglamento de Control Sanitario de Productos y Servicios, ni la LFPC, ni la FEUM.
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

**Fin del expediente. Estado: borrador 3 para revisión técnica preliminar; sin aprobar; sin commit.**
