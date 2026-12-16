# Preguntas frecuentes de las fichas de producto (v48.16)

Las preguntas frecuentes visibles en una ficha comercial también son publicidad. Criterios:

- **Solo datos capturados.** Cada pregunta existe únicamente si el dato que la responde fue capturado. Sin dato, no hay pregunta.
- **Sin cuota.** No hay mínimo de preguntas (antes eran 2 para generarlas y la regla CON-030 pedía 3). Una ficha con pocos datos lleva pocas, o ninguna.
- **Respuestas cortas** (máximo 250 caracteres), con los datos literales del empaque.
- **Medicamentos:** «¿Para qué se usa?» y «¿Cómo se usa?» solo salen si el campo interno «¿Es de venta libre (OTC) y se puede anunciar al público?» está en **Sí**. Sin declarar cuenta como No. «No requiere receta» no basta para activarlas: lo confirma una persona con su responsable regulatorio. El campo no sale en la ficha, en el CSV de Magento ni en Magento.
- **Lo prohibido no se publica.** Una pregunta o respuesta que contenga una promesa bloqueada (cura, elimina, previene, garantiza, «el mejor», «sin efectos secundarios», sustituye) se descarta. En cosméticos e higiene también se descartan las promesas absolutas de protección y las acciones propias de medicamentos.
- **Preguntas nuevas por categoría:** concentración (medicamentos) y vitaminas y minerales con su cantidad según la tabla nutrimental (suplementos). Las demás categorías conservan sus preguntas, que ya dependen de sus propios datos.
- **Pendiente:** las secciones «Indicaciones» y «Cómo se usa» de la descripción del medicamento (no las preguntas) siguen saliendo con los datos capturados. Validarlas con el responsable regulatorio. Tampoco hay JSON-LD: las preguntas no se marcan con datos estructurados y no se presupuestan resultados enriquecidos de FAQ.

## Confirmación de fuente (v48.16)

- **Medicamentos:** las secciones «Indicaciones» y «Cómo se usa» de la descripción y de las preguntas solo salen con el campo OTC en **Sí**. Las contraindicaciones, la población y la conservación se conservan (son información de seguridad).
- **Resto de categorías:** campo interno nuevo «¿Los textos de uso, beneficios y advertencias están copiados del empaque?» (Sin declarar, Sí, No). Solo con **Sí** salen:
  - Dermocosméticos: modo de uso, precauciones, beneficio y tipo de piel.
  - Cuidado personal: modo de uso, precauciones, beneficio y público.
  - Suplementos: modo de consumo, advertencias y público.
  - Bebidas: modo de consumo, beneficio(s) y público.
  - Dispositivos: modo de uso y advertencias.
  - Accesorios: modo de uso, cuidados, advertencias y beneficios.
- Sin confirmar, esos textos no salen en Magento, en Merchant Center ni en las preguntas frecuentes. La pantalla lo avisa en «Omitido por falta de datos». Los datos objetivos (contenido, ingredientes, fabricante, medidas, FPS) no dependen de la confirmación.
- La herramienta no puede comprobar que el texto sea el del empaque: solo deja constancia de que una persona lo confirmó y sigue bloqueando las promesas prohibidas.
- **Efecto en fichas existentes:** hasta que se marque el campo, las fichas ya guardadas dejan de mostrar esas secciones. El campo aparece como una columna más de la plantilla CSV.
- **Frases más naturales:** las respuestas armadas con datos de la ficha (contenido, lado, presentación) se redactan como frase completa. El texto que escribe una persona se publica literal.
