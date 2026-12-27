# JSON-LD: auditoría e integración con Magento (v48.18, sin commit)

## 1. Auditoría (Fase 1)

**Qué hay en SmartCatalog.** `js/structured.js` genera Product (`productJsonLd`) y BreadcrumbList (`breadcrumbJsonLd`) como objetos JSON. Ni `app.js` ni `logic.js` los usan: no hay pantalla, no viajan en el CSV y nada los publica. Existe como módulo aislado con pruebas sintéticas.

**Qué hay del lado de Magento: ninguna evidencia.** No hay en el repositorio HTML de una PDP, ni código del tema, ni lista de extensiones (se buscó `ld+json`, `schema.org`, `itemprop`, `breadcrumb`). No tengo acceso a Magento ni a una PDP real. Por tanto **no se sabe**:
- si la PDP ya emite Product / BreadcrumbList, ni en qué formato (JSON-LD, microdatos, RDFa);
- si el marcado viene del tema, de un módulo SEO o de otra extensión;
- si hay entidades duplicadas o propiedades contradictorias;
- si Magento ya publica `offers` (precio, moneda, disponibilidad) y `gtin`.

Magento 2 emite por defecto microdatos de Product/Offer en su tema base, y muchos módulos SEO añaden JSON-LD. Eso es conocimiento general, **no evidencia de esta tienda**: puede haber duplicado, y es justo lo que hay que descartar antes de agregar nada.

**Confiabilidad de cada propiedad** (matriz completa en §3): fiables en la ficha, con confirmación humana, solo `name`, `brand` y `description`. Sin fuente en SmartCatalog: `sku` (manda Magento), `image` (la ficha solo trae nombre de archivo), `offers.*`, `gtin`, BreadcrumbList.

## 2. Diseño (Fase 2)

**Decisión original: SmartCatalog prepara y valida; Magento emite.** *(Parcialmente superada por la «Actualización posterior» al final de este documento.)* No se generaba JSON-LD publicable desde SmartCatalog ni se metía en el CSV, por tres razones:
1. Precio, disponibilidad, moneda, imagen y árbol de categorías solo existen de forma vigente en Magento; copiarlos crearía una segunda fuente de verdad que se desactualiza.
2. El CSV de 104 columnas no tiene columna para JSON-LD y no debe cambiar.
3. Si el tema o un módulo ya emite marcado, agregar otro duplicaría el Product.

**Responsabilidades.**
- SmartCatalog: texto aprobado (`name`, `description`), marca capturada, respeto de las confirmaciones humanas (nada retenido sale), y **auditar** el HTML real de una PDP (`auditarPdp`) para detectar duplicados y contradicciones.
- Magento: SKU, imagen, precio, moneda, disponibilidad, GTIN, árbol de categorías y la emisión del marcado (un solo emisor).

**Contrato de datos** (`contratoDatos`): `{ name, brand, description }` más la lista de lo que **no** aporta. Los textos ya viajan a Magento por las columnas existentes del CSV (descripción, descripción corta, meta, `additional_attributes`); el módulo que emite el marcado debe leer esos mismos campos de Magento. No hace falta columna nueva.

**Prevención de duplicados.** Un solo emisor de Product y uno de BreadcrumbList por PDP. Si ya existe uno, se corrige ahí (ajustar el emisor actual para que lea los campos correctos), no se añade otro. `auditarPdp` marca PDP-002/003/004/005.

**Información faltante.** Una propiedad sin fuente se omite; no se rellena. Sin título aprobado o con la ficha bloqueada no hay contrato.

**Compatibilidad.** No cambia fichas, CSV, confirmaciones ni reglas. Las fichas con textos retenidos entregan descripción sin ese contenido.

**Pruebas y reversión.** Primero auditar una muestra de PDP; cualquier cambio de marcado se hace en Magento de pruebas, con una PDP, y se revierte desactivando el emisor nuevo. SmartCatalog no necesita reversión porque no publica nada.

## 3. Matriz propiedad / fuente / responsable

