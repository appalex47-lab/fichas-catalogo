# SmartCatalog Manager

Herramienta web para catálogo de farmacia. Convierte los datos de un producto en los textos que necesita la tienda y arma el archivo CSV para cargarlo en Magento. Está hecha con HTML, CSS y JavaScript, sin dependencias, y todo se calcula con reglas en código: la misma entrada da siempre la misma salida. No usa IA ni servicios externos.

## Guía rápida para quien nunca la ha usado

### Qué hace

Para cada producto genera:

- el título optimizado;
- la descripción para Merchant Center;
- el HTML de descripción para Magento;
- el meta title y la meta description;
- el alt de la imagen principal.

Luego arma el CSV que se carga en Magento. No inventa información y no cambia las plantillas aprobadas. Solo acomoda los datos dentro de ellas.

### Qué datos necesitas por producto

- **Medicamentos:**
  - marca, concentración, principio activo, forma farmacéutica, presentación (por ejemplo, "Caja con 28 tabletas"), laboratorio y vía de administración;
  - volumen, solo si es líquido o inyectable;
  - si requiere receta médica. Este dato es obligatorio: sin él no se genera el HTML de Magento.
- **Otras categorías:** cada una pide sus propios campos, que aparecen en el formulario al elegirla. Las categorías son dispositivos médicos, dermocosméticos, suplementos, bebidas, cuidado personal y accesorios.
- **Cosméticos y dermocosméticos:** captura al menos el nombre o el tipo, y al menos el beneficio, el activo o el FPS. Si el nombre ya dice el tipo (por ejemplo, «Crema Hidratante»), el título no lo repite; «Loción hidratante» y «Loción corporal» quedan como «Loción hidratante corporal».
- **Cosméticos y dermocosméticos (opcionales, tal cual del empaque):** presentación (envase), zona de aplicación, tono o variante, beneficios, características declaradas, lista de ingredientes (INCI), modo de uso, precauciones, PAO, país de origen y, en protectores solares, FPS, nivel, espectro y resistencia al agua. Cada dato aparece en su lugar del HTML de Magento y solo si lo capturas.
- **Para exportar a Magento:** el SKU exacto de Magento. Sin SKU, el producto no sale en el archivo.
- **Opcional:** el archivo de la imagen principal.
- **Si solo tienes el SKU sucio,** por ejemplo `LAMOBRIGAN 10MG TAB CAJ C/28 PISA`, pégalo en "Rellenar desde datos crudos". La herramienta extrae lo que aparece en el texto y muestra lo que no pudo asignar. Marca, laboratorio y principio activo solo los reconoce si los agregaste antes a los diccionarios de Ajustes.

### Cómo se usa, producto por producto

1. Elige la categoría.
2. Captura los campos, o extrae desde datos crudos y revisa lo que se llenó.
3. Revisa las pestañas Título, Merchant Center, Magento y Meta y alt. Los avisos te dicen qué falta o qué palabras revisar.
4. Pulsa "Agregar a Productos".

### Cómo se usa, muchos productos a la vez

1. En "Carga masiva" descarga la plantilla de la categoría.
2. Llénala con una fila por producto y súbela.
3. La herramienta muestra qué filas están completas, cuáles tienen faltantes y cuáles no se pueden generar.
4. Agrega las filas a Productos.

### Cómo obtener el archivo para Magento

1. En Ajustes (engrane arriba a la derecha), pestaña Magento, elige la codificación del archivo.
2. Descarga el CSV.
3. Pruébalo primero con 2 o 3 SKU en un ambiente de pruebas.

### IA con Cohere (opcional)

La herramienta funciona completa sin IA. Si agregas tu llave de Cohere en Ajustes (engrane), pestaña IA, suma cuatro cosas. Sin llave, los botones de IA avisan que falta agregarla:

1. **Completar datos crudos.** Primero corren las reglas. Luego la IA completa marca, principio activo (solo si aparece en el texto), laboratorio, producto, tipo y similares. La herramienta verifica cada dato contra el texto original y descarta el que no pueda comprobar. Concentración, volumen, forma, presentación, vía y receta los procesan siempre las reglas.
2. **Sugerencias.** Si la marca, el laboratorio o el tipo no aparecen en el texto, la IA puede sugerirlos. Se muestran aparte, los aplicas tú y quedan marcados como «IA sugerido». En Productos aparecen como «IA sin confirmar» y no se exportan a Magento hasta que pulses «Confirmar IA» (o actives la opción en Exportar). La IA nunca sugiere principio activo, receta ni concentración.
3. **Fotos del empaque.** En «Rellenar desde datos crudos» puedes agregar hasta 3 fotos del producto. Un modelo de Cohere con visión lee marca, producto, tipo, contenido, fabricante y, en cosméticos, ingredientes, beneficios, características declaradas, modo de uso, precauciones y FPS.
   - **Revisión:** ves lo leído junto a la transcripción exacta que hizo la IA, corriges lo que haga falta y aplicas solo lo que coincide con la foto. Los datos con números se señalan para revisarlos con más cuidado.
   - **Comprobaciones:** cada valor debe ser coherente con la transcripción, y ingredientes, modo de uso y precauciones deben ser una copia literal de ella. Lo ilegible se descarta y nunca se completa. La IA no puede indicar si un producto requiere receta.
   - **Sin confirmar:** lo aplicado queda marcado como «IA foto» y «IA sin confirmar», y no se exporta a Magento hasta que lo confirmes en Productos.
   - **Privacidad:** las fotos se reducen en el navegador (máximo 1600 px), se envían solo a Cohere y no se guardan.
4. **Asistente de uso.** Un chat que resuelve dudas de dos maneras:
   - **Sin IA:** lo que depende de tu pantalla (por qué se bloquea Magento, qué falta para el título o para exportar, por qué no se exportan algunas filas, qué significa cada aviso, cuánta cuota llevas) se calcula con los datos de la herramienta. Es instantáneo, siempre coincide con lo que ves y no gasta llamadas. Junto a cada aviso, bloqueo o motivo de exclusión hay un botón **¿Por qué?** que abre el asistente con esa explicación.
   - **Con IA:** las preguntas abiertas se consultan al manual con Cohere, con un modelo más ligero que el de extracción (configurable). Recibe tu pregunta y un resumen del estado de la pantalla (categoría, claves de campos, faltantes, avisos y conteos de Productos), sin los valores de los productos.
   - **Botones de acción:** las respuestas pueden traer botones para ir a un campo, abrir una pestaña de Ajustes, filtrar el lote o ir a una sección. Solo existen las acciones de una lista cerrada, y solo se ejecutan cuando las pulsas. Si la IA propone una acción fuera de la lista o un campo que no existe, se descarta.
   - **Conteo de llamadas:** en Ajustes, pestaña IA, se muestran las llamadas a Cohere de este mes desde este navegador, cuántas respuestas se resolvieron sin IA y el porcentaje de tu límite mensual, con aviso al llegar al 80%. El conteo es solo de este navegador: la cuota real depende de tu llave.

**Llave de Cohere.** Cada persona pega su propia llave en Ajustes, pestaña IA. Se guarda solo en su navegador (`localStorage`, con el nombre `cohere_api_key_local`, el mismo de la herramienta de diagnóstico) y nunca va en el código ni en el repositorio. Si las dos herramientas se publican en el mismo dominio de github.io, comparten la llave. No compartas tu llave. Las llaves de prueba de Cohere son para evaluación y tienen límites de uso (20 solicitudes por minuto y 1,000 llamadas al mes, según su documentación). Si la herramienta pasa a ser de uso diario del equipo, conviene una llave de producción. Cada lectura de fotos cuenta como una llamada. por eso la carga masiva envía 15 filas por llamada y solo las filas que las reglas no pudieron resolver.

**Datos que se envían a Cohere:** al leer fotos, las imágenes del empaque; al completar datos crudos, el texto crudo de los productos y los datos que ya extrajeron las reglas; en el asistente, tu pregunta y el resumen de la pantalla. Revisa con TI o Legal la política de datos de Cohere antes de usarla con información del negocio.

### Documento de reglas para Regulatorio

El botón **Reglas** (el libro junto al engrane) abre el documento de reglas de construcción de las fichas. Se puede descargar en HTML (Word también lo abre) o imprimir como PDF.

- **Siempre al día:** se genera con el mismo código que valida las fichas. Las estructuras y plantillas por categoría, las listas de términos del semáforo de claims, las frases fijas, los bloqueos de Magento, las reglas de exportación y el uso de IA se leen de ahí, y los ejemplos de formato se calculan al generarlo. Refleja también la configuración vigente: siglas en mayúsculas y estructura de metas.
- **Origen y efecto de cada regla:** cada una indica de dónde viene (prompt aprobado, agencia de SEO, NOM-141 en cosméticos o criterio de la herramienta) y si la herramienta **bloquea**, **avisa**, **corrige** o solo **documenta**.
- **Huella:** un código de 8 caracteres que cambia cuando cambia cualquier regla, plantilla, lista de términos o estructura de meta. Permite comprobar que el documento firmado corresponde a la versión en uso.
- **Pendientes visibles:** el fundamento normativo de las categorías distintas de cosméticos queda marcado como «Por completar por Regulatorio». Los numerales de la NOM-141 también los debe confirmar Regulatorio.
- **Alcance:** no es asesoría legal y no está aprobado hasta que lo firme Regulatorio. Trae un bloque para nombre, cargo, fecha, firma y comentarios.

### Ajustes

El engrane de la esquina superior derecha abre los ajustes, separados por tipo:

- **Formato:** siglas y marcas que se mantienen en mayúsculas.
- **Diccionarios:** marcas, principios activos y laboratorios para la extracción de datos crudos, sugerencia de marca por posición y aprendizaje desde el lote.
- **IA:** llave y modelo de Cohere.
- **Magento:** código del atributo del título, codificación del archivo y estructura de metas y alt por categoría.

### Qué debes saber

