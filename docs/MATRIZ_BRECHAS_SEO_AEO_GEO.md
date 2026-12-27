# Matriz de brechas: SmartCatalog Manager contra el plan SEO + AEO + GEO

Fecha de la revisión: 2026-12-16 (versión 48.16).

**Cómo se hizo.** Se leyó el código de `js/` y las reglas de evaluación (`seo.js`, `content.js`). No es una auditoría de resultados reales de posicionamiento ni se probó con el catálogo real. Cada fila dice dónde está la evidencia. «Solo en interfaz» significa que la pantalla lo menciona pero el código no lo hace; en esta revisión no se encontró ninguna fila así, pero la revisión no recorrió cada pantalla.

**Estados:** Implementado · Parcial · No existe · Fuera de alcance (a propósito).

## 1. SEO de la ficha de producto (PDP)

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| Título optimizado por categoría | Implementado | `buildTitle`; reglas TIT-001 a TIT-010 | Ninguna conocida. |
| Meta title y meta description | Implementado | `buildMeta`; reglas COH-001 a COH-006, CAT-001 | CAT-001: solo medicamentos tiene la estructura de meta confirmada; las demás categorías son provisionales. |
| Descripción de Merchant Center | Implementado | `buildMC`; reglas MC-001, MC-002, DES-001 a DES-003 | Ninguna conocida. |
| Descripción HTML para Magento | Implementado | `buildMg`; reglas CON-001 a CON-032, FT-001 a FT-003 | Ninguna conocida. |
| Alt de imagen | Implementado | reglas ALT-001 a ALT-020, IMG-001 | La herramienta no ve la imagen: genera el alt con los datos. |
| Normalización de atributos | Implementado | `normalization.js`, `clasif.js`, diccionarios | Ninguna conocida. |
| Detección de duplicados | Implementado | TIT-005, TIT-006, MAG-005 | Ninguna conocida. |
| Familias de productos | Implementado | `familias.js` (sugiere, no agrupa solo) | Ninguna conocida. |
| Calidad por reglas | Implementado | 63 reglas en `seo.js` y 23 en `content.js`; `score360.js`, `health.js` | Las reglas están agrupadas por tema técnico, no por SEO / AEO / GEO. |
| Enlaces internos del PDP | No existe | No hay código que arme enlaces entre fichas | Solo existen en Category Intelligence (categorías). |
| Datos estructurados (JSON-LD) | **Parcial** (commit `586538e`): FAQPage en todas las categorías y Drug, MedicalDevice o DietarySupplement en med, dis y sup, dentro de `description` | `tests/jsonld-magento.test.js` (sintético); la prueba de FAQ ya no exige «sin JSON-LD» | Product, BreadcrumbList (los emite Magento). Sin validar en Schema.org ni en una PDP. Sin aprobación regulatoria. |
| Canonical, indexación, rastreo, Core Web Vitals | Fuera de alcance | — | Pertenece al SEO técnico del sitio. |

## 2. AEO (respuestas directas)

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| Preguntas frecuentes | Implementado | `buildFaq` y `FAQ_RULES` para las 7 categorías | El texto revisado las marcó «no visible»; sí existen. |
| Respuestas solo con datos capturados | Implementado | Cada pregunta existe solo si su dato fue capturado; sin cuota (v48.16) | Ninguna conocida. |
| Respuestas cortas y directas | Implementado | Máximo 250 caracteres (`FAQ_ANSWER_MAX`) | Ninguna conocida. |
| Preguntas con promesas prohibidas | Implementado | `faqClaim` descarta la pregunta | Es filtro por palabras, no por intención. |
| Frases completas en las respuestas | Parcial | Reescritas las armadas con datos (contenido, lado, presentación); el texto literal se publica tal cual | Faltan algunas respuestas por pulir. |
| Detectar preguntas relevantes que la ficha no puede responder | No existe | — | Cobertura semántica (sección 5). |
| Intención de búsqueda por producto | No existe | Solo existe para categorías (Category Intelligence) | Depende de datos de Search Console por producto, que no entran a la herramienta. |
| Fuente documental por respuesta | No existe | — | Ver trazabilidad. |

