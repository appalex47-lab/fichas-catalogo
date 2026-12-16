/*
 * Datos estructurados (JSON-LD) de producto (v48.17).
 *
 * Genera SOLO lo que la herramienta sabe y puede sostener. No inventa GTIN, precio, disponibilidad, valoraciones ni jerarquía.
 *  - Product: nombre (título aprobado), sku, marca, descripción (la de Merchant Center ya filtrada por la confirmación de fuente) e imagen si es una URL absoluta.
 *  - Sin `offers`: la herramienta no tiene precio ni disponibilidad confiables. Magento los conoce; si los publica, debe hacerlo él.
 *  - Sin GTIN: la herramienta no tiene ese campo.
 *  - BreadcrumbList: solo si quien llama entrega una ruta verificada con URL absoluta en cada nivel. La categoría de una ficha es un texto libre, no una ruta.
 * Este módulo genera el contrato de datos; NO publica nada en la tienda. Que el marcado salga en la página depende de Magento.
 * Determinista y sin DOM: funciona en el navegador (window.FichasStructured) y en Node.
 */
(function (root) {
'use strict';
const F = (typeof module !== 'undefined' && module.exports) ? require('./logic.js') : root.Fichas;

const VERSION = '1';
const str = x => String(x == null ? '' : x).replace(/\s+/g, ' ').trim();
const absUrl = u => /^https:\/\/[^\s"<>]+$/i.test(str(u));

/* item: { cat, v, sku, img }. Devuelve { ok, jsonld, omitidos, motivo } y no modifica el item. */
function productJsonLd(item, opts) {
  opts = opts || {};
  const c = item && F.CATS[item.cat];
  if (!c) return { ok: false, jsonld: null, omitidos: [], motivo: 'Categoría desconocida.' };
  const res = opts.res || F.computeFor(item.cat, item.v || {}, opts.keep || new Set(), opts.metaCfg);
  if (res.mg.blocked) return { ok: false, jsonld: null, omitidos: [], motivo: 'La ficha está bloqueada por datos obligatorios; no se genera marcado.' };
  const name = str(res.title && res.title.title), sku = str(item.sku), brand = str((item.v || {}).marca), desc = str(res.mc && res.mc.text), omitidos = [];
  if (!name) return { ok: false, jsonld: null, omitidos: [], motivo: 'Sin título aprobado; no se genera marcado.' };
  const j = { '@context': 'https://schema.org', '@type': 'Product', name };
  if (sku) j.sku = sku; else omitidos.push('sku: la ficha no tiene SKU');
  if (brand) j.brand = { '@type': 'Brand', name: brand }; else omitidos.push('brand: sin marca capturada');
  if (desc) j.description = desc; else omitidos.push('description: sin descripción de Merchant Center');
  if (absUrl(item.img)) j.image = str(item.img); else omitidos.push('image: la ruta no es una URL https completa');
  omitidos.push('offers: la herramienta no tiene precio ni disponibilidad confiables (lo publica Magento)', 'gtin: la herramienta no tiene ese campo');
  return { ok: true, jsonld: j, omitidos, motivo: '' };
}

/* ruta: [{ nombre, url }] desde la raíz hasta la categoría. Solo con URL https absoluta en cada nivel. */
function breadcrumbJsonLd(ruta) {
  const r = Array.isArray(ruta) ? ruta : [];
  if (!r.length) return { ok: false, jsonld: null, motivo: 'Sin ruta de navegación verificada: no se inventa.' };
  if (!r.every(x => x && str(x.nombre) && absUrl(x.url))) return { ok: false, jsonld: null, motivo: 'Cada nivel necesita nombre y URL https completa.' };
  return { ok: true, jsonld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: r.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: str(x.nombre), item: str(x.url) })) }, motivo: '' };
}

/* Coherencia con lo visible: lo que dice el marcado debe estar en la ficha publicada. Devuelve la lista de contradicciones. */
function contradicciones(jsonld, res) {
  const out = [];
  if (!jsonld || !res) return out;
  const visible = (res.mg.html + ' ' + res.mc.text).toLowerCase();
  if (jsonld.brand && !visible.includes(String(jsonld.brand.name).toLowerCase())) out.push('La marca del marcado no aparece en la ficha visible.');
  if (jsonld.description && jsonld.description !== str(res.mc.text)) out.push('La descripción del marcado no es la de Merchant Center.');
  if (jsonld.offers) out.push('El marcado trae oferta, pero la herramienta no tiene precio ni disponibilidad.');
  return out;
}