- Las plantillas y textos no se modifican. Si un dato falta, la línea correspondiente se omite y la herramienta te lo avisa.
- El lote y los diccionarios se guardan solo en tu navegador. Otras personas o computadoras no los ven, así que descarga el CSV para conservar tu trabajo.
- La herramienta no se conecta a Magento. Solo genera el archivo que tú cargas.
- La IA puede equivocarse. Por eso todo lo que propone se verifica contra el texto o queda marcado para tu revisión.
- La estructura de meta de las categorías distintas de medicamentos está sin confirmar, y sus metas salen vacías en el CSV hasta que la confirmes en la herramienta.

## Publicación

Abre `index.html` en el navegador, o publícala con GitHub Pages (Settings, Pages, rama `main`, carpeta raíz). Para que funcione, `index.html`, `styles/styles.css`, `js/logic.js`, `js/assist.js`, `js/ai.js`, `js/rules.js` y `js/app.js` deben estar en la misma carpeta.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de la página |
| `styles/styles.css` | Estilos |
| `js/logic.js` | Lógica pura: categorías, normalización, plantillas, metas, CSV y extracción. Funciona en navegador y en Node |
| `js/assist.js` | Respuestas del asistente que no necesitan IA (se calculan con el estado de la pantalla) y lista cerrada de acciones. Funciona en navegador y en Node |
| `js/rules.js` | Genera el documento de reglas de construcción para Asuntos Regulatorios, leyendo las reglas del propio código. Funciona en navegador y en Node |
| `js/ai.js` | IA opcional con Cohere: extracción con verificación, y asistente de uso. Funciona en navegador y en Node |
| `js/app.js` | Interfaz: formulario, pestañas, lote, carga masiva y exportación |
| `tests/*.test.js` | Pruebas automáticas de `js/logic.js`, `js/assist.js`, `js/ai.js` y `js/rules.js`. No las usa la página |
| `package.json` | Ficha del proyecto de Node. Define el comando `npm test`. No lo usa la página |
| `.gitignore` | Evita subir archivos `.csv` por accidente |
| `README.md` | Esta documentación |

La página solo necesita `index.html`, `styles/styles.css`, `js/logic.js`, `js/assist.js`, `js/ai.js`, `js/rules.js` y `js/app.js`. Los demás archivos sirven para documentar, proteger y mantener el código. La documentación histórica de fases está en `docs/phases/`.

## Reglas principales

- Unidades con espacio y en formato estándar (`500 mg`, `10 mL`). En Magento, `ml` en minúscula. Las unidades como `UG` se respetan.
- Abreviaturas de presentación: `CAJ C/30 TAB` pasa a `Caja con 30 tabletas`; `C/30` pasa a `Caja con 30 piezas`.
- Título de medicamentos: `Marca concentración / volumen | Principio activo | Forma | Laboratorio X`, sin piezas en la forma.
- La descripción de Magento se bloquea si en medicamentos no se declara si requiere receta, o si falta el dato vital de la categoría (principio activo, activo, componente o tecnología).
- Meta de medicamentos: `Comprar {marca} {concentración} | {principio} | {laboratorio}` y `El {marca} de {concentración} contiene {principio} por {laboratorio} | Venta en línea de forma segura`. Agrega "con receta médica" solo si se declaró receta. La estructura de las demás categorías es provisional y sus metas salen vacías hasta confirmarlas en la interfaz.
- Laboratorio y fabricante: en cosméticos, suplementos, bebidas e higiene el campo se llama «Laboratorio» (la clave interna sigue siendo `fabricante`); «Fabricante» queda en dispositivos y accesorios.
- Tipo y contenido no se mezclan: en suplementos, cosméticos, bebidas, higiene y accesorios, si escribes una cantidad en el tipo («200 mL»), se pasa a «Contenido»; si el contenido no lleva cantidad y el tipo está vacío, pasa a ser el tipo; si están al revés, se intercambian; y «Fórmula hipercalórica 200 mL» en el tipo se separa en los dos campos. Las concentraciones (mg, mcg, UI) no cuentan como contenido y se dejan donde están. Cada movimiento aparece como «Interpretación» en el campo, el formulario no cambia lo que escribiste y la revisión avisa si todavía falta una cantidad.
- Campana de notificaciones (arriba a la derecha): avisa de los productos ya cargados a Magento que recibieron vínculos nuevos (cross sell al producto principal; relacionados y alternativas a ambos lados) y, aparte, de los productos nuevos sin cargar. «Descargar CSV de actualización» genera un archivo con solo SKU y las columnas `upsell_skus`, `related_skus` y `crosssell_skus`. Además tiene dos secciones: «Posibles complementos por revisar» (productos que pueden ser cross sell de otro o esperan a su principal, con el botón «Revisar complementos») y los productos nuevos agrupados en una línea con «Descartar todos». Solo cuentan los SKU que ya se exportaron. Se compara con lo que tenía cada producto al exportarse. Quitar vínculos en Magento se hace a mano. La carga de este archivo no se ha probado con una importación real.
- Meta de suplementos: la variante va antes que el tipo para que cada sabor y tamaño tenga un título distinto: `{marca}[ {tipo_seo}] | {sabor, contenido} | [{tienda}]`. Lo que va entre `[corchetes]` es opcional y se omite de derecha a izquierda (primero la tienda, luego el tipo) cuando el texto pasa del límite; la nota lo avisa. Campo opcional «Tipo corto (para el meta title)», por ejemplo «Fórmula hipercalórica», que no sale en la ficha. Datos derivados disponibles en cualquier plantilla: `{tipo_seo}`, `{variante_seo}` y `{caracteristica1}`. Lo guardado con la plantilla genérica anterior pasa a esta, salvo que ya hayas confirmado la estructura. Como la estructura de suplementos no está confirmada, su meta sigue vacía en el CSV hasta que la confirmes.
- Sin repetir información: si el tipo ya está dentro del nombre del producto, o la marca al inicio del nombre, el título, la descripción de Merchant Center, las metas y el alt no lo repiten. Las plantillas de Magento conservan ambas filas.
- Alt: se arma con marca, concentración, principio activo y presentación, con límite de 125 caracteres y sin "imagen de".
- Revisión de lenguaje: avisa de claims prohibidos, adjetivos vacíos y claims que requieren validación.
- Medicamentos: los campos opcionales Indicaciones, Posología, Población y Contraindicaciones se copian tal cual del inserto. Cada uno sale como una sección aparte antes de las condiciones de conservación, solo si lo capturas. La IA no los lee ni los genera.
- «Categoría» (por ejemplo Endocrinología en medicamentos o Nutrición clínica en bebidas): campo opcional de todas las categorías que se captura con los datos principales (marca, principio activo, concentración…). Sale como una fila más de la ficha técnica del HTML de Magento y como la pregunta «¿A qué categoría pertenece…?». No cambia el título, Merchant Center ni las metas, y no llena la columna `categories` del CSV. Es distinta del «Área terapéutica», que es un dato interno.
- Preguntas frecuentes: el HTML de Magento termina con una sección «Preguntas frecuentes» armada con los datos capturados. Cada pregunta aparece solo si existe el dato que la responde (por ejemplo, «¿Cómo se usa?» solo si capturaste la posología o el modo de uso). Las respuestas son frases fijas o copia literal de tus datos. Si hay menos de dos preguntas, la sección no se genera. No incluye JSON-LD. Para que el catálogo no suene repetitivo, la pregunta y los conectores de las respuestas de plantilla tienen variantes escritas en el código. La variante se elige con un hash de los datos del producto (marca, principio o producto, concentración y presentación): el mismo producto sale siempre igual y productos distintos varían. Las leyendas regulatorias y los textos copiados del inserto o del empaque nunca se parafrasean.
- Cosméticos, ficha homologada:
  - **Título:** marca + línea + tipo | FPS | activo o beneficio | variante | cantidad. Sin laboratorio. El bloque de activo o beneficio se omite si el título pasa de 70 caracteres (lo que se ve en los resultados) y la pantalla lo avisa. El activo sale como «Con ceramidas».
  - **Contenido neto y presentación:** «Frasco con gotero de 30 mL» se separa solo en presentación («Frasco con gotero») y cantidad («30 mL»). «2 x 473 mL» se conserva.
  - **Meta:** `{marca} {nombre_seo}[ {con_activo}]` | variante y cantidad | `[tienda]`, y una meta description de frases completas. Lo opcional se omite de derecha a izquierda. La estructura sigue «sin confirmar», así que la meta va vacía en el CSV hasta que la confirmes.
  - **Merchant Center:** introducción con género correcto, beneficio, textura, modo de uso, zona y presentación (lo opcional se omite si no cabe) y cierre «Este producto no es un medicamento.» No repite el título ni el laboratorio.
  - **Magento:** introducción exacta, «Beneficios principales», ficha técnica, protección solar, modo de uso, ingredientes (con `id="lista-ingredientes"`), características, precauciones, el aviso y las preguntas frecuentes.
  - **Características declaradas** (Sin fragancia, Sin alcohol, Sin parabenos, Sin sulfatos) se revisan contra la lista INCI: si se contradicen, avisa y esa característica no se publica. Sin INCI no se verifica. Linalool o limonene solo generan un aviso. «Sin aceites» y «No comedogénico» no se pueden verificar y salen como declaradas.
  - **Revisiones nuevas:** «trata» y «tratar» como lenguaje terapéutico, y el tipo contra la zona de aplicación («Sérum facial» con zona «Cuerpo»).
  - **Paso de rutina** (dato interno, no se exporta): limpieza, tratamiento, hidratación, protección solar, maquillaje o cabello. Si no lo declaras se deduce del tipo. Al asignar complementos, los cosméticos de otro paso y la misma zona aparecen con «Completa la rutina».
  - **Productos ya guardados:** siguen funcionando. Si su «Activo principal» era en realidad un beneficio («Cobertura media»), pásalo al campo «Beneficio principal».
