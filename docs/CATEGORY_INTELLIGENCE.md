# Category Intelligence

Módulo de SmartCatalog Manager para analizar, diseñar, redactar, auditar y dar seguimiento a las categorías de la tienda. Vive dentro de la sección «Categorías de la tienda» (debajo del generador de textos, que no cambia). Todo corre en el navegador; no hay servidor.

## Arquitectura

| Archivo | Responsabilidad |
|---|---|
| `js/ci.js` | Toda la lógica, pura y sin DOM: análisis, relaciones, arquitectura, palabras clave, generación, versiones, auditoría, rendimiento, exportación. Corre en el navegador (`window.FichasCI`) y en Node. |
| `js/ci-ui.js` | Interfaz y almacenamiento. Pinta la pantalla principal y el espacio de trabajo; no contiene reglas. |
| `js/categorias.js` | Sin cambios. El generador anterior (cinco textos por reglas) sigue igual; Category Intelligence solo lee sus tipos y notas. |
| `tests/ci.test.js`, `tests/ci-dom.test.js` | 15 pruebas de lógica y 3 de interfaz. |

Separación: datos (`fichas.ci.v1`), catálogo (productos de la app y CSV), SEO (palabras, brief), generación, arquitectura, auditoría, integraciones (importadores CSV) e interfaz están en funciones distintas de `ci.js`.

## Las cinco etapas

1. **Analizar.** Reúne los productos de la categoría desde tres fuentes: los productos guardados en la herramienta (su campo «Categoría» debe nombrar la categoría), el catálogo de la tienda importado en CSV, y la referencia del encargo (solo caso de prueba). Calcula marcas, principios activos, presentaciones, laboratorios, duplicados, productos compartidos con otras categorías y problemas.
2. **Arquitectura.** Propone subcategorías agrupando por familia de principio activo (reglas editables en `GRUPOS` de `ci.js`). Cada una lleva razón, intención, palabra principal, productos, marcas, principios y estado (`propuesta`, `aceptada`, `rechazada`, `existente`). Detecta productos sin asignar, subcategorías vacías, redundantes, que compiten por principio activo y posibles categorías nuevas. Se aceptan, rechazan y editan antes de exportar. Hay vista jerárquica. La URL solo se muestra si la persona la escribió; nunca se construye.
3. **Estrategia SEO.** Construye un brief con palabra principal, secundarias y palabras por intención (marca, principio activo, especialidad, necesidad, informativa, comercial). Las palabras candidatas son ideas por reglas, con confianza «baja» y sin volumen. Los datos reales entran al importar Search Console.
4. **Contenidos.** Cinco entregables independientes: meta title (60), meta description (155), descripción corta, descripción larga con encabezados y preguntas frecuentes, para la categoría y para cada subcategoría. Cada uno se genera, edita, guarda, regenera, compara, copia y aprueba por separado.
5. **Auditoría.** Más de 30 comprobaciones en siete dimensiones (20/20/20/15/10/5/10). Con errores críticos el máximo es 69; con advertencias, 95. Cada hallazgo trae evidencia y se distingue lo confirmado de lo posible. Se repite cuando se quiera.

Además: **rendimiento** (importa CSV de Search Console y GA4; por día, semana, mes o periodo; comparación entre periodos; oportunidades; canibalización) y **estado de publicación** que registra la persona.

**Asignación manual.** En «Productos y marcas», el bloque «Asignar productos de la herramienta» permite agregar a la categoría los productos guardados que no coinciden por nombre y quitar los que sí coinciden pero no pertenecen (`products` y `exclude` en el registro de la categoría). No modifica la ficha del producto. Sirve, por ejemplo, para separar las dos categorías llamadas igual.

## Fuentes y qué es verificable