/* ---------- Contrato de datos para Magento (v48.18) ----------
 * SmartCatalog NO emite el marcado de la tienda: prepara y valida lo que le toca y declara de quién es cada propiedad.
 * Responsable «smartcatalog»: lo aporta la ficha (con sus confirmaciones). «magento»: lo aporta el catálogo comercial vigente de Magento.
 * «ninguno»: hoy nadie lo aporta de forma confiable; no se publica hasta que haya fuente. */
const PROPIEDADES = Object.freeze([
  { prop: 'name', responsable: 'smartcatalog', fuente: 'Título aprobado de la ficha (buildTitle). En el CSV viaja en additional_attributes, no en name.', obligatoria: true },
  { prop: 'sku', responsable: 'magento', fuente: 'SKU del catálogo de Magento. La ficha lo trae como dato de carga; Magento manda.', obligatoria: true },
  { prop: 'brand', responsable: 'smartcatalog', fuente: 'Campo «marca» capturado por una persona.', obligatoria: false },
  { prop: 'description', responsable: 'smartcatalog', fuente: 'Texto de Merchant Center filtrado por la confirmación de fuente. Debe coincidir con lo visible en la PDP.', obligatoria: false },
  { prop: 'image', responsable: 'magento', fuente: 'Imagen base publicada en Magento (URL absoluta). La ficha solo trae el nombre del archivo.', obligatoria: false },
  { prop: 'offers.price', responsable: 'magento', fuente: 'Precio vigente en Magento.', obligatoria: false },
  { prop: 'offers.priceCurrency', responsable: 'magento', fuente: 'Moneda de la tienda en Magento.', obligatoria: false },
  { prop: 'offers.availability', responsable: 'magento', fuente: 'Inventario vigente en Magento.', obligatoria: false },
  { prop: 'gtin', responsable: 'ninguno', fuente: 'La ficha no tiene el campo. Solo si Magento lo tiene en un atributo verificado.', obligatoria: false },
  { prop: 'BreadcrumbList', responsable: 'magento', fuente: 'Árbol de categorías real de Magento con sus URL. La ficha tiene un texto libre de categoría, no una ruta.', obligatoria: false }
]);

/* Lo que SmartCatalog entrega a quien arma el marcado en Magento. Nunca trae precio, disponibilidad ni GTIN. */
function contratoDatos(item, opts) {
  const r = productJsonLd(item, opts);
  if (!r.ok) return { ok: false, motivo: r.motivo, datos: null, faltantes: [] };
  const j = r.jsonld;
  return { ok: true, version: VERSION, datos: { name: j.name, brand: j.brand ? j.brand.name : null, description: j.description || null }, faltantes: r.omitidos.filter(x => /^(brand|description)/.test(x)), noAporta: ['sku (manda Magento)', 'image (manda Magento)', 'offers', 'gtin', 'BreadcrumbList'], motivo: '' };
}

/* ---------- Auditoría de una PDP real (HTML publicado) ----------
 * Entrada: el HTML de una página de producto. Salida: qué marcado hay, de dónde parece venir, duplicados y contradicciones.
 * No accede a Magento: solo analiza el texto que se le entrega. */
