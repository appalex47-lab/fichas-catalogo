# Datos estructurados (JSON-LD)

Implementación: `js/structured.js` (E, T). **No está publicado ni conectado a una pantalla.** Es un contrato de datos: la tienda (Magento) debe incluirlo en la página; esta herramienta no lo hace.

## Product
Solo con lo que la herramienta sabe: `name` (título aprobado), `sku`, `brand` (marca capturada), `description` (texto de Merchant Center ya filtrado por la confirmación de fuente) e `image` solo si es una URL https completa. Cada dato que falta se lista en `omitidos`.

**No se genera, a propósito:** `offers` (precio, disponibilidad), `gtin`, valoraciones. La herramienta no tiene esos datos; Magento sí. Si la ficha está bloqueada o no tiene título, no se genera nada.

## BreadcrumbList
Solo si quien llama entrega una ruta con nombre y URL https en cada nivel. La «categoría» de la ficha es texto libre, no una ruta; por eso la herramienta no la infiere.

## Coherencia
`contradicciones(jsonld, res)` detecta si la marca del marcado no aparece en la ficha visible, si la descripción difiere de la de Merchant Center o si hay oferta sin datos.

## Pendiente
Pantalla para copiar el JSON; validar en la prueba de resultados enriquecidos de Google con una página real; decidir en Magento quién aporta precio y GTIN. FAQPage: no se espera resultado enriquecido. **Actualización:** desde el commit `586538e` sí se genera (ver abajo).

## Actualización v48.18
El diseño de integración, la auditoría y la matriz propiedad / fuente / responsable están en `JSONLD_AUDITORIA_E_INTEGRACION.md`. Decisión: SmartCatalog prepara y audita; Magento emite. Lo anterior sobre `productJsonLd` y `breadcrumbJsonLd` se conserva, pero no deben publicarse tal cual si Magento ya emite el marcado.

## Actualización posterior (commit `586538e`)
`js/logic.js` (`buildLd`, `buildMg`) agrega JSON-LD al final de `res.mg.html`: `FAQPage` en todas las categorías y, en med, dis y sup, un segundo bloque `Drug`, `MedicalDevice` o `DietarySupplement`. No es el contrato `structured.js` de arriba: no genera `Product` ni `BreadcrumbList`, ni precio, disponibilidad o GTIN. Se controla con el interruptor de esquema de Ajustes (encendido por defecto).

Mapeo (solo valores ya visibles en la ficha y publicados tras `gateSource`):
- **Drug:** `name` (marca + concentración + volumen), `activeIngredient`, `dosageForm`, `administrationRoute`, `prescriptionStatus` (`PrescriptionOnly` si `receta = si`; `OTC` solo si `receta = no` **y** `otc = si`; con `receta = no` y `otc` distinto de «sí», por ejemplo un medicamento de alta especialidad, se omite), `manufacturer`, `targetPopulation`, `contraindication` e `indication` (solo con `otc = si`).
- **MedicalDevice:** `name` (marca + modelo + tipo), `manufacturer`, `identifier` (registro), `indication` (uso), `targetPopulation` (público), `contraindication` (advertencias retenidas por `empaque`).
- **DietarySupplement:** `name`, `activeIngredient` (omitido si el componente parece un tipo y no un ingrediente), `manufacturer`, `targetPopulation`, `recommendedIntake` (texto), `safetyConsideration`.

Límites: no se validó contra Schema.org ni contra la prueba de resultados enriquecidos de Google (sin acceso a esos sitios desde la sesión). `recommendedIntake` se emite como texto; Schema.org espera un `RecommendedDoseSchedule`. Ejemplos en `docs/EJEMPLOS_HTML_MAGENTO_CON_ESQUEMAS.md`.
