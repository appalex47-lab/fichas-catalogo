# Guía: prueba controlada de importación en Magento

Objetivo: comprobar, en un Magento de **pruebas** (staging), cómo se comporta el CSV. Nunca en producción.

## Preparación
1. Elegir tres productos de prueba que ya existan en staging. Anotar SKU A, B y C.
2. Respaldar esos productos (exportar sus valores actuales).
3. Generar el archivo: `node scripts/gen-magento-prueba.js SKU_A SKU_B SKU_C` → deja `prueba-importacion.csv` y `prueba-esperado.json` en `docs/magento-prueba/`.
   - A: medicamento OTC confirmado (se espera texto de uso). B: medicamento sin confirmar (se espera texto retenido). C: suplemento con confirmación de empaque.
4. Importar con «Add/Update» y el mismo formato que usa el equipo.

## Qué comprobar (esperado → lo que se vio)

| Verificación | Esperado por la herramienta | Resultado real |
|---|---|---|
| `name` vacío en producto existente | No debe borrar ni cambiar el nombre | (llenar) |
| `additional_attributes` con `categoria_prod` | Se guarda el título en ese atributo | (llenar) |
| `product_online=1` | Podría activar un producto desactivado: revisar | (llenar) |
| `use_config_*=1` | Podría reemplazar valores propios: revisar | (llenar) |
| Descripción y descripción corta | Cambian a los textos del CSV | (llenar) |
| Producto B | Sin texto de indicaciones/uso | (llenar) |
| `categories`, `price`, `qty`, `visibility`, `url_key` | Sin cambios | (llenar) |
| Codificación (tildes, ñ) | Correcta | (llenar) |

Las columnas «Esperado» son suposiciones sobre Magento, **no evidencia**. Hasta llenar la última columna, el comportamiento está sin validar. Si algo no coincide: no escalar la carga y reportar la fila.
