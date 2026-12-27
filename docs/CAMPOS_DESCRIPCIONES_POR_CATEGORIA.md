# Campos que llenan las descripciones de cada categoría (incluidas las FAQ)

Estado: documento descriptivo, derivado de la lectura de `js/logic.js` (commit base `75388a0`). No cambia código. No es un criterio aprobado por FESA: describe lo que la herramienta hace hoy.

Límite de esta versión: se obtuvo leyendo el código, incluidas las funciones de frase inicial (`cosIntro`, `higIntro`, `bebIntro`, `disIntro`, `accIntro`), que `mc` usa sin el laboratorio y `mg` con él, no ejecutando cada combinación de campos. Los casos límite (textos muy largos, variantes de familia, plantillas de meta modificadas en Ajustes) pueden dar resultados distintos.

## 1. Cómo se arma cada salida

| Salida | Función | Qué hace |
|---|---|---|
| Título | `buildTitle` | Une segmentos (`title:` de la categoría) con « \| ». Los segmentos marcados *soft* se omiten, de derecha a izquierda, si el título pasa de `titleSoft` (70 en dis, cos, beb, hig, acc). |
| Descripción Merchant Center (`mc`) | `buildMC` | Lista de frases de `mc:`. Las piezas opcionales (`optMc`) entran solo si caben en el máximo de palabras de la categoría (`range`). |
| Descripción Magento (`mg`) | `buildMg` | HTML de `mg:` + bloque de FAQ. Antes aplica `gateSource` (retención). Medicamentos: no se genera si falta `receta`. |
| Meta title, meta description, alt | `buildMeta` | Plantillas con `{tokens}` (sección 5). Meta title 60 caracteres, meta description 155, alt 125. |
| FAQ | `buildFaq` | Una pregunta por dato capturado (sección 4). Va dentro de `mg`, al final. |

Rangos de palabras de `mc`: med 50–100, sup 50–100, dis 80–150, cos 80–150. Beb, hig y acc no tienen `range`: en esas tres categorías todas las piezas opcionales entran.

## 2. Retención por fuente (REG-F): campos que se quitan antes de generar `mc`, `mg` y FAQ

`gateSource` vacía estos campos cuando el indicador de la categoría es `no` o está sin declarar y el campo tiene texto (estado «pendiente» o «rechazado»). Se publican solo con indicador `si`, o cuando no hay texto en esos campos.

| Categoría | Indicador | Campos retenidos |
|---|---|---|
| med | `otc` | `indicaciones`, `posologia` |
| cos | `empaque` | `modo`, `precauciones`, `beneficio`, `piel` |
| hig | `empaque` | `modo`, `precauciones`, `beneficio`, `publico` |
| sup | `empaque` | `modo`, `advertencias`, `publico` |
| beb | `empaque` | `modo`, `beneficio`, `beneficios`, `publico` |
| dis | `empaque` | `modo`, `advertencias` |
| acc | `empaque` | `modo`, `cuidados`, `advertencias`, `beneficios` |

Diferencias a tener presentes:

- El título y las metas se calculan con los valores sin retención (`computeFor` pasa `vt.v` sin filtrar a `buildTitle` y `buildMeta`). Un campo retenido puede aparecer ahí aunque no salga en `mc`, `mg` ni FAQ. Afecta sobre todo a `beneficio` y `publico` en las metas de cos, hig y beb, y a `piel` en cos.
- `uso` (dis, hig, acc) no está en la lista de retención, aunque en acc `uso` alimenta el beneficio.
- Esta retención no sustituye una revisión regulatoria. Solo condiciona qué texto se publica.

## 3. Campos por categoría

Leyenda: **T** título · **MC** Merchant Center · **MG** Magento (párrafo inicial, ficha técnica o sección) · **FAQ** pregunta frecuente · **R** campo sujeto a retención (sección 2). «—» = no entra.

### 3.1 Medicamentos (med)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca | sí | sí | párrafo + ficha «Nombre Comercial» | nombre de la pregunta (`faqName` usa solo la marca) |
| concentracion | sí | sí | párrafo + ficha | «¿Qué concentración tiene…?», respuesta de principio activo |
| volumen | sí | sí (junto a concentración) | párrafo | concentración |
| principio | sí | sí | párrafo + ficha «Sustancia Activa» | «¿Qué contiene…?» |
| forma | sí | sí («Forma farmacéutica») | párrafo + ficha | presentación |
| contenido | sí | sí | ficha «Presentación» | presentación |
| laboratorio | sí | sí | párrafo + ficha | «¿Quién fabrica…?» |
| via | en variante de familia | sí («Vía de administración») | párrafo + ficha | «¿Cómo se administra…?» |
| categoria | — | — | ficha «Categoría» | «¿A qué categoría pertenece…?» |
| receta | — | — | frase fija `medReceta` si `si`; bloquea `mg` si está vacío | «¿Es necesaria la receta médica…?» (respuesta distinta para `si` y `no`) |
| leyenda | — | sí | sección «Leyenda adicional» | — |
| indicaciones (R) | — | — | sección «Indicaciones» | «¿Para qué se usa…?» o «¿Para qué sirve…?», solo con `otc = si` |
| posologia (R) | — | — | sección «Cómo se usa» | «¿Cómo se usa…?» solo con `otc = si` |
| poblacion | — | — | sección «Población» | «¿A quién va dirigido…?» |
| contraindicaciones | — | — | sección | «¿Quién no debe usar…?» |
| otc, area, area2, atc, especialidad | — | — | — | solo `otc` condiciona FAQ y retención. Los demás son internos. |

