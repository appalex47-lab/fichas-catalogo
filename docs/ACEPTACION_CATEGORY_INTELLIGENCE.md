# Aceptación de Category Intelligence

Estado: **parcial**. Lo que funciona sin credenciales ni acceso a la tienda está implementado y probado. Lo que depende de ellas está preparado y declarado como pendiente. No se declara cumplimiento total.

Resultado de la suite completa: 681 pruebas, 681 pasan (`npm test`). Verificación en navegador real (Chromium, 390, 820 y 1400 px): sin errores de consola, sin desbordes horizontales, todos los campos con etiqueta.

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| 1 | El módulo anterior sigue funcionando | Cumple | 663 pruebas previas pasan; `ci-dom.test.js` comprueba que `cg-new`, `cg-list` y `cg-editor` siguen |
| 2 | Arquitectura integrada | Cumple | `#ci-root` en la sección Categorías; carga desde `index.html` |
| 3 | Análisis de productos | Cumple con alcance | `ci.test.js` «caso de validación»; fuentes: lote, CSV, referencia |
| 4 | Identificación de marcas | Cumple | `ci.test.js` «relaciones» |
| 5 | Relación marca → principio activo, con fuente | Cumple | Marcas de la referencia no se marcan verificadas; Insogen Plus NF queda «por verificar» |
| 6 | Propuesta de subcategorías con razón y asignación | Cumple | «arquitectura»; incluye sin asignar, vacías, redundantes, competencia, nuevas |
| 7 | Estrategia SEO y brief | Cumple con alcance | «estrategia»; sin volúmenes inventados |
| 8 | Investigación externa (GSC, GA4, Trends, Keyword Planner, competidores) | **Pendiente** | Solo CSV de Search Console/GA4. Sin conexión directa ni competencia; ver documentación |
| 9 | Entregables independientes (meta title, meta description, corta, larga, FAQ, subcategorías) | Cumple | «contenidos»; `ci-dom` regenera uno sin tocar otros |
| 10 | Edición, guardado, regeneración, copia, comparación | Cumple | `ci-dom` caso completo; `diff()` en `ci.test.js` |
| 11 | Auditoría SEO, de catálogo y de arquitectura, puntuación 0-100 | Cumple | «auditoría»; con críticos máximo 69, nunca 100 con advertencias |
| 12 | Historial de versiones (qué cambió, cuándo, aprobada/pendiente) | Cumple parcial | Sin «quién»: la app no tiene identidad de usuario |
| 13 | Exportación (categoría, todas, arquitectura, productos, entregables, auditoría; aprobado vs pendiente) | Cumple | «exportación»; JSON y CSV. El formato Magento actual no se tocó |
| 14 | Persistencia sin pérdida de datos | Cumple | «persistencia»; datos dañados no rompen la app; no se modifica ninguna llave existente |
| 15 | Respaldo y recuperación | Cumple parcial | Respaldo propio en JSON; **no** integrado al respaldo general ni a Supabase |
| 16 | Seguimiento de rendimiento por día/semana/mes/periodo, comparación, oportunidades, canibalización | Cumple vía CSV | «rendimiento»; sin datos dice «Sin datos disponibles» |
| 17 | Caso Endocrinología (A y B) | Cumple con la referencia del encargo | Ver nota |
| 18 | No inventar ventas, disponibilidad ni presentaciones | Cumple | «relevancia», «catálogo CSV»; nada de «más vendidos» |
| 19 | Sin claves en el código ni dependencias nuevas | Cumple | Sin llaves; sin paquetes nuevos |
| 20 | Navegación, responsive, accesibilidad básica | Cumple básico | Comprobación en Chromium; sin auditoría con herramienta especializada |
| 21 | GitHub Pages construye y publica | Por confirmar tras el PR | El sitio es estático; no se tocaron workflows |
| 22 | Documentación | Cumple | `docs/CATEGORY_INTELLIGENCE.md`, README |

## Nota sobre el caso de Endocrinología

El caso se ejecutó con la lista de productos del encargo: 14 productos en Especialidades y 12 en Medicamentos Generales. **No se comprobó contra farmaciasespecializadas.com**: el sitio no es accesible desde este entorno y la app no puede leerlo desde el navegador. Por eso todos esos productos salen como `referencia del encargo`, con disponibilidad «no confirmada» y relaciones «sin verificar». Para validarlo con el catálogo real, exporta el catálogo de la tienda en CSV e impórtalo.

Resultados observados con esa referencia:

* Wegovy aparece en ambas categorías y se señala como producto compartido en las dos.
* Especialidades se propone en 5 subcategorías (incretinas, hormona de crecimiento, metabolismo óseo y mineral, enfermedades metabólicas poco frecuentes, glucagón). Medicamentos Generales en 5 (incretinas, antidiabéticos orales, tiroides, insulinas, corticoides) y Insogen Plus NF queda sin asignar porque su composición está por verificar.
* Ambas categorías se llaman «Endocrinología»; el meta title y los textos se distinguen con la categoría padre (verificado en `ci.test.js`).
* Las subcategorías de incretinas de ambas categorías comparten semaglutida: se señala como posible solapamiento de intención.
* La auditoría da alrededor de 72-74 de 100 y lo explica: faltan datos de búsqueda reales, URLs verificadas, subcategorías aceptadas y confirmación de disponibilidad.