## 3. GEO (confianza y fuentes)

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| Contenido estructurado (títulos, listas, tablas) | Implementado | HTML con `h2`, `h3`, tablas con identificador (CON-032) | Ninguna conocida. |
| Procedencia por campo | Parcial | `anomalies.js` guarda por campo: fuente (manual, IA, CSV…), valor original, valor normalizado y fecha de cambio | Falta el documento de referencia, el responsable y la versión del dato. |
| Conocimiento confirmado | Implementado | `knowledge.js`: la IA sugiere, una persona confirma; la IA nunca es fuente de verdad | Cubre diccionarios, no el dato de cada producto. |
| Registro documental por producto (documento, fabricante, fecha de validación, responsable, versión) | No existe | — | P1. |
| Autoría y fuentes visibles en la ficha | No existe | — | Decidir qué se publica y qué es interno. |
| Monitoreo de citaciones en IA | Fuera de alcance | — | Tablero externo. |

## 4. Regulatorio

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| Lista de claims prohibidos | Implementado | `RED` en `logic.js`; reglas CON-010, CLM-001, ALT-004 | Lista inicial; no la validó un responsable regulatorio. |
| Reglas de cosméticos | Implementado | `COS_CLAIM`, `COS_MED`; CON-013, CON-014 | Idem. |
| Afirmaciones que exigen respaldo | Implementado | CON-012 | Idem. |
| Receta | Parcial | Campo manual obligatorio; la IA nunca lo decide; COH-006, COH-C02 | No hay una clasificación externa y controlada que respalde el dato. |
| OTC en medicamentos | Implementado (v48.16) | Campo interno; sin «Sí», no salen indicaciones ni cómo se usa | Lo marca una persona; sin lista externa. |
| Confirmación de que los textos vienen del empaque | Implementado (v48.16) | Campo interno en las 6 categorías no medicamento | Solo deja constancia; no identifica quién ni cuándo. |
| Matriz regulatoria por categoría y tipo de afirmación | Parcial | Las listas y las dos confirmaciones anteriores | **P0.** Falta una matriz validada por el responsable regulatorio. |

## 5. Cobertura semántica y evaluación integral

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| Atributos faltantes | Implementado | CMP-001 a CMP-003, CON-002 | Ninguna conocida. |
| Contradicciones entre datos y textos | Implementado | COH-C01 a COH-C04, COH-001 a COH-004 | Ninguna conocida. |
| Relleno y repeticiones | Implementado | DES-003, CLA-001 a CLA-003 | Ninguna conocida. |
| Evaluación por dimensiones | Parcial | 8 dimensiones en `content.js` (completitud, ficha técnica, descripción, presentación, coherencia, seguridad, claridad, claims) | No hay dimensiones de AEO ni de GEO (respuestas relevantes, evidencia). |
| Preguntas relevantes sin respuesta | No existe | — | Requiere una lista de preguntas esperadas por categoría. |
| Evaluador integral SEO + AEO + GEO | No existe | — | P2: reorganizar las reglas actuales y sumar las dimensiones que faltan. |

## 6. Exportación, versiones y gobierno

| Capacidad | Estado | Evidencia en el código | Brecha |
|---|---|---|---|
| CSV Batch de 104 columnas | Implementado | `MAG_HEADER`; MAG-006 | Ninguna conocida. |
| Bloqueos de exportación | Implementado | MAG-001 a MAG-006, `magento-readiness.js` | Ninguna conocida. |
| Título en `additional_attributes` y `name` vacío | Implementado, sin validar en Magento | `logic.js`: `set('additional_attributes', …)` y no se llena `name` | **Validar con una carga de prueba en Magento** antes de escalar. |
| Datos de IA sin confirmar | Implementado | MAG-004 bloquea | Ninguna conocida. |
| Cambios masivos | Implementado | `bulk.js`, con lista corta de campos | Ninguna conocida. |
| Historial de cambios del producto | Parcial | Cambios de la sesión (no se guardan) y eventos de auditoría guardados | No hay versiones del contenido de una ficha con quién y cuándo. |
| Copia en la nube | Implementado | `cloud.js` (Supabase) | No incluye los datos de Category Intelligence. |

## 7. Categorías (Category Intelligence)

| Capacidad | Estado | Evidencia en el código |
|---|---|---|
| Meta title, meta description, descripción corta y larga, FAQ | Implementado | `ci.js` |
| Datos de Search Console por categoría | Implementado | `importGsc`; guardado en IndexedDB |
| Enlaces a productos y categorías | Implementado | `internalLinks`; asignación manual de páginas (v48.14) |
| Aviso de textos parecidos entre categorías | Implementado | `similares` (v48.15) |
| Versiones y aprobación por entregable | Implementado | `deliverables` con versiones |
| Textos por subcategoría | No existe | Solo se enlazan desde la categoría padre |