- Cuidado personal e higiene, ficha homologada (mismo molde que cosméticos):
  - **Campos:** «Línea o nombre» y «Tipo de producto» por separado; «Beneficio principal» y «Aroma o variante» por separado; talla o etapa; dirigido a; contenido neto y presentación (se separan solos); beneficios; características declaradas; flúor y duración declarados; INCI, modo de uso y precauciones. Basta con el nombre o el tipo.
  - **Título:** marca + línea + tipo | beneficio (opcional, se omite si pasa de 70 caracteres) | aroma o variante | talla o etapa | cantidad. Sin laboratorio.
  - **Meta:** aroma o variante, talla y cantidad primero, la tienda al final solo si cabe. La estructura sigue «sin confirmar».
  - **Merchant Center y Magento:** introducción con género y número correctos («es una pasta dental», «son toallas sanitarias»), beneficios, ficha técnica, modo de uso, ingredientes con `id="lista-ingredientes"`, características declaradas, precauciones y preguntas frecuentes.
  - **Aviso «Este producto no es un medicamento.»:** sale en aseo y belleza (pasta dental, shampoo, desodorante, jabón…) y no en pañales, toallas sanitarias, tampones, cotonetes, hisopos, pañuelos, rastrillos ni cepillos.
  - **Datos declarados:** «Flúor declarado» y «Duración declarada» salen en la ficha como «declarado en el empaque», en las preguntas y en Merchant Center. La duración genera un aviso de que requiere sustento. El rango de flúor no se revisa hasta que Regulatorio lo confirme.
  - **Revisiones:** características declaradas contra el INCI (sin sulfatos, parabenos, alcohol, fragancia y aluminio), pañales sin talla, piezas sin indicar y lenguaje subjetivo o terapéutico en beneficios.
  - **Productos ya guardados:** siguen funcionando. Si su «Variante» era en realidad un beneficio («Salud bucal completa»), pásalo a «Beneficio principal».
- Bebidas e hidratación, ficha homologada:
  - **Campos:** «Línea o nombre» y «Beneficio principal» nuevos; «Sabor» y «Atributo verificado» ya no son obligatorios (un agua no lleva sabor); contenido neto («12 x 330 mL») y presentación («Caja con 12 latas») por separado, que se separan solos; etapa y «dirigido a» para fórmulas infantiles; beneficios; características declaradas; «Sellos y leyendas del empaque»; ingredientes, alérgenos, modo de consumo y tabla nutrimental con tamaño y porciones, igual que suplementos.
  - **Título:** marca + línea + tipo | sabor | etapa | atributo (opcional, se omite si pasa de 70 caracteres) | cantidad. «pH» conserva su escritura.
  - **Introducción:** una frase por tipo («es una bebida de proteína», «es agua alcalina», «es una fórmula infantil, etapa 1, para lactantes…»). Ya no dice «solución líquida de hidratación» en todas. En fórmulas infantiles no se genera la frase de beneficio. Ninguna bebida lleva «no es un medicamento».
  - **Revisiones:** leyenda de edulcorantes o de cafeína si los ingredientes los incluyen y la leyenda no está capturada (modificación de 2020 de la NOM-051, confirmada solo por fuentes secundarias); características declaradas contra los ingredientes (sin azúcar, sin cafeína, sin gluten, sin edulcorantes); alérgenos y tabla nutrimental como en suplementos; aviso en sueros orales (pueden estar registrados como medicamento; la ficha no afirma nada) y en fórmulas infantiles (reglas especiales de publicidad).
  - **Metas:** sabor, etapa y cantidad primero, tienda al final solo si cabe. La estructura sigue «sin confirmar».
  - **Productos ya guardados:** siguen funcionando.
- Dispositivos médicos, ficha homologada:
  - **Campos:** el modelo se conserva exactamente como se escribe («TI-20»); «Tecnología o zona de medición» deja de ser obligatoria (basta con ella, el uso previsto o las características), así que las tiras y lancetas ya no se bloquean; nuevos «Registro sanitario», «Especificaciones técnicas» (una línea «Nombre | Valor» que sale como tabla con `id="especificaciones-tecnicas"`), «Contenido o piezas», «Compatibilidad», «Dirigido a», «Instrucciones de uso», «Advertencias» y «Declarado en el empaque».
  - **Título:** marca + modelo + tipo | tecnología (opcional, se omite si pasa de 70 caracteres) | cantidad. Sin fabricante. La tecnología no repite palabras del tipo.
  - **Introducción:** una frase por tipo («es un baumanómetro digital», «son unas tiras reactivas»). Ya no dice «equipo de medición técnica» ni «integrando componentes». Los insumos no se llaman «dispositivo médico».
  - **Cierre:** «Utilice el dispositivo conforme al instructivo del fabricante.» y, solo en dispositivos de medición (baumanómetro, glucómetro, termómetro, oxímetro, báscula), «Consulte a su médico ante cualquier duda sobre sus mediciones.»
  - **Revisiones:** sin registro sanitario capturado (aviso, no bloqueo); validaciones como «clínicamente validado» o «diagnóstico» en la redacción propia (requieren sustento; en «Declarado en el empaque» se publican tal cual); especificaciones sin «|»; dispositivo de medición sin rango.
  - **Metas:** marca, modelo y tipo primero; la estructura sigue «sin confirmar». La lectura de fotos puede proponer registro sanitario, advertencias y lo declarado en el empaque; las especificaciones se capturan a mano.
  - **Productos ya guardados:** siguen funcionando.
- Accesorios, ficha homologada:
  - **Campos:** «Línea o nombre» y «Tipo de accesorio» por separado (basta uno); «Uso o beneficio», «Material» y «Compatibilidad» separados y opcionales (antes «Material o compatibilidad» era obligatorio y mezclaba todo); talla, lado, color y nivel de compresión, que entran al título; guía de tallas y medidas («Talla | Medida», sale como tabla con `id="guia-de-tallas"`); contenido neto y presentación (se separan solos); beneficios, modo de uso, cuidado y limpieza, advertencias, «Declarado en el empaque» y registro sanitario.
  - **Título:** marca + línea + tipo | material (opcional, se omite si pasa de 70 caracteres) | compresión | talla | lado | color | cantidad. Sin fabricante. Pasar de 70 caracteres es normal cuando hay talla, lado y color: no se omiten porque distinguen la variante y Google admite 150.
  - **Introducción:** una frase por tipo con género y número («es una muñequera», «son unas medias de compresión», «son cubrebocas quirúrgicos»). Ya no dice «accesorio para el bienestar y cuidado general». Ningún accesorio lleva «no es un medicamento».
  - **Revisiones:** «previene», «elimina…» y enfermedades («várices», «artritis») en la redacción propia; «alivia», «corrige» y «terapéutico» como promesas que requieren sustento; cubrebocas quirúrgicos, muletas, bastones, andaderas y medias de compresión sin registro sanitario capturado (aviso: suelen ser dispositivos médicos; la ficha no afirma nada); guía de tallas con líneas sin «|»; talla sin guía.
  - **Productos ya guardados:** siguen funcionando. Si su «Material» era en realidad un uso («Alivio de dolores»), pásalo a «Uso o beneficio».
- Cosméticos (NOM-141-SSA1/SCFI-2012): las secciones Ingredientes, Modo de uso, Precauciones y Protección solar solo salen si tienen datos. Avisa de "bloqueador", "protección total" o "100%", de términos de acción medicinal, y verifica que el nivel de protección coincida con la tabla de la norma según el FPS. Los textos tomados del empaque no pasan por la revisión de lenguaje.

## Formato del CSV para Magento

- 104 columnas en el mismo orden del archivo de carga.
- Llenas: `sku`, `description`, `short_description` (igual que `meta_description`), `meta_title`, `meta_description`, `additional_attributes` (`categoria_prod=<título>`), `base_image_label` (alt) y, si se captura, `base_image`.
- Con valor `1`: `product_online`, `use_config_min_qty`, `use_config_min_sale_qty`, `use_config_max_sale_qty`, `use_config_notify_stock_qty` y `use_config_manage_stock`.
- El resto va vacío, incluidas `name` y `meta_keywords`.
- Windows-1252 por defecto (como el archivo original) o UTF-8, saltos CRLF y comillas solo donde hay comas.
- No exporta filas sin SKU, con descripción bloqueada ni con datos faltantes (se puede activar). Los SKU repetidos se exportan una sola vez.
- Prueba siempre con 2 o 3 SKU en un ambiente de pruebas antes de una carga grande.

## Productos relacionados, alternativas y compatibles

Con la opción «Llenar productos relacionados, alternativas y compatibles» (Exportar, activa por defecto) el CSV llena tres columnas de Magento. Solo apuntan a SKU que se exportan en el mismo archivo y se calculan con reglas fijas:

- **Alternativas** (`upsell_skus`): medicamentos con el mismo principio activo, la misma concentración, la misma forma y presentación y la misma condición de receta, de otra marca. Una concentración o presentación distinta nunca es alternativa. Se aplica también a medicamentos con receta.
- **Relacionados** (`related_skus`): de la misma categoría y la misma marca, o el mismo laboratorio o fabricante, que no sean alternativas. Primero los de la misma marca.
- **Compatibles** (`crosssell_skus`): los SKU que captures en «Insumos compatibles (SKU)» de dispositivos médicos y accesorios, separados por coma. Nunca se deducen.
- Máximo 4 alternativas y 4 relacionados por producto. En Productos, el detalle de cada producto muestra lo que se exportaría.

## Catálogo interno y complementos

Los productos con SKU que guardas quedan también en un **catálogo interno**, aparte de Productos: vaciar el lote no lo borra. Se ve en la sección «Catálogo» (botón del riel). Se guarda en este navegador y viaja dentro del respaldo de Productos.

Título de medicamentos: si la forma es de pieza (cápsulas, tabletas, comprimidos, grageas, parches, supositorios…) y la presentación trae solo el conteo («Caja con 28 piezas» o «28»), el título dice «28 cápsulas». Líquidos, inyectables y presentaciones con varios blísteres siguen como «Forma, Presentación».