| Fuente | Estado |
|---|---|
| Productos guardados en la herramienta | Real. Disponibilidad: «en la herramienta, sin confirmar en tienda». |
| CSV del catálogo de la tienda | Real. La disponibilidad solo es «disponible» si la columna lo dice. Ventas reales solo si hay columna de ventas. |
| Referencia del encargo (Endocrinología) | Es una lista de investigación. Se marca `fuente: encargo`, nunca «verificado» y nunca «disponible». |
| Search Console / GA4 | Solo por CSV exportado. Sin conexión directa. |
| Google Trends, Keyword Planner, resultados de Google, competidores | **No consultados.** El módulo lo dice («Sin datos disponibles»). |

## Modelo de datos (`fichas.ci.v1`)

```
{ v:1, ref:[{marca,principio}], extraCats:[{id,nombre,padre,tipo,demo,caso}],
  cats:{ [idCategoria]: {
    arch:[{id,nombre,desc,objetivo,intencion,kw,kws,productos,marcas,principios,padre,url,estado,razon}],
    kws:[{term,fuente,volumen,impresiones,clics,ctr,posicion,tendencia,fecha,intencion,categoria,confianza}],
    brief:{principal,secundarias}, extra:[producto], products:[sku],
    deliverables:{ "<ambito>:<tipo>": {scope,kind,versions:[{id,value,ts,por,origen,estado}]} },
    publish:{estado,fecha}, perf:[fila], audit:{score,dims,criticos,avisos,checks,ts} } } }
```

Producto → Marca → Principio activo → Categoría → Subcategoría: el producto trae marca y principio; `relations()` arma marca → principio con su fuente y marca conflicto si dos fuentes discrepan; `proposeArchitecture()` asigna el principio a una subcategoría.

## Persistencia, respaldo y exportación

* El estado se guarda en `localStorage` (`fichas.ci.v1`) y el catálogo CSV en `fichas.ci.catalog.v1`. No se toca ninguna otra llave; las categorías, productos y respaldos existentes no cambian.
* «Respaldar Category Intelligence» descarga un JSON (`fichas.ci.backup.v1`) y «Restaurar respaldo» lo carga. **No forma parte todavía del respaldo general ni de la sincronización con Supabase.**
* Exporta: categoría (JSON), todas (JSON), productos y marcas (CSV), arquitectura (CSV), palabras (CSV), entregables aprobados (CSV), con propuestas pendientes (CSV) y auditoría (JSON). Lo aprobado se separa de lo pendiente.

## Integraciones y lo que falta

No hay llaves ni credenciales en el código. Search Console y GA4 exigen OAuth o una cuenta de servicio, y esta app es estática (GitHub Pages): la conexión directa necesita un componente adicional (una función serverless o un backend que guarde las credenciales y devuelva los datos). Diseño previsto: ese componente expone un JSON con las mismas columnas que acepta `importPerf()`, de modo que se conecta sin cambiar el módulo. Lo mismo aplica a Keyword Planner, Trends y análisis de competidores. Hoy se importan los CSV exportados.

## Limitaciones conocidas

* La app no puede leer farmaciasespecializadas.com (el navegador lo bloquea por CORS y este entorno no llega al sitio). El catálogo real entra por CSV. Los productos del caso de validación son la referencia del encargo, no el catálogo vivo.
* Los grupos de principios activos son reglas de agrupación editables, no una base farmacológica. No atribuyen indicaciones.
* El historial no registra quién cambió algo: no hay identidad de usuario en la app, el campo `por` queda vacío.
* Inteligencia competitiva: no implementada (no hay fuente disponible); el módulo lo declara.
* Las pruebas de accesibilidad son básicas (etiquetas, nombres de botón, sin desbordes), no una auditoría con herramienta especializada.

## Cómo usarlo

1. Menú Categorías → «Category Intelligence». Importa el CSV del catálogo de la tienda (sku, nombre, marca, principio activo, categoría, url, disponible, ventas) o carga el caso de prueba.
2. Abre una categoría y pulsa «Analizar y generar todo».
3. Revisa cada pestaña, acepta o rechaza subcategorías, edita y aprueba cada entregable, audita y repite.
4. Exporta. Importa el CSV de Search Console en Estrategia SEO o Rendimiento cuando quieras ver datos reales.