## 8. Lo que debe quedar fuera de esta herramienta

Posiciones en Google, impresiones y clics por página, tráfico orgánico, menciones en ChatGPT, Gemini y Perplexity, ventas y margen, y auditoría global de indexación. Eso pertenece a un tablero central conectado a Search Console, GA4 y herramientas de monitoreo. Category Intelligence usa Search Console solo como insumo para generar textos de categoría; conviene no ampliarlo hasta convertirlo en ese tablero.

## 9. Priorización propuesta

| Prioridad | Trabajo | Por qué |
|---|---|---|
| P0 | Matriz regulatoria validada por el responsable regulatorio | Es lo que más riesgo reduce. Hoy hay listas iniciales sin validar. |
| P0 | Carga de prueba del CSV en Magento (`name` vacío) | Evita escalar una carga con un mapeo no comprobado. |
| P1 | Registro de fuente por producto (documento, fecha, responsable, versión) | Apoya GEO y la defensa regulatoria. Se apoya en la procedencia por campo que ya existe. |
| P1 | Preguntas esperadas por categoría y detección de preguntas sin respuesta | Es lo que falta para medir la cobertura de AEO. |
| P1 | Datos estructurados Product y BreadcrumbList | Hoy no existen. No se esperan resultados enriquecidos de FAQ. |
| P2 | Evaluador por dimensiones SEO / AEO / GEO | Reorganiza las reglas existentes y suma las dimensiones que faltan. |
| P2 | Historial de versiones del contenido de una ficha | Gobierno. |
| P2 | Incluir Category Intelligence en la copia de la nube | Hoy esos datos solo viven en el navegador. |
| P3 | Textos por subcategoría | Mejora, no urgente. |

## 10. Pendiente de verificar

- Probar fichas reales de cada categoría con los dos campos de confirmación (v48.16) y revisar cuántas fichas existentes pierden secciones hasta que se llenen.
- Confirmar con el responsable regulatorio las listas de frases bloqueadas y si las secciones de uso de un medicamento no OTC pueden publicarse en la tienda.
- Recorrer las pantallas una por una para confirmar que ninguna promete algo que el código no hace.

## 11. Actualización v48.17 (sin commit)

Niveles: E existe · C conectado · U visible · T probado · R catálogo real · H validado por responsable.

| Capacidad | E | C | U | T | R | H | Nota |
|---|---|---|---|---|---|---|---|
| Matriz regulatoria (`regulatory.js`) | sí | sí | sí (documento de reglas) | sí | no | no | 45 controles, ninguno aprobado. |
| Reglas REG-001/002 | sí | sí | sí | sí | no | no | Peso 0. |
| Confirmación de fuente sin perder texto | sí | sí | sí | sí | no | n/a | Corrige el borrado aparente en fichas viejas. |
| Confirmación masiva OTC/empaque | sí | sí | sí | sí | no | n/a | |
| Contrato de exportación Magento | sí | sí | sí | sí | no | no | Carga real pendiente; guía lista. |
| Cobertura AEO (`coverage.js`) | sí | no | no | sí | no | no | Sin pantalla; catálogo de preguntas sin validar. |
| JSON-LD Product/BreadcrumbList (`structured.js`) | sí | no | no | sí | no | no | Sin pantalla; no publicado. |
| Trazabilidad documental | no | no | no | no | no | no | Solo especificación. |
| Evaluador integral, historial de versiones, nube de CI, subcategorías | no | no | no | no | no | no | Sin empezar. |

Las filas «Matriz regulatoria por categoría» y «Preguntas relevantes sin respuesta» de las secciones 4 y 5 pasan de «Parcial / No existe» a lo indicado arriba, sin llegar a «validado».

Actualización v48.18: `structured.js` suma contrato de datos y auditoría de PDP (E, T sintético; sin interfaz; sin PDP real). Ver `JSONLD_AUDITORIA_E_INTEGRACION.md`.

## Actualización posterior (commit `586538e`)
La fila «Datos estructurados (JSON-LD)» de la sección de brechas pasa de «No existe» a **Parcial**. La prioridad «P1 Datos estructurados Product y BreadcrumbList» **no cambia**: esos dos tipos siguen sin generarse aquí. Se sigue sin presupuestar resultados enriquecidos de FAQ en Google.