Frases fijas: MC termina con `medMc`; MG agrega siempre «Condiciones de conservación» (`medConservacion`) y «Aviso legal y de seguridad» (`medAviso`); FAQ siempre incluye «¿Cómo se conserva…?» (`medConservacion`).

**Cambios en las FAQ de medicamentos (commits `cb3c4d3` y `7f7dd8e`):** (1) las respuestas de plantilla empiezan con el nombre del producto («Dolorex tiene una concentración de 500 mg»); los textos literales y las frases fijas no cambian; (2) hay una pregunta introductoria «¿Qué es…?» / «¿Qué tipo de producto es…?», solo si hay principio activo, con la respuesta «X es un medicamento con [principio] [concentración] en [forma]»; (3) se conserva la pregunta de categoría; (4) con `otc = si` y `posologia` que trae una frecuencia («cada 8 horas», «veces al día», «diario»), «¿Cuántas veces al día se toma…?» entra como variante de la pregunta de uso, con la posología literal como respuesta; (5) si `receta = si` y `otc = si` a la vez, la pantalla de Magento y la exportación avisan de la incoherencia; el HTML no cambia.

Nota: con `otc` sin declarar, `indicaciones` y `posologia` guardadas no se publican y la herramienta no las borra.

### 3.2 Dispositivos médicos (dis)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca, modelo | sí | sí | párrafo + ficha | nombre de la pregunta |
| tipo | sí | sí | párrafo + ficha | «¿Qué es…?» |
| tecnologia | sí (segmento *soft*) | sí | párrafo + ficha (sin repetir palabras del tipo) | dentro de «¿Qué es…?» |
| fabricante | — | — | párrafo + ficha | «¿Quién fabrica…?» |
| uso | — | sí | párrafo | «¿Para qué sirve…?» |
| contenido | sí | sí (presentación) | párrafo + ficha | «¿Cuántas piezas trae…?» |
| presentacion | — | sí | párrafo + ficha | dentro de contenido |
| publico | — | sí (frase inicial, «para …») | párrafo («para …») + ficha | — |
| registro | — | — | ficha | «¿Tiene registro sanitario?» |
| caracteristicas | — | sí | lista «Características principales» | — |
| especificaciones | — | — | tabla «Especificaciones técnicas» | una FAQ por cada fila cuyo nombre contiene «rango» |
| paquete | — | sí | lista «Contenido del paquete» | «¿Qué incluye el empaque…?» |
| compatibilidad | — | sí | sección | «¿Con qué es compatible…?» |
| modo (R) | — | — | «Instrucciones de uso» | «¿Cómo se usa…?» |
| advertencias (R) | — | — | «Advertencias» | «¿Qué advertencias tiene…?» |
| declarada | — | — | «Declarado en el empaque» | — |
| extra | — | — | «Especificaciones adicionales» | — |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |
| tipoCorto, compat | solo metas (tipoCorto) / crosssell (compat) | — | — | — |

Frases fijas: MC termina con `disMc`; MG cierra con `disMc` y, en medidores (baumanómetro, glucómetro, termómetro, oxímetro, báscula, etc.), agrega `disMedico`. Si no hay `modo`, la FAQ «¿Cómo se debe utilizar…?» responde con `disMc`.