## Pruebas

`npm test` (686 pruebas, incluidas las de regresión de toda la app). Las de este módulo: `node --test tests/ci.test.js tests/ci-dom.test.js`.

## Archivos grandes de Search Console (v48.2)

- La importación se hace por pasos y muestra «Leyendo…», para que la página no se congele.
- Se conservan las 30 000 filas con más impresiones; el resto se suma por fecha en una fila «(otras consultas)». Los totales de clics e impresiones y las series quedan completos.
- Como palabras clave se agregan las 500 consultas con más impresiones; la tabla SEO muestra las 100 primeras (el resto entra a la exportación).
- Los datos de rendimiento se guardan aparte (`fichas.ci.perf.v1`) para no reescribirlos en cada acción. Si no caben en el navegador se avisa y se usan mientras la página siga abierta.

## Prioridad por oportunidad (v48.3)

- El tablero ordena las categorías por **impresiones en juego**: la suma, sin repetir consultas, de las impresiones de las consultas con muchas impresiones y pocos clics, en posición 4 a 10, o en posición 11 a 20 (con 50+ impresiones).
- Prioridad alta: 50 % o más de la categoría con más impresiones en juego; media: 15 % o más; baja: el resto. Sin datos de rendimiento no hay prioridad.
- Se quitó el botón «Cargar caso de prueba». Las categorías de prueba de Endocrinología que ya estuvieran guardadas se borran al abrir.

## Meta title y meta description con datos de Search Console (v48.4)

- **Palabra principal:** es la consulta con más impresiones que menciona la categoría, una marca o un principio activo de sus productos. Una consulta de otro tema (por ejemplo, el nombre de una cadena de farmacias) ya no se vuelve la principal. Si ninguna consulta es del tema, se usa la de más impresiones y, sin datos, el nombre de la categoría.
- **Meta description:** nombre oficial, categoría padre ("dentro de …") y tienda; después "Lo más consultado: …" con las marcas o principios activos ordenados por las impresiones de las consultas que los mencionan. Lo que nadie busca no se destaca. Si no hay datos, se mantiene "Marcas como …". Se acorta primero la lista y después se quita la categoría padre para no pasar de 155 caracteres.

## Enlaces internos en la descripción larga (v48.5)

- Solo salen de las páginas que vienen en el archivo de rendimiento importado; si no hay archivo, los bloques no aparecen.
- **Productos más consultados** (hasta 6): páginas cuya URL coincide con el nombre, la marca o el principio activo de un producto de la categoría, ordenadas por clics. El texto del enlace es el nombre del producto.
- **Categorías relacionadas** (hasta 4): páginas cuya URL coincide con otra categoría de la herramienta (por su URL si la capturaste, o por su nombre; si dos se llaman igual, también por el padre).
- Se quitan parámetros (`?utm=…`) y la barra final para no duplicar. Las páginas sin coincidencia (por ejemplo, un blog) no se enlazan.

## Subcategorías a mano (v48.6)

