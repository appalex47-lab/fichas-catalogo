# Preguntas frecuentes de las fichas de producto (v48.16)

Las preguntas frecuentes visibles en una ficha comercial también son publicidad. Criterios:

- **Solo datos capturados.** Cada pregunta existe únicamente si el dato que la responde fue capturado. Sin dato, no hay pregunta.
- **Sin cuota.** No hay mínimo de preguntas (antes eran 2 para generarlas y la regla CON-030 pedía 3). Una ficha con pocos datos lleva pocas, o ninguna.
- **Respuestas cortas** (máximo 250 caracteres), con los datos literales del empaque.
- **Medicamentos:** «¿Para qué se usa?» y «¿Cómo se usa?» solo salen si el campo interno «¿Es de venta libre (OTC) y se puede anunciar al público?» está en **Sí**. Sin declarar cuenta como No. «No requiere receta» no basta para activarlas: lo confirma una persona con su responsable regulatorio. El campo no sale en la ficha, en el CSV de Magento ni en Magento.
- **Lo prohibido no se publica.** Una pregunta o respuesta que contenga una promesa bloqueada (cura, elimina, previene, garantiza, «el mejor», «sin efectos secundarios», sustituye) se descarta. En cosméticos e higiene también se descartan las promesas absolutas de protección y las acciones propias de medicamentos.
- **Preguntas nuevas por categoría:** concentración (medicamentos) y vitaminas y minerales con su cantidad según la tabla nutrimental (suplementos). Las demás categorías conservan sus preguntas, que ya dependen de sus propios datos.
- **Pendiente:** las secciones «Indicaciones» y «Cómo se usa» de la descripción del medicamento (no las preguntas) siguen saliendo con los datos capturados. Validarlas con el responsable regulatorio. Tampoco hay JSON-LD: las preguntas no se marcan con datos estructurados y no se presupuestan resultados enriquecidos de FAQ.