### 3.3 Dermocosméticos (cos)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca | sí | sí | párrafo + ficha | nombre de la pregunta |
| producto | sí | sí | párrafo + ficha | nombre de la pregunta |
| tipo | sí | sí | párrafo + ficha | «¿Qué es…?» |
| fps | sí (reemplaza activo/beneficio) | sí (frase inicial) | párrafo + sección «Protección solar» | «¿Qué protección solar ofrece…?» |
| nivel, espectro, resistencia | — | sí (frase inicial: nivel y espectro) | párrafo (nivel, espectro) + sección | misma FAQ de protección solar |
| atributo (activo) | sí, «Con …» (*soft*) | sí (frase inicial) | párrafo + ficha | «¿Qué contiene…?» |
| beneficio (R) | sí, si no hay activo ni FPS (*soft*) | sí («Ofrece…») | lista «Beneficios principales» si `beneficios` está vacío | «¿Para qué sirve…?» |
| beneficios (lista) | — | — | lista «Beneficios principales» | — |
| variante | sí | sí (frase inicial) | párrafo + ficha | «¿Qué tono/variante es…?» |
| contenido | sí | sí | párrafo + ficha | «¿Cuánto producto trae…?» |
| envase | — | sí | párrafo + ficha | dentro de contenido |
| fabricante | — | — | párrafo + ficha | «¿Quién fabrica…?» |
| ingredientes (activos destacados) | — | sí (frase inicial, con el activo) | párrafo | «¿Qué contiene…?» |
| piel (R) | — | sí (frase inicial, «para …») | párrafo + ficha | «¿Para qué tipo de piel…?» |
| textura | — | sí | párrafo + ficha | — |
| zona | — | sí | párrafo + ficha | «¿Dónde se aplica…?» |
| modo (R) | — | sí | «Modo de uso» | «¿Cómo se usa…?» |
| precauciones (R) | — | — | «Precauciones» | «¿Qué precauciones tiene…?» |
| inci | — | — | «Ingredientes» | «¿Cuál es la lista completa de ingredientes…?» |
| atributos | — | — | «Características» (filtradas contra INCI) | «¿Qué características declara el empaque…?» |
| comercial | — | sí | párrafo final | — |
| pao, origen | — | — | ficha | — |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |
| tipoCorto, rutina, area | metas / internos | — | — | — |

Frase fija: MC y MG terminan con `cosResp`. FAQ siempre incluye «¿… es un medicamento?» con `cosResp`.

**Variantes de redacción en la FAQ de beneficio:** «¿Para qué sirve…?» también puede salir como «¿Qué beneficios tiene…?» o «¿Qué hace…?». La respuesta es la misma, el texto literal de `beneficio`, y solo sale si ese campo se publica; con `empaque` sin confirmar queda retenido y no sale ninguna.

### 3.4 Suplementos (sup)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca | sí | sí | párrafo + ficha | nombre de la pregunta |
| componente | sí | sí | párrafo + ficha | nombre de la pregunta |
| forma | sí | sí | párrafo + ficha | presentación |
| contenido | sí | sí | párrafo + ficha | presentación |
| fabricante | sí | sí | párrafo + ficha | «¿Quién fabrica…?» |
| sabor | sí (antes de la presentación) | sí | ficha | «¿Qué sabor tiene…?» |
| composicion | — | sí | sección de composición | «¿Qué contiene…?» |
| caracteristicas | — | sí | «Características» | — |
| publico (R) | — | sí | ficha, o sección si pasa de 60 caracteres | «¿Para quién es…?» |
| porcion, porciones | — | sí | ficha | «¿Cuántas porciones trae…?» (no aplica a porción única) |
| nutrimental | — | — | tabla nutrimental | calorías, proteína, azúcares y vitaminas/minerales (si aparecen en la tabla) |
| modo (R) | — | sí | «Modo de consumo» | «¿Cómo se consume…?» |
| ingredientes | — | — | «Ingredientes» | «¿Cuáles son los ingredientes…?» |
| alergenos | — | — | «Alérgenos» | «¿Contiene alérgenos?» |
| advertencias (R) | — | — | «Advertencias» | «¿Qué advertencias tiene…?» |
| atributos | — | — | lista «Atributos» | «¿Qué atributos tiene…?» |
| envase | — | — | ficha «Tipo de envase» | — |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |

**Variantes y pregunta nueva en la FAQ de suplementos:** (1) «¿Qué es…?» / «¿Qué tipo de producto es…?», solo si `componente` describe el producto (no «suplemento», «producto» ni «alimento»); responde «Su componente principal es [componente], en forma de [forma], elaborado por [fabricante]»; (2) «¿Qué personas pueden tomar…?» como variante de «¿Para quién es…?»; (3) «¿Para qué edad es…?», solo si `publico` menciona una edad (años, meses, adultos, niños, lactantes, adolescentes, mayores); (4) «¿Cuándo se recomienda tomar…?», solo si `modo` trae un momento (mañana, noche, con alimentos, en ayunas, antes o después de algo). Las respuestas son el texto literal del campo.

Frases fijas: `supResp` en MC y MG (en MG va en el párrafo inicial); `supConservacion` en MG («Condiciones de conservación») y en la FAQ «¿Cómo se conserva…?»; FAQ «¿… es un medicamento?» con `supResp`.