const norm = x => str(x).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const words = x => norm(x).split(/[^a-z0-9]+/).filter(w => w.length > 3);
const tipos = n => [].concat((n && n['@type']) || []).map(String);
function gtinValido(g) {
  const d = String(g || '').replace(/\D/g, ''); if (![8, 12, 13, 14].includes(d.length) || d.length !== String(g).trim().length) return false;
  const a = d.split('').map(Number), chk = a.pop(); let sum = 0; a.reverse().forEach((n, i) => { sum += n * (i % 2 === 0 ? 3 : 1); });
  return (10 - (sum % 10)) % 10 === chk;
}
function aplanar(x, out) {
  if (Array.isArray(x)) x.forEach(y => aplanar(y, out));
  else if (x && typeof x === 'object') { if (x['@graph']) aplanar(x['@graph'], out); else out.push(x); }
  return out;
}
function auditarPdp(html, ficha) {
  html = String(html || '');
  const hallazgos = [], add = (nivel, id, msg) => hallazgos.push({ nivel, id, msg });
  const bloques = [], re = /<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi; let m;
  while ((m = re.exec(html))) bloques.push(m[1]);
  const nodos = []; let invalidos = 0;
  bloques.forEach(b => { try { aplanar(JSON.parse(b.trim()), nodos); } catch (e) { invalidos++; } });
  if (invalidos) add('error', 'PDP-001', `${invalidos} bloque(s) JSON-LD no son JSON válido.`);
  const micro = (html.match(/itemtype\s*=\s*["']https?:\/\/schema\.org\/(Product|BreadcrumbList|Offer)["']/gi) || []).length;
  const rdfa = /typeof\s*=\s*["'](?:schema:)?(Product|BreadcrumbList)["']/i.test(html);
  const productos = nodos.filter(n => tipos(n).includes('Product')), migas = nodos.filter(n => tipos(n).includes('BreadcrumbList'));
  if (productos.length > 1) add('error', 'PDP-002', `Hay ${productos.length} entidades Product en JSON-LD: duplicado.`);
  if (migas.length > 1) add('aviso', 'PDP-003', `Hay ${migas.length} BreadcrumbList en JSON-LD.`);
  if (micro && (productos.length || migas.length)) add('error', 'PDP-004', 'La página trae marcado JSON-LD y también microdatos de schema.org: el mismo producto puede quedar descrito dos veces.');
  if (rdfa && productos.length) add('aviso', 'PDP-005', 'La página trae JSON-LD y RDFa de Product.');
  if (!productos.length && !micro && !rdfa) add('aviso', 'PDP-006', 'No se encontró marcado de Product en esta página.');
  const visible = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
  const vis = norm(visible), p = productos[0];
  if (p) {
    const nombre = str(p.name); if (!nombre) add('error', 'PDP-007', 'El Product no trae name.');
    else if (!vis.includes(norm(nombre))) add('aviso', 'PDP-008', 'El name del marcado no aparece tal cual en el texto visible.');
    if (p.description) { const w = words(p.description), v = new Set(words(visible)); const cob = w.length ? w.filter(x => v.has(x)).length / w.length : 1; if (cob < 0.6) add('aviso', 'PDP-009', `Solo ${Math.round(cob * 100)}% de las palabras de la description del marcado aparecen en la página visible.`); }
    const ofertas = [].concat(p.offers || []);
    ofertas.forEach(o => {
      if (o.price != null && !vis.replace(/[,\s]/g, '').includes(String(o.price).replace(/[,\s]/g, '').replace(/\.0+$/, ''))) add('aviso', 'PDP-010', `El precio del marcado (${o.price}) no se encontró en el texto visible.`);
      if (o.price != null && !o.priceCurrency) add('aviso', 'PDP-011', 'La oferta trae precio sin priceCurrency.');
      if (o.availability && !/^https?:\/\/schema\.org\/(InStock|OutOfStock|PreOrder|BackOrder|SoldOut|Discontinued|LimitedAvailability|OnlineOnly|InStoreOnly|PreSale)$/.test(o.availability)) add('aviso', 'PDP-012', `availability con valor no estándar: ${o.availability}.`);
    });
    const g = p.gtin || p.gtin13 || p.gtin12 || p.gtin8 || p.gtin14; if (g && !gtinValido(g)) add('error', 'PDP-013', `GTIN con dígito verificador inválido: ${g}.`);
    if (p.aggregateRating && !/(opini|rese|calific|review|rating)/i.test(visible)) add('aviso', 'PDP-014', 'El marcado trae valoraciones, pero no se ven opiniones en la página.');
    if (ficha) {
      if (ficha.sku && p.sku && norm(p.sku) !== norm(ficha.sku)) add('error', 'PDP-015', `El sku del marcado (${p.sku}) no coincide con la ficha (${ficha.sku}).`);
      const b = p.brand && (p.brand.name || p.brand); if (ficha.marca && b && norm(b) !== norm(ficha.marca)) add('aviso', 'PDP-016', `La marca del marcado (${b}) difiere de la ficha (${ficha.marca}).`);
    }
  }
  return { ok: !hallazgos.some(h => h.nivel === 'error'), bloquesJsonLd: bloques.length, product: productos.length, breadcrumb: migas.length, microdatos: micro, hallazgos };
}

const api = { VERSION, PROPIEDADES, productJsonLd, breadcrumbJsonLd, contradicciones, contratoDatos, auditarPdp, gtinValido };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FichasStructured = api;
})(typeof window !== 'undefined' ? window : globalThis);
