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
Pantalla para copiar el JSON; validar en la prueba de resultados enriquecidos de Google con una página real; decidir en Magento quién aporta precio y GTIN. FAQPage: no se espera resultado enriquecido; no se genera.

## Actualización v48.18
El diseño de integración, la auditoría y la matriz propiedad / fuente / responsable están en `JSONLD_AUDITORIA_E_INTEGRACION.md`. Decisión: SmartCatalog prepara y audita; Magento emite. Lo anterior sobre `productJsonLd` y `breadcrumbJsonLd` se conserva, pero no deben publicarse tal cual si Magento ya emite el marcado.