### 3.5 Bebidas e hidratación (beb)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca, producto, tipo | sí | sí | párrafo + ficha | «¿Qué es…?» |
| sabor | sí | sí | párrafo + ficha | «¿Qué sabor tiene…?» |
| etapa | sí | sí (frase inicial) | párrafo + ficha | «¿Qué etapa es…?» |
| atributo | sí (*soft*) | sí (frase inicial) | párrafo + ficha | — |
| contenido | sí | sí | párrafo + ficha | «¿Cuánto trae…?» |
| envase | — | sí | párrafo + ficha | dentro de contenido |
| fabricante | — | — | párrafo + ficha | «¿Quién fabrica…?» |
| beneficio (R) | — | sí | lista «Beneficios principales» (se omite en fórmulas infantiles) | «¿Para qué sirve…?» |
| beneficios (R) | — | — | lista «Beneficios principales» | — |
| publico (R) | — | sí (frase inicial, «para …») | párrafo («para …») + ficha | «¿Para quién es…?» |
| descripcion | — | sí | «Descripción» | — |
| caracteristicas | — | sí | «Características» | — |
| modo (R) | — | sí | «Modo de consumo» | «¿Cómo se consume…?» |
| porcion, porciones | — | sí | ficha | — |
| nutrimental | — | — | tabla nutrimental | calorías, proteína, azúcares |
| ingredientes | — | — | «Ingredientes» | «¿Cuáles son los ingredientes…?» |
| alergenos | — | — | «Alérgenos» | «¿Contiene alérgenos?» |
| leyenda | — | — | «Sellos y leyendas del empaque» | «¿Qué sellos o leyendas lleva…?» |
| atributos | — | — | «Características declaradas» | «¿Qué características declara el empaque…?» |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |

El MC de bebidas no termina con una frase fija. La FAQ de bebidas no incluye «¿es un medicamento?».

**Variantes de redacción en la FAQ de bebidas:** (1) «¿Qué personas pueden tomar…?» como variante de «¿Para quién es…?»; (2) «¿Para qué edad es…?», solo si `publico` menciona una edad (años, meses, adultos, niños, lactantes, adolescentes, mayores); (3) «¿Cuándo se recomienda tomar…?», solo si `modo` trae un momento (mañana, noche, comidas, ayunas, entre comidas, antes o después de algo); (4) «¿Qué beneficios tiene…?» como variante de «¿Para qué sirve…?», solo si se publica el beneficio. Las fórmulas infantiles no reciben preguntas de beneficio. Las respuestas son el texto literal del campo.

### 3.6 Cuidado personal e higiene (hig)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca, producto, tipo | sí | sí | párrafo + ficha | «¿Qué es…?» |
| beneficio (R) o uso | sí (*soft*) | sí | lista «Beneficios principales» si `beneficios` está vacío | «¿Para qué sirve…?» |
| variante | sí | sí (frase inicial) | párrafo + ficha | «¿Qué variante es…?» |
| talla | sí | sí (frase inicial) | párrafo + ficha | «¿Qué talla o etapa es…?» |
| contenido | sí | sí | párrafo + ficha | «¿Cuántas piezas / cuánto producto trae…?» |
| envase | — | sí | párrafo + ficha | dentro de contenido |
| fabricante | — | — | párrafo + ficha | «¿Quién fabrica…?» |
| publico (R) | — | sí (frase inicial, «para …») | párrafo + ficha | «¿Para quién es…?» |
| ingredientes (activos) | — | sí (frase inicial, «con …») | párrafo | dentro de «¿Qué es…?» |
| fluor | — | sí (frase inicial, «con flúor») | párrafo + ficha | «¿Cuánto flúor declara…?» |
| duracion | — | sí | ficha | «¿Cuánto dura la protección…?» |
| caracteristicas | — | sí | «Características» | — |
| atributos | — | — | «Características declaradas» | «¿Qué características declara el empaque…?» |
| modo (R) | — | sí | «Modo de uso» | «¿Cómo se usa…?» |
| inci | — | — | «Ingredientes» | «¿Cuál es la lista completa de ingredientes…?» |
| precauciones (R) | — | — | «Precauciones» | «¿Qué precauciones tiene…?» |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |

Frase fija: `cosResp` («Este producto no es un medicamento») al final de MC y MG, y la FAQ «¿… es un medicamento?», solo si el tipo no está en la lista de artículos sin aviso (`HIG_SIN_AVISO`: toallas, pañales, tampones, cotonetes, hisopos, pañuelos, rastrillos, cepillos, hilo, protectores).

### 3.7 Accesorios y generales (acc)

| Campo | T | MC | MG | FAQ |
|---|---|---|---|---|
| marca, producto, tipo | sí | sí | párrafo + ficha | «¿Qué es…?» |
| material | sí (*soft*) | sí | párrafo + ficha | «¿De qué material es…?» |
| compresion | sí | sí (frase inicial) | párrafo + ficha | «¿Qué nivel de compresión tiene…?» |
| talla | sí | — | ficha | se agrega al nombre de la pregunta |
| lado | sí | — | ficha | «¿Para qué lado es…?» |
| color | sí | — | ficha | — |
| contenido | sí | sí | párrafo + ficha | «¿Cuántas piezas trae…?» |
| envase | — | sí | párrafo + ficha | dentro de contenido |
| fabricante | — | — | párrafo + ficha | «¿Quién fabrica…?» |
| uso | — | sí | lista «Beneficios principales» (va primero) | «¿Para qué sirve…?» |
| beneficios (R) | — | sí | lista «Beneficios principales» | — |
| publico | — | sí (frase inicial, «para …») | párrafo («para …») + ficha | — |
| tallas | — | — | tabla «Guía de tallas y medidas» | «¿Cómo elijo la talla…?» |
| compatibilidad | — | — | «Compatibilidad» | «¿Con qué es compatible…?» |
| registro | — | — | ficha | «¿Tiene registro sanitario?» |
| modo (R) | — | sí | «Modo de uso» | «¿Cómo se usa…?» |
| cuidados (R) | — | — | «Cuidado y limpieza» | «¿Cómo se limpia…?» |
| advertencias (R) | — | — | «Advertencias» | «¿Qué advertencias tiene…?» |
| queEs | — | sí | «Descripción» | — |
| caracteristicas | — | sí | «Características» | — |
| paquete | — | — | «Incluye» | — |
| declarada | — | — | «Declarado en el empaque» | — |
| categoria | — | — | ficha | «¿A qué categoría pertenece…?» |

