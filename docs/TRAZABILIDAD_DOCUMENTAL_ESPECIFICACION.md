# Trazabilidad documental por producto: especificación (no implementada)

Estado: **solo diseño**. No se escribió código en esta tanda, para no crear un segundo sistema junto a `anomalies.provenanceFor`.

## Qué existe
`provenanceFor` entrega por campo: fuente, evidencia, valor original, valor normalizado, fecha de actualización. Conectado y probado; sin documento, emisor ni responsable.

## Qué falta (extender, no reemplazar)
Registro por producto y campo, interno, nunca visible en la ficha pública:

| Dato | Descripción |
|---|---|
| producto, campo, valor | Ya existen. |
| origen | manual · empaque · CSV · IA sugerida · confirmado · respaldado por documento |
| documento, emisor, versión del documento, fecha del documento | Nuevos. |
| fecha de validación, responsable | Nuevos. |
| relación con original / normalizado | Ya existe. |

## Reglas
- Una sugerencia de IA se queda como «IA sugerida» hasta que una persona la confirme; la IA no puede subir un dato a «respaldado».
- Editar un valor conserva el origen anterior en el historial; la procedencia sobrevive a las ediciones.
- Documentos: guardar referencia (nombre, versión, fecha), no el archivo, salvo decisión explícita.
- Almacenamiento: dentro de la estructura actual de la ficha; sin migración destructiva (fichas viejas = «sin documento»).

## Pruebas necesarias
Procedencia sobrevive a la edición; IA no puede confirmarse sola; ficha vieja sigue usable; lo interno no sale en el HTML ni en el CSV.