HTML de Magento: las secciones ya no se separan con `<br />` (el margen del `<h2>` del tema las separa) y los textos de varias líneas conservan cada línea con `<br />` dentro del párrafo.

Título de suplementos: el sabor va antes de la presentación, la presentación que es solo cantidad se une sin coma («Líquido 200 mL», «Polvo 400 g»), las formas de pieza se leen «60 cápsulas» y «Bebible» se lee «Líquido». Las plantillas de meta con `{seg2}` conservan el orden y el texto anteriores.

Tablas en Magento (información nutrimental, especificaciones técnicas, guía de tallas): llevan estilos en línea (`style="..."`) para verse como tabla —bordes, columnas alineadas, subfilas con sangría— aunque la plantilla de la tienda no les dé formato. También llevan los atributos clásicos de tabla (`border`, `cellpadding`, `align`) por si el editor quita el `style`. No usan un bloque `<style>`, porque el editor de Magento puede quitarlo. En suplementos la información nutrimental va al final, antes de las preguntas frecuentes.

**Categorías de la tienda** (menú lateral): una categoría o subcategoría a la vez, sin árbol ni base de catálogo. Escribes el nombre, la categoría padre (opcional), el tipo (se sugiere por el nombre y lo puedes cambiar), «Qué incluye» y las subcategorías (una por línea; con «Nombre | enlace» salen enlazadas). Salen cinco piezas, cada una con su botón para copiar: meta title (hasta 60 caracteres), meta description (hasta 155), texto corto (va arriba, después del título de la categoría), texto largo con subcategorías y preguntas frecuentes sin JSON-LD (van hasta abajo). Todo con reglas fijas y sin IA; el nombre de la tienda sale de Ajustes. Revisa lenguaje de promesas, avisa si faltan datos o si el texto se parece mucho al de otra categoría guardada, y deja la nota de cada tipo («Consulte a su médico…», aviso de suplementos, etc.). «Medicamentos con receta» queda como tipo opcional, con texto neutro y provisional, y no se sugiere solo. Las categorías que guardas forman una **lista con su estado** —Con avisos, Lista, Cargada a Magento o Cambió después de cargar— con filtros que cuentan. «Nueva categoría» o «Abrir» muestran el editor (a la derecha en pantallas anchas, debajo de la lista en las angostas). «Ya la cargué a Magento» es una marca tuya, porque la herramienta no se conecta a Magento: si después cambias los datos, la categoría pasa a «Cambió después de cargar». La lista y las marcas viajan en el Respaldo. Los límites de longitud y la estructura vienen de guías de SEO de agencias, no de requisitos oficiales de Google.

**Nombres de las secciones**: «Lote» se llama ahora **Productos** y «Catálogo» se llama **Vínculos** (el catálogo interno: productos con SKU, complementos, alternativas y relacionados). En el código y en los archivos de respaldo los nombres internos no cambian, así que los respaldos anteriores siguen funcionando. Donde esta documentación dice «lote», léase «Productos».

**Mayúsculas sostenidas en marca y laboratorio**: el resumen de Productos propone, en grupos, pasar «ASOFARMA» a «Asofarma» o «ASOFLON DUO» a «Asoflon Duo». Nunca se aplica solo: cada grupo se aprueba con «Aplicar a N» o se descarta, y se puede deshacer. Respeta la lista de marcas protegidas (por ejemplo GNC, OMRON). La sustancia activa no entra en estos grupos porque nunca se cambia en bloque.

**Carga masiva sobre SKU que ya existen**: antes un SKU repetido reemplazaba el producto completo. Ahora, por defecto, **se actualiza solo lo que trae el archivo**: lo que el archivo no trae o trae vacío se conserva (también las preferencias del producto, como «usar versión corta»). **Nunca se pisan** la receta, la alta especialidad, la leyenda ni los textos de indicaciones, posología, población y contraindicaciones: si el producto ya tiene un valor distinto, se conserva el tuyo; si estaba vacío, se completa. La vista previa marca cada fila que coincide con un producto existente, con los campos que cambiaría y los que conserva, y deja elegir qué hacer: actualizar solo lo que trae el archivo (predeterminado), completar solo los campos vacíos u omitir esas filas. Antes de actualizar pide confirmación con el conteo. Un SKU que ya existe en otra categoría no se actualiza. Si cambian datos de un producto aprobado, su aprobación se retira. Se quitó la opción de reemplazo completo para respetar los campos protegidos; para reemplazar un producto por completo, elimínalo y vuelve a cargarlo.

**Carga masiva con correcciones automáticas de formato**: al agregar un archivo, la herramienta corrige sola, en el dato guardado, lo que ya sabe normalizar: concentración (`2.5MG` → `2.5 mg`, `cc` → `mL`), volumen (`0,6 ML` → `0.6 mL`), forma farmacéutica (`SOL INY` → `Solución inyectable`, `COMP RECUB` → `Comprimidos recubiertos`, `TAB` → `Tabletas`), presentación (`CAJ C/4 PLUMAS` → `Caja con 4 plumas`, `30 PZAS` → `30 piezas`) y vía de administración (`VO` → `Oral`, `SC` → `Subcutánea`, `IM` → `Intramuscular`, `IV` → `Intravenosa`). Antes de agregar, el aviso del archivo dice cuántos valores se van a corregir. Cada cambio queda en «Se corrigieron solas» (en Productos) y se puede revertir desde Conocimiento. **Nunca** toca marca, sustancia activa, laboratorio, claims ni datos regulatorios como la receta. Una vía que no reconoce (por ejemplo «Oral / Intramuscular») se conserva tal cual. Si apagas «Aplicar correcciones seguras al guardar» en Conocimiento, la carga masiva no corrige nada. Estas mismas abreviaturas ya se normalizaban al armar los títulos y descripciones; ahora también se limpia el dato guardado.

**Acortamiento automático de SEO**: si el meta title, la meta description o el alt pasan del límite, se acortan solos omitiendo bloques enteros de su plantilla (primero el bloque de la tienda y luego los últimos), sin cortar nunca una palabra, y se avisa qué se omitió (en la pestaña Meta y alt y en el resumen de exportación). Viene activado; se apaga en Ajustes, pestaña Magento. Al acortar solo, **la variante (sabor, talla, tamaño) y la presentación no se omiten**, porque son lo que distingue una página de otra y evitan metas repetidas; si no se puede acortar sin perderlas, queda con aviso y la sugerencia manual «Usar versión corta» sigue disponible. Tampoco omite lo que identifica al producto (sustancia, concentración, modelo, nombre): el meta title debe llevarlos, y el módulo de SEO lo vigila. En medicamentos, «Comprar» pasó a ser opcional en la estructura del meta title (`[Comprar ]{marca} {concentracion}…`): se omite primero, solo si el meta title pasa de 60 caracteres; si cabe, la estructura aprobada sale igual. Los textos de categorías ya omiten solos lo opcional.

**Respaldo** (menú lateral): un solo lugar y un solo método para guardar, trasladar y compartir. «Descargar respaldo» genera un archivo con las partes que elijas: lote, catálogo interno, conocimiento aprendido, diccionario ATC y ajustes (estructuras de meta, marcas protegidas y opciones de exportación; nunca llaves de IA). «Cargar respaldo» reconoce lo que trae el archivo —también los archivos de versiones anteriores: respaldo de Productos, catálogo para compartir y respaldo de conocimiento— y deja elegir, parte por parte, **unir** (suma sin borrar, por defecto), **reemplazar** (descarga antes un respaldo automático de lo actual) o no cargar. Los ajustes llegan como «No cargar». Unir el diccionario ATC nunca baja una fila verificada. Aquí también están «Descargar CSV» y «Copiar para hoja de cálculo» de Productos. «Vaciar productos» se queda en el Lote. El CSV del diccionario ATC en Ajustes se queda porque sirve para editarlo en una hoja de cálculo.

**Exportar a otras plataformas** (menú «Exportar»): dos subsecciones. «Exportar a Magento» no cambió. «Exportar a Merchant Center» descarga un archivo con `id` (el SKU), `title` y `description`, en `.txt` con tabuladores (el formato que pide Google) o en CSV; la plataforma lo empareja por `id`, así que no lleva precio, disponibilidad ni enlace. Avisa de los títulos de más de 150 caracteres y de las descripciones de más de 5,000.

Vistas resumidas (lote, catálogo y notificaciones):
- **Campana de notificaciones fija**: se queda arriba al bajar; su panel tiene altura máxima y solo su lista se desplaza. Tres pestañas separan «Vínculos» (actualizar en Magento), «Complementos» (por revisar) y «Sin cargar».
- **Productos compactos** (antes «Lote»): una línea por producto, con paginación de 25, 50 o 100 filas. «Densidad» cambia entre compacta y cómoda (se recuerda en el navegador). Los puntajes salen en una línea (H, S, C, M, 360° con el nombre al pasar el cursor) y «Aprobar» y «Eliminar» van en el menú «⋯». «Marcar los N filtrados» alcanza a todas las páginas.
- **Buscador y orden**: arriba de la tabla de Productos hay un buscador por SKU o nombre (sin importar mayúsculas ni acentos; con varias palabras deben aparecer todas) y un selector de orden: más nuevos primero (por defecto), más antiguos primero, nombre A–Z, nombre Z–A y SKU A–Z. «Más nuevos» es el orden en que se agregaron. El orden elegido se recuerda en el navegador. «Marcar los N filtrados» respeta el filtro y la búsqueda.
- **Detalle en panel lateral**: en pantallas anchas «Ver» abre el detalle a la derecha sin empujar la lista (se cierra con ✕ o Esc); en pantallas angostas se abre debajo de la fila.
- **Agrupar por estado**: el interruptor arma un grupo por estado (Bloqueados, Por revisar, Listos para aprobar, Aprobados). Cada grupo dice cuántos hay y por qué; se abren solos los que requieren acción.
- **Catálogo**: abre con la bandeja «Por decidir» (lo que espera tu confirmación, con los botones a la vista), filtros con conteo, búsqueda y una lista de una línea por producto. Complementos, alternativas y relacionados se ven y se editan en el detalle de cada producto.