Acc no lleva frase fija de «no es un medicamento» ni de conservación.

## 4. Reglas de las FAQ (`buildFaq`)

1. **Una pregunta existe solo si su dato fue capturado** (y, en los campos de la sección 2, solo si pasó la retención). Las excepciones son las preguntas con frase fija: med «¿Cómo se conserva…?»; cos y sup «¿… es un medicamento?»; sup «¿Cómo se conserva…?»; hig «¿… es un medicamento?» (según tipo); dis «¿Cómo se debe utilizar…?» cuando falta `modo`.
2. **Nombre de la pregunta** (`faqName`): en med es la marca. En las demás es marca + (producto, modelo, componente o tipo). Si supera 40 caracteres se usa solo la marca. Sin nombre no se genera FAQ.
3. **Respuesta**: copia literal del dato capturado o una frase fija de plantilla. No se inventa texto. Máximo 250 caracteres; una respuesta más larga se descarta, no se recorta.
4. **Variantes de redacción**: la pregunta y los conectores de la respuesta tienen variantes. Se elige una con un hash de marca, principio, producto, modelo, componente, tipo, concentración y contenido, así el mismo producto siempre sale igual.
5. **Filtro de claims** (`faqClaim`): se descarta toda pregunta cuya pregunta + respuesta coincida con una regla de claim (`RED` tipo `claim`). En cos y hig también con `COS_CLAIM` y `COS_MED`.
6. **Mínimo**: con menos de 1 pregunta no se publica el bloque. No se genera JSON-LD.
7. **Condición OTC en med**: las preguntas «¿Para qué se usa…?» y «¿Cómo se usa…?» exigen `otc = si` además de tener el dato. «No requiere receta» (`receta = no`) no basta; `otc` es un campo aparte.
8. **Dispositivos**: no hay FAQ de beneficio. Las FAQ de rango salen de las filas de `especificaciones` cuyo nombre contiene «rango».
9. **Vitaminas y minerales, calorías, proteína y azúcares** (sup y beb) salen de la tabla nutrimental, solo si la fila existe. Vitaminas y minerales solo en sup, hasta 6.

## 5. Meta title, meta description y alt (plantillas por defecto)

Las plantillas se pueden cambiar en Ajustes; estas son las de fábrica. Lo que va entre corchetes es opcional y se omite si no cabe. `{tienda}` es el nombre de tienda configurado.

| Cat | Meta title (máx 60) | Meta description (máx 155) |
|---|---|---|
| med | `[Comprar ]{marca} {concentracion} \| {principio} \| {laboratorio}` | `El {marca} de {concentracion} contiene {principio} por {laboratorio} \| Venta en línea {receta_txt} de forma segura` |
| dis | `{marca} {modelo} {nombre_seo} \| {variante_seo} \| [{tienda}]` | `{marca} {modelo} {nombre_seo}. {uso_pub}. [Compra en {tienda}]` |
| cos | `{marca} {nombre_seo}[ {con_activo}] \| {variante_seo} \| [{tienda}]` | `{marca} {nombre}[ {con_activo}]. {beneficio_piel}. {presentacion}. [Compra en {tienda}]` |
| sup | `{marca}[ {tipo_seo}] \| {variante_seo} \| [{tienda}]` | `{marca} {tipo_seo}, {variante_seo}. {fabricante}. [{caracteristica1}]` |
| beb | `{marca} {nombre_seo} \| {variante_seo} \| [{tienda}]` | `{marca} {nombre}. {beneficio_pub}. {presentacion}. [Compra en {tienda}]` |
| hig | `{marca} {nombre_seo} \| {variante_seo} \| [{tienda}]` | `{marca} {nombre}. {beneficio_pub}. {presentacion}. [Compra en {tienda}]` |
| acc | `{marca} {nombre_seo} \| {variante_seo} \| [{tienda}]` | `{marca} {nombre}. {uso_pub}. {presentacion}. [Compra en {tienda}]` |

Campos que alimentan los tokens derivados:

| Token | Se arma con |
|---|---|
| `nombre`, `nombre_seo` (cos, beb, hig, acc) | producto + tipo (o `tipoCorto` en `nombre_seo`), sin repetir palabras |
| `con_activo` (cos) | `fps`, o `atributo` si no es texto de FPS |
| `beneficio_piel` (cos) | `beneficio` + `piel` |
| `beneficio_pub` (beb, hig) | `beneficio` (en hig también `uso`) + `publico` |
| `uso_pub` (dis, acc) | `uso` (en acc, o material) |
| `variante_seo` | sup: sabor o variante, talla y contenido · cos: igual · dis: tecnología y contenido · beb: sabor, etapa y contenido · acc: compresión, talla, lado, color y contenido |
| `presentacion` | contenido + envase |
| `tipo_seo` (sup) | `tipoCorto`, `componente`, `tipo`, `producto` o `modelo`, el primero que exista |
| `receta_txt` (med) | «con receta médica» si `receta = si`, vacío si no |
| `caracteristica1` | primera frase de `caracteristicas` |

Alt de imagen por defecto (máx 125): med `{marca} {concentracion} {principio} {contenido}` · dis `{marca} {modelo} {tipo} {tecnologia}` · cos `{marca} {producto} {tipo} {contenido}` · sup `{marca} {componente} {contenido}` · beb `{marca} {tipo} sabor {sabor} {contenido}` · hig y acc `{marca} {producto} {contenido}`.

Estado de las metas: solo med tiene `confirmed = true` por defecto. En las demás, el análisis de claims (`scanRed`) corre sobre el texto generado hasta que se confirme la estructura.

## 5 bis. Cómo se construye el HTML de la descripción de Magento

Esta sección describe el flujo de `buildMg` y las funciones auxiliares de `js/logic.js`. Todas las categorías siguen el mismo esqueleto; cambian los campos y los encabezados (secciones 3.1 a 3.7).

### 5 bis.1 Flujo de construcción (`buildMg` → `c.mg` → CSV)

1. **Bloqueo previo.** `buildMg` no genera HTML (devuelve `blocked`) si: (a) es medicamento y `receta` está vacío; (b) falta un campo vital de la categoría (`vital`: med `principio`, sup `componente`); (c) no hay ninguno de los campos de `vitalAny` (dis: tecnología, uso o características; cos: activo, beneficio o FPS).
2. **Valores.** `computeFor` normaliza los datos con `values(c, raw, 'ml')` (estilo de unidades «ml» en minúscula para Magento; título y MC usan «mL»). Aplica mayúsculas de oración, expansión de presentaciones y unidades. Los campos `raw` (INCI, ingredientes, registro, especificaciones, tallas, declarada, SKU compatibles) se conservan tal cual, y el modelo de dispositivos se conserva exactamente.
3. **Retención.** `gateSource` vacía los campos de la sección 2 según `otc` o `empaque`.
4. **Cuerpo.** `c.mg(v, fv)` arma el HTML de la categoría. `fv` es la variante de redacción de «familia de productos» (0, 1 o 2). Hoy solo cambia el párrafo inicial de medicamentos.
5. **FAQ.** `buildFaq` genera el bloque «Preguntas frecuentes» y `buildMg` lo agrega al final, separado por un salto de línea.
6. **Exportación.** `magentoBatch` toma `res.mg.html`, quita los saltos de línea con sus espacios (`replace(/\n\s*/g, '')`) y lo pasa por `sanitizeMagentoCell`. Va a la columna `description` de las 104 del formato batch.

### 5 bis.2 Estructura general del HTML

El orden depende de la categoría, pero el patrón es este:

| Orden | Bloque | Etiquetas | Presente en |
|---|---|---|---|
| 1 | Párrafo inicial con los datos clave en negritas | `<p>` con `<strong>` | todas |
| 2 | Lista «Beneficios principales» | `<h2>` + `<ul><li>` | cos, beb, hig, acc (si hay beneficios o beneficio) |
| 3 | Lista «Características principales» | `<h2>` + `<ul>` | dis |
| 4 | Ficha técnica | `<h2>` + `<ul><li><strong>Etiqueta:</strong> valor</li>` | todas |
| 5 | Secciones opcionales de texto o lista | `<h2>` + `<p>` o `<ul>` | según campos capturados |
| 6 | Tablas | `<h2>` + `<table>` | sup y beb (nutrimental), dis (especificaciones), acc (tallas) |
| 7 | Frases fijas | `<p>` o `<h2>` + `<p>` | según categoría |
| 8 | Preguntas frecuentes | `<h2>` + pares `<h3>` / `<p>` | todas, si hay al menos 1 pregunta |

Excepciones de orden: en medicamentos no hay lista de beneficios y las secciones de texto (indicaciones, cómo se usa, población, contraindicaciones, leyenda) van después de la ficha, seguidas de conservación y aviso legal. En suplementos la ficha va justo después del párrafo, y el resto de secciones y la tabla nutrimental después. En dispositivos el bloque 3 va antes de la ficha y el cierre `disMc` (más `disMedico` en medidores) va al final de las secciones.

