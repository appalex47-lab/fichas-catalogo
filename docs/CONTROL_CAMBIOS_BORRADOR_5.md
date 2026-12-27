# Control de cambios: Borrador 5 del expediente FESA

**Documento:** `docs/MESA_VALIDACION_LEGAL_REGULATORIA_FESA.md` · **Versión:** Borrador 5 (consolidación documental posterior a la auditoría técnica de la Fase 5) · **Fecha:** 2026-12-16
**Base:** Borrador 4, commit `e72d72e1daf10ab68f580a6c22c62615e9c8df79`, rama `ccr-3e0ba4eb-sw1hxs`. El Borrador 5 y este documento se publicaron en el commit `75388a073ad374a8fafb91ff26a2640bf3d3af5b` (rama `ccr-3e0ba4eb-sw1hxs`). La actualización 5.1 (§7) se agregó después, sin decisiones de FESA y **sin confirmar en Git** al redactarse.
**Alcance:** documental. No se modificó código, pruebas, CSV, JSON-LD, Magento ni datos. Este documento **no constituye aprobación legal ni regulatoria**.

## 1. Cambios realizados

| Sección | Cambio |
|---|---|
| Encabezado | Borrador 5, commit de referencia del Borrador 4 |
| «Control documental del Borrador 5» (nueva) | Versión, commit, estado Git, alcance, advertencia |
| §1 Resumen | Actualización del Borrador 5 y mapa de la estructura de la Fase 6 |
| §6.2 REG-B-001 | Corrección D5-03/D5-04 (solo vacío; MC no bloquea; `receta` por otras rutas) |
| §6.2 REG-F-cos, -hig, -beb | Corrección D5-01 (**contradicción** con la meta; F5-01) |
| §6.2 REG-F-001, -sup, -dis, -acc | Notas D5-01 (sin fuga reproducida; riesgo latente) |
| §6.2 REG-I-001 | Corrección D5-02 (`extraido` se exporta sin confirmar) |
| §6.9.3 | Actualización con F5-02 y F5-07 |
| §6.14 | Nota que remite a §6.20.10 y corrige la lectura de F3-16 |
| §6.20 (nueva) | 6.20.1 a 6.20.14: integridad de la Fase 5, estados, F5-01 a F5-17, D5-01 a D5-14, 47 controles, 44 reglas, canales, gobierno sanitario e IA, criterio OTC propuesto, DF5-01 a DF5-15, F3-01 a F3-21, casos, riesgos, normativo, plan |
| Anexo H quater (nuevo) | Cambios y limitaciones de la Fase 6 |

## 2. Hallazgos integrados
F5-01 a F5-17 (17): 2 críticos, 6 altos, 6 medios, 3 bajos. Reformulados respecto al informe de la Fase 5: **F5-04** (el archivo no puede poner `otc`/`empaque`; el camino en bloque es el diálogo de cambios masivos) y **F5-14** (la prueba `gobierno-regulatorio.test.js:101` es mixta, no solo estática).

## 3. Discrepancias
D5-01 a D5-14: las 14 quedan **corregidas documentalmente**. Ninguna corregida técnicamente; la mayoría mantiene abierto un hallazgo técnico (ver §6.20.4). D5-05 (documento `MATRIZ_REGULATORIA_COMPLETA.md`) no se modificó por estar fuera del alcance.

## 4. Correcciones al informe de la Fase 5 (el informe no se modificó)
Cuenta de escenarios (25 ejecutados; N-14 no ejecutado; N-3b es variante; N-6 repite C12); N-3b no es fuga de texto retenido; F5-04 y F5-14 reformulados; C9 es una diferencia ya documentada (D-3).

## 5. Decisiones nuevas
DF5-01 a DF5-15 (por área). Incluye **DF5-08**: formalización del criterio OTC propuesto (complemento aportado en esta fase), registrado como **criterio propuesto, no aprobado**. Las decisiones del Borrador 4 (§7) se conservan sin cambio.

## 6. Pendientes y elementos no verificados
Fuentes normativas pendientes (vigencia del Apéndice A de NOM-141; reglamento de control sanitario; guías COFEPRIS; NOM-051/131; contraste con DOF). No ejecutados: diálogo de cambios masivos (N-14), `inferFromLote`, exportación de revisión, JSON-LD por separado, suite completa de 760 pruebas (resultado de la Fase 5 tomado como reportado). Escenarios derivados DV-01 a DV-07 propuestos, no ejecutados.

## 7. Actualización 5.1 (Fase 8): correcciones que no dependen de decisiones de FESA

| Hallazgo | Qué se hizo |
|---|---|
| A-05 | Las 8 entradas REG-P-001 a REG-P-008 dicen ahora que la restricción «No se publica; se avisa» es la que declara `regulatory.js`, y que lo verificado es lo contrario: el texto se publica y la fila sale. Se agregó el matiz de `extraido` (F5-05) donde el principio «la IA solo sugiere» aparecía sin salvedad. |
| A-06 | El control documental registra el commit `75388a0`, que el informe ya está en el remoto y el commit `586538e` posterior. |
| A-07 | La columna CSV de la matriz de 47 controles dice cuándo `excLenguaje` excluye una fila y cuándo no (N-7). |
| A-08, A-12 | Fe de erratas al final del informe de la Fase 5 (8 puntos). El cuerpo del informe no se modificó. |
| A-09 | Nota de lectura: «prohibido/prohibida» nombra el tipo de regla del software, no una prohibición normativa. No se renombró ningún control. |
| A-13 (nuevo) | JSON-LD: el código ya lo genera desde `586538e`. Se actualizaron `PREGUNTAS_FRECUENTES_PRODUCTO.md`, `DATOS_ESTRUCTURADOS_ESPECIFICACION.md`, `JSONLD_AUDITORIA_E_INTEGRACION.md` y `MATRIZ_BRECHAS_SEO_AEO_GEO.md`. |

**Siguen abiertos** (requieren decisión de FESA o trabajo técnico): **A-01** (qué significa OTC y los tres estados), **A-02** (fuente y trazabilidad del OTC), **A-03** (pauta de fidelidad al etiquetado), **A-04** (OTC con texto fiel a la etiqueta cae en «Bloqueados»), **A-10** (pocas pruebas con palabras OTC) y **A-11** (con `otc` vacío se retiene información de la etiqueta). Además queda por decidir si el canal JSON-LD entra en la matriz de canales de §6.20.7.

Este documento no constituye aprobación legal ni regulatoria.