Filtros de Productos: los principales son **Bloqueados** (con errores), **Por revisar** (sin errores, pero con datos de la IA sin confirmar o Score 360° crítico), **Listos para aprobar** (sin errores; los avisos no impiden aprobar) y **Aprobados**. Cada producto guardado cae en uno solo. SEO, Contenido, Magento, Health, Score crítico, «Datos completos» y «Datos faltantes» están en «Más filtros».

Resumen de productos y cambios masivos: arriba de la tabla hay un resumen con los conteos por estado y las **correcciones sugeridas** (laboratorio, marca, categoría de la tienda y forma salen de Conocimiento; vía y receta salen de lo que Conocimiento aprendió de esa sustancia —solo si siempre se vio igual y al menos dos veces— y de los demás productos de Productos con el mismo principio activo, concentración y forma, solo si todos coinciden; si las dos fuentes proponen lo mismo se juntan en un grupo). Debajo se listan las correcciones que la aplicación hizo sola. Laboratorio, marca, categoría y forma se aplican a todos con un clic. **Vía y receta son datos regulatorios**: «Revisar» abre la lista sin marcar, se marca producto por producto y se confirma. También puedes marcar productos con su casilla y usar «Cambiar un campo…», o «Buscar y reemplazar…» un valor exacto; en los dos ves el antes y el después. Cada cambio queda en la trazabilidad, se puede deshacer y se registra como evidencia tuya en Conocimiento (lo aprendido no se revierte). Sustancia activa, concentración y textos de indicaciones no admiten cambios en bloque. **Aprobar varios a la vez:** marca los productos y usa «Aprobar marcados». Solo se aprueban los que están en «Listos para aprobar» (sin errores); los bloqueados, por revisar y ya aprobados se dejan igual y se te dice cuántos son. Antes de aprobar ves el conteo y cuántos tienen advertencias que no impiden aprobar. Cada producto queda con su propia aprobación en la trazabilidad (marcada como masiva) y, si luego lo editas, esa aprobación se retira. Las aprobaciones ya no se pierden cuando la trazabilidad crece. **Marcas de carga y fecha de creación:** con productos marcados, «Marcar cargado…» anota que el SKU ya está cargado en Magento, en Merchant Center o en ambos, con la fecha de carga (también sirve para quitar la marca). La marca aparece junto al título y no cambia datos ni la aprobación. Arriba de la tabla puedes filtrar por «Carga» (sin cargar o cargados en cada plataforma) y por día de creación (desde, hasta, o «Hoy»). Cada producto muestra su fecha de creación; los anteriores a esta versión la toman de su identificador. Las marcas viajan en el respaldo. **Deshabilitado para Magento:** en «Marcar carga…» también puedes marcar un SKU como deshabilitado para Magento (marca manual con fecha). Reemplaza a la marca de cargado y al revés, se filtra con «Deshabilitados para Magento» y no cuenta como «Sin cargar en Magento». Las marcas de carga se muestran en la columna Estado. **Exportar por fecha de creación:** en Exportar hay los mismos campos «Creados desde / hasta» (y «Hoy») que en Productos; son un solo filtro compartido, así que cambiarlo en un lado lo cambia en el otro. Con fechas, el CSV de Magento y el archivo de Merchant Center llevan solo los productos creados en ese rango; sin fechas, todos. Los productos sin fecha de creación quedan fuera cuando hay un rango, y la nota debajo del filtro dice cuántos se exportan. **Sugerencias descartadas:** «Descartar» en las correcciones sugeridas se guarda (y viaja a la nube); al recargar no vuelven, y debajo de la lista un enlace «Volver a mostrarlas» las recupera. Lo mismo vale para las sugerencias que se descartan en el formulario. **Familias de productos:** en el resumen de Productos aparece «Familias sugeridas»: productos que son el mismo (misma marca, principio activo, forma, laboratorio, vía y receta) y solo cambian la concentración o el contenido. «Ver» filtra la lista, «Confirmar familia» los agrupa y «Descartar» lo guarda (con «Volver a mostrarlas»). Los confirmados llevan la etiqueta «Familia · N» junto al estado (al pulsarla se ve solo esa familia), el selector «Familia» filtra por en familia, sin familia o una familia concreta, y el detalle de cada producto lista a sus hermanos con «Sacar de la familia» y «Deshacer la familia». Es solo una agrupación: no cambia los datos, la aprobación ni la exportación a Magento, que sigue sacando cada variante como producto suelto. Solo aplica a categorías con concentración y principio activo. **Duplicar un producto:** el botón «Duplicar» de cada fila (en la vista compacta, dentro de «⋯») abre Captura con los datos del producto como uno nuevo, con el SKU vacío y el cursor ahí. No se guarda nada hasta «Agregar a Productos»; el SKU nuevo es obligatorio y no puede repetir uno que ya exista. La copia no hereda la aprobación ni las marcas de carga, tiene su propia fecha de creación, y la trazabilidad anota «copia de SKU». **Filtro «Meta title sobre el límite»** (en «Más filtros» de Productos): muestra los productos cuyo meta title todavía supera el límite de caracteres después del acortamiento automático; son los que conviene abrir en la pestaña Meta y alt. **Pulido visual de Productos:** el estado de cada producto se muestra con un punto de color y el texto en minúsculas normales (Borrador, En revisión, Listo para aprobación, Aprobado, Bloqueado); las categorías usan iconos de línea; la calidad de Health, SEO, Contenido y Score 360° se lee en cuatro líneas; las etiquetas de la tabla son texto discreto, con plurales completos («1 aviso», «2 errores y 1 aviso»). El mismo criterio llega a Exportar y Categorías: la barra lateral usa un solo juego de iconos de línea, los estados de categoría llevan punto de color y los conteos de Respaldo van con plural completo («1 categoría», «2 productos»). En Captura y Validación, el estado de cada campo (Correcto, Revisar, Error) se muestra con un punto de color en vez de una pastilla con emoji, las etiquetas ya no van en mayúsculas, los botones de IA y el Asistente no llevan emoji y las correcciones asistidas ya no muestran el nombre interno de la regla. **Revisión de textos de Productos:** los plurales se escriben completos en vez de «producto(s)», la trazabilidad muestra cada acción con una etiqueta en español (por ejemplo «Producto aprobado» en lugar de `producto_aprobado`) y las frases de las correcciones sugeridas son más cortas («Vienen de Conocimiento y de los demás productos de la lista», «Está escrito todo en mayúsculas»).

Categoría de la tienda en Conocimiento: el campo «Categoría» se aprende como un tipo propio, con sugerencias, variantes y corrección de mayúsculas y alias confirmados.

Cómo se relacionan los productos (alternativas, relacionados y complementos):
- **Alternativas** (`upsell_skus`): regla fija, sin IA. Solo medicamentos: mismo principio activo, concentración, forma, presentación y condición de receta, de otra marca.
- **Relacionados** (`related_skus`): regla fija, sin IA. Misma categoría y misma marca, o mismo laboratorio o fabricante, que no sean alternativas. Primero la misma marca y luego por SKU. Máximo 4 por tipo.
- **Complementos** (`crosssell_skus`): los decides tú. Salen de «Compatible con», de los vínculos que confirmas en el catálogo y de lo que agregas a mano; la IA solo propone. Un medicamento solo puede ser complemento si no requiere receta ni es de alta especialidad.
- Se calculan con **el archivo y todo el catálogo**, pero en el CSV solo entran SKU que van en el mismo archivo o que ya se cargaron a Magento. Los demás se avisan en la campana cuando se carguen.

Mejoras del catálogo:
- **Productos**: un complemento sin producto principal muestra la etiqueta «Espera producto principal» en su fila.
- **Alternativas y relacionados a mano**: en la tabla del catálogo, cada producto muestra sus alternativas y relacionados (los de las reglas y los tuyos, marcados «a mano»). «×» quita uno (si lo proponía la regla queda como «Quitado» con «Deshacer»); «Agregar» pide el SKU de otro producto del catálogo. Vale para los dos productos y también se aplica en el CSV de Magento y en la campana. Igual que antes, solo salen los SKU que van en el archivo o que ya se cargaron.
- **Compartir el catálogo**: «Descargar catálogo para compartir» genera un `.json`; «Unir el catálogo de otra persona» lo suma al tuyo (productos, vínculos y alternativas a mano; en un producto repetido gana el dato más reciente y lo cargado a Magento toma lo más reciente). Lo que alguien quitó no se propaga a los demás. No hay sincronización en línea: se comparten archivos.
- **SEO**: el puntaje de contenido ahora considera si hay al menos 3 preguntas frecuentes (CON-030), si se capturó la categoría (CON-031) y si las tablas capturadas salen con su identificador (CON-032). Se rebalancaron los pesos del componente para seguir sumando 15; las tres reglas son provisionales.

- **Quién puede ser complemento:** cualquier producto que no sea medicamento (suplementos, bebidas, dermocosméticos, cuidado personal, accesorios) y los medicamentos que declaras sin receta **y** sin alta especialidad (campo nuevo «¿Es de alta especialidad?»). Un medicamento con receta, de alta especialidad o con alguno de los dos datos sin declarar **nunca** se vincula como complemento, ni a mano ni por IA. Si un producto vinculado pasa a requerir receta, pierde sus vínculos.
- **Quién es producto principal:** los medicamentos que no pueden ser complemento, y cualquier producto que marques como principal en el catálogo.
- **Al guardar un complemento:** la IA (si agregaste tu llave de Cohere) propone de qué productos principales del catálogo podría serlo y se abre una ventana con las propuestas marcadas. Tú confirmas, quitas o dejas en espera. Sin llave, la ventana trae la lista para elegir a mano.
- **Sin producto principal todavía:** el producto queda en estado interno «Esperando producto principal». No se exporta ni se ve en la web.
- **Al guardar después un producto principal:** si hay complementos en espera, se abre otra ventana para asignarlos.
- **«No es complemento»** saca el producto de la lista de espera. «Buscar» y «Revisar pendientes» en el catálogo repiten la búsqueda cuando quieras (por ejemplo, tras una carga masiva, que no abre ventanas).
- **La IA solo propone** sobre una lista cerrada de productos del catálogo (máximo 150, los más recientes) y se le envían solo nombres y categorías. Nada se vincula sin tu confirmación; cada vínculo queda en la auditoría con quién lo propuso (IA o manual) y cuándo. Las llamadas cuentan en el límite mensual.
- **Exportación:** los complementos confirmados salen en `crosssell_skus` del producto principal, sumados a los de «Insumos compatibles». Solo se escriben SKU que van en el mismo archivo o que ya exportaste antes desde esta herramienta.