### 5 bis.3 Funciones que producen cada pieza

| Función | Qué devuelve |
|---|---|
| `S(texto)` | `<strong>texto</strong>`, con `&`, `<` y `>` escapados. Resalta marca, nombre, laboratorio y contenido en el párrafo inicial. |
| `escT(texto)` | Texto con `&`, `<`, `>` escapados. |
| `escP(texto)` | Como `escT`, y cada salto de línea del dato pasa a `<br />`. Se usa en secciones de texto libre. |
| `assemble(párrafo, encabezado, pares, extras)` | `<p>párrafo</p>` + `<h2>encabezado</h2>` + lista de ficha + extras. Lo usan med y sup. |
| `liRows(pares)` | Una `<li><strong>Etiqueta:</strong> valor</li>` por cada par con valor. **Un campo vacío no deja fila.** |
| `secs([[encabezado, texto]])` | `<h2>encabezado</h2><p>texto</p>` solo para textos con contenido. |
| `listSec(encabezado, texto)` | Lista `<ul>` a partir de un texto separado por comas, punto y coma o saltos de línea; cada elemento con mayúscula inicial. |
| `compSec(texto)` | Sección «Composición» (sup). Con 3 o más viñetas «•» sale como lista; si no, como párrafo. |
| `nutriTableHtml(v)` | Tabla «Información nutrimental» (sup, beb). Ver 5 bis.4. |
| `specHtml(texto)` | Tabla «Especificaciones técnicas» (dis), de líneas «Nombre \| Valor». Las líneas sin barra se ignoran. |
| `tallasHtml(texto)` | Tabla «Guía de tallas y medidas» (acc), mismo formato «Nombre \| Valor». |
| Introducciones (`cosIntro`, `higIntro`, `bebIntro`, `disIntro`, `accIntro`) | Frase inicial: nombre + «es» + artículo + tipo, y después laboratorio o fabricante, variante, activos, FPS, público, según la categoría. Elige el artículo («un/una»; «son» en plural) por la primera palabra del tipo; si no la conoce usa «un». |
| `*Present` (`cosPresent`, `higPresent`, `bebPresent`, `disPresent`, `accPresent`, `presentPhrase`) | Frase «Se presenta en un frasco de 30 ml» o «con contenido neto de …». Se compone de envase y contenido. |

### 5 bis.4 Tablas

Magento no siempre conserva un `<style>` aparte, así que las tablas llevan estilos en línea y atributos clásicos (`width`, `border`, `cellspacing`, `cellpadding`, `scope`, `align`, `valign`). Si el editor de la tienda quita el `style`, quedan bordes y espaciado.

- **Nutrimental** (`id="tabla-nutrimental"`): se lee de líneas «Nutriente \| valor \| valor». Si la primera línea empieza con `#` son los encabezados de columna. Una primera línea con barras y sin cantidades se toma como título de la tabla (`<caption>`) y encabezados. Las filas con guion (`-`, `•`) son subnutrientes con sangría; las líneas sin barra son títulos de grupo o notas. La fila de «porción» se omite (va en «Tamaño de porción»). Con más de una columna sin encabezados, la tabla se genera igual y la revisión avisa. Sin ninguna fila válida no se genera la tabla.
- **Especificaciones** (`id="especificaciones-tecnicas"`, clase `tabla-especificaciones`) y **tallas** (`id="guia-de-tallas"`): dos columnas, nombre y valor.
- La lista de ingredientes INCI (cos, hig) lleva `id="lista-ingredientes"` en su `<p>`.

### 5 bis.5 Saneado antes de salir al CSV (`sanitizeMagentoCell`)

Se aplica a cada celda de la fila, incluida `description`:

- Los saltos de línea, tabulaciones y espacios repetidos pasan a un solo espacio.
- **Las comas del HTML pasan a punto y coma** (`;`) en todas las columnas de texto. Los títulos (`name`, `meta_title`) quitan la coma. Las columnas multivalor (categorías, SKU relacionados, imágenes) cambian la coma por `|`.
- Esto afecta al contenido visible: una coma dentro de un dato, como «Aqua, Glycerin», sale como «Aqua; Glycerin» en la descripción exportada.
- Antes de descargar, `validateMagentoExport` verifica que cada fila conserve las 104 columnas.

### 5 bis.6 Ejemplos reales de salida (sintéticos)

Datos de prueba, no un producto real. Medicamento con `receta = si` y `otc = no` (las indicaciones capturadas **no** salen, y la FAQ «¿Para qué se usa?» tampoco):

