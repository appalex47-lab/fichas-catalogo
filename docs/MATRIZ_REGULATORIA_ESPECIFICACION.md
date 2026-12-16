# Matriz regulatoria: especificación

Implementación: `js/regulatory.js` (v48.17). Consulta: sección «3 bis. Matriz regulatoria» del documento de reglas (`js/rules.js`).

## Qué contiene
47 controles (45 originales y 2 ya existentes que no estaban inventariados: REG-E-001 y REG-B-001). Cada uno: id, clase, categorías, perfil, estado, `aprobador`, fecha de revisión, y de dónde sale. Las frases bloqueadas **no se copian**: se leen de `logic.js` (RED, COS_CLAIM, COS_MED, AMBER, ACC_AMBER, DIS_AMBER). Además: confirmaciones de fuente (REG-F-001 y una por categoría), medicamento sin clasificar (REG-I-001) y cuatro **propuestas de revisión** (REG-R-001 a 004: comparaciones, recomendación personalizada, efecto en la salud de un suplemento, cifras de eficacia).

## Estado
Todos los controles tienen `aprobador: null`. **Ninguno está validado.** La interfaz y las reglas lo dicen («N de M controles pendientes de aprobación»). Nada en el código marca un control como aprobado; aprobarlo requiere editar `regulatory.js` con el nombre y la fecha de quien lo valida, y una prueba verifica que hoy no hay aprobaciones.

## Perfiles
`med-otc`, `med-receta`, `med-sin-clasificar`, `generico` (las otras seis categorías). Un medicamento sin «OTC = Sí» no publica indicaciones ni cómo se usa.

## Conexión
Reglas SEO REG-001 (estado de la confirmación) y REG-002 (frases detectadas por la matriz; provisional). Peso 0: informan, no cambian la puntuación. Dimensión bloqueante independiente: **no hecha**; hoy los bloqueos siguen en las reglas existentes (CON-010, CLM-001, MAG-*).

## Pendiente externo
Que el responsable regulatorio apruebe o corrija cada control, defina si las secciones de uso de un medicamento no OTC pueden publicarse, y decida las cuatro propuestas.

## Actualización v48.19
La matriz ahora incluye, por control: nombre, campo afectado, clasificación, fundamento (pendiente), acción, severidad, tipo de control (informativo, advertencia, revisión humana, bloqueo), responsable de validación y estado de aprobación. Ver `GOBIERNO_REGULATORIO_AUDITORIA.md` y `MATRIZ_REGULATORIA_COMPLETA.md` (generada con `npm run doc:reg`).
