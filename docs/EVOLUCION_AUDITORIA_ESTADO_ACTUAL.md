# Auditoría del estado actual (Fase 0)

Versión de trabajo: 48.17, **sin confirmar en el repositorio** (cambios en el árbol de trabajo de la rama `ccr-3e0ba4eb-sw1hxs`). `main` está en v48.15; v48.16 está subido a la rama y sin fusionar.

Niveles que se usan en todo el documento: **E** existe en el código · **C** conectado al flujo · **U** visible en la interfaz · **T** probado con pruebas automáticas · **R** validado con catálogo real · **H** validado por un responsable. Ningún elemento llega hoy a **R** ni a **H**: no hubo catálogo real ni responsable regulatorio en esta sesión.

## 1. Arquitectura

Aplicación estática: `index.html` + `js/*.js` + `styles/styles.css`, publicada en GitHub Pages, sin servidor propio. Los módulos funcionan en el navegador (`window.FichasX`) y en Node (`require`). Datos en `localStorage` e IndexedDB (`knowledge-db.js`, `ci-store.js`); copia opcional en Supabase (`cloud.js`, claves `fichas.ci.*` excluidas). Siete categorías: med, dis, cos, sup, beb, hig, acc. Pruebas: `npm test` (`node --test` + jsdom).

Módulos de contenido: `logic.js` (listas de frases, `buildFaq`, `computeFor`, exportación Magento), `seo.js` (65 reglas), `content.js` (23 reglas, 8 dimensiones), `score360.js`, `health.js`, `magento-readiness.js`, `anomalies.js` (procedencia por campo), `bulk.js`, `ci*.js` (Category Intelligence).

## 2. Funciones verificadas y su nivel

| Función | E | C | U | T | Nota |
|---|---|---|---|---|---|
| Listas de frases (RED, AMBER, COS_*, ACC_*, DIS_*) | sí | sí | sí | sí | Sin validar por un responsable (H no). |
| Confirmación OTC / empaque (v48.16) | sí | sí | sí | sí | Antes de esta auditoría borraba texto sin avisar en fichas viejas (ver §4). |
| FAQ (`buildFaq`, `faqClaim`) | sí | sí | sí | sí | Sin cuota fija; descarta respuestas con claims rojos. |
| Procedencia por campo (`anomalies.provenanceFor`) | sí | sí | parcial | sí | Fuente, evidencia, original, normalizado, fecha. No guarda documento, emisor ni responsable. |
| Exportación Magento (104 columnas) | sí | sí | sí | sí | Validado solo con pruebas; **no** en un Magento real. |
| Cambios masivos | sí | sí | sí | sí | |
| Category Intelligence (GSC, enlaces, similares, respaldo ligero) | sí | sí | sí | sí | |
| Copia en la nube de fichas | sí | sí | sí | sí | No incluye Category Intelligence. |

## 3. Diferencias con `MATRIZ_BRECHAS_SEO_AEO_GEO.md`

La matriz resultó correcta en lo esencial. Diferencias encontradas al leer el código:

1. La matriz decía que la confirmación OTC/empaque estaba «Implementado». Era cierto, pero el mecanismo **perdía texto de fichas existentes** (ver §4). Corregido en esta tanda.
2. El apartado «Matriz regulatoria» figuraba como «Parcial: solo listas». Ahora existe `js/regulatory.js` (módulo, no validado).
3. «Preguntas relevantes sin respuesta: no existe». Ahora existe `js/coverage.js` (E, T; sin interfaz).
4. «Datos estructurados: no existen». Ahora existe `js/structured.js` (E, T; sin interfaz, sin publicar).

## 4. Hallazgo bloqueante: compatibilidad con fichas existentes

Causa: `gateSource` dejaba en blanco «Modo de uso», «Advertencias», etc. cuando la confirmación no era «Sí», en todo lo calculado (paneles, Merchant Center, HTML de Magento, FAQ, CSV), y la pantalla lo rotulaba «Omitido por falta de datos». Una ficha antigua, sin el campo nuevo, parecía haber perdido contenido.

Corrección (conectada y probada): el texto guardado **nunca se modifica ni se borra**; solo se retiene de lo publicado. Estados `sin_texto / pendiente / rechazado / confirmado`. La ficha muestra «Guardado, pero no publicado», la regla REG-001 lo informa (peso 0), la exportación cuenta los productos con textos retenidos y el cambio masivo permite confirmar con casilla y deshacer. Nada se confirma solo, y los archivos no pueden cambiar las confirmaciones (`PROTECTED`).

No probado: ningún catálogo real. La prueba usa fichas sintéticas con la forma de una ficha antigua.

## 5. Brechas confirmadas

- Sin matriz validada por un responsable regulatorio (45 controles, ninguno aprobado).
- Sin carga de prueba en Magento: `product_online=1`, `use_config_*=1` y `name` vacío siguen sin verificar.
- Sin registro de documento fuente por producto (solo procedencia por campo).
- Sin evaluador integral, sin historial de versiones de una ficha, sin Category Intelligence en la nube, sin evaluación por subcategoría.

## 6. Riesgos

Ver `REGISTRO_CAMBIOS_EVOLUCION.md` §Riesgos. Los principales: fichas antiguas quedan con secciones retenidas hasta confirmarlas (visible, pero requiere trabajo humano), y el CSV puede alterar productos existentes en Magento si el comportamiento esperado no se cumple.

## 7. Pruebas ejecutadas y pendientes

Ver `PLAN_PRUEBAS_REGRESION.md`.