## Área terapéutica y código ATC

Clasificación interna que **no sale en ningún texto de la ficha ni en el CSV**. Sirve para ordenar el catálogo y como contexto para proponer complementos.

- **Medicamentos:** «Área terapéutica», «Segunda área terapéutica» (por ejemplo diabetes y control de peso) y «Código ATC». **Demás categorías:** «Área de uso o necesidad» (por ejemplo Hidratación o Nutrición y vitaminas).
- Las áreas salen de una lista cerrada (16 opciones, definida en `AREAS` de `js/logic.js`).
- El **código ATC** (Anatómica, Terapéutica y Química, de la OMS) tiene de 1 a 5 niveles, por ejemplo A, A10, A10B, A10BX o A10BX16. La herramienta valida el formato, lo pasa a mayúsculas y avisa si no lo cumple. No lo compara con el índice oficial, así que verifícalo allí.
- **«Sugerir con IA»** (junto al campo de área, requiere llave de Cohere): la IA propone hasta dos áreas de la lista y, solo si está segura, el ATC. Recibe el título del producto (que incluye marca, principio activo, concentración, presentación y laboratorio) y esos mismos datos sueltos; no recibe receta, categoría, SKU ni datos de personas. Nada entra al formulario hasta que pulsas «Aplicar» en cada sugerencia, y queda en la auditoría.
- El catálogo guarda el área y el ATC, y se los envía a la IA como contexto cuando propone complementos.

## Qué datos llegan a la ficha de Magento

Los datos de texto opcionales («Datos para las descripciones») salen en el HTML de Magento como secciones aparte, con el texto literal que capturaste y solo si lo capturaste. Antes algunos solo llegaban a la descripción de Merchant Center. Ahora: medicamentos («Leyenda adicional»), dispositivos («Especificaciones adicionales»), dermocosméticos («Ingredientes o activos destacados» y la frase comercial al final), suplementos («Composición», «Características» y «Modo de consumo»), bebidas («Descripción», «Características» y «Leyenda»), cuidado personal («Ingredientes» y «Características») y accesorios («Descripción», «Características» e «Incluye»). El «Usado en» de cada campo del formulario indica a qué textos alimenta, y una prueba automática comprueba que todo dato capturado llegue a la ficha o al título.

## Tabla nutrimental de suplementos

El campo opcional «Información nutrimental» (suplementos, en «Datos para las descripciones») arma una tabla HTML en la ficha de Magento, con `id="tabla-nutrimental"` y `class="tabla-nutrimental"` para que tu tema la estile. Se captura tal cual la etiqueta, con **una sola regla: una línea con `|` es una fila y una línea sin `|` es texto**.

```
Información nutrimental: por porción (200 mL)
Contenido energético | 400 kcal (1680 kJ)
Proteínas | 20,0 g
Carbohidratos | 45,0 g
de los cuales
- Azúcar | 11,6 g
- Lactosa | ≤ 0,6 g
Vitaminas
- Vitamina A | 425 µg RE
- de la cual β-Caroteno | 125 µg RE
Minerales
- Sodio | 120 mg / 5,2 mmol
```

- **Texto sin barra:** «de los cuales» (o «de la cual…») sale como nota en cursiva; cualquier otra línea (`Vitaminas`, `Minerales`) sale como título en negritas que abarca todas las columnas; el primer texto, antes de cualquier fila, es el título de la tabla (si empieza con «Información nutrimental:» esa parte se quita, porque ya es el encabezado de la sección).
- **Filas:** una fila que empieza con guion o viñeta (`-`, `•`) es una subfila. Se aceptan tabulaciones (copiar desde una hoja de cálculo).
- **Columnas:** con una sola columna de valores se llama «Cantidad». Si hay más (por porción, por 100 g, % VD, en cualquier combinación) la primera línea lleva los encabezados y empieza con `#`: `# Nutriente | Por porción | Por 100 g | % VD`.
- **No se calcula ni se corrige nada.** Los decimales se respetan como los escribes (coma o punto). Una cantidad simple se limpia (`20,0g` pasa a `20,0 g`, `90 MG` a `90 mg`); cualquier otra cosa (`400 kcal (1680 kJ)`, `425 µg RE`, `<1 mg`, `850 mOsmol/kg H₂O`) pasa tal cual.
- **Avisos** (sin bloquear): una fila con barra pero sin cantidad o sin nombre, una fila de porción dentro de la tabla (se omite: va en «Tamaño de porción»), encabezados que no cuadran con las columnas, y calorías que no se parecen a 4·proteína + 4·carbohidratos + 9·grasa (tolerancia del 20 %).
- La tabla lleva `aria-label="Información nutrimental"`; si escribes un título, sale como `<caption>`.
- Las preguntas frecuentes agregan calorías, proteína y azúcares con el valor de la primera columna y su base («…, por porción (200 mL)»).
- No encontré una fuente que confirme qué estructura de información nutrimental exige la normativa para suplementos (la NOM-051 se aplica a alimentos y bebidas preenvasados), por eso la tabla copia el formato de cada etiqueta. Valida con tu equipo regulatorio cualquier leyenda obligatoria.

## Redacción de la ficha de suplementos

- **Frase inicial:** «Este suplemento se presenta en forma de líquido, en una botella de 200 ml.» Se arma con lo que haya: sin envase, «…en una presentación de 200 ml»; si el contenido ya trae el envase («Frasco con 100 piezas»), «…en un frasco con 100 piezas»; un envase de varias palabras no entra en la frase.
- **Composición (resumen):** es un resumen para leer rápido (por ejemplo el aporte por porción). Si lo escribes con viñetas (•) sale como lista en Magento y como frase en Merchant Center y en las preguntas. La tabla completa va en «Información nutrimental».
- **«Dirigido a»** de más de 60 caracteres sale como sección en lugar de fila de la ficha técnica.
- **Preguntas frecuentes:** no repiten respuestas literales de más de 250 caracteres (la lista de ingredientes, por ejemplo, queda en su sección); sin doble punto; el sabor va en minúscula dentro de la frase; si el nombre completo pasa de 40 caracteres, las preguntas usan solo la marca; la respuesta sobre si es un medicamento empieza con «No.».
- **Aviso de alérgenos:** si la lista de ingredientes menciona leche, soya, trigo, huevo, pescado, crustáceos, cacahuate, frutos secos o ajonjolí y «Alérgenos» no los menciona, avisa. Es solo un aviso: la herramienta nunca declara alérgenos por ti. «Libre de gluten» o «sin lactosa» van mejor en «Atributos del empaque» y «no apto para…» en «Advertencias».

## Más campos de la ficha de suplementos y lectura por foto

- **Campos opcionales y literales** (suplementos, «Datos para las descripciones»): «Lista de ingredientes» (tal cual del empaque, respeta las mayúsculas), «Alérgenos», «Advertencias», «Atributos del empaque» (separados por comas, salen como lista), «Dirigido a» y «Tipo de envase» (con lista de ayuda). Salen en el HTML de Magento en este orden: tabla nutrimental, composición, ingredientes, alérgenos, atributos, características, modo de consumo, advertencias y condiciones de conservación. «Dirigido a» y «Tipo de envase» van como filas de la ficha técnica. También alimentan las preguntas frecuentes («¿Contiene alérgenos?», «¿Cuáles son los ingredientes…?», «¿Qué advertencias tiene…?», «¿Para quién es…?») y, si no se capturan, no cambian nada.
- **Lectura de la tabla y las leyendas desde foto** (requiere llave de Cohere): en suplementos, «Extraer de las fotos» también lee la tabla nutrimental, los ingredientes, los alérgenos, las advertencias, los atributos, el público, el envase y la porción. Las mismas reglas de seguridad de siempre:
  - Ingredientes, alérgenos, advertencias y atributos deben ser **copia literal** de la transcripción de la foto.
  - La **tabla** debe cuadrar con la transcripción: cada cantidad con su unidad (`24 g`, `90 mg`) y cada palabra del nombre deben aparecer en lo leído. Una cantidad cambiada, una unidad distinta o un nutriente inventado se rechaza. Lo ilegible se descarta y no se calcula nada.
  - Verás lo leído junto a la transcripción, en un cuadro editable, con el aviso «Revisa los números». Lo que apliques queda como «IA sin confirmar» y no se exporta a Magento hasta confirmarlo.
  - Una limitación honesta: si la IA pone un valor en una columna equivocada (por ejemplo, el de por 100 g bajo «Por porción»), la verificación no lo detecta, porque la cantidad sí está en la etiqueta. Por eso hay que comparar con la foto.
  - «Ingredientes» solo se lee en suplementos; en dermocosméticos sigue siendo «Ingredientes o activos destacados» y no se lee de la foto.

## Sin repeticiones en suplementos