Definida en código (`St.PROPIEDADES`) y probada.

| Propiedad | Fuente de verdad | Responsable | ¿Fiable hoy en SmartCatalog? |
|---|---|---|---|
| name | Título aprobado de la ficha | SmartCatalog | Sí (confirmado por persona) |
| sku | SKU de Magento | Magento | No es fuente |
| brand | Campo «marca» | SmartCatalog | Sí, si está capturada |
| description | Texto Merchant Center, filtrado por confirmación de fuente | SmartCatalog | Sí; debe coincidir con la PDP |
| image | Imagen base publicada | Magento | No (solo nombre de archivo) |
| offers.price / priceCurrency / availability | Catálogo comercial vigente | Magento | **No**: no se guardan ni se generan |
| gtin | Atributo verificado en Magento, si existe | Ninguno hoy | **No**: la ficha no tiene el campo |
| BreadcrumbList | Árbol de categorías con URL | Magento | No (categoría = texto libre) |

## 4. Implementación (Fase 4) y validación (Fase 5)

Implementado, solo en `js/structured.js`: `PROPIEDADES`, `contratoDatos`, `auditarPdp` (16 verificaciones PDP-001 a PDP-016, incluye duplicados, JSON inválido, microdatos junto a JSON-LD, nombre/descripción/precio contra el texto visible, availability no estándar, GTIN con dígito verificador inválido, valoraciones sin opiniones visibles, SKU y marca contra la ficha) y `gtinValido`. Los generadores de la v48.17 se conservan sin cambios.

Pruebas: `tests/structured-pdp.test.js` y las de v48.17. Datos incompletos, duplicados y consistencia visible/marcado están probados **con HTML sintético**.

## 5. Probado frente a pendiente

| | Estado |
|---|---|
| Generación válida, sin propiedades inventadas, sin comerciales | Probado, sintético |
| Detección de duplicados y contradicciones | Probado, sintético (HTML escrito por mí, no de Magento) |
| Marcado actual de las PDP de FESA | **Sin evidencia** |
| Integración real con Magento | **No existe.** No se declara. |
| Validación en una PDP publicada | **Pendiente** |

## 6. Evidencia que se necesita (mínima)

Con el HTML completo («ver código fuente») de **3 a 5 PDP publicadas**: un medicamento, un suplemento, un cosmético, una con precio y una sin stock. Sirve guardar cada página como `.html`. Más: nombre del tema y de los módulos SEO instalados, y si el precio y el GTIN se guardan como atributos. Con eso se pasa `auditarPdp` a cada página y se decide, con datos, qué emisor existe y qué corregir. No se necesita acceso a Magento ni credenciales.

## Actualización posterior (commit `586538e`)

La decisión de la sección 2 se modificó en una parte: SmartCatalog **sí agrega** JSON-LD a la descripción de Magento (columna `description`, sin cambiar las 104 columnas): `FAQPage` en todas las categorías y un bloque de categoría en med, dis y sup. **Sigue sin generar** `Product`, `BreadcrumbList`, precio, disponibilidad, GTIN ni imágenes, que son de Magento.

Razones 1 y 2 de la sección 2 se mantienen para `Product`. La razón 2 deja de aplicar: el JSON-LD viaja dentro de una columna existente. La razón 3 (duplicados) **sigue vigente**: los bloques nuevos son `FAQPage`, `Drug`, `MedicalDevice` y `DietarySupplement`, no `Product`; aun así conviene confirmar con el equipo web que el tema de Magento no emita ya un `FAQPage` y que `auditarPdp` (PDP-001 a PDP-005) no los marque como duplicado.

Estado: probado con datos sintéticos (`tests/jsonld-magento.test.js`); **sin validar** en el validador de Schema.org ni en una PDP publicada; **sin aprobación** de Legal o Asuntos Regulatorios; Magento puede eliminar los `<script>` si la ficha se edita en el editor visual. Interruptor de esquema en Ajustes, encendido por defecto, con aviso permanente.
