# Control de cambios: Borrador 5 del expediente FESA

**Documento:** `docs/MESA_VALIDACION_LEGAL_REGULATORIA_FESA.md` · **Versión:** Borrador 5 (consolidación documental posterior a la auditoría técnica de la Fase 5) · **Fecha:** 2026-12-16
**Base:** Borrador 4, commit `e72d72e1daf10ab68f580a6c22c62615e9c8df79`, rama `ccr-3e0ba4eb-sw1hxs`. El Borrador 5 y este documento **no están confirmados en Git**.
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