- **Porción:** si el tamaño de porción es igual al contenido y hay 1 porción por envase, la ficha de Magento muestra solo `Porciones por Envase: 1 (porción única)` y Merchant Center no la menciona. Si son distintos (900 g con porciones de 30 g) salen las dos filas, y en Merchant Center una sola frase: «Tamaño de porción: 1 scoop (30 g), 30 porciones por envase».
- **Tabla nutrimental:** el título de la tabla (`<caption>`) se cambió por `aria-label`, para no repetir el encabezado «Información nutrimental». Una fila «Por porción de 200 mL» o «Tamaño de porción» no es un nutriente: se omite de la tabla y se avisa que va en «Tamaño de porción». Se aceptan unidades como `mOsmol/L`, `mOsmol/kg H2O`, `mmol`, `mEq`, `UFC` y el formato `Osmolaridad: 435 mOsmol/L`; los avisos de filas sin cantidad explican cómo corregirlas.
- **Merchant Center (suplementos):** ya no repite «Presentación de X» (el encabezado ya lleva el contenido) ni usa el tipo como si fuera un ingrediente («contiene Hipercalórica»). Las piezas opcionales entran por prioridad mientras quepan en el máximo de 100 palabras: sabor, dirigido a, porción, modo de consumo y características. Lo que no cabe se avisa y sigue completo en la ficha de Magento. El encabezado, la frase con la composición y la leyenda legal siempre entran.
- **Medicamentos y dermocosméticos** tampoco repiten «Presentación: …» en Merchant Center, porque el encabezado ya lleva el contenido. Bebidas, cuidado personal y accesorios conservan esa frase.
- **Introducción de Magento:** ya no dice «incorpora X»; el tipo o componente ya aparece entre paréntesis junto a la marca. El campo se llama «Tipo o componente principal».
- **Avisos nuevos:** un tipo genérico («Suplemento alimenticio») y un tamaño de porción sin unidad («200»).

## Formas, tipos y campos de suplementos

- **Forma:** es un campo de texto libre; se puede escribir cualquier valor. Los campos de forma (medicamentos y suplementos) y de tipo (dispositivos, dermocosméticos, bebidas, cuidado personal y accesorios) muestran una lista de ayuda al escribir, que no limita lo que capturas.
- **Reconocimiento en datos crudos:** además de tableta, cápsula e inyectable, se reconocen tableta masticable, efervescente y sublingual, cápsula blanda (softgel o perla) y vegetal, gomita, polvo, líquido, shot, barra, chicle, pastilla, granulado, spray, aceite y emulsión. También más envases (bote, tarro, lata, pouch, vial) y unidades (perlas, softgels, barras, shots, chicles, porciones).
- **Tipos nuevos:** dispositivos (lancetas, esfigmomanómetro, estetoscopio, pulsioxímetro, báscula, humidificador…), dermocosméticos (exfoliante, desmaquillante, bálsamo labial, bruma…), cuidado personal (acondicionador, toallas sanitarias, tampones, pañales, repelente…), accesorios (rodillera, tobillera, collarín, muletas, pastillero…), bebidas (nutrición oral, bebida de proteína, agua alcalina, fórmula infantil…) y suplementos (calcio, hierro, biotina, ashwagandha, cúrcuma, colágeno hidrolizado, proteína whey, BCAA…). Las palabras clave que detectan la categoría también se ampliaron.
- **Suplementos, campos opcionales nuevos:** «Sabor» (entra en el título solo si lo capturas; también se reconoce en los datos crudos), «Tamaño de porción», «Porciones por envase» y «Modo de consumo» (tal como está en el empaque, como sección aparte). Salen en la ficha técnica, en la descripción de Merchant Center y en las preguntas frecuentes, y no cambian nada si quedan vacíos.

## Diccionario de clasificación (Ajustes, pestaña Clasificación)

Relaciona cada **principio activo** con su **código ATC** y su área. Es un dato interno: no sale en la ficha, en el CSV ni en Magento. Se guarda solo en este navegador (exporta e importa CSV para pasarlo a otro).