```html
<p><strong>Mounjaro (Tirzepatida) 2.5 mg / 0.6 ml</strong> es un medicamento desarrollado por el laboratorio <strong>Eli Lilly</strong>. Esta presentación en <strong>Solución inyectable</strong> está indicada para su administración por vía <strong>Subcutánea</strong>, proporcionando la dosificación prescrita según las indicaciones de los profesionales de la salud. Su venta y suministro requiere receta médica para garantizar su control sanitario.</p>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Nombre Comercial:</strong> Mounjaro</li>
  <li><strong>Sustancia Activa:</strong> Tirzepatida</li>
  <li><strong>Concentración:</strong> 2.5 mg / 0.6 ml</li>
  <li><strong>Forma Farmacéutica:</strong> Solución inyectable</li>
  <li><strong>Presentación:</strong> Caja con 4 plumas</li>
  <li><strong>Vía de Administración:</strong> Subcutánea</li>
  <li><strong>Laboratorio:</strong> Eli Lilly</li>
  <li><strong>Categoría:</strong> Endocrinología</li>
</ul>
<h2>Condiciones de conservación:</h2>
<p>Consérvese en su empaque original ...</p>
<h2>Aviso legal y de seguridad:</h2>
<ul>
  <li>Dosis: La que el médico señale.</li>
  <li>Léase instructivo anexo impreso en el empaque del medicamento.</li>
  <li>Consulte a su médico.</li>
  <li>Evite automedicarse.</li>
</ul>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué contiene Mounjaro?</h3>
<p>Su sustancia activa es Tirzepatida 2.5 mg / 0.6 ml.</p>
... (concentración, vía, receta, presentación, laboratorio, categoría, conservación)
```

Cosmético con `empaque = si`:

```html
<p><strong>LRP Hyalu B5</strong> es un sérum facial de <strong>LOreal</strong>. Se presenta con contenido neto de <strong>30 ml</strong>.</p>
<h2>Beneficios principales:</h2>
<ul>
  <li>Hidrata</li>
  <li>Suaviza</li>
</ul>
<h2>Ficha técnica del producto:</h2>
<ul>
  <li><strong>Marca:</strong> LRP</li>
  ...
</ul>
<h2>Modo de uso:</h2>
<p>Aplicar</p>
<h2>Ingredientes:</h2>
<p id="lista-ingredientes">Aqua, Glycerin</p>
<p>Este producto no es un medicamento.</p>
<h2>Preguntas frecuentes:</h2>
<h3>¿Qué es LRP Hyalu B5?</h3>
<p>Es un sérum facial de LOreal.</p>
...
```

### 5 bis.7 Observaciones sobre el HTML

- Los textos libres (modo de uso, precauciones, advertencias, etc.) se copian como los capturó la persona, con mayúscula inicial y unidades normalizadas. La herramienta no los redacta.
- Las secciones y filas de la ficha **solo aparecen si el dato existe**; no hay marcadores vacíos.
- El HTML usa solo `p`, `h2`, `h3`, `ul`, `li`, `strong`, `br`, `table` y sus partes. No hay `div`, `class` de estilo ni scripts. Los `id` y `class` de tablas e INCI son los únicos atributos propios.
- Al final del HTML se agregan bloques JSON-LD (`buildLd`): `FAQPage` en todas las categorías y, en med, dis y sup, un segundo bloque `Drug`, `MedicalDevice` o `DietarySupplement`. Los controla el interruptor de esquema de Ajustes (encendido por defecto). Los ejemplos están en `docs/EJEMPLOS_HTML_MAGENTO_CON_ESQUEMAS.md`. Las secciones 1 a 5 de este documento describen el HTML visible; los scripts no se ven en la vista previa.
- Lo descrito sale del código y de dos ejecuciones sintéticas (medicamento y cosmético). Las tablas nutrimental, de especificaciones y de tallas se describieron leyendo `nutriTableHtml`, `specHtml` y `tallasHtml`, sin ejecutarlas aquí.

## 6. Qué no entra en ninguna descripción

- `otc`, `empaque`, `especialidad`, `area`, `area2`, `atc`, `rutina`: datos internos. Solo `otc` y `empaque` condicionan qué se publica.
- `tipoCorto`: solo metas.
- `compat` (dis y acc): solo `crosssell_skus`.
- Un campo retenido (sección 2) con el indicador sin declarar: el texto queda guardado pero no se publica.

## 7. Qué hay que verificar antes de usar este documento como criterio

- Es una descripción del comportamiento actual, no una decisión de FESA. Que un dato entre a una descripción no significa que esté aprobado para publicarse.
- Se leyó el código y se comprobó con dos ejecuciones sintéticas (un cosmético y una pasta dental con campos de prueba) que la frase inicial de `mc` incluye variante, activo, piel, flúor y público, y que las FAQ siguen las condiciones de la sección 4. No se ejecutó la herramienta con datos reales de cada categoría. Una prueba sintética por categoría (un producto con todos los campos y otro con solo los obligatorios) confirmaría las tablas de la sección 3.
- Posibles puntos que revisar en la herramienta: (a) las metas usan datos sin retención (sección 2); (b) las FAQ de cos/beb/sup/hig no se filtran por retención cuando el campo no está en la lista de la categoría (por ejemplo `categoria`).
