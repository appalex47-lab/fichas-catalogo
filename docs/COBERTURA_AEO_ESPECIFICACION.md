# Cobertura semántica AEO

Implementación: `js/coverage.js` (E, T). **Sin interfaz** (no conectado a una pantalla). No genera preguntas: reutiliza `buildFaq`, `gateSource`, `fuenteEstado` y `perfilOf`.

`coverage(catId, v)` devuelve, por cada pregunta esperada de la categoría, un estado:
- **respondida**: sale en las preguntas frecuentes.
- **parcial**: hay dato pero incompleto.
- **sin_respuesta**: falta el dato; se indica cuál (`faltan`).
- **retenida**: hay texto guardado pero la confirmación de fuente lo retiene; se cuenta aparte, no como hueco.
- **descartada**: la respuesta tenía una frase bloqueada.
- **no_publicable**: no aplica o no debe publicarse (por ejemplo, medicamento sin OTC sin texto, o un dato que la tabla nutrimental no declara); no penaliza.

Resumen: totales por estado y `cobertura` (porcentaje). Sin cuota fija de preguntas. Cambia ninguna ficha.

Límites: el catálogo de preguntas esperadas es una propuesta mía por categoría y **no está validado** por el equipo de contenido. Probado con fichas sintéticas, no con catálogo real. Pendiente: pantalla y dimensión AEO en el evaluador integral.