- **Solo lo verificado se aplica solo.** Una fila «verificada» llena el ATC y el área del formulario cuando capturas el principio activo, y solo en campos vacíos. Una fila «sin verificar» nunca se aplica sola: «Sugerir con IA» la muestra con el aviso.
- **Qué significa verificar.** Comparar el código con la fuente oficial (el [índice ATC/DDD de la OMS](https://atcddd.fhi.no/atc_ddd_index/), de consulta gratuita) y anotar la fuente y quién lo verificó. La fecha se registra sola. Sin fuente, sin persona o con un ATC de formato inválido no se puede verificar, y una fila importada como «verificado» sin esos datos entra como «sin verificar». Si cambias el código de una fila verificada, vuelve a «sin verificar».
- **El área sale del ATC** con una tabla fija (`ATC_AREAS` en `js/clasif.js`): por ejemplo A10 → Diabetes y metabolismo, N02 → Dolor e inflamación. Los nombres de los grupos son los de la OMS; el área es una agrupación propia. Una fila puede fijar su propia área o una segunda (por ejemplo Control de peso).
- **Orden de uso:** diccionario primero (sin gastar llamadas) y, si el principio activo no está, la IA propone. Un ATC propuesto por la IA y aplicado queda en el diccionario como «sin verificar».
- **Plantilla:** «Plantilla con mis principios activos» descarga los principios de Productos que faltan. `docs/clasificacion-candidatos.csv` trae 13 candidatos comunes, todos **sin verificar**: los códigos los puse de memoria y hay que compararlos con la OMS antes de verificarlos.
- **Alta especialidad y receta no se infieren.** No encontré un listado oficial de medicamentos de alta especialidad, así que es un dato que declara una persona. La receta sale del registro sanitario o del empaque.

## Datos crudos (extracción por reglas)

Toma un SKU sucio y llena el formulario, o las filas de una carga masiva con una columna de datos crudos. Solo copia lo que aparece en el texto:

- Concentración, volumen, forma farmacéutica, presentación, vía y receta, cuando aparecen de forma explícita.
- Tipo de producto, sabor, atributo, modelo y activo cosmético en las categorías que los tienen.
- Marca, laboratorio y principio activo solo si están en tus diccionarios (Ajustes, pestaña Diccionarios). El botón "Agregar al diccionario los valores de los productos" los aprende del trabajo ya hecho.
- Lo que no se pudo asignar se muestra como "Sin asignar". Opcionalmente puede sugerir la marca por posición, siempre con aviso.

La categoría se detecta por palabras clave y dosis. Es más confiable en medicamentos. Si es ambigua, la herramienta lo indica.

## Carga masiva

CSV con una fila por producto. Columnas: `SKU`, `Categoría`, los campos de la categoría, `Imagen principal` y `Datos crudos`. Descarga la plantilla de cada categoría desde la herramienta. Acepta coma, punto y coma o tabulador, y UTF-8 o Windows-1252.

## Pruebas

Las pruebas revisan con ejemplos que las reglas siguen dando el resultado esperado: normalización de unidades, título y metas de medicamentos, formato de 104 columnas del CSV, valores por defecto, codificación, lectura de CSV y extracción de datos crudos. Sirven para detectar de inmediato si un cambio en `js/logic.js` rompió algo que ya funcionaba.

Solo se ejecutan en una computadora con Node 18 o superior, desde la carpeta del proyecto:

```
npm test
```

No hay dependencias que instalar. Quien solo usa la herramienta en el navegador no necesita correrlas.

## Datos y privacidad

- `.gitignore` excluye los `.csv` para no subir archivos de carga ni exportaciones por accidente.
- Las plantillas reflejan textos aprobados por Regulatorio y la estructura de meta de la agencia de SEO. Se recomienda un repositorio privado.

## Pendientes por confirmar

- Qué formato lleva `description` en la carga: la plantilla de este repositorio o la que trae el archivo Batch anterior.
- Si Magento aplica `base_image_label` sin `base_image` en la misma fila. Si no, captura la ruta de la imagen que Magento ya tiene.
- Estructura de meta de las categorías distintas de medicamentos.

## Cómo extender

Las categorías, campos y plantillas están en `CATS`, dentro de `js/logic.js`. Las estructuras de meta y de alt se editan desde la interfaz (Ajustes, pestaña Magento).

## Fase 2
La aplicación incorpora procedencia por campo, auditoría acotada de cambios y detección determinista de anomalías de lote. Consulta `docs/phases/PHASE_2_PROVENANCE_ANOMALIES.md` para el detalle.

## Fase 3
Se incorporó `js/normalization.js` para normalización segura, sugerencias de diccionario y detección determinista de casi duplicados. Las sugerencias requieren revisión humana y no sobrescriben valores.


## Estructura del proyecto

```text
/
├── index.html
├── package.json
├── js/                 # lógica y módulos JavaScript
├── styles/             # estilos CSS
├── tests/              # pruebas automáticas
└── docs/
    └── phases/         # documentación de Fases 0–11
```

### Conectores de Fase 7

La aplicación incorpora una pestaña **Conexiones** en Ajustes para leer Google Sheets y endpoints REST. Las fuentes externas se incorporan como propuestas a Productos y pasan por las mismas validaciones antes de exportarse. No hay escritura automática sobre fichas existentes.

## Persistencia y respaldo de Productos

La aplicación conserva el lote con `fichas.lote.v1`. Desde la Fase 7.1 también mantiene un espejo defensivo en IndexedDB cuando está disponible. En la sección **Lote** existen **Respaldar lote** y **Restaurar lote** para transportar productos entre versiones o navegadores.

Si la aplicación se abre directamente desde un ZIP (`file://`), algunos navegadores restringen Clipboard API, descargas Blob o almacenamiento local. La interfaz incluye fallbacks para copia/descarga y muestra el estado de persistencia.

## Fase 7.4 — corrección de lote y presentación/piezas

- Se corrigió el render de Productos: `Health` queda disponible explícitamente en la UI antes de evaluar cada registro.
- El lote ahora muestra inmediatamente sus filas después de agregar/restaurar productos.
- En medicamentos, una cantidad aislada en `Presentación o piezas` se interpreta como piezas (`30` → `30 piezas`).
- La presentación se incorpora al título y a la ficha técnica de Magento.
- Una presentación explícita (`Caja con 4 plumas`, `Frasco 30 mL`, etc.) se conserva.

## Fase 7.4.1 — corrección de render de Productos y edición segura

Corrige la tabla de Productos que no se pintaba aunque el contador marcara productos (`MAG_HEADER` no definida en `app.js`), el estado de persistencia desactualizado, la edición que podía perder el producto, y la concordancia «1 pieza». Se agregan pruebas que ejecutan la app en jsdom: `npm install` y luego `npm test`. Detalle en `docs/phases/PHASE_7_4_1_LOTE_RENDER_AND_EDIT_FIX.md`.

## Fase 8 — Motor SEO y SEO Score

`js/seo.js` (contrato `fichas.seo.v1`) inventaría y evalúa las reglas SEO que ya existen en la aplicación, sin duplicarlas: consume `logic.js` y `anomalies.js`. Produce un SEO Score 0–100 trazable a reglas (Título SEO, Meta title, Meta description, Alt, Contenido, Coherencia), con estados Cumple / Pendiente / Error / No aplica y reglas confirmadas vs provisionales. Se muestra en la pestaña **Meta y alt** y en el **Lote** (promedio, mínimo, máximo y filtros). No usa datos externos de posicionamiento y no hay Global Score. Detalle, inventario completo, fórmulas y limitaciones en `docs/phases/PHASE_8_SEO_ENGINE.md` (se regenera con `npm run doc:seo`).

## Fase 9 — Content Score, Magento Readiness y Score 360°

Tres módulos nuevos que consumen los motores existentes sin duplicarlos: `js/content.js` (calidad editorial, `fichas.content.v1`), `js/magento-readiness.js` (estado `READY`, `READY_WITH_WARNINGS` o `BLOCKED` según el contrato Magento real, `fichas.magento.readiness.v1`) y `js/score360.js` (combina Health 30 %, SEO 25 %, Contenido 25 % y Magento 20 %, `fichas.score360.v1`). El estado de Magento tiene prioridad sobre cualquier score. En la ficha, la pestaña **Evaluación** explica cada eje y qué corregir; en Productos hay promedios y filtros; antes de exportar se muestra el resumen de bloqueados, advertencias y listos. Detalle completo en `docs/phases/PHASE_9_SCORE_360.md`.

## Fase 10 — UX/UI avanzada y explicabilidad

Experiencia guiada **Capturar → Validar → Corregir → Comprender → Aprobar → Exportar**. `js/ux.js` (`fichas.ux.v1`) interpreta los resultados de Health, SEO, Content, Magento Readiness y Score 360° sin recalcular nada: estado visual derivado del producto (Borrador, En revisión, Listo para aprobación, Aprobado, Bloqueado), barra persistente con scores, «Qué hacer ahora» con botón que lleva al campo, indicadores `✓ ⚠ ❌ ℹ ○` con explicación, uso y origen de cada dato, historial de cambios, confirmación antes de acciones destructivas, estado de guardado, filtros de Productos, lote en tarjetas para móvil y accesibilidad (teclado, foco, contraste AA). El contrato Magento y la persistencia no cambian. Detalle en `docs/phases/PHASE_10_UX_UI.md`.

## Fase 11 — Motor de conocimiento y aprendizaje

La aplicación aprende del catálogo que procesa (sustancias, marcas, laboratorios, formas, presentaciones, alias y relaciones) y lo recuerda en **IndexedDB** (`fichasProductoKnowledge`, versión 1). Flujo único: módulo → `js/knowledge.js` → `js/knowledge-db.js` → IndexedDB. Convive con localStorage; no lo reemplaza. Lo observado no es verdad: solo la evidencia humana lleva a *confirmado* y *de confianza*; los conflictos los resuelve una persona; las autocorrecciones son solo para reglas deterministas, reversibles y nunca para datos críticos; Cohere sugiere pero no decide. La sección **Conocimiento** permite buscar, confirmar, rechazar, ver la evidencia («¿por qué la aplicación sabe esto?»), resolver conflictos, revertir correcciones y respaldar/restaurar. El contrato Magento no cambió. Detalle en `docs/phases/PHASE_11_KNOWLEDGE.md`.

## Nube (Supabase)

Copia compartida de todo lo que guarda la herramienta, en tu propio proyecto de Supabase. La app sigue trabajando en el navegador (sin internet también); la nube se sincroniza aparte. Se configura en **Ajustes → Nube** (el Respaldo también vive en Ajustes, en su propia pestaña).

**Qué se guarda:** productos completos (aprobación, marcas de carga, deshabilitado para Magento, fecha de creación), trazabilidad sin el tope de 500 eventos, conocimiento aprendido (marcas, laboratorios, alias, evidencia, correcciones) y los datos sueltos (vínculos, diccionario ATC, categorías, textos de categoría, ajustes de exportación y de meta, marcas protegidas, logo, calidad y SEO). La conexión a hojas de cálculo y las preferencias de pantalla (orden y densidad) no se suben. **La llave de IA (Cohere) sí se puede guardar** en una tabla aparte (`secretos`) para no pegarla en cada computadora: viene activado en Nube y se apaga con «Guardar también mi llave de IA»; «Quitar la llave de la nube» la borra de Supabase. Cualquier persona con sesión en el proyecto, y quien lo administre, puede verla; el archivo de Respaldo nunca la incluye.

**Cómo se prepara (una vez):**
1. Crea un proyecto nuevo en supabase.com.
2. En *SQL Editor* pega y ejecuta `supabase/schema.sql`. Crea las tablas `productos`, `eventos`, `datos`, `conocimiento` y `versiones`, los permisos (solo usuarios con sesión) y el historial de cambios.
3. En *Authentication → Users* crea tu usuario con correo y contraseña. En *Sign In / Providers* desactiva «Allow new users to sign up».
4. En *Project Settings → API* copia la **Project URL** y la clave **anon / publishable**. Nunca la `service_role`: la app la rechaza.
5. Para no pegarlas en cada navegador, ponlas en `js/cloud-config.js` (`url` y `anonKey`): la pantalla solo pedirá correo y contraseña, y recuerda el correo. Es seguro dejarlas en el repositorio; la contraseña nunca se guarda. Si no lo haces, en la app pega la dirección y la clave, escribe tu correo y contraseña y pulsa «Conectar y sincronizar». La contraseña no se guarda; la sesión se renueva sola.

**Cómo se sincroniza:** la primera vez sube todo lo que hay en el navegador. En otra computadora, conecta con el mismo proyecto y baja lo que ya hay. Con «Sincronizar solo» activo, los productos y la trazabilidad suben unos segundos después de cada cambio; «Sincronizar ahora» además une ajustes y conocimiento.
- Cada producto guarda la huella de su última versión sincronizada. Si cambió solo un lado, gana ese lado. Si cambiaron los dos antes de sincronizar, gana el cambio local y la versión anterior queda en la tabla `versiones` de Supabase.
- Borrar un producto solo lo marca como borrado en la nube (`deleted`); los datos siguen ahí. **Vaciar todos los productos nunca borra la nube**: al sincronizar, se vuelven a bajar.
- La trazabilidad solo agrega eventos y los une por fecha; el conocimiento se une por registro, gana el más reciente y la evidencia no se sobrescribe.
- Si la sesión caduca o no hay conexión, la app lo avisa y sigue funcionando; se reintenta en el siguiente cambio.
- Seguridad: la clave anon queda a la vista en la página, por eso las tablas solo responden a usuarios con sesión (RLS). Sin inicio de sesión no se puede leer ni escribir nada.

## Orden del menú

Captura, Validación, Contenido, Productos, Categorías, Exportar, Carga masiva, Vínculos, Conocimiento, Reglas y Configuración. Las secciones de la página siguen el mismo orden y están numeradas igual (1 Producto, 2 Resultado, 3 Productos, 4 Categorías, 5 Exportar, 6 Carga masiva, 7 Conocimiento).

### Títulos sin «;»
El CSV de Magento no admite comas, así que la coma entre forma y presentación salía como «;». Ahora se une con un conector: «Solución Inyectable con 1 pluma FlexTouch», «… en caja con 4 plumas», «… de 30 mL». Si quedara otra coma en el título o el meta title, se quita. Las descripciones no cambian.

### Variación de título y descripción en familias
Al confirmar una familia, los productos se ordenan por concentración o volumen: el menor queda como referencia y los demás reciben una variación (1 con dos productos; hasta 2 con tres o más), guardada en el producto (`famVar`) sin afectar la aprobación. Título: la variación 1 añade la vía de administración, «Solución inyectable con 1 pluma (vía subcutánea)»; la 2 pasa la concentración junto al principio activo, «Wegovy | Semaglutida 1 mg / 1.34 mL | …». Si no cabe en el máximo del título, se prueba la otra o se deja el de referencia. Descripción de Magento: otra redacción de la frase de apertura con los mismos datos y claims. El meta title y la meta description no cambian. Solo en categorías con concentración y principio activo (medicamentos).

### Información nutrimental: titular de la tabla
La primera línea es el titular. Si trae barras y ninguna celda es una cantidad («Análisis aproximado | Unidades | por 100 ml»), la primera celda es el título de la tabla y las demás son los encabezados de las columnas de valores; ya no se toma como fila de nutriente. Una primera línea con cantidades («Proteína | 20 g | 40 %») sigue siendo una fila.


### Category Intelligence
Módulo dentro de «Categorías de la tienda» para analizar una categoría (productos, marcas, principios activos), proponer su arquitectura de subcategorías, definir la estrategia SEO, generar cada entregable por separado (meta title, meta description, descripción corta y larga, preguntas frecuentes, subcategorías), auditarla con puntuación de 0 a 100, versionar los textos y dar seguimiento al rendimiento con CSV de Search Console y GA4. No inventa datos: lo que no se consultó dice «Sin datos disponibles». Documentación en `docs/CATEGORY_INTELLIGENCE.md` y criterios en `docs/ACEPTACION_CATEGORY_INTELLIGENCE.md`.