- La pestaña Arquitectura ya no propone subcategorías: escribes el nombre y la URL de cada una y pulsas Agregar. Puedes editarlas o quitarlas.
- Con URL (https:// o /) salen como enlace en la descripción larga; sin URL, como texto.
- Las propuestas automáticas que hubieran quedado guardadas sin aceptar se borran al abrir. Las que aceptaste o escribiste se conservan.
- No se generan textos por subcategoría mientras no tengan productos asignados; el diccionario de grupos terapéuticos sigue en el código pero la pantalla no lo usa.

## Crear la categoría empezando por Search Console (v48.6)

- El editor de «Nueva categoría» pide primero el CSV de Search Console (opcional). Al guardar, se importa a esa categoría: palabras clave, oportunidades y enlaces quedan listos de una vez.
- Sin archivo, la categoría se guarda igual y se puede cargar después en la pestaña Rendimiento.

## Recorrido guiado y textos optimizados (v48.7)

- Al abrir una categoría se ve un recorrido de 4 pasos: Datos, Subcategorías, Textos y Revisar y exportar. «Vista avanzada» muestra todas las pestañas anteriores. El paso Textos tiene un botón que genera los cinco textos de una vez.
- **Descripción corta:** sin cantidades de productos ni de marcas; marcas y principios activos ordenados por lo que más se busca.
- **Descripción larga:** abre con un párrafo con el nombre de la categoría y la tienda (sin H2 repetido) y sigue con H2 que llevan la palabra de la categoría: Subcategorías, Productos más consultados, Marcas y principios activos, Categorías relacionadas, Cómo elegir, Información importante. Cada bloque aparece solo si hay contenido real.
- **Preguntas frecuentes:** al copiar o exportar, salen como un H2 con cada pregunta en H3 y su respuesta en párrafo.

## Títulos y textos con la categoría como protagonista (v48.8)

- **Meta title:** `Categoría | Categoría padre | Tienda`, sin marcas, principios activos ni consultas. Sin padre, va en medio el «Descriptor del título» que se escribe en el editor de la categoría (por ejemplo «Alta especialidad»); si está vacío, queda `Categoría | Tienda`. Límite de 65 caracteres: se omite primero el medio (o la tienda, si otra categoría se llama igual y el padre es lo que las distingue) y el nombre de la categoría nunca se recorta.
- **Meta description, descripción corta, larga y preguntas:** empiezan con el nombre de la categoría. Marcas y principios activos van ordenados por las impresiones de las consultas de Search Console que los mencionan; sin datos, por catálogo. La pregunta de precio solo aparece si hay consultas de precio, y nunca se generan preguntas por producto.
- La auditoría revisa que el meta title empiece con el nombre de la categoría.

## Lo más buscado manda (v48.9)

- El orden y la selección de marcas y principios activos salen de las consultas reales: las del archivo de rendimiento importado (cualquier botón de importar) y las palabras clave con datos. Ya no hace falta importar aparte las palabras clave.
- De una marca de varias palabras se acepta también la primera («forteo» para «Forteo Colter», «ryzodeg» para «Ryzodeg FlexTouch»). Los principios activos coinciden por su nombre completo.
- Con datos, la descripción corta, la meta description y las preguntas por principio activo usan solo lo que tiene consultas; lo que nadie busca no entra. La descripción larga y la primera pregunta listan todo el catálogo, con lo más buscado primero. Sin datos se usa el orden del catálogo.
- La meta description pone primero las marcas más buscadas y después los principios activos.

## Una sola fuente de textos y de subcategorías (v48.10)

- Los cinco textos (meta title, meta description, descripción corta, larga y preguntas) se generan solo en Category Intelligence. El editor de «Nueva categoría» ya no los genera: muestra cuántos hay, cuántos están aprobados, la puntuación y el botón «Abrir en Category Intelligence», que lleva al paso de textos.
- Las subcategorías se escriben solo en el campo «Subcategorías» del editor (`nombre | URL`, una por línea). Category Intelligence las refleja, las muestra de solo lectura y las usa como enlaces en la descripción larga.
- Del generador anterior se conserva el estado de la lista (con avisos, lista, cargada a Magento) y el aviso de categorías muy parecidas, que se calculan con lo que escribes en el editor.

## Captura en el editor, resultados en Category Intelligence (v48.11)

- **Editor de «Nueva categoría» = información en crudo:** nombre, categoría padre, descriptor, tipo, «Qué incluye» (opcional), palabras clave propias, subcategorías con URL y el CSV de Search Console. También el botón «Importar catálogo de la tienda (CSV)», en la barra de la sección. Muestra qué quedó cargado: filas, fechas, consultas, páginas y cuántas consultas hacen match con tus productos.
- **Category Intelligence = resultados:** ya no tiene botones de importar datos. Los cinco textos solo se ven ahí.
- **Palabras clave propias:** van primero, marcadas «ingresada por ti», sin volumen. La primera es la palabra principal de la categoría si no fijas otra.
- **«Qué incluye» opcional:** sin él, la apertura de la descripción larga se arma con las subcategorías o, si no hay, con las marcas más buscadas. Ya no deja la categoría «con avisos».
- **Un archivo nuevo de Search Console reemplaza al anterior** de esa categoría; así un periodo que se traslapa no duplica clics ni impresiones.

## Persistencia de los datos de rendimiento (v48.12)

- Las 30 000 filas que se conservan por categoría pesan unos 6.8 MB como texto, más que el límite de localStorage (≈5 MB). Hasta la v48.11 esa escritura fallaba y los datos se perdían al recargar.
- Ahora se guardan en **IndexedDB** (módulo `js/ci-store.js`, base `fichas-ci`, almacén `perf`, una entrada por categoría; es, junto con `knowledge-db.js`, el único módulo que toca IndexedDB) en forma compacta (listas de valores). Si el navegador no tiene IndexedDB o falla, se intenta localStorage con el mismo formato compacto.
- Lo que había en la clave anterior `fichas.ci.perf.v1` se migra solo a IndexedDB al abrir.
- El panel «Información cargada» del editor dice si quedó «Guardado en este navegador (IndexedDB/localStorage)», «Guardando…» o **«No se pudo guardar»**.
- Los datos viven en el navegador donde se cargaron; no se sincronizan con Supabase.
- Probado en Chromium con un archivo de 99 000 filas (importar y recargar).

## «Qué incluye» claramente opcional (v48.13)

- El campo se marca como opcional y avisa que la herramienta arma la apertura de los textos sola. Todo lo demás en el editor (palabras clave propias, subcategorías, descriptor) también es opcional salvo el nombre.
- Se corrigió el ejemplo de «Palabras clave propias», que mostraba `\n` literal.

## v48.14: respaldo ligero y páginas sin emparejar

- **Respaldo**: `category-intelligence-respaldo.json` ya no incluye las filas de Search Console (llegaban a 30 000 por categoría). Lleva textos, versiones, palabras clave, subcategorías, asignaciones de páginas y el catálogo. Al restaurar en el mismo navegador se conservan las filas que ya estaban; en otro navegador hay que volver a cargar los CSV.
- **Páginas sin emparejar**: en el editor de la categoría, dentro de «Información cargada», aparece la lista de páginas del archivo cuya URL no coincide con ningún producto ni categoría (las 25 con más clics). Cada una se asigna como producto, categoría relacionada o «Ignorar». La asignación se guarda en `rec.links` (`{ url: { t: 'p'|'c'|'i', n } }`), manda sobre lo deducido de la URL y se usa la próxima vez que se genere la descripción larga (sección «Productos más consultados» y «Categorías relacionadas»). No se inventa nada: solo se enlaza lo que la persona asignó y la URL viene del archivo.

## v48.15: aviso de textos parecidos entre categorías

- Antes el editor comparaba un texto antiguo que ya no se publica. Ahora se comparan los textos que genera Category Intelligence (lo último generado o editado de la descripción larga, la corta y la meta description) contra los de las demás categorías.
- No se cuentan las palabras de la plantilla (las que salen aunque la categoría no tenga productos), para que dos categorías no parezcan iguales solo por compartir estructura. Umbrales: descripción larga 60 %, corta 75 %, meta description 80 %. Textos con menos de 5 palabras propias no se comparan.
- El aviso sale en el editor de la categoría y como control «unico» en la auditoría (dimensión Contenido). Si la categoría aún no tiene textos generados, el editor sigue usando la comparación anterior.
- Límite: mide palabras compartidas, no significado. Si dos categorías comparten muchos productos, el aviso saltará aunque los textos estén bien escritos.
